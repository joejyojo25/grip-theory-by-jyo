import type { Language } from "../types";
import type { SiteCopy } from "./en";
import { en } from "./en";
import { fr } from "./fr";
import { loadPostsByLanguage } from "./loadPosts";

export const content: Record<Language, SiteCopy> = { en, fr };

export const postsByLanguage = loadPostsByLanguage();

export { en, fr };
