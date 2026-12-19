import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n/config";

// Informations d'éditeur et d'hébergeur affichées dans les pages légales : à mettre à jour ici.
export const LEGAL = {
  publisher: "Adasùs AYO",
  city: "Paris",
  host: "Hostinger International Ltd.",
  hostAddress: "61 Lordou Vironos Street, 6023 Larnaca, Cyprus",
  hostUrl: "https://www.hostinger.com",
};

export const LEGAL_PATHS = { notice: "legal", privacy: "privacy" } as const;
export type LegalPage = keyof typeof LEGAL_PATHS;

interface ILegalCopy {
  contactViaForm: string;
  contactViaEmail: string;
}

// Remplace les {variables} d'un texte légal par les informations réelles de l'éditeur.
export const fillLegal = (text: string, copy: ILegalCopy): string => {
  const email = process.env.CONTACT_ALIAS;
  const contact = email
    ? copy.contactViaEmail.replace("{email}", email)
    : copy.contactViaForm;

  const values: Record<string, string> = {
    siteUrl: SITE_URL,
    contact,
    ...LEGAL,
  };
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
};

export const legalPath = (locale: Locale, page: LegalPage) =>
  `/${locale}/${LEGAL_PATHS[page]}`;

export const legalPageUrl = (locale: Locale, page: LegalPage) =>
  `${SITE_URL}${legalPath(locale, page)}`;

export const legalMetadata = (
  locale: Locale,
  page: LegalPage,
  title: string,
  description: string,
): Metadata => ({
  title,
  description,
  alternates: {
    canonical: legalPath(locale, page),
    languages: {
      ...Object.fromEntries(
        LOCALES.map((l) => [LOCALE_META[l].hreflang, legalPath(l, page)]),
      ),
      "x-default": legalPath("fr", page),
    },
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: legalPath(locale, page),
    siteName: SITE_NAME,
    locale: LOCALE_META[locale].ogLocale,
    type: "website",
  },
});
