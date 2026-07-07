import { adminDb } from "@/lib/firebase/admin";
import { getSettings } from "@/lib/settings/get-settings";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { StoreFooter } from "@/components/StoreFooter";
import { t } from "@/lib/utils";
import type { SectionBase } from "@/types";
import type { Locale } from "@/lib/i18n";

export const revalidate = 300; // ISR; the dashboard revalidates on publish

async function getHomeSections(): Promise<SectionBase[]> {
  const snap = await adminDb
    .collection("pages").doc("home")
    .collection("sections")
    .orderBy("order", "asc")
    .get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as SectionBase);
}

export default async function HomePage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "ar") as Locale;
  const [{ store }, sections] = await Promise.all([getSettings(), getHomeSections()]);

  return (
    <main>
      {store.announcementBar.enabled && (
        <div className="bg-primary py-2 text-center text-sm text-primary-foreground">
          {t(store.announcementBar.text, locale)}
        </div>
      )}
      <SectionRenderer sections={sections} locale={locale} />
      <StoreFooter locale={locale} />
    </main>
  );
}
