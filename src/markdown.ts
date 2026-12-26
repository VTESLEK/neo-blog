import { marked, Renderer } from "marked";
import type { TocItem } from "./types";

export function escapeHtml(str: string): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function countWords(md: string): number {
  const stripped = String(md ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-|]/g, " ")
    .trim();
  if (!stripped) return 0;
  const cjk = (stripped.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const words = (stripped.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
  return cjk + words;
}

export function estimateMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / 300));
}

export function stripExcerpt(md: string, maxLen = 110): string {
  const clean = String(md ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen).trim() + "…";
}

function slugifyHeading(text: string, used: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s+/g, "-") || "section";
  const count = used.get(base) ?? 0;
  used.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

export function renderMarkdown(raw: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const renderer = new Renderer();

  renderer.heading = ({ tokens, depth }) => {
    const htmlText = renderer.parser.parseInline(tokens);
    const plain = htmlText.replace(/<[^>]+>/g, "").trim();
    const id = slugifyHeading(plain, used);
    if (depth >= 2 && depth <= 3) {
      toc.push({ depth, id, text: plain });
    }
    return `<h${depth} id="${escapeHtml(id)}"><a class="heading-anchor" href="#${escapeHtml(id)}" aria-hidden="true">#</a>${htmlText}</h${depth}>\n`;
  };

  renderer.code = ({ text, lang }) => {
    const language = (lang || "").trim().split(/\s+/)[0] || "text";
    return `<div class="code-block"><div class="code-bar"><span>${escapeHtml(language)}</span><button type="button" class="copy-btn" data-copy-code>复制</button></div><pre><code class="language-${escapeHtml(language)}">${escapeHtml(text)}</code></pre></div>\n`;
  };

  renderer.link = ({ href, title, tokens }) => {
    const label = renderer.parser.parseInline(tokens);
    const safeHref = /^(https?:|mailto:|\/|#)/i.test(href || "") ? href : "#";
    const isExt = /^https?:\/\//i.test(safeHref);
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
    const extAttr = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeHtml(safeHref)}"${titleAttr}${extAttr}>${label}</a>`;
  };

  const html = marked.parse(String(raw ?? ""), {
    renderer,
    gfm: true,
    breaks: false,
    async: false,
  }) as string;

  return { html, toc };
}
