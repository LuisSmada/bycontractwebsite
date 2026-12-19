import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { LEGAL_PATHS } from "@/lib/legal";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import Image from "next/image";
import Link from "next/link";

interface IFooter {
  locale: Locale;
  dict: Dictionary["footer"];
  languageLabel: string;
  // Préfixe des ancres, nécessaire hors de la page d'accueil (ex. "/fr").
  anchorBase?: string;
  languagePath?: string;
}

type FooterLink = { href: string; external?: boolean };

const COLUMN_LINKS: FooterLink[][] = [
  [
    { href: "#comment-ca-marche" },
    { href: "#fonctionnalites" },
    { href: "#echeances" },
    { href: "#comment-ca-marche" },
  ],
  [
    { href: "#pour-qui" },
    { href: "#pour-qui" },
    { href: "#pour-qui" },
    { href: "#pour-qui" },
  ],
  [
    { href: "#tarifs" },
    { href: "#faq" },
    { href: SIGNUP_URL, external: true },
    { href: LOGIN_URL, external: true },
  ],
];

export const Footer = ({
  locale,
  dict,
  languageLabel,
  anchorBase = "",
  languagePath,
}: IFooter) => (
  <footer
    id="footer"
    className="border-t border-slate-200 bg-white pt-16 pb-10 text-slate-500"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 sm:grid-cols-3 lg:grid-cols-5">
        <div className="sm:col-span-3 lg:col-span-2">
          <Image
            src="/svg/BYCONTRACT.svg"
            alt="BYCONTRACT"
            className="h-auto w-24"
            width={96}
            height={32}
          />
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-slate-600">
            {dict.tagline}
          </p>
          <p className="mt-4 text-sm font-bold text-slate-800">{dict.trial}</p>
        </div>

        {dict.columns.map((col, colIdx) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-bold text-slate-900">{col.title}</h2>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              {col.links.map((label, linkIdx) => {
                const link = COLUMN_LINKS[colIdx][linkIdx];
                const href = link.external
                  ? link.href
                  : `${anchorBase}${link.href}`;
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="transition-colors hover:text-brand-600"
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-slate-200 pt-8 text-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p>{dict.copyright}</p>
          <p>{dict.disclaimer}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-semibold">
            <Link
              href={`/${locale}/${LEGAL_PATHS.notice}`}
              className="transition-colors hover:text-brand-600"
            >
              {dict.legalLinks.notice}
            </Link>
            <Link
              href={`/${locale}/${LEGAL_PATHS.privacy}`}
              className="transition-colors hover:text-brand-600"
            >
              {dict.legalLinks.privacy}
            </Link>
          </p>
        </div>
        <LanguageSwitcher
          locale={locale}
          label={languageLabel}
          variant="inline"
          path={languagePath}
          className="justify-start lg:justify-end"
        />
      </div>
    </div>
  </footer>
);
