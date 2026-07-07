import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { StoreSettings, LocalizedText } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Currency formatting is driven by settings — never hardcoded. */
export function formatMoney(amount: number, store: StoreSettings, locale: "ar" | "en") {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: store.currency,
    currencyDisplay: store.currencyDisplay === "code" ? "code" : "symbol",
  }).format(amount);
}

/** Pick a localized string with graceful fallback between locales. */
export function t(text: LocalizedText | undefined, locale: "ar" | "en"): string {
  if (!text) return "";
  return text[locale] || text[locale === "ar" ? "en" : "ar"] || "";
}

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
