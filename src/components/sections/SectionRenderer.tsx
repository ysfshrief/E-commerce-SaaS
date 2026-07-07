import type { SectionBase } from "@/types";
import type { Locale } from "@/lib/i18n";
import { SECTION_REGISTRY } from "./registry";

/**
 * Renders the homepage from Firestore documents (pages/home/sections).
 * Unknown section types are skipped silently, so old data never breaks
 * a newer template version.
 */
export function SectionRenderer({ sections, locale }: { sections: SectionBase[]; locale: Locale }) {
  const visible = sections
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {visible.map((section) => {
        const entry = SECTION_REGISTRY[section.type];
        if (!entry) return null;
        const Component = entry.component;
        return <Component key={section.id} props={section.props} locale={locale} />;
      })}
    </>
  );
}
