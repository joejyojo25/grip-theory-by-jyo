import type { Language } from "../types";

export const LANGUAGE_STORAGE_KEY = "grip-theory-language";

export function isValidLanguage(value: unknown): value is Language {
  return value === "en" || value === "fr";
}

export function pickInitialLanguage({
  stored,
  navigatorLanguage,
}: {
  stored: string | null;
  navigatorLanguage: string;
}): Language {
  if (isValidLanguage(stored)) return stored;
  return navigatorLanguage.toLowerCase().startsWith("fr") ? "fr" : "en";
}
