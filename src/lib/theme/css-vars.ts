import type { ThemeSettings } from "@/types";

const RADIUS: Record<ThemeSettings["radius"], string> = {
  none: "0px", sm: "0.25rem", md: "0.5rem", lg: "1rem", full: "9999px",
};

/**
 * Turns the theme document from Firestore into CSS variables injected in the
 * root layout. Changing a color in the dashboard re-renders with new vars —
 * no rebuild, no redeploy.
 */
export function themeToCssVars(theme: ThemeSettings): string {
  const light = Object.entries(theme.colors)
    .map(([k, v]) => `--${kebab(k)}: ${v};`)
    .join(" ");
  const dark = Object.entries(theme.darkColors)
    .map(([k, v]) => `--${kebab(k)}: ${v};`)
    .join(" ");
  return `
:root { ${light} --radius: ${RADIUS[theme.radius]}; --font-arabic: "${theme.fonts.arabic}"; --font-latin: "${theme.fonts.latin}"; }
.dark { ${dark} }
`.trim();
}

export function googleFontsHref(theme: ThemeSettings): string {
  const families = new Set([theme.fonts.arabic, theme.fonts.latin, theme.fonts.heading].filter(Boolean) as string[]);
  const params = [...families]
    .map((f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700;800`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

function kebab(s: string) {
  return s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}
