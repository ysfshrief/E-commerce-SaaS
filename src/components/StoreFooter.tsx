import Link from "next/link";
import { getSettings } from "@/lib/settings/get-settings";
import { t } from "@/lib/utils";
import { DeveloperCredit } from "@/components/DeveloperCredit";

/**
 * Storefront footer. 100% settings-driven:
 * store name, contact info and social links all come from Firestore.
 * The only constant is the Joe Industries developer credit at the bottom.
 */
export async function StoreFooter({ locale }: { locale: "ar" | "en" }) {
  const { store } = await getSettings();
  const year = new Date().getFullYear();
  const social = Object.entries(store.social).filter(([, url]) => !!url);

  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{t(store.name, locale)}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t(store.tagline, locale)}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold">{locale === "ar" ? "تواصل معنا" : "Contact us"}</p>
          <ul className="space-y-2 text-muted-foreground">
            {store.email && <li><a href={`mailto:${store.email}`} className="hover:text-foreground">{store.email}</a></li>}
            {store.phone && <li><a href={`tel:${store.phone}`} className="hover:text-foreground" dir="ltr">{store.phone}</a></li>}
            {store.whatsapp && (
              <li>
                <a href={`https://wa.me/${store.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="hover:text-foreground">
                  {locale === "ar" ? "واتساب" : "WhatsApp"}
                </a>
              </li>
            )}
            {t(store.address, locale) && <li>{t(store.address, locale)}</li>}
          </ul>
        </div>
        {social.length > 0 && (
          <div className="text-sm">
            <p className="mb-3 font-semibold">{locale === "ar" ? "تابعنا" : "Follow us"}</p>
            <ul className="flex flex-wrap gap-4 text-muted-foreground">
              {social.map(([name, url]) => (
                <li key={name}>
                  <Link href={url as string} target="_blank" className="capitalize hover:text-foreground">{name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4">
          <p className="pt-3 text-center text-xs text-muted-foreground">
            © {year} {t(store.name, locale)}. {locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
          <DeveloperCredit locale={locale} />
        </div>
      </div>
    </footer>
  );
}
