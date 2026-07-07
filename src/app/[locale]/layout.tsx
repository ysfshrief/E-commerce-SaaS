import type { Metadata } from "next";
import { getSettings } from "@/lib/settings/get-settings";
import { themeToCssVars, googleFontsHref } from "@/lib/theme/css-vars";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { dirOf, type Locale } from "@/lib/i18n";
import { t } from "@/lib/utils";

/**
 * EVERYTHING here comes from Firestore: title, description, OG image,
 * favicon, colors, fonts. Duplicate the repo for a new client, point the
 * env at their Firebase project — the brand follows automatically.
 */
export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "ar") as Locale;
  const { store, seo } = await getSettings();

  return {
    title: {
      default: t(seo.title, locale) || t(store.name, locale),
      template: `%s | ${t(store.name, locale)}`,
    },
    description: t(seo.description, locale),
    keywords: seo.keywords,
    metadataBase: seo.canonicalBase ? new URL(seo.canonicalBase) : undefined,
    icons: store.faviconUrl ? { icon: store.faviconUrl } : undefined,
    robots: { index: seo.robots.index, follow: seo.robots.follow },
    openGraph: {
      title: t(seo.title, locale) || t(store.name, locale),
      description: t(seo.description, locale),
      images: seo.ogImageUrl ? [seo.ogImageUrl] : undefined,
      type: "website",
    },
  };
}

export default async function LocaleLayout(
  { children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }
) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "ar") as Locale;
  const { theme } = await getSettings();

  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref(theme)} />
        <style dangerouslySetInnerHTML={{ __html: themeToCssVars(theme) }} />
      </head>
      <body>
        <ThemeProvider defaultMode={theme.defaultMode}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
