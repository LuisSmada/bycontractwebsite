import { NextRequest, NextResponse } from "next/server";
import {
  CURRENCY_COOKIE,
  CURRENCY_HEADER,
  CURRENCY_SOURCE_HEADER,
  detectCurrency,
} from "@/lib/currency";
import {
  LOCALE_COOKIE,
  hasLocale,
  matchLocale,
  matchSupportedLocale,
  type Locale,
} from "@/lib/i18n/config";

// Robots d'exploration et d'aperçu de liens : jamais redirigés, toujours servis dans la langue demandée.
const BOT_PATTERN =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|lighthouse|inspectiontool|headless|whatsapp|telegram|slack|discord|linkedin|twitter/i;

const redirectTo = (request: NextRequest, locale: Locale) => {
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const response = NextResponse.redirect(url);
  // La réponse dépend de la langue et du cookie : elle ne doit jamais être partagée par un cache.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const acceptLanguage = request.headers.get("accept-language");
  const savedLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const hasSavedLocale = !!savedLocale && hasLocale(savedLocale);
  const isBot = BOT_PATTERN.test(request.headers.get("user-agent") ?? "");

  // Accueil : la langue choisie (cookie) prime sur celle du navigateur.
  if (pathname === "/") {
    return redirectTo(
      request,
      hasSavedLocale ? (savedLocale as Locale) : matchLocale(acceptLanguage),
    );
  }

  // Arrivée directe sur une page de langue (lien Google, lien partagé) :
  // un visiteur qui n'a encore rien choisi est envoyé dans la langue de son navigateur.
  const current = pathname.slice(1) as Locale;
  if (!hasSavedLocale && !isBot) {
    const preferred = matchSupportedLocale(acceptLanguage);
    if (preferred && preferred !== current) return redirectTo(request, preferred);
  }

  // Devise : transmise à la page par un en-tête interne (le cookie du proxy n'est pas lisible dans la même requête).
  const { currency, source } = detectCurrency({
    cookie: request.cookies.get(CURRENCY_COOKIE)?.value,
    headers: request.headers,
    isBot,
  });
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(CURRENCY_HEADER, currency);
  requestHeaders.set(CURRENCY_SOURCE_HEADER, source);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(CURRENCY_SOURCE_HEADER, `${currency};${source}`);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/", "/fr", "/en", "/es"],
};
