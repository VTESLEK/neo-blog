-- neo-blog D1 Schema (compatible with existing momo-blog-db)

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  title TEXT NOT NULL DEFAULT 'My Blog',
  sub_title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '个人生活与学习笔记',
  author_name TEXT NOT NULL DEFAULT '博主',
  avatar_url TEXT NOT NULL DEFAULT '',
  avatar_emoji TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '欢迎来到我的博客',
  start_year INTEGER NOT NULL DEFAULT 2026,
  index_page TEXT NOT NULL DEFAULT '',
  social_links_json TEXT NOT NULL DEFAULT '[]',
  particles_enabled INTEGER NOT NULL DEFAULT 1,
  accent_color TEXT NOT NULL DEFAULT '#6750A4',
  wallpaper_url TEXT NOT NULL DEFAULT '',
  wallpaper_opacity INTEGER NOT NULL DEFAULT 35,
  wallpaper_blur INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO site_settings (id) VALUES (1);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '未分类',
  cover_image TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  pub_date TEXT NOT NULL DEFAULT (date('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  pin_top INTEGER NOT NULL DEFAULT 0,
  is_draft INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS friends (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pages (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO pages (slug, title, content) VALUES (
  'about',
  '关于',
  '# 关于我\n\n欢迎来到我的博客！你可以在后台管理面板中随时编辑这段内容。'
);
