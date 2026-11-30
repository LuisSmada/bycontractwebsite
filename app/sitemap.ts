import type { MetadataRoute } from "next";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      LOCALES.map((l) => [LOCALE_META[l].hreflang, pageUrl(l)]),
    ),
    "x-default": pageUrl("fr"),
  };

  return LOCALES.map((locale) => ({
    url: pageUrl(locale),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === "fr" ? 1 : 0.9,
    alternates: { languages },
  }));
}
