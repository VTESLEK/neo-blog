import { BLOG_CSS } from "./styles";
import { countWords, escapeHtml, estimateMinutes, renderMarkdown, stripExcerpt } from "./markdown";
import type { Friend, PageContent, Post, SiteConfig, SocialLink, TocItem } from "./types";

const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
  archives: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',
  friends: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  words: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
  github: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-1.97c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  rss: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="6.18" cy="17.82" r="2.18"/><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56Zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9Z"/></svg>',
  bilibili: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="m8 3 3 3m5-3-3 3M9 12v2m6-2v2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
};

function renderSocialRow(links: SocialLink[]): string {
  if (!links.length) return "";
  return `<div class="social-row">${links
    .map((s) => {
      const icon = ICONS[s.icon as keyof typeof ICONS] || ICONS.globe;
      const isExt = /^https?:\/\//i.test(s.url);
      return `<a class="social-icon" href="${escapeHtml(s.url)}"${isExt ? ' target="_blank" rel="noopener noreferrer"' : ""} title="${escapeHtml(s.label)}" aria-label="${escapeHtml(s.label)}">${icon}</a>`;
    })
    .join("")}</div>`;
}

function renderAvatar(cfg: SiteConfig): string {
  const initial = (cfg.authorName || cfg.title || "B").slice(0, 1).toUpperCase();
  const img = cfg.avatarUrl
    ? `<img src="${escapeHtml(cfg.avatarUrl)}" alt="${escapeHtml(cfg.authorName || cfg.title)}" />`
    : `<span class="avatar-initial">${escapeHtml(initial)}</span>`;
  const emoji = cfg.avatarEmoji?.trim()
    ? `<span class="avatar-emoji" aria-hidden="true">${escapeHtml(cfg.avatarEmoji.trim())}</span>`
    : "";
  return `<a href="/" class="avatar-wrap"><div class="avatar-ring">${img}</div>${emoji}</a>`;
}

function renderNavLinks(active: string): string {
  const items = [
    { key: "home", href: "/", label: "主页 | Home", icon: ICONS.home },
    { key: "archives", href: "/archives", label: "归档 | Archives", icon: ICONS.archives },
    { key: "friends", href: "/friends", label: "友链 | Friends", icon: ICONS.friends },
    { key: "about", href: "/about", label: "关于 | About", icon: ICONS.about },
  ];
  return `<nav class="side-nav" aria-label="主导航">
    ${items
      .map(
        (it) =>
          `<a href="${it.href}" class="nav-link${active === it.key ? " active" : ""}">${it.icon}<span>${it.label}</span></a>`
      )
      .join("")}
    <button type="button" class="nav-link" data-open-search>${ICONS.search}<span>搜索 | Search</span></button>
  </nav>`;
}

function renderWallpaperStyle(cfg: SiteConfig): string {
  const url = (cfg.wallpaperUrl || "").trim();
  if (!url) return 'style="display:none"';
  const op = Math.max(0, Math.min(100, cfg.wallpaperOpacity)) / 100;
  const blur = Math.max(0, Math.min(30, cfg.wallpaperBlur));
  const extra = blur > 0 ? `filter:blur(${blur}px);transform:scale(1.06);` : "";
  return `style="background-image:url('${escapeHtml(url).replace(/'/g, "%27")}');opacity:${op};${extra}"`;
}

