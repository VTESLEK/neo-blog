import type { Friend, PageContent, Post, SiteConfig, SocialLink } from "./types";

function parseJsonSafe<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string" || !raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function mapPostRow(row: Record<string, unknown>): Post {
  return {
    id: Number(row.id),
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    category: String(row.category ?? "未分类"),
    coverImage: String(row.cover_image ?? ""),
    content: String(row.content ?? ""),
    pubDate: String(row.pub_date ?? ""),
    updatedAt: String(row.updated_at ?? ""),
    pinTop: Number(row.pin_top ?? 0),
    isDraft: Number(row.is_draft ?? 0) === 1,
  };
}

export async function getSiteConfig(db: D1Database): Promise<SiteConfig> {
  const row = await db
    .prepare("SELECT * FROM site_settings WHERE id = 1")
    .first<Record<string, unknown>>();

  if (!row) {
    return {
      title: "My Blog",
      subTitle: "",
      description: "个人生活与学习笔记",
      authorName: "博主",
      avatarUrl: "",
      avatarEmoji: "",
      bio: "欢迎来到我的博客",
      startYear: new Date().getFullYear(),
      indexPage: "",
      socialLinks: [],
      particlesEnabled: true,
      accentColor: "#6750A4",
      wallpaperUrl: "",
      wallpaperOpacity: 35,
      wallpaperBlur: 0,
    };
  }

  return {
    title: String(row.title ?? "My Blog"),
    subTitle: String(row.sub_title ?? ""),
    description: String(row.description ?? ""),
    authorName: String(row.author_name ?? ""),
    avatarUrl: String(row.avatar_url ?? ""),
    avatarEmoji: String(row.avatar_emoji ?? ""),
    bio: String(row.bio ?? ""),
    startYear: Number(row.start_year ?? new Date().getFullYear()),
    indexPage: String(row.index_page ?? ""),
    socialLinks: parseJsonSafe<SocialLink[]>(row.social_links_json, []),
    particlesEnabled: Number(row.particles_enabled ?? 1) === 1,
    accentColor: String(row.accent_color ?? "#6750A4"),
    wallpaperUrl: String(row.wallpaper_url ?? ""),
    wallpaperOpacity: Math.max(0, Math.min(100, Number(row.wallpaper_opacity ?? 35))),
    wallpaperBlur: Math.max(0, Math.min(30, Number(row.wallpaper_blur ?? 0))),
    updatedAt: String(row.updated_at ?? ""),
  };
}

export async function updateSiteConfig(db: D1Database, body: Record<string, unknown>): Promise<SiteConfig> {
  const socialLinks = Array.isArray(body.socialLinks)
    ? body.socialLinks
        .filter((s): s is Record<string, unknown> => !!s && typeof s === "object" && !!String((s as Record<string, unknown>).url ?? "").trim())
        .map((s) => ({
          label: String(s.label ?? "").trim() || "链接",
          url: String(s.url ?? "").trim(),
          icon: String(s.icon ?? "globe").trim(),
        }))
    : [];

  await db
    .prepare(
      `INSERT INTO site_settings (
        id, title, sub_title, description, author_name, avatar_url, avatar_emoji, bio,
        start_year, index_page, social_links_json, particles_enabled, accent_color,
        wallpaper_url, wallpaper_opacity, wallpaper_blur, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(id) DO UPDATE SET
        title = excluded.title,
        sub_title = excluded.sub_title,
        description = excluded.description,
        author_name = excluded.author_name,
        avatar_url = excluded.avatar_url,
        avatar_emoji = excluded.avatar_emoji,
        bio = excluded.bio,
        start_year = excluded.start_year,
        index_page = excluded.index_page,
        social_links_json = excluded.social_links_json,
        particles_enabled = excluded.particles_enabled,
        accent_color = excluded.accent_color,
        wallpaper_url = excluded.wallpaper_url,
        wallpaper_opacity = excluded.wallpaper_opacity,
        wallpaper_blur = excluded.wallpaper_blur,
        updated_at = datetime('now')`
    )
    .bind(
      String(body.title ?? "My Blog").trim() || "My Blog",
      String(body.subTitle ?? "").trim(),
      String(body.description ?? "").trim(),
      String(body.authorName ?? "").trim(),
      String(body.avatarUrl ?? "").trim(),
      String(body.avatarEmoji ?? "").trim(),
      String(body.bio ?? "").trim(),
      Number(body.startYear ?? new Date().getFullYear()) || new Date().getFullYear(),
      String(body.indexPage ?? "").trim(),
      JSON.stringify(socialLinks),
      body.particlesEnabled === false ? 0 : 1,
      String(body.accentColor ?? "#6750A4").trim() || "#6750A4",
      String(body.wallpaperUrl ?? "").trim(),
      Math.max(0, Math.min(100, Number(body.wallpaperOpacity ?? 35))),
      Math.max(0, Math.min(30, Number(body.wallpaperBlur ?? 0)))
    )
    .run();

  return getSiteConfig(db);
}

