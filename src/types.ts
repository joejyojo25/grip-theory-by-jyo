export type Language = "en" | "fr";
export type Category = "places" | "practice" | "gear";
export type FilterKey = "all" | Category;

export type PostBlock =
  | { kind: "toc" }
  | { kind: "heading"; id: string; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "image"; src: string; alt: string; caption?: string; ratio?: string }
  | { kind: "video"; url: string; title: string }
  | { kind: "quote"; text: string; author?: string }
  | { kind: "info"; title?: string; text: string }
  | { kind: "list"; title?: string; items: string[] }
  | { kind: "faq"; items: Array<{ q: string; a: string }> };

export interface FaqItem {
  q: string;
  a: string;
}

export interface RelatedPost {
  title: string;
  slug: string;
}

export interface Post {
  slug: string;
  category: Category;
  tag: string;
  title: string;
  excerpt: string;
  time: string;
  image: string;
  alt: string;
  date: string;
  author?: string;
  authorNote?: string;
  hero?: string;
  blocks: PostBlock[];
  faq?: FaqItem[];
  related?: RelatedPost[];
  markdown?: string;
}
