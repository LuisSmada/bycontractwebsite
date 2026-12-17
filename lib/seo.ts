import { CURRENCIES, PRICES, formatPrice } from "@/lib/currency";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://inbycontract.com"
).replace(/\/$/, "");

export const SITE_NAME = "BYCONTRACT";

export const localePath = (locale: Locale) => `/${locale}`;
export const pageUrl = (locale: Locale) => `${SITE_URL}${localePath(locale)}`;

// Alternates hreflang : chaque langue pointe vers toutes les autres et vers x-default.
export const languageAlternates = (): Record<string, string> => ({
  ...Object.fromEntries(
    LOCALES.map((l) => [LOCALE_META[l].hreflang, localePath(l)]),
  ),
  "x-default": localePath("fr"),
});

export const buildJsonLd = (locale: Locale, dict: Dictionary) => {
  const url = pageUrl(locale);
  const lang = LOCALE_META[locale].hreflang;
  const organizationId = `${SITE_URL}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/logo-square.png`,
          width: 512,
          height: 512,
        },
        parentOrganization: { "@type": "Organization", name: "Groupe BEYOND" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: LOCALES.map((l) => LOCALE_META[l].hreflang),
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#software` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: SITE_NAME,
        description: dict.meta.description,
        url,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: dict.jsonld.subCategory,
        operatingSystem: "Web",
        inLanguage: lang,
        audience: {
          "@type": "BusinessAudience",
          audienceType: dict.jsonld.audienceType,
        },
        featureList: dict.jsonld.featureList,
        publisher: { "@id": organizationId },
        // Une offre par devise : les moteurs et assistants voient les tarifs de chaque marché.
        offers: CURRENCIES.map((currency) => ({
          "@type": "Offer",
          price: PRICES[currency].monthly.toFixed(2),
          priceCurrency: currency,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: PRICES[currency].monthly.toFixed(2),
            priceCurrency: currency,
            billingDuration: "P1M",
            valueAddedTaxIncluded: false,
          },
          availability: "https://schema.org/InStock",
          url: `${url}#tarifs`,
          description: dict.jsonld.offerDescription.replace(
            "{price}",
            formatPrice(locale, currency, PRICES[currency].monthly),
          ),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: dict.faq.items.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
};
