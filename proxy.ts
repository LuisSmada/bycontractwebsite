import { NextRequest, NextResponse } from "next/server";
import { LOCALE_COOKIE, hasLocale, matchLocale } from "@/lib/i18n/config";

// Ne s'exécute que sur "/" : la langue choisie (cookie) prime sur celle du navigateur.
export function proxy(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    saved && hasLocale(saved)
      ? saved
      : matchLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: "/",
};
