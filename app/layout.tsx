import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./customcss.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BYCONTRACT | La plateforme moderne de gestion contractuelle",
  description:
    "Créez, centralisez, faites signer et suivez vos contrats simplement, sans la complexité d’un CLM traditionnel. L'outil pensé pour les PME, Startups et Freelances.",
  keywords: [
    "gestion contractuelle",
    "CLM",
    "contrats",
    "signature électronique",
    "startup",
    "PME",
    "freelance",
  ],
  authors: [{ name: "BYCONTRACT" }],
  openGraph: {
    title: "BYCONTRACT | Gérer vos contrats n'a jamais été aussi simple",
    description:
      "De la création à l’échéance, centralisez et suivez tous vos contrats dans un espace unique.",
    url: "https://www.bycontract.com", // À remplacer par ton vrai domaine
    siteName: "BYCONTRACT",
    images: [
      {
        url: "/images/dashboardImage.png", // Idéalement, crée une belle image 1200x630px dans ton dossier public/
        width: 1366,
        height: 768,
        alt: "Aperçu de la plateforme BYCONTRACT",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BYCONTRACT | La plateforme moderne de gestion contractuelle",
    description:
      "De la création à l’échéance, gérez tous vos contrats au même endroit.",
    images: ["/images/dashboardImage.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
