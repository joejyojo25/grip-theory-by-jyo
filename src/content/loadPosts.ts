import { parseBlocks } from "./parseBlocks";
import type { Category, FaqItem, Language, Post, RelatedPost } from "../types";

interface Frontmatter {
  slug: string;
  category: string;
  tag: string;
  title: string;
  time: string;
  date: string;
  excerpt: string;
  image: string;
  alt: string;
  hero?: string;
  author?: string;
  authorNote?: string;
  related?: RelatedPost[];
  faq?: FaqItem[];
}

function stripQuotes(value: string): string {
  return value
    .replace(/^"(.*)"$/s, "$1")
    .replace(/^'(.*)'$/s, "$1")
    .trim();
}

function parseFrontmatter(
  source: string,
): { data: Frontmatter; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) {
    return {
      data: { slug: "", category: "", tag: "", title: "", time: "", date: "", excerpt: "", image: "", alt: "" },
      content: source.trim(),
    };
  }
  const [, raw, content] = match;

  const data: Frontmatter = {
    slug: "",
    category: "",
    tag: "",
    title: "",
    time: "",
    date: "",
    excerpt: "",
    image: "",
    alt: "",
  };
  const related: RelatedPost[] = [];
  const faq: FaqItem[] = [];
  let collector: "related" | "faq" | null = null;

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Top-level structured keys begin their own collection block.
    if (/^related:/.test(trimmed)) {
      collector = "related";
      continue;
    }
    if (/^faq:/.test(trimmed)) {
      collector = "faq";
      continue;
    }

    if (collector === "related") {
      const m = /^-\s*(.+?)\s*\|>\s*(.+)$/.exec(trimmed);
      if (m) related.push({ title: stripQuotes(m[1]), slug: stripQuotes(m[2]) });
      continue;
    }

    if (collector === "faq") {
      const qMatch = /^[-*]?\s*Q:\s*(.+)$/.exec(trimmed);
      const aMatch = /^[-*]?\s*A:\s*(.+)$/.exec(trimmed);
      if (qMatch) {
        faq.push({ q: stripQuotes(qMatch[1]), a: "" });
      } else if (aMatch && faq.length > 0) {
        faq[faq.length - 1].a = stripQuotes(aMatch[1]);
      }
      continue;
    }

    if (/^[a-zA-Z]+:/.test(trimmed)) {
      const idx = line.indexOf(":");
      const key = line.slice(0, idx).trim();
      let value = line.slice(idx + 1).trim();
      value = stripQuotes(value);
      (data as unknown as Record<string, string>)[key] = value;
    }
  }

  if (related.length) data.related = related;
  if (faq.length) data.faq = faq;
  return { data, content: content.trim() };
}

const modules = import.meta.glob("./posts/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function languageFromPath(path: string): Language {
  return path.includes("/posts/fr/") ? "fr" : "en";
}

function toPost(path: string, source: string): Post {
  const { data, content } = parseFrontmatter(source);
  const category: Category = ["places", "practice", "gear"].includes(data.category ?? "")
    ? (data.category as Category)
    : "places";
  return {
    slug: data.slug ?? "",
    category,
    tag: data.tag ?? "",
    title: data.title ?? "",
    excerpt: data.excerpt ?? "",
    time: data.time ?? "",
    image: data.image ?? "",
    alt: data.alt ?? "",
    date: data.date ?? "",
    hero: data.hero,
    author: data.author,
    authorNote: data.authorNote,
    related: data.related,
    faq: data.faq,
    blocks: parseBlocks(content),
    markdown: content,
  };
}

export function loadPostsByLanguage(): Record<Language, Post[]> {
  const byLanguage: Record<Language, Post[]> = { en: [], fr: [] };
  for (const [path, source] of Object.entries(modules)) {
    byLanguage[languageFromPath(path)].push(toPost(path, source));
  }
  const sortPosts = (list: Post[]) =>
    [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
  byLanguage.en = sortPosts(byLanguage.en);
  byLanguage.fr = sortPosts(byLanguage.fr);
  return byLanguage;
}
