import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export const CURRENCIES = ["EUR", "USD", "CAD", "GBP", "AUD"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Currency = "EUR";
export const CURRENCY_COOKIE = "NEXT_CURRENCY";
// En-têtes internes : la devise détectée par le proxy, et d'où elle vient (utile pour vérifier la détection).
export const CURRENCY_HEADER = "x-currency";
export const CURRENCY_SOURCE_HEADER = "x-currency-source";

interface Plan {
  monthly: number;
  yearly: number;
  old: number;
}

// Prix HT / avant taxes par organisation. Les montants GBP et AUD sont des propositions à valider ;
// ils doivent correspondre à ce que le service de paiement de l'application facture réellement.
export const PRICES: Record<Currency, Plan> = {
  EUR: { monthly: 19.9, yearly: 249, old: 24.9 },
  USD: { monthly: 22.9, yearly: 279, old: 28.9 },
  CAD: { monthly: 29.9, yearly: 359, old: 37.9 },
  GBP: { monthly: 16.9, yearly: 209, old: 21.9 },
  AUD: { monthly: 34.9, yearly: 419, old: 43.9 },
};

export const isCurrency = (value: unknown): value is Currency =>
  typeof value === "string" && (CURRENCIES as readonly string[]).includes(value);

const EURO_COUNTRIES = new Set(
  "AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES AD MC SM VA ME XK".split(
    " ",
  ),
);

// Devise d'un pays : toujours l'euro pour un pays connu mais non listé ; null si le pays est inconnu.
export const currencyFromCountry = (
  country: string | null | undefined,
): Currency | null => {
  const code = country?.trim().toUpperCase();
  if (!code || code === "XX" || code === "T1") return null;
  if (code === "US") return "USD";
  if (code === "CA") return "CAD";
  if (code === "GB" || code === "UK") return "GBP";
  if (code === "AU") return "AUD";
  if (EURO_COUNTRIES.has(code)) return "EUR";
  return "EUR";
};

// En-têtes posés par les CDN et hébergeurs pour indiquer le pays du visiteur.
const GEO_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-country-code",
  "x-geo-country",
];

const CANADA_ZONES = new Set(
  "Toronto Vancouver Edmonton Winnipeg Halifax St_Johns Regina Montreal Moncton Glace_Bay Iqaluit Whitehorse Yellowknife Dawson Dawson_Creek Fort_Nelson Cambridge_Bay Rankin_Inlet Resolute Atikokan Blanc-Sablon Creston Swift_Current Inuvik Goose_Bay Thunder_Bay Nipigon Rainy_River Pangnirtung".split(
    " ",
  ),
);

const US_ZONES = new Set(
  "New_York Chicago Denver Los_Angeles Phoenix Anchorage Detroit Boise Juneau Sitka Nome Yakutat Adak Menominee Metlakatla Indianapolis Louisville".split(
    " ",
  ),
);

// Devise déduite du fuseau horaire du navigateur : un marché listé, sinon l'euro ; null si le fuseau est inexploitable (UTC, Etc/…).
export const currencyFromTimeZone = (
  timeZone: string | null | undefined,
): Currency | null => {
  if (!timeZone) return null;
  const [area, ...rest] = timeZone.split("/");
  const city = rest[rest.length - 1];

  if (area === "UTC" || area === "GMT" || area === "Etc") return null;
  if (area === "Australia") return "AUD";
  if (timeZone === "Europe/London" || timeZone === "Europe/Belfast") return "GBP";
  if (area === "US" || timeZone === "Pacific/Honolulu") return "USD";
  if (area === "Canada") return "CAD";
  if (area === "America") {
    if (CANADA_ZONES.has(city)) return "CAD";
    if (US_ZONES.has(city) || rest[0] === "Indiana" || rest[0] === "Kentucky" || rest[0] === "North_Dakota") {
      return "USD";
    }
  }
  return DEFAULT_CURRENCY;
};

export type CurrencySource = "cookie" | "geo" | "default";

// Ordre de priorité : pays donné par l'hébergeur, devise mémorisée (fuseau horaire du navigateur), euro.
// La langue du navigateur n'est pas un indice de pays fiable : un Français peut avoir un navigateur en anglais américain.
export const detectCurrency = (input: {
  cookie?: string | null;
  headers: Headers;
  isBot?: boolean;
}): { currency: Currency; source: CurrencySource } => {
  // Les robots voient toujours l'euro, pour que le contenu indexé reste stable.
  if (input.isBot) return { currency: DEFAULT_CURRENCY, source: "default" };

  for (const name of GEO_HEADERS) {
    const currency = currencyFromCountry(input.headers.get(name));
    if (currency) return { currency, source: "geo" };
  }

  if (isCurrency(input.cookie)) {
    return { currency: input.cookie, source: "cookie" };
  }

  return { currency: DEFAULT_CURRENCY, source: "default" };
};

const LOCALE_TAG: Record<Locale, string> = {
  fr: "fr-FR",
  en: "en-US",
  es: "es-ES",
};

const formatParts = (locale: Locale, currency: Currency, amount: number) => {
  const formatter = new Intl.NumberFormat(LOCALE_TAG[locale], {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return { formatter, parts: formatter.formatToParts(amount) };
};

export const formatPrice = (
  locale: Locale,
  currency: Currency,
  amount: number,
) => formatParts(locale, currency, amount).formatter.format(amount);

export interface PriceView {
  currency: Currency;
  oldPrice: string;
  number: string;
  symbol: string;
  symbolFirst: boolean;
  unit: string;
  billing: string;
}

// Tout ce que la carte tarifaire affiche, déjà formaté pour la langue et la devise.
export const buildPriceView = (
  locale: Locale,
  currency: Currency,
  dict: Dictionary["pricing"],
): PriceView => {
  const plan = PRICES[currency];
  const { parts } = formatParts(locale, currency, plan.monthly);

  const symbolIndex = parts.findIndex((p) => p.type === "currency");
  const numberIndex = parts.findIndex((p) => p.type === "integer");
  const number = parts
    .filter((p) => ["integer", "group", "decimal", "fraction"].includes(p.type))
    .map((p) => p.value)
    .join("");

  const tax = currency === "EUR" ? dict.taxVat : dict.taxOther;
  // Les dollars partagent un symbole : on ajoute le code pour lever l'ambiguïté (USD, CAD, AUD).
  const isDollar = currency === "USD" || currency === "CAD" || currency === "AUD";

  return {
    currency,
    oldPrice: formatPrice(locale, currency, plan.old),
    number,
    symbol: parts[symbolIndex]?.value ?? currency,
    symbolFirst: symbolIndex < numberIndex,
    unit: [isDollar ? currency : null, tax].filter(Boolean).join(" "),
    billing: dict.billing
      .replace("{yearly}", formatPrice(locale, currency, plan.yearly))
      .replace("{tax}", tax),
  };
};
