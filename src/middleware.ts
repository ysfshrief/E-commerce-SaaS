import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["ar", "en"] as const;

/** Locale prefix routing: / -> /ar (or the visitor's preference cookie). */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  const preferred = req.cookies.get("locale")?.value;
  const locale = LOCALES.includes(preferred as never) ? preferred : "ar";
  return NextResponse.redirect(new URL(`/${locale}${pathname === "/" ? "" : pathname}`, req.url));
}

export const config = {
  matcher: ["/((?!api|_next|admin|.*\\..*).*)"],
};
