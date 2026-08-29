import type { Category, Language, Post } from "../types";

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
}

function parseFrontmatter(source: string): { data: Partial<Frontmatter>; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) return { data: {}, content: source.trim() };
  const [, raw, content] = match;
  const data: Partial<Frontmatter> = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    (data as Record<string, string>)[key] = value;
  }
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
