/**
 * HOMEPAGE BUILDER
 * The homepage is an ordered array of section documents in Firestore:
 *   pages/home/sections/{sectionId}
 * The storefront renders them through the section registry.
 * Adding a new section type = add a component + register it. Nothing else.
 */

export type SectionType =
  | "hero_slider"
  | "categories"
  | "featured_products"
  | "best_sellers"
  | "flash_sale"
  | "latest_products"
  | "brands"
  | "testimonials"
  | "statistics"
  | "faq"
  | "banner"
  | "newsletter"
  | "instagram_feed"
  | "blog"
  | "rich_text";

export interface SectionBase {
  id: string;
  type: SectionType;
  order: number;
  visible: boolean;
  /** Free-form per-section settings edited from the dashboard */
  props: Record<string, unknown>;
  updatedAt: number;
}

/* ---- Typed props for the core sections ---- */

export interface HeroSlide {
  imageUrl: string;
  imageUrlMobile?: string;
  heading: { ar: string; en: string };
  subheading: { ar: string; en: string };
  cta?: { label: { ar: string; en: string }; href: string };
  overlay: number; // 0..1
}

export interface HeroSliderProps { slides: HeroSlide[]; autoplayMs: number; }

export interface ProductGridProps {
  heading: { ar: string; en: string };
  /** "featured" | "best_sellers" | "latest" | "flash_sale" or a category id */
  source: string;
  limit: number;
  columns: 2 | 3 | 4 | 5;
}

export interface BannerProps {
  imageUrl: string;
  href?: string;
  heading?: { ar: string; en: string };
  fullWidth: boolean;
}

export interface NewsletterProps {
  heading: { ar: string; en: string };
  subheading: { ar: string; en: string };
}
