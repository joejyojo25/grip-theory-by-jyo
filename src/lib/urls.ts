import type { Language } from "../types";

export const SITE_BASE = "https://joejyojo25.github.io/grip-theory-by-jyo";

export function homeUrl(lang: Language): string {
  return `${SITE_BASE}/${lang}`;
}

export function postUrl(lang: Language, slug: string): string {
  return `${SITE_BASE}/${lang}/post/${slug}`;
}

export function ogImageUrl(): string {
  return `${SITE_BASE}/og.png`;
}
