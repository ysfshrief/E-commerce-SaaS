import en from "./dictionaries/en.json";
import ar from "./dictionaries/ar.json";

export type Locale = "ar" | "en";
export const dictionaries = { en, ar } as const;
export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
