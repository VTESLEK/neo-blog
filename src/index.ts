import { clearSessionCookie, createSessionCookie, getAdminPassword, isAuthenticated } from "./auth";
import {
  getCategories,
  getPage,
  getPostById,
  getPostBySlug,
  getSiteConfig,
  listAllPosts,
  listFriends,
  listPublishedPosts,
  mapPostRow,
  searchPublishedPosts,
  updateSiteConfig,
} from "./db";
import {
  renderAboutPage,
  renderArchivesPage,
  renderFriendsPage,
  renderHomePage,
  renderNotFoundPage,
  renderPostPage,
  renderRssXml,
  renderSearchPage,
} from "./templates";
import type { Env } from "./types";

const PAGE_SIZE = 8;

function htmlResponse(html: string, status = 200): Response {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function slugify(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}-]+/gu, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || `post-${Date.now()}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method.toUpperCase();

    try {
      // ---------- Admin SPA ----------
      if (path === "/admin") {
        return env.ASSETS.fetch(new Request(new URL("/admin/index.html", url.origin)));
      }

      // ---------- Admin Auth ----------
      if (path === "/api/admin/session" && method === "GET") {
        return jsonResponse({ authenticated: await isAuthenticated(request, env) });
      }

      if (path === "/api/admin/login" && method === "POST") {
        const body = (await request.json().catch(() => ({}))) as { password?: string };
        if (!body.password || body.password !== getAdminPassword(env)) {
          return jsonResponse({ error: "密码错误" }, 401);
        }
        return jsonResponse({ ok: true }, 200, {
          "Set-Cookie": await createSessionCookie(env, url.protocol === "https:"),
        });
      }

      if (path === "/api/admin/logout" && method === "POST") {
        return jsonResponse({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() });
      }

      // ---------- Protected Admin API ----------
      if (path.startsWith("/api/admin/")) {
        if (!(await isAuthenticated(request, env))) {
          return jsonResponse({ error: "未登录或会话已过期" }, 401);
        }

        if (path === "/api/admin/overview" && method === "GET") {
          const [totalRow, pubRow, draftRow, friendsRow, recent] = await Promise.all([
            env.DB.prepare("SELECT COUNT(*) as c FROM posts").first<{ c: number }>(),
            env.DB.prepare("SELECT COUNT(*) as c FROM posts WHERE is_draft = 0").first<{ c: number }>(),
            env.DB.prepare("SELECT COUNT(*) as c FROM posts WHERE is_draft = 1").first<{ c: number }>(),
            env.DB.prepare("SELECT COUNT(*) as c FROM friends").first<{ c: number }>(),
            env.DB.prepare("SELECT * FROM posts ORDER BY updated_at DESC, id DESC LIMIT 5").all<Record<string, unknown>>(),
          ]);
          return jsonResponse({
            stats: {
              totalPosts: Number(totalRow?.c ?? 0),
              publishedPosts: Number(pubRow?.c ?? 0),
              draftPosts: Number(draftRow?.c ?? 0),
              friendsCount: Number(friendsRow?.c ?? 0),
            },
            recentPosts: (recent.results || []).map(mapPostRow),
          });
        }

        if (path === "/api/admin/config" && method === "GET") {
          return jsonResponse(await getSiteConfig(env.DB));
        }

        if (path === "/api/admin/config" && method === "PUT") {
          const body = (await request.json()) as Record<string, unknown>;
          return jsonResponse({ ok: true, config: await updateSiteConfig(env.DB, body) });
        }

        if (path === "/api/admin/posts/batch" && method === "POST") {
          const body = (await request.json().catch(() => ({}))) as { ids?: unknown[]; action?: string };
          const ids = Array.isArray(body.ids)
            ? body.ids.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0)
            : [];
          if (!ids.length) return jsonResponse({ error: "请先选择文章" }, 400);
          const ph = ids.map(() => "?").join(",");

          if (body.action === "delete") {
            await env.DB.prepare(`DELETE FROM posts WHERE id IN (${ph})`).bind(...ids).run();
            return jsonResponse({ ok: true, count: ids.length });
          }
          if (body.action === "draft") {
            await env.DB.prepare(`UPDATE posts SET is_draft = 1, updated_at = datetime('now') WHERE id IN (${ph})`).bind(...ids).run();
            return jsonResponse({ ok: true, count: ids.length });
          }
          if (body.action === "publish") {
            await env.DB.prepare(`UPDATE posts SET is_draft = 0, updated_at = datetime('now') WHERE id IN (${ph})`).bind(...ids).run();
            return jsonResponse({ ok: true, count: ids.length });
          }
          return jsonResponse({ error: "不支持的批量操作" }, 400);
        }

        if (path === "/api/admin/posts" && method === "GET") {
          return jsonResponse({ posts: await listAllPosts(env.DB) });
        }

        if (path === "/api/admin/posts" && method === "POST") {
          const body = (await request.json()) as Record<string, unknown>;
          const title = String(body.title ?? "").trim();
          if (!title) return jsonResponse({ error: "标题不能为空" }, 400);
          const slug = slugify(String(body.slug ?? "") || `post-${Date.now()}`);
          const res = await env.DB.prepare(
            `INSERT INTO posts (slug, title, description, category, cover_image, content, pub_date, pin_top, is_draft, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
          )
            .bind(
              slug,
              title,
              String(body.description ?? ""),
              String(body.category ?? "未分类").trim() || "未分类",
              String(body.coverImage ?? "").trim(),
              String(body.content ?? ""),
              String(body.pubDate ?? new Date().toISOString().slice(0, 10)),
              Number(body.pinTop ?? 0) || 0,
              body.isDraft ? 1 : 0
            )
            .run();
          const post = await getPostById(env.DB, Number(res.meta.last_row_id));
          return jsonResponse({ ok: true, post }, 201);
        }

        const postApiMatch = /^\/api\/admin\/posts\/([^/]+)$/.exec(path);
        if (postApiMatch) {
          const idOrSlug = decodeURIComponent(postApiMatch[1]);
          const isNum = /^\d+$/.test(idOrSlug);
          if (method === "GET") {
            const post = isNum ? await getPostById(env.DB, Number(idOrSlug)) : await getPostBySlug(env.DB, idOrSlug, true);
            if (!post) return jsonResponse({ error: "文章不存在" }, 404);
            return jsonResponse({ post });
          }
          if (method === "PUT") {
            const body = (await request.json()) as Record<string, unknown>;
            const title = String(body.title ?? "").trim();
            if (!title) return jsonResponse({ error: "标题不能为空" }, 400);
            const slug = slugify(String(body.slug ?? idOrSlug));
            const where = isNum ? "WHERE id = ?" : "WHERE slug = ?";
            const whereVal = isNum ? Number(idOrSlug) : idOrSlug;
            await env.DB.prepare(
              `UPDATE posts SET slug=?, title=?, description=?, category=?, cover_image=?, content=?, pub_date=?, pin_top=?, is_draft=?, updated_at=datetime('now') ${where}`
            )
              .bind(
                slug,
                title,
                String(body.description ?? ""),
                String(body.category ?? "未分类").trim() || "未分类",
                String(body.coverImage ?? "").trim(),
                String(body.content ?? ""),
                String(body.pubDate ?? new Date().toISOString().slice(0, 10)),
                Number(body.pinTop ?? 0) || 0,
                body.isDraft ? 1 : 0,
                whereVal
              )
              .run();
            return jsonResponse({ ok: true });
          }
          if (method === "DELETE") {
            const where = isNum ? "WHERE id = ?" : "WHERE slug = ?";
            await env.DB.prepare(`DELETE FROM posts ${where}`).bind(isNum ? Number(idOrSlug) : idOrSlug).run();
            return jsonResponse({ ok: true });
          }
        }

        if (path === "/api/admin/friends" && method === "GET") {
          return jsonResponse({ friends: await listFriends(env.DB) });
        }

        if (path === "/api/admin/friends" && method === "POST") {
          const body = (await request.json()) as Record<string, unknown>;
          const name = String(body.name ?? "").trim();
          const link = String(body.url ?? "").trim();
          if (!name || !link) return jsonResponse({ error: "名称和链接不能为空" }, 400);
          await env.DB.prepare(
            "INSERT INTO friends (name, url, avatar, description, sort_order) VALUES (?, ?, ?, ?, ?)"
          )
            .bind(name, link, String(body.avatar ?? "").trim(), String(body.description ?? "").trim(), Number(body.sortOrder ?? 0) || 0)
            .run();
          return jsonResponse({ ok: true }, 201);
        }

        const friendMatch = /^\/api\/admin\/friends\/(\d+)$/.exec(path);
        if (friendMatch) {
          const id = Number(friendMatch[1]);
          if (method === "PUT") {
            const body = (await request.json()) as Record<string, unknown>;
            await env.DB.prepare(
              "UPDATE friends SET name=?, url=?, avatar=?, description=?, sort_order=? WHERE id=?"
            )
              .bind(
                String(body.name ?? "").trim(),
                String(body.url ?? "").trim(),
                String(body.avatar ?? "").trim(),
                String(body.description ?? "").trim(),
                Number(body.sortOrder ?? 0) || 0,
                id
              )
              .run();
            return jsonResponse({ ok: true });
          }
          if (method === "DELETE") {
            await env.DB.prepare("DELETE FROM friends WHERE id=?").bind(id).run();
            return jsonResponse({ ok: true });
          }
        }

        if (path === "/api/admin/pages/about" && method === "GET") {
          return jsonResponse(await getPage(env.DB, "about"));
        }

        if (path === "/api/admin/pages/about" && method === "PUT") {
          const body = (await request.json()) as Record<string, unknown>;
          await env.DB.prepare(
            `INSERT INTO pages (slug, title, content, updated_at) VALUES ('about', ?, ?, datetime('now'))
             ON CONFLICT(slug) DO UPDATE SET title=excluded.title, content=excluded.content, updated_at=datetime('now')`
          )
            .bind(String(body.title ?? "关于").trim() || "关于", String(body.content ?? ""))
            .run();
          return jsonResponse({ ok: true });
        }

        return jsonResponse({ error: "未知接口" }, 404);
      }

      // ---------- Public Static Assets (/admin/*, /favicon.svg) ----------
      if (path.startsWith("/admin/") || path === "/favicon.svg") {
        return env.ASSETS.fetch(request);
      }

      // ---------- Public SSR Blog Routes (100% Live from D1) ----------
      const cfg = await getSiteConfig(env.DB);

      if (path === "/rss.xml") {
        const posts = await listPublishedPosts(env.DB);
        return new Response(renderRssXml(cfg, posts, url.origin), {
          status: 200,
          headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
        });
      }

      if (path === "/") {
        const category = url.searchParams.get("category")?.trim() || undefined;
        const page = Number(url.searchParams.get("page") || "1") || 1;
        const posts = await listPublishedPosts(env.DB, category);
        return htmlResponse(renderHomePage({ cfg, posts, page, pageSize: PAGE_SIZE, category }));
      }

      if (path === "/archives") {
        const selectedCategory = url.searchParams.get("category")?.trim() || undefined;
        const [posts, categories] = await Promise.all([
          listPublishedPosts(env.DB, selectedCategory),
          getCategories(env.DB),
        ]);
        return htmlResponse(renderArchivesPage({ cfg, posts, categories, selectedCategory }));
      }

      if (path === "/friends") {
        const friends = await listFriends(env.DB);
        return htmlResponse(renderFriendsPage(cfg, friends));
      }

      if (path === "/about") {
        const page = await getPage(env.DB, "about");
        return htmlResponse(renderAboutPage(cfg, page));
      }

      if (path === "/search") {
        const q = url.searchParams.get("q") || "";
        const results = q.trim() ? await searchPublishedPosts(env.DB, q) : [];
        return htmlResponse(renderSearchPage(cfg, q, results));
      }

      const postMatch = /^\/post\/([^/]+)$/.exec(path);
      if (postMatch) {
        const slug = decodeURIComponent(postMatch[1]);
        const posts = await listPublishedPosts(env.DB);
        const idx = posts.findIndex((p) => p.slug === slug);
        if (idx === -1) return htmlResponse(renderNotFoundPage(cfg), 404);
        const post = posts[idx];
        const prev = idx > 0 ? posts[idx - 1] : null;
        const next = idx < posts.length - 1 ? posts[idx + 1] : null;
        return htmlResponse(renderPostPage({ cfg, post, prev, next }));
      }

      return htmlResponse(renderNotFoundPage(cfg), 404);
    } catch (err) {
      console.error(JSON.stringify({ level: "error", path, message: err instanceof Error ? err.message : String(err) }));
      return jsonResponse({ error: "服务器内部错误" }, 500);
    }
  },
};
