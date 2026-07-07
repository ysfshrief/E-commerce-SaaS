import Image from "next/image";
import Link from "next/link";
import { adminDb } from "@/lib/firebase/admin";
import { getSettings } from "@/lib/settings/get-settings";
import type { Product, ProductGridProps } from "@/types";
import type { SectionComponentProps } from "./registry";
import { t, formatMoney, cn } from "@/lib/utils";

async function fetchProducts(source: string, limit: number): Promise<Product[]> {
  let q = adminDb.collection("products").where("status", "==", "active");
  switch (source) {
    case "featured":     q = q.where("featured", "==", true); break;
    case "best_sellers": q = q.orderBy("soldCount", "desc"); break;
    case "latest":       q = q.orderBy("createdAt", "desc"); break;
    case "flash_sale":   q = q.where("flashSale.endsAt", ">", Date.now()); break;
    default:             q = q.where("categoryIds", "array-contains", source);
  }
  const snap = await q.limit(limit).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Product);
}

const COLS: Record<number, string> = {
  2: "sm:grid-cols-2", 3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-3 lg:grid-cols-5",
};

/** Server Component: one grid powers featured / best sellers / latest / flash sale / category. */
export async function ProductGrid({ props, locale }: SectionComponentProps) {
  const { heading, source = "latest", limit = 8, columns = 4 } = props as unknown as ProductGridProps;
  const [{ store }, products] = await Promise.all([getSettings(), fetchProducts(source, limit)]);
  if (!products.length) return null;

  return (
    <section className="container-store py-12">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-bold">{t(heading, locale)}</h2>
        <Link href={`/${locale}/shop?source=${source}`} className="text-sm text-accent hover:underline">
          {locale === "ar" ? "عرض الكل" : "View all"}
        </Link>
      </div>
      <div className={cn("grid grid-cols-2 gap-4", COLS[columns])}>
        {products.map((p) => {
          const onSale = !!p.compareAtPrice && p.compareAtPrice > p.price;
          return (
            <Link
              key={p.id}
              href={`/${locale}/product/${p.slug}`}
              className="group rounded-lg border border-border bg-card p-3 transition-shadow hover:shadow-md"
            >
              <div className="relative mb-3 aspect-square overflow-hidden rounded bg-muted">
                {p.images[0] && (
                  <Image
                    src={p.images[0]}
                    alt={t(p.title, locale)}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                {onSale && (
                  <span className="absolute start-2 top-2 rounded bg-destructive px-2 py-0.5 text-xs font-semibold text-white">
                    {locale === "ar" ? "خصم" : "Sale"}
                  </span>
                )}
              </div>
              <h3 className="line-clamp-2 text-sm font-medium">{t(p.title, locale)}</h3>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-bold">{formatMoney(p.price, store, locale)}</span>
                {onSale && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatMoney(p.compareAtPrice!, store, locale)}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
