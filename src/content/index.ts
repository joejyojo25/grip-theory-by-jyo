import type { Language } from "../types";
import type { SiteCopy } from "./en";
import { en, posts as enPosts } from "./en";
import { fr, posts as frPosts } from "./fr";

export const content: Record<Language, SiteCopy> = { en, fr };

export const postsByLanguage: Record<Language, import("../types").Post[]> = {
  en: enPosts,
  fr: frPosts,
};

export { en, fr, enPosts, frPosts };
