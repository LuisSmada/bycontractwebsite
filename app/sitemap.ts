import type { MetadataRoute } from "next";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { legalPageUrl, LEGAL_PATHS, type LegalPage } from "@/lib/legal";
import { pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      LOCALES.map((l) => [LOCALE_META[l].hreflang, pageUrl(l)]),
    ),
    "x-default": pageUrl("fr"),
  };

  const home = LOCALES.map((locale) => ({
    url: pageUrl(locale),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === "fr" ? 1 : 0.9,
    alternates: { languages },
  }));

  const legalPages = (Object.keys(LEGAL_PATHS) as LegalPage[]).flatMap(
    (page) => {
      const pageLanguages = {
        ...Object.fromEntries(
          LOCALES.map((l) => [LOCALE_META[l].hreflang, legalPageUrl(l, page)]),
        ),
        "x-default": legalPageUrl("fr", page),
      };
      return LOCALES.map((locale) => ({
        url: legalPageUrl(locale, page),
        lastModified: new Date(),
        changeFrequency: "yearly" as const,
        priority: 0.3,
        alternates: { languages: pageLanguages },
      }));
    },
  );

  return [...home, ...legalPages];
}
