import en, { type Dictionary } from "@/content/dictionaries/en";

export type Locale = "en";
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en };

/** Single entry point for copy. Add locales to the map above when needed. */
export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}
