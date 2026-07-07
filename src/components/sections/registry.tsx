import type { ComponentType } from "react";
import type { SectionType } from "@/types";
import type { Locale } from "@/lib/i18n";
import { HeroSlider } from "./HeroSlider";
import { ProductGrid } from "./ProductGrid";
import { Banner } from "./Banner";
import { Newsletter } from "./Newsletter";

export interface SectionComponentProps {
  props: Record<string, unknown>;
  locale: Locale;
}

interface RegistryEntry {
  component: ComponentType<SectionComponentProps>;
  /** Shown in the dashboard's "Add section" picker */
  label: { ar: string; en: string };
  defaultProps: Record<string, unknown>;
}

/**
 * HOMEPAGE BUILDER REGISTRY
 * One map drives both the storefront renderer AND the admin builder UI.
 * Adding a section type = create the component + one entry here.
 */
export const SECTION_REGISTRY: Partial<Record<SectionType, RegistryEntry>> = {
  hero_slider: {
    component: HeroSlider,
    label: { ar: "سلايدر رئيسي", en: "Hero slider" },
    defaultProps: { slides: [], autoplayMs: 6000 },
  },
  featured_products: {
    component: ProductGrid,
    label: { ar: "منتجات مميزة", en: "Featured products" },
    defaultProps: { heading: { ar: "منتجات مميزة", en: "Featured" }, source: "featured", limit: 8, columns: 4 },
  },
  best_sellers: {
    component: ProductGrid,
    label: { ar: "الأكثر مبيعاً", en: "Best sellers" },
    defaultProps: { heading: { ar: "الأكثر مبيعاً", en: "Best sellers" }, source: "best_sellers", limit: 8, columns: 4 },
  },
  latest_products: {
    component: ProductGrid,
    label: { ar: "وصل حديثاً", en: "Latest products" },
    defaultProps: { heading: { ar: "وصل حديثاً", en: "New arrivals" }, source: "latest", limit: 8, columns: 4 },
  },
  banner: {
    component: Banner,
    label: { ar: "بانر إعلاني", en: "Banner" },
    defaultProps: { imageUrl: "", fullWidth: false },
  },
  newsletter: {
    component: Newsletter,
    label: { ar: "النشرة البريدية", en: "Newsletter" },
    defaultProps: {
      heading: { ar: "اشترك في النشرة", en: "Join our newsletter" },
      subheading: { ar: "كن أول من يعرف عن العروض", en: "Be first to hear about offers" },
    },
  },
};