const CLIENT_JS = `
(function(){
  const root = document.documentElement;
  function toggleTheme(){
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (next === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('neo_theme', next); } catch {}
  }
  document.querySelectorAll('[data-toggle-theme]').forEach(b => b.addEventListener('click', toggleTheme));

  // Mobile drawer
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  function setDrawer(open){
    if(!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
  }
  document.querySelectorAll('[data-open-drawer]').forEach(b => b.addEventListener('click', () => setDrawer(true)));
  document.querySelectorAll('[data-close-drawer]').forEach(b => b.addEventListener('click', () => setDrawer(false)));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

  // Search modal
  const sBg = document.getElementById('search-modal-bg');
  const sInput = document.getElementById('search-modal-input');
  function openSearch(){ if(sBg){ sBg.classList.add('open'); setTimeout(()=>sInput&&sInput.focus(), 40); } }
  function closeSearch(){ if(sBg) sBg.classList.remove('open'); }
  document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', () => { setDrawer(false); openSearch(); }));
  if (sBg) sBg.addEventListener('click', e => { if (e.target === sBg) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });

  // Copy code button
  document.querySelectorAll('[data-copy-code]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = btn.closest('.code-block')?.querySelector('code')?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        const orig = btn.textContent;
        btn.textContent = '已复制';
        setTimeout(() => { btn.textContent = orig; }, 1400);
      } catch {}
    });
  });

  // TOC active highlight
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(tocLinks.map(a => [a.getAttribute('href')?.slice(1), a]));
    const obs = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        tocLinks.forEach(l => l.classList.remove('active'));
        map.get(e.target.id)?.classList.add('active');
      }
    }, { rootMargin: '-12% 0px -75% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
  }

  // Particles
  const cv = document.getElementById('neo-particles');
  if (cv && cv.getContext) {
    const ctx = cv.getContext('2d');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = cv.width = window.innerWidth, h = cv.height = window.innerHeight;
    const count = Math.min(68, Math.max(30, Math.floor((w*h)/24000)));
    const pts = Array.from({length: count}, () => ({ x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-.5)*.26, vy: (Math.random()-.5)*.26, r: 1.2 + Math.random()*1.3 }));
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      const dark = root.getAttribute('data-theme') === 'dark';
      const dot = dark ? 'rgba(220,175,225,.5)' : 'rgba(226,152,194,.52)';
      const rgb = dark ? '205,160,220' : '226,145,192';
      for (let i=0; i<pts.length; i++){
        const p = pts[i];
        if (!reduced){ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1; }
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=dot; ctx.fill();
        for (let j=i+1; j<pts.length; j++){
          const q = pts[j], d = Math.hypot(p.x-q.x, p.y-q.y);
          if (d < 138){ ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.strokeStyle='rgba('+rgb+','+((1-d/138)*(dark?.22:.28)).toFixed(3)+')'; ctx.lineWidth=.85; ctx.stroke(); }
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    };
    window.addEventListener('resize', () => { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; if (reduced) draw(); }, { passive: true });
    draw();
  }
})();
`;

