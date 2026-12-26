export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "globe" | "rss" | "bilibili" | "mail" | string;
}

export interface SiteConfig {
  title: string;
  subTitle: string;
  description: string;
  authorName: string;
  avatarUrl: string;
  avatarEmoji: string;
  bio: string;
  startYear: number;
  indexPage: string;
  socialLinks: SocialLink[];
  particlesEnabled: boolean;
  accentColor: string;
  wallpaperUrl: string;
  wallpaperOpacity: number;
  wallpaperBlur: number;
  updatedAt?: string;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  coverImage: string;
  content: string;
  pubDate: string;
  updatedAt: string;
  pinTop: number;
  isDraft: boolean;
}

export interface Friend {
  id: number;
  name: string;
  url: string;
  avatar: string;
  description: string;
  sortOrder: number;
}

export interface PageContent {
  slug: string;
  title: string;
  content: string;
  updatedAt?: string;
}

export interface TocItem {
  depth: number;
  id: string;
  text: string;
}
