import { Footer } from "@/components/Footer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { LEGAL_PATHS, fillLegal, type LegalPage as LegalPageKey } from "@/lib/legal";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ILegalPage {
  locale: Locale;
  dict: Dictionary;
  page: LegalPageKey;
}

export const LegalPage = ({ locale, dict, page }: ILegalPage) => {
  const { legal } = dict;
  const content = legal[page];
  const fill = (text: string) => fillLegal(text, legal);

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <Link href={`/${locale}`} aria-label="BYCONTRACT">
            <Image
              src="/svg/BYCONTRACT.svg"
              alt="BYCONTRACT"
              className="h-auto w-28"
              width={112}
              height={32}
              priority
            />
          </Link>
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {legal.backHome}
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-white py-14 md:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            {content.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500">
            {legal.updatedLabel} : {legal.updated}
          </p>

          <div className="mt-12 space-y-10">
            {content.sections.map(({ title, paragraphs }) => (
              <section key={title}>
                <h2 className="text-xl font-extrabold text-slate-900">
                  {title}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
                  {paragraphs.map((p) => (
                    <p key={p}>{fill(p)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer
        locale={locale}
        dict={dict.footer}
        languageLabel={dict.nav.languageLabel}
        anchorBase={`/${locale}`}
        languagePath={`/${LEGAL_PATHS[page]}`}
      />
    </>
  );
};
