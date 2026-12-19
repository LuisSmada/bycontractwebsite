import { LegalPage } from "@/components/LegalPage";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { legalMetadata } from "@/lib/legal";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface IPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: IPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const { legal } = await getDictionary(locale);
  return legalMetadata(
    locale,
    "notice",
    legal.notice.metaTitle,
    legal.notice.metaDescription,
  );
}

export default async function LegalNoticePage({ params }: IPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <LegalPage locale={locale} dict={await getDictionary(locale)} page="notice" />
  );
}
