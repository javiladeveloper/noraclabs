import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["es", "en"] as const;
const defaultLocale = "es";

/**
 * Siempre a español (2026-12-16). Antes se elegía por Accept-Language y el robot
 * de Google, que llega en inglés, indexaba /en: en Perú salía la versión en
 * inglés. La versión en inglés sigue disponible desde el selector de idioma.
 */
function getLocale(): string {
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) return;

  const locale = getLocale();
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals and static assets.
  matcher: ["/((?!_next|favicon.ico|.*\\.).*)"],
};