export function renderLayout(opts: {
  cfg: SiteConfig;
  title: string;
  description?: string;
  activeNav: string;
  body: string;
  extraAside?: string;
}): string {
  const { cfg, title, description, activeNav, body, extraAside = "" } = opts;
  const pageTitle = title ? `${title} - ${cfg.title}` : cfg.subTitle ? `${cfg.title} - ${cfg.subTitle}` : cfg.title;
  const desc = description || cfg.description || cfg.bio;
  const year = new Date().getFullYear();
  const yearStr = cfg.startYear && cfg.startYear < year ? `${cfg.startYear} - ${year}` : `${year}`;
  const displayName = cfg.authorName || cfg.title;
  const avatarThumb = cfg.avatarUrl
    ? `<img src="${escapeHtml(cfg.avatarUrl)}" alt="${escapeHtml(displayName)}" />`
    : "";

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google" content="notranslate" />
  <meta name="description" content="${escapeHtml(desc)}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(cfg.title)}" href="/rss.xml" />
  <title>${escapeHtml(pageTitle)}</title>
  <script>(function(){try{var t=localStorage.getItem('neo_theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();</script>
  <style>${BLOG_CSS}</style>
</head>
<body>
  <div id="neo-wallpaper" aria-hidden="true" ${renderWallpaperStyle(cfg)}></div>
  ${cfg.particlesEnabled ? '<canvas id="neo-particles" aria-hidden="true"></canvas>' : ""}

  <header class="mobile-header">
    <a href="/" class="mobile-brand">${avatarThumb}<span>${escapeHtml(displayName)}</span></a>
    <div class="mobile-actions">
      <button type="button" class="icon-btn" data-open-search aria-label="搜索">${ICONS.search}</button>
      <button type="button" class="icon-btn" data-toggle-theme aria-label="切换深浅色"><span class="theme-track"><span class="theme-thumb"></span></span></button>
      <button type="button" class="icon-btn" data-open-drawer aria-label="菜单">${ICONS.menu}</button>
    </div>
  </header>

  <div id="drawer-backdrop" class="drawer-backdrop"></div>
  <aside id="mobile-drawer" class="drawer" aria-label="移动端菜单">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <strong>${escapeHtml(displayName)}</strong>
      <button type="button" class="icon-btn" data-close-drawer aria-label="关闭">${ICONS.close}</button>
    </div>
    ${cfg.bio ? `<p class="author-bio">${escapeHtml(cfg.bio)}</p>` : ""}
    ${renderSocialRow(cfg.socialLinks)}
    ${renderNavLinks(activeNav)}
  </aside>

  <div class="shell">
    <aside class="sidebar">
      ${renderAvatar(cfg)}
      <h1 class="author-name"><a href="/">${escapeHtml(displayName)}</a></h1>
      ${cfg.bio ? `<p class="author-bio">${escapeHtml(cfg.bio)}</p>` : ""}
      ${renderSocialRow(cfg.socialLinks)}
      ${renderNavLinks(activeNav)}
      <div class="sidebar-bottom">
        <button type="button" class="nav-link" data-toggle-theme aria-label="切换暗色模式">
          <span class="theme-track"><span class="theme-thumb"></span></span>
          <span>暗色模式 | Dark Mode</span>
        </button>
      </div>
    </aside>

    <div class="main-col">
      <main>${body}</main>
      <footer class="footer">
        <span>© ${yearStr} ${escapeHtml(displayName)}</span>
        <span><a href="/rss.xml">RSS</a> · Powered by Cloudflare Workers</span>
      </footer>
    </div>
  </div>

  ${extraAside}

  <div id="search-modal-bg" class="search-modal-bg">
    <div class="search-modal">
      <form action="/search" method="get" class="search-box" style="margin-bottom:0;">
        <input id="search-modal-input" class="search-input" type="search" name="q" placeholder="搜索文章标题、分类或正文…" />
        <button type="submit" class="search-btn">搜索</button>
      </form>
    </div>
  </div>

  <script>${CLIENT_JS}</script>
</body>
</html>`;
}

function renderPostCard(post: Post): string {
  const words = countWords(post.content);
  const mins = estimateMinutes(words);
  const excerpt = post.description?.trim() || stripExcerpt(post.content);
  const cover = post.coverImage
    ? `<a href="/post/${encodeURIComponent(post.slug)}" class="post-cover"><img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" loading="lazy" /></a>`
    : "";

  return `<article class="card post-card">
    ${cover}
    <div class="card-body">
      <h2 class="post-title">
        <a href="/post/${encodeURIComponent(post.slug)}">
          ${post.pinTop > 0 ? '<span class="pin-icon" title="置顶">📌</span>' : ""}${escapeHtml(post.title)}
        </a>
      </h2>
      <div class="post-meta">
        <span class="meta-item">${ICONS.calendar}<time datetime="${escapeHtml(post.pubDate)}">${escapeHtml(post.pubDate)}</time></span>
        <span class="meta-sep">|</span>
        <span class="meta-item">${ICONS.clock}<span>${mins} 分钟</span></span>
        <span class="meta-sep">|</span>
        <span class="meta-item">${ICONS.words}<span>${words} 字</span></span>
      </div>
      ${excerpt ? `<p class="post-excerpt">${escapeHtml(excerpt)}</p>` : ""}
      <div>
        <a href="/?category=${encodeURIComponent(post.category || "未分类")}" class="cat-badge">${escapeHtml(post.category || "未分类")}</a>
      </div>
    </div>
  </article>`;
}

export function renderHomePage(opts: {
  cfg: SiteConfig;
  posts: Post[];
  page: number;
  pageSize: number;
  category?: string;
}): string {
  const { cfg, posts, page, pageSize, category } = opts;
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));
  const current = Math.max(1, Math.min(page, totalPages));
  const slice = posts.slice((current - 1) * pageSize, current * pageSize);

  const filterBanner = category
    ? `<div class="filter-banner"><span>分类筛选：<strong>${escapeHtml(category)}</strong>（共 ${posts.length} 篇）</span><a href="/" class="filter-clear">清除筛选</a></div>`
    : "";

  const listHtml = slice.length
    ? slice.map(renderPostCard).join("")
    : `<div class="card empty-card"><h2>暂无已发布文章</h2><p>发布新文章后，它们会自动出现在这里。</p></div>`;

  let pagerHtml = "";
  if (totalPages > 1) {
    const qs = (p: number) => {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (p > 1) params.set("page", String(p));
      const s = params.toString();
      return s ? `/?${s}` : "/";
    };
    const items: string[] = [];
    if (current > 1) items.push(`<a href="${qs(current - 1)}">上一页</a>`);
    for (let i = 1; i <= totalPages; i++) {
      items.push(i === current ? `<span class="current">${i}</span>` : `<a href="${qs(i)}">${i}</a>`);
    }
    if (current < totalPages) items.push(`<a href="${qs(current + 1)}">下一页</a>`);
    pagerHtml = `<nav class="pager" aria-label="分页">${items.join("")}</nav>`;
  }

  return renderLayout({
    cfg,
    title: category ? `分类: ${category}` : "",
    activeNav: "home",
    body: `${filterBanner}${listHtml}${pagerHtml}`,
  });
}

function renderTocAside(toc: TocItem[]): string {
  if (!toc.length) return "";
  return `<aside class="toc-aside" aria-label="目录">
    <p class="toc-title">目录</p>
    <ul class="toc-list">
      ${toc.map((it) => `<li class="d${it.depth}"><a href="#${escapeHtml(it.id)}">${escapeHtml(it.text)}</a></li>`).join("")}
    </ul>
  </aside>`;
}

export function renderPostPage(opts: {
  cfg: SiteConfig;
  post: Post;
  prev: Post | null;
  next: Post | null;
}): string {
  const { cfg, post, prev, next } = opts;
  const words = countWords(post.content);
  const mins = estimateMinutes(words);
  const { html, toc } = renderMarkdown(post.content);

  const navHtml =
    prev || next
      ? `<nav class="post-nav" aria-label="上一篇和下一篇">
          ${prev ? `<a href="/post/${encodeURIComponent(prev.slug)}"><div class="post-nav-label">← 上一篇</div><div class="post-nav-title">${escapeHtml(prev.title)}</div></a>` : "<div></div>"}
          ${next ? `<a href="/post/${encodeURIComponent(next.slug)}" style="text-align:right;"><div class="post-nav-label">下一篇 →</div><div class="post-nav-title">${escapeHtml(next.title)}</div></a>` : "<div></div>"}
        </nav>`
      : "";

  const body = `<article class="card">
    ${post.coverImage ? `<img class="article-cover" src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.title)}" />` : ""}
    <div class="card-body">
      <h1 class="article-title">${escapeHtml(post.title)}</h1>
      <div class="post-meta">
        <span class="meta-item">${ICONS.calendar}<time datetime="${escapeHtml(post.pubDate)}">${escapeHtml(post.pubDate)}</time></span>
        <span class="meta-sep">|</span>
        <span class="meta-item">${ICONS.clock}<span>${mins} 分钟</span></span>
        <span class="meta-sep">|</span>
        <span class="meta-item">${ICONS.words}<span>${words} 字</span></span>
        <span class="meta-sep">|</span>
        <a href="/?category=${encodeURIComponent(post.category || "未分类")}" class="cat-badge">${escapeHtml(post.category || "未分类")}</a>
      </div>
      <div class="prose">${html}</div>
    </div>
  </article>${navHtml}`;

  return renderLayout({
    cfg,
    title: post.title,
    description: post.description || stripExcerpt(post.content),
    activeNav: "home",
    body,
    extraAside: renderTocAside(toc),
  });
}

export function renderArchivesPage(opts: {
  cfg: SiteConfig;
  posts: Post[];
  categories: { name: string; count: number }[];
  selectedCategory?: string;
}): string {
  const { cfg, posts, categories, selectedCategory } = opts;
  const chips = [
    `<a href="/archives" class="chip${!selectedCategory ? " active" : ""}">全部</a>`,
    ...categories.map(
      (c) =>
        `<a href="/archives?category=${encodeURIComponent(c.name)}" class="chip${selectedCategory === c.name ? " active" : ""}">${escapeHtml(c.name)} (${c.count})</a>`
    ),
  ].join("");

  const groups = new Map<string, Post[]>();
  for (const p of posts) {
    const year = (p.pubDate || "").slice(0, 4) || "未知年份";
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(p);
  }

  const listHtml = groups.size
    ? Array.from(groups.entries())
        .map(
          ([year, items]) => `<h2 class="archive-year">${escapeHtml(year)}</h2>
          ${items
            .map(
              (p) => `<a href="/post/${encodeURIComponent(p.slug)}" class="archive-item">
                <span style="font-weight:500;">${escapeHtml(p.title)}</span>
                <span class="archive-date">${escapeHtml(p.pubDate)}</span>
              </a>`
            )
            .join("")}`
        )
        .join("")
    : `<p style="color:var(--text-2);text-align:center;padding:24px 0;">暂无已发布文章</p>`;

  const body = `<div class="card"><div class="card-body">
    <h1 class="article-title" style="margin-bottom:8px;">归档 | Archives</h1>
    <p style="text-align:center;color:var(--text-2);margin:0 0 22px;font-size:14px;">共 ${posts.length} 篇文章</p>
    <div class="chip-row">${chips}</div>
    ${listHtml}
  </div></div>`;

  return renderLayout({ cfg, title: "归档", activeNav: "archives", body });
}

export function renderFriendsPage(cfg: SiteConfig, friends: Friend[]): string {
  const listHtml = friends.length
    ? `<div class="friends-grid">${friends
        .map(
          (f) => `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer" class="friend-card">
            <img class="friend-avatar" src="${escapeHtml(f.avatar || "/favicon.svg")}" alt="${escapeHtml(f.name)}" loading="lazy" />
            <div style="min-width:0;">
              <div class="friend-name">${escapeHtml(f.name)}</div>
              <div class="friend-desc">${escapeHtml(f.description || f.url)}</div>
            </div>
          </a>`
        )
        .join("")}</div>`
    : `<div class="card empty-card"><h2>暂无友链</h2><p>可在后台「友链」中添加友情链接。</p></div>`;

  const body = `<div class="card"><div class="card-body" style="padding:24px 28px;">
    <h1 class="article-title" style="margin-bottom:4px;">友链 | Friends</h1>
    <p style="text-align:center;color:var(--text-2);margin:0;font-size:14px;">有趣的灵魂与好朋友</p>
  </div></div>${listHtml}`;

  return renderLayout({ cfg, title: "友链", activeNav: "friends", body });
}

export function renderAboutPage(cfg: SiteConfig, page: PageContent): string {
  const { html } = renderMarkdown(page.content || "");
  const body = `<article class="card"><div class="card-body">
    <h1 class="article-title">${escapeHtml(page.title || "关于")}</h1>
    <div class="prose">${html || '<p style="text-align:center;color:var(--text-2);">暂无内容，可在后台「关于」中编辑。</p>'}</div>
  </div></article>`;

  return renderLayout({ cfg, title: page.title || "关于", activeNav: "about", body });
}

export function renderSearchPage(cfg: SiteConfig, query: string, results: Post[]): string {
  const resultHtml = !query.trim()
    ? `<p style="color:var(--text-2);text-align:center;padding:24px 0;">输入关键词搜索文章标题、分类或正文。</p>`
    : results.length
      ? results.map(renderPostCard).join("")
      : `<div class="card empty-card"><h2>没有找到相关文章</h2><p>换个关键词试试吧。</p></div>`;

  const body = `<div class="card"><div class="card-body" style="padding:24px 28px;">
    <h1 class="article-title" style="margin-bottom:18px;">搜索 | Search</h1>
    <form action="/search" method="get" class="search-box" style="margin-bottom:0;">
      <input class="search-input" type="search" name="q" value="${escapeHtml(query)}" placeholder="搜索文章标题、分类或正文…" autofocus />
      <button type="submit" class="search-btn">搜索</button>
    </form>
  </div></div>${resultHtml}`;

  return renderLayout({ cfg, title: query ? `搜索: ${query}` : "搜索", activeNav: "search", body });
}

export function renderNotFoundPage(cfg: SiteConfig): string {
  return renderLayout({
    cfg,
    title: "页面不存在",
    activeNav: "",
    body: `<div class="card empty-card"><h2>404 · 页面不存在</h2><p>你访问的文章或页面可能已被删除或设为草稿。</p><p style="margin-top:18px;"><a href="/" class="cat-badge">返回首页</a></p></div>`,
  });
}

export function renderRssXml(cfg: SiteConfig, posts: Post[], origin: string): string {
  const items = posts
    .slice(0, 30)
    .map(
      (p) => `    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${origin}/post/${encodeURIComponent(p.slug)}</link>
      <guid>${origin}/post/${encodeURIComponent(p.slug)}</guid>
      <pubDate>${new Date(p.pubDate || Date.now()).toUTCString()}</pubDate>
      <description><![CDATA[${p.description || stripExcerpt(p.content)}]]></description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title><![CDATA[${cfg.title}]]></title>
    <link>${origin}</link>
    <description><![CDATA[${cfg.description || cfg.bio}]]></description>
    <language>zh-cn</language>
${items}
  </channel>
</rss>`;
}
