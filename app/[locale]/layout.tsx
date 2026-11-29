import { FAQ_DATA } from "@/lib/faq";
import {
  PAGE_URL,
  PRICE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { ReactNode } from "react";

interface ILocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

// Seule la locale française existe : toute autre valeur renvoie un 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "fr" }];
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      parentOrganization: { "@type": "Organization", name: "Groupe BEYOND" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#software`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: PAGE_URL,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Contract management software",
      operatingSystem: "Web",
      inLanguage: "fr-FR",
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Freelances, indépendants, startups, TPE et PME",
      },
      featureList: [
        "Éditeur de contrats intégré",
        "Bibliothèque de modèles",
        "Annuaire des parties (entreprises et personnes)",
        "Signature simple sans compte pour le destinataire",
        "Suivi du statut des contrats",
        "Échéances : expiration, renouvellement, préavis",
        "Tableau de bord orienté action",
      ],
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: PRICE.monthly,
        priceCurrency: PRICE.currency,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: PRICE.monthly,
          priceCurrency: PRICE.currency,
          billingDuration: "P1M",
          valueAddedTaxIncluded: false,
        },
        availability: "https://schema.org/InStock",
        url: `${PAGE_URL}#tarifs`,
        description:
          "Essai gratuit de 30 jours sans carte bancaire, puis 19,90 € HT par mois par organisation.",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      inLanguage: "fr-FR",
      mainEntity: FAQ_DATA.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default async function LocaleLayout({
  children,
}: Readonly<ILocaleLayoutProps>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
