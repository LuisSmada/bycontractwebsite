export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bycontract.com"
).replace(/\/$/, "");

export const SITE_NAME = "BYCONTRACT";
export const PAGE_PATH = "/fr";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const SITE_TITLE =
  "Gestion de contrats pour PME et freelances | BYCONTRACT";

export const SITE_DESCRIPTION =
  "BYCONTRACT est un logiciel de gestion de contrats pour freelances, startups et PME : créez, faites signer, suivez vos contrats et anticipez les échéances. 30 jours gratuits, sans carte bancaire.";

export const OG_IMAGE = {
  url: "/images/dashboardImage.png",
  width: 1366,
  height: 768,
  alt: "Tableau de bord BYCONTRACT : contrats, signatures en attente et échéances",
};

export const PRICE = {
  monthly: "19.90",
  yearly: "249",
  currency: "EUR",
};
