/**
 * SETTINGS = the single source of truth for everything business-specific.
 * Stored in Firestore at: settings/{docId}
 * The code NEVER hardcodes a store name, color, currency or contact info.
 */

export interface StoreSettings {
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  logoUrl: string;
  logoDarkUrl?: string;
  faviconUrl: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: { ar: string; en: string };
  social: Partial<Record<
    "facebook" | "instagram" | "twitter" | "tiktok" | "youtube" | "linkedin",
    string
  >>;
  /** ISO 4217, e.g. "EGP", "USD", "SAR" */
  currency: string;
  /** Where the currency symbol renders relative to the amount */
  currencyDisplay: "symbol" | "code";
  defaultLocale: "ar" | "en";
  enabledLocales: Array<"ar" | "en">;
  maintenanceMode: boolean;
  comingSoonMode: boolean;
  announcementBar: {
    enabled: boolean;
    text: { ar: string; en: string };
    link?: string;
    dismissible: boolean;
  };
}

export interface ThemeSettings {
  /** All colors are HSL triplets ("222 47% 11%") injected as CSS variables at runtime */
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    card: string;
    border: string;
    destructive: string;
    success: string;
  };
  darkColors: ThemeSettings["colors"];
  fonts: {
    /** Google Fonts family name used for AR text, e.g. "Cairo" */
    arabic: string;
    /** Google Fonts family name used for EN text, e.g. "Inter" */
    latin: string;
    /** Optional display face for headings */
    heading?: string;
  };
  radius: "none" | "sm" | "md" | "lg" | "full";
  defaultMode: "light" | "dark" | "system";
}

export interface SeoSettings {
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  keywords: string[];
  ogImageUrl: string;
  canonicalBase: string;
  robots: { index: boolean; follow: boolean };
  structuredData: {
    organizationType: "Organization" | "LocalBusiness" | "OnlineStore";
  };
}

export interface CommerceSettings {
  taxRate: number;              // 0.14 = 14%
  taxIncludedInPrices: boolean;
  minOrderTotal: number;
  guestCheckout: boolean;
  reviewsRequireApproval: boolean;
  lowStockThreshold: number;
}

export interface PaymentSettings {
  /** Which providers are switched ON from the dashboard */
  enabled: Array<"cod" | "bank_transfer" | "stripe" | "paypal">;
  cod: { extraFee: number; label: { ar: string; en: string } };
  bankTransfer: {
    instructions: { ar: string; en: string };
    accounts: Array<{ bankName: string; accountName: string; iban: string }>;
  };
}

export interface ShippingZone {
  id: string;
  name: { ar: string; en: string };
  /** Country codes or region names covered by this zone */
  regions: string[];
  methods: ShippingMethod[];
}

export interface ShippingMethod {
  id: string;
  type: "flat_rate" | "free" | "pickup";
  label: { ar: string; en: string };
  price: number;
  /** Free shipping above this order total (0 = always) */
  freeAbove?: number;
  etaDays?: { min: number; max: number };
  enabled: boolean;
}

export interface ShippingSettings {
  zones: ShippingZone[];
}

/** The full settings bundle the app runs on */
export interface SiteSettings {
  store: StoreSettings;
  theme: ThemeSettings;
  seo: SeoSettings;
  commerce: CommerceSettings;
  payments: PaymentSettings;
  shipping: ShippingSettings;
}

export type SettingsDocId = keyof SiteSettings;
