import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./customcss.css";
import {
  OG_IMAGE,
  PAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#7440ef",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "logiciel de gestion de contrats",
    "gestion contractuelle",
    "gestion des échéances de contrats",
    "contrats freelance",
    "contrats PME",
    "signature de contrat en ligne",
    "modèles de contrats",
    "alternative CLM simple",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: "Groupe BEYOND",
  publisher: "Groupe BEYOND",
  category: "business",
  alternates: {
    canonical: PAGE_PATH,
    languages: { "fr-FR": PAGE_PATH, "x-default": PAGE_PATH },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "BYCONTRACT | Vos contrats, enfin sous contrôle",
    description:
      "Créez, signez, suivez vos contrats et anticipez les échéances. 30 jours gratuits, sans carte bancaire.",
    url: PAGE_PATH,
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BYCONTRACT | Vos contrats, enfin sous contrôle",
    description:
      "De la création à l’échéance, gardez le contrôle sur tous vos contrats. 30 jours gratuits.",
    images: [OG_IMAGE.url],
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
