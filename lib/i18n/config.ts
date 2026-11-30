export const LOCALES = ["fr", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const LOCALE_META: Record<
  Locale,
  { label: string; short: string; hreflang: string; ogLocale: string }
> = {
  fr: { label: "Français", short: "FR", hreflang: "fr-FR", ogLocale: "fr_FR" },
  en: { label: "English", short: "EN", hreflang: "en", ogLocale: "en_US" },
  es: { label: "Español", short: "ES", hreflang: "es", ogLocale: "es_ES" },
};

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

// Choisit la meilleure langue à partir de l'en-tête Accept-Language.
export const matchLocale = (acceptLanguage: string | null): Locale => {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const preferred = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((p) => p.tag && !Number.isNaN(p.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of preferred) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
};