export async function listPublishedPosts(db: D1Database, category?: string): Promise<Post[]> {
  if (category) {
    const { results } = await db
      .prepare("SELECT * FROM posts WHERE is_draft = 0 AND category = ? ORDER BY pin_top DESC, pub_date DESC, id DESC")
      .bind(category)
      .all<Record<string, unknown>>();
    return (results || []).map(mapPostRow);
  }
  const { results } = await db
    .prepare("SELECT * FROM posts WHERE is_draft = 0 ORDER BY pin_top DESC, pub_date DESC, id DESC")
    .all<Record<string, unknown>>();
  return (results || []).map(mapPostRow);
}

export async function listAllPosts(db: D1Database): Promise<Post[]> {
  const { results } = await db
    .prepare("SELECT * FROM posts ORDER BY pin_top DESC, pub_date DESC, id DESC")
    .all<Record<string, unknown>>();
  return (results || []).map(mapPostRow);
}

export async function searchPublishedPosts(db: D1Database, query: string): Promise<Post[]> {
  const q = `%${query.trim()}%`;
  const { results } = await db
    .prepare(
      `SELECT * FROM posts
       WHERE is_draft = 0 AND (title LIKE ? OR description LIKE ? OR category LIKE ? OR content LIKE ?)
       ORDER BY pin_top DESC, pub_date DESC, id DESC
       LIMIT 50`
    )
    .bind(q, q, q, q)
    .all<Record<string, unknown>>();
  return (results || []).map(mapPostRow);
}

export async function getPostBySlug(db: D1Database, slug: string, includeDraft = false): Promise<Post | null> {
  const sql = includeDraft
    ? "SELECT * FROM posts WHERE slug = ?"
    : "SELECT * FROM posts WHERE slug = ? AND is_draft = 0";
  const row = await db.prepare(sql).bind(slug).first<Record<string, unknown>>();
  return row ? mapPostRow(row) : null;
}

export async function getPostById(db: D1Database, id: number): Promise<Post | null> {
  const row = await db.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first<Record<string, unknown>>();
  return row ? mapPostRow(row) : null;
}

export async function getCategories(db: D1Database): Promise<{ name: string; count: number }[]> {
  const { results } = await db
    .prepare(
      "SELECT category as name, COUNT(*) as count FROM posts WHERE is_draft = 0 GROUP BY category ORDER BY count DESC, category ASC"
    )
    .all<{ name: string; count: number }>();
  return (results || []).map((r) => ({ name: String(r.name || "未分类"), count: Number(r.count) }));
}

export async function listFriends(db: D1Database): Promise<Friend[]> {
  const { results } = await db
    .prepare("SELECT * FROM friends ORDER BY sort_order ASC, id ASC")
    .all<Record<string, unknown>>();
  return (results || []).map((r) => ({
    id: Number(r.id),
    name: String(r.name ?? ""),
    url: String(r.url ?? ""),
    avatar: String(r.avatar ?? ""),
    description: String(r.description ?? ""),
    sortOrder: Number(r.sort_order ?? 0),
  }));
}

export async function getPage(db: D1Database, slug: string): Promise<PageContent> {
  const row = await db.prepare("SELECT * FROM pages WHERE slug = ?").bind(slug).first<Record<string, unknown>>();
  if (!row) return { slug, title: slug === "about" ? "关于" : slug, content: "" };
  return {
    slug: String(row.slug),
    title: String(row.title ?? ""),
    content: String(row.content ?? ""),
    updatedAt: String(row.updated_at ?? ""),
  };
}
