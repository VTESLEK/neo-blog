export const BLOG_CSS = `
:root {
  color-scheme: light;
  --bg: #f6f4fa;
  --surface: #ffffff;
  --surface-hover: #f1edf7;
  --text: #1c1b1f;
  --text-2: #52505c;
  --text-3: #7d7988;
  --border: rgba(28, 27, 31, 0.06);
  --border-strong: rgba(28, 27, 31, 0.14);
  --accent: #4c8c4a;
  --link: #1f5f99;
  --badge-bg: #6ab56b;
  --badge-hover: #58a159;
  --shadow: 0 4px 20px rgba(32, 24, 48, 0.05);
  --shadow-hover: 0 10px 28px rgba(32, 24, 48, 0.085);
  --code-bg: #f0edf6;
  --shell-w: 1160px;
}

html[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0e0e14;
  --surface: #181822;
  --surface-hover: #232332;
  --text: #f3f2f7;
  --text-2: #b8b5c6;
  --text-3: #8c889c;
  --border: rgba(255, 255, 255, 0.07);
  --border-strong: rgba(255, 255, 255, 0.16);
  --accent: #68b86a;
  --link: #6ab4f0;
  --badge-bg: #4f9451;
  --badge-hover: #5ea860;
  --shadow: 0 6px 24px rgba(0, 0, 0, 0.36);
  --shadow-hover: 0 12px 32px rgba(0, 0, 0, 0.48);
  --code-bg: rgba(255, 255, 255, 0.1);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }

/* Wallpaper & Particles */
#neo-wallpaper {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
#neo-particles {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  pointer-events: none;
  opacity: 0.72;
}
html[data-theme="dark"] #neo-particles { opacity: 0.36; }

/* Mobile Header */
.mobile-header {
  display: none;
  position: sticky;
  top: 0;
  z-index: 40;
  height: 58px;
  padding: 0 16px;
  align-items: center;
  justify-content: space-between;
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.mobile-brand { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 10px; }
.mobile-brand img { width: 32px; height: 32px; border-radius: 999px; object-fit: cover; }
.mobile-actions { display: flex; align-items: center; gap: 6px; }
.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: none;
  background: transparent;
  color: var(--text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.icon-btn:hover { background: var(--surface-hover); }

/* Mobile Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(0,0,0,0.45);
  display: none;
}
.drawer-backdrop.open { display: block; }
.drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 270px;
  max-width: 82vw;
  background: var(--surface);
  z-index: 95;
  padding: 24px 20px;
  transform: translateX(-100%);
  transition: transform 260ms cubic-bezier(0.32, 0.72, 0, 1);
  display: flex;
  flex-direction: column;
  box-shadow: 0 12px 40px rgba(0,0,0,0.22);
}
.drawer.open { transform: translateX(0); }

/* Shell */
.shell {
  max-width: var(--shell-w);
  margin: 0 auto;
  padding: 40px 32px 32px;
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

/* Sidebar */
.sidebar {
  width: 248px;
  flex-shrink: 0;
  position: sticky;
  top: 36px;
  min-height: calc(100vh - 76px);
  display: flex;
  flex-direction: column;
  user-select: none;
}
.avatar-wrap {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
  align-self: flex-start;
}
.avatar-ring {
  width: 128px;
  height: 128px;
  border-radius: 999px;
  overflow: hidden;
  border: 4px solid var(--surface);
  box-shadow: 0 8px 24px rgba(0,0,0,0.09);
  background: var(--surface-hover);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 240ms ease;
}
.avatar-wrap:hover .avatar-ring { transform: scale(1.03); }
.avatar-ring img { width: 100%; height: 100%; object-fit: cover; }
.avatar-initial { font-size: 44px; font-weight: 700; color: var(--text-2); }
.avatar-emoji {
  position: absolute;
  right: 5px;
  bottom: 5px;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--surface);
  box-shadow: 0 2px 8px rgba(0,0,0,0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  line-height: 1;
}
.author-name {
  margin: 0 0 8px;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.author-name a:hover { color: var(--link); }
.author-bio {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--text-2);
  max-width: 230px;
  white-space: pre-line;
}
.social-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}
.social-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-2);
  transition: all 180ms ease;
}
.social-icon:hover {
  color: var(--text);
  background: var(--surface);
  box-shadow: var(--shadow);
  transform: translateY(-1px);
}
.side-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 10px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-2);
  background: transparent;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
  transition: color 160ms ease, background-color 160ms ease;
}
.nav-link svg { width: 19px; height: 19px; flex-shrink: 0; opacity: 0.78; }
.nav-link:hover { color: var(--text); background: color-mix(in srgb, var(--surface) 75%, transparent); }
.nav-link.active { color: var(--text); font-weight: 700; }
.nav-link.active svg { opacity: 1; }

.sidebar-bottom {
  margin-top: auto;
  padding-top: 28px;
}
.theme-track {
  width: 30px;
  height: 17px;
  border-radius: 999px;
  border: 1.5px solid var(--text-2);
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  transition: border-color 200ms ease, background-color 200ms ease;
}
.theme-thumb {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: var(--text-2);
  transform: translateX(3px);
  transition: transform 220ms cubic-bezier(0.34, 1.4, 0.64, 1), background-color 200ms ease;
}
html[data-theme="dark"] .theme-track { border-color: var(--link); background: color-mix(in srgb, var(--link) 20%, transparent); }
html[data-theme="dark"] .theme-thumb { background: var(--link); transform: translateX(15px); }

/* Main Column */
.main-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 76px);
}

/* Cards */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  overflow: hidden;
  margin-bottom: 24px;
  transition: transform 240ms cubic-bezier(0.22,1,0.36,1), box-shadow 240ms cubic-bezier(0.22,1,0.36,1);
}
.post-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.post-cover {
  display: block;
  width: 100%;
  height: 240px;
  overflow: hidden;
}
.post-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.22,1,0.36,1);
}
.post-card:hover .post-cover img { transform: scale(1.03); }
.card-body { padding: 30px 36px; }
.post-title {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  line-height: 1.4;
}
.post-title a:hover { color: var(--link); }
.pin-icon { color: var(--link); margin-right: 4px; font-size: 18px; }
.post-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px 0;
  font-size: 13px;
  color: var(--text-2);
  margin-bottom: 18px;
}
.meta-item { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
.meta-item svg { width: 14px; height: 14px; opacity: 0.72; }
.meta-sep { margin: 0 12px; opacity: 0.3; }
.post-excerpt {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.78;
  color: var(--text-2);
}
.cat-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  border-radius: 6px;
  background: var(--badge-bg);
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.25;
  transition: background-color 160ms ease, transform 160ms ease;
}
.cat-badge:hover { background: var(--badge-hover); transform: translateY(-1px); }

/* Filter Banner */
.filter-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  margin-bottom: 20px;
  font-size: 14px;
}
.filter-clear { color: var(--link); font-weight: 600; }

/* Pagination */
.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 8px 0 24px;
}
.pager a, .pager span {
  min-width: 38px;
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-2);
  box-shadow: var(--shadow);
  transition: all 160ms ease;
}
.pager a:hover { color: var(--text); border-color: var(--border-strong); }
.pager .current { background: var(--badge-bg); color: #fff; border-color: transparent; font-weight: 700; }

/* Article Detail */
.article-cover { width: 100%; max-height: 380px; object-fit: cover; }
.article-title { margin: 0 0 14px; font-size: 28px; font-weight: 700; text-align: center; line-height: 1.35; }
.prose { font-size: 16px; line-height: 1.85; color: var(--text); word-break: break-word; }
.prose h1, .prose h2, .prose h3, .prose h4 { margin: 1.6em 0 0.7em; line-height: 1.35; font-weight: 700; scroll-margin-top: 28px; position: relative; }
.prose h2 { font-size: 22px; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
.prose h3 { font-size: 18px; }
.heading-anchor { color: var(--link); opacity: 0; margin-right: 6px; font-weight: 400; text-decoration: none; transition: opacity 150ms ease; }
.prose h2:hover .heading-anchor, .prose h3:hover .heading-anchor { opacity: 0.75; }
.prose p { margin: 0.9em 0; }
.prose a { color: var(--link); text-decoration: underline; text-underline-offset: 3px; }
.prose blockquote {
  margin: 1.2em 0;
  padding: 10px 18px;
  border-left: 4px solid var(--badge-bg);
  background: var(--surface-hover);
  border-radius: 0 10px 10px 0;
  color: var(--text-2);
}
.prose blockquote p { margin: 0.4em 0; }
.prose img { border-radius: 12px; margin: 1.2em auto; }
.prose code {
  font-family: "JetBrains Mono", Consolas, Monaco, monospace;
  font-size: 0.88em;
  background: var(--code-bg);
  padding: 2px 6px;
  border-radius: 5px;
}
.code-block {
  margin: 1.2em 0;
  border-radius: 12px;
  overflow: hidden;
  background: #1e1e2e;
  color: #cdd6f4;
}
.code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 14px;
  font-size: 12px;
  color: #9399b2;
  background: rgba(255,255,255,0.05);
}
.copy-btn {
  border: none;
  background: rgba(255,255,255,0.09);
  color: #cdd6f4;
  border-radius: 6px;
  padding: 3px 9px;
  font-size: 11px;
  cursor: pointer;
}
.copy-btn:hover { background: rgba(255,255,255,0.18); }
.code-block pre { margin: 0; padding: 14px 16px; overflow-x: auto; font-size: 13.5px; line-height: 1.65; }
.code-block pre code { background: transparent; padding: 0; color: inherit; }
.prose table { width: 100%; border-collapse: collapse; margin: 1.2em 0; font-size: 14.5px; }
.prose th, .prose td { padding: 9px 12px; border: 1px solid var(--border-strong); text-align: left; }
.prose th { background: var(--surface-hover); }
.prose ul, .prose ol { padding-left: 1.5em; }
.prose hr { border: none; border-top: 1px solid var(--border-strong); margin: 2em 0; }

/* Post Prev / Next */
.post-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}
.post-nav a {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px 20px;
  box-shadow: var(--shadow);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.post-nav a:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.post-nav-label { font-size: 12px; color: var(--text-3); margin-bottom: 4px; }
.post-nav-title { font-size: 15px; font-weight: 600; }

/* Floating TOC (strictly outside 1160px shell so it NEVER overlaps!) */
.toc-aside {
  display: none;
  position: fixed;
  top: 40px;
  left: calc(50vw + var(--shell-w) / 2 + 24px);
  width: calc(50vw - var(--shell-w) / 2 - 44px);
  max-width: 240px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  font-size: 13px;
}
@media (min-width: 1440px) {
  .toc-aside { display: block; }
}
.toc-title { font-size: 13px; font-weight: 700; color: var(--text); margin: 0 0 10px; letter-spacing: 0.04em; }
.toc-list { list-style: none; margin: 0; padding: 0; border-left: 2px solid var(--border-strong); }
.toc-list li a {
  display: block;
  padding: 5px 0 5px 12px;
  color: var(--text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 160ms ease, border-color 160ms ease;
  margin-left: -2px;
  border-left: 2px solid transparent;
}
.toc-list li.d3 a { padding-left: 24px; }
.toc-list li a:hover, .toc-list li a.active { color: var(--text); border-left-color: var(--badge-bg); font-weight: 600; }

/* Archives */
.archive-year { font-size: 24px; font-weight: 700; margin: 24px 0 12px; }
.archive-year:first-child { margin-top: 0; }
.archive-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  transition: background-color 150ms ease;
}
.archive-item:hover { background: var(--surface-hover); }
.archive-date { font-size: 13px; color: var(--text-3); white-space: nowrap; font-variant-numeric: tabular-nums; }
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.chip {
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 13px;
  background: var(--surface-hover);
  color: var(--text-2);
  transition: all 150ms ease;
}
.chip:hover { color: var(--text); }
.chip.active { background: var(--badge-bg); color: #fff; font-weight: 600; }

/* Friends */
.friends-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
.friend-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.friend-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
.friend-avatar { width: 52px; height: 52px; border-radius: 999px; object-fit: cover; flex-shrink: 0; background: var(--surface-hover); }
.friend-name { font-size: 16px; font-weight: 700; margin-bottom: 2px; }
.friend-desc { font-size: 13px; color: var(--text-2); }

/* Search Modal & Page */
.search-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.search-input {
  flex: 1;
  padding: 12px 18px;
  border-radius: 12px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--text);
  font-size: 15px;
  outline: none;
  font-family: inherit;
}
.search-input:focus { border-color: var(--badge-bg); }
.search-btn {
  padding: 0 22px;
  border-radius: 12px;
  border: none;
  background: var(--badge-bg);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}
.search-modal-bg {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(0,0,0,0.45);
  display: none;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 0;
}
.search-modal-bg.open { display: flex; }
.search-modal {
  width: 100%;
  max-width: 560px;
  background: var(--surface);
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.28);
}

/* Empty state */
.empty-card {
  text-align: center;
  padding: 56px 28px;
  color: var(--text-2);
}
.empty-card h2 { margin: 0 0 8px; color: var(--text); font-size: 20px; }

/* Footer */
.footer {
  margin-top: auto;
  padding: 18px 4px 12px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  color: var(--text-3);
}
.footer a:hover { color: var(--link); }

/* Responsive */
@media (max-width: 820px) {
  .mobile-header { display: flex; }
  .shell { flex-direction: column; padding: 18px 14px 28px; gap: 18px; }
  .sidebar { display: none; }
  .card-body { padding: 22px 20px; }
  .post-cover { height: 190px; }
  .post-title { font-size: 19px; }
  .article-title { font-size: 23px; }
  .post-nav { grid-template-columns: 1fr; }
}
`;
