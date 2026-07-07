export interface LocalizedText { ar: string; en: string; }

export interface ProductVariant {
  id: string;
  sku: string;
  /** e.g. { size: "XL", color: "Black" } */
  options: Record<string, string>;
  price: number;
  compareAtPrice?: number;
  stock: number;
  imageUrl?: string;
}

export interface Product {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  type: "physical" | "digital";
  status: "active" | "draft" | "archived";
  categoryIds: string[];
  brandId?: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stock: number;
  trackStock: boolean;
  images: string[];
  videoUrl?: string;
  /** Attribute name -> possible values, drives variant matrix */
  attributes: Record<string, string[]>;
  variants: ProductVariant[];
  relatedIds: string[];
  upsellIds: string[];
  crossSellIds: string[];
  featured: boolean;
  flashSale?: { endsAt: number; price: number };
  /** For digital products: Storage path delivered after payment */
  digitalFilePath?: string;
  seo?: { title?: LocalizedText; description?: LocalizedText };
  ratingAvg: number;
  ratingCount: number;
  soldCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  parentId: string | null;
  imageUrl?: string;
  order: number;
  visible: boolean;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  logoUrl?: string;
  visible: boolean;
}
