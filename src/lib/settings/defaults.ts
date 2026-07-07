import type { SiteSettings } from "@/types";

/**
 * FALLBACK ONLY.
 * These defaults exist so the template boots on an empty Firebase project
 * (and so `npm run seed` has something to write). They are intentionally
 * generic — "Your Store", neutral gray palette — so nothing business-specific
 * ever lives in code. Real values are edited from the Admin Dashboard.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  store: {
    name: { ar: "متجرك", en: "Your Store" },
    tagline: { ar: "أهلاً بك في متجرك الجديد", en: "Welcome to your new store" },
    logoUrl: "",
    faviconUrl: "",
    email: "store@example.com",
    phone: "",
    whatsapp: "",
    address: { ar: "", en: "" },
    social: {},
    currency: "EGP",
    currencyDisplay: "symbol",
    defaultLocale: "ar",
    enabledLocales: ["ar", "en"],
    maintenanceMode: false,
    comingSoonMode: false,
    announcementBar: {
      enabled: false,
      text: { ar: "", en: "" },
      dismissible: true,
    },
  },
  theme: {
    colors: {
      primary: "222 47% 11%",
      primaryForeground: "0 0% 100%",
      secondary: "220 14% 96%",
      secondaryForeground: "222 47% 11%",
      accent: "222 89% 55%",
      background: "0 0% 100%",
      foreground: "224 20% 10%",
      muted: "220 14% 96%",
      mutedForeground: "220 9% 46%",
      card: "0 0% 100%",
      border: "220 13% 91%",
      destructive: "0 72% 51%",
      success: "142 71% 45%",
    },
    darkColors: {
      primary: "0 0% 98%",
      primaryForeground: "224 20% 10%",
      secondary: "222 20% 14%",
      secondaryForeground: "0 0% 98%",
      accent: "217 91% 60%",
      background: "224 24% 7%",
      foreground: "0 0% 96%",
      muted: "222 20% 14%",
      mutedForeground: "220 9% 60%",
      card: "224 22% 9%",
      border: "222 16% 18%",
      destructive: "0 72% 55%",
      success: "142 71% 45%",
    },
    fonts: { arabic: "Cairo", latin: "Inter" },
    radius: "md",
    defaultMode: "system",
  },
  seo: {
    title: { ar: "متجرك", en: "Your Store" },
    description: { ar: "", en: "" },
    keywords: [],
    ogImageUrl: "",
    canonicalBase: "",
    robots: { index: true, follow: true },
    structuredData: { organizationType: "OnlineStore" },
  },
  commerce: {
    taxRate: 0,
    taxIncludedInPrices: true,
    minOrderTotal: 0,
    guestCheckout: true,
    reviewsRequireApproval: true,
    lowStockThreshold: 5,
  },
  payments: {
    enabled: ["cod"],
    cod: { extraFee: 0, label: { ar: "الدفع عند الاستلام", en: "Cash on delivery" } },
    bankTransfer: { instructions: { ar: "", en: "" }, accounts: [] },
  },
  shipping: {
    zones: [
      {
        id: "default",
        name: { ar: "كل المناطق", en: "All regions" },
        regions: ["*"],
        methods: [
          {
            id: "flat",
            type: "flat_rate",
            label: { ar: "شحن عادي", en: "Standard shipping" },
            price: 0,
            enabled: true,
          },
        ],
      },
    ],
  },
};
