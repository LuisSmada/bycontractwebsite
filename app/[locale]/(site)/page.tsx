import { DemoProvider } from "@/components/DemoProvider";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ScrollRestore } from "@/components/ScrollRestore";
import { TrustStrip } from "@/components/TrustStrip";
import {
  CURRENCY_HEADER,
  CURRENCY_SOURCE_HEADER,
  DEFAULT_CURRENCY,
  buildPriceView,
  isCurrency,
} from "@/lib/currency";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { AudienceSection } from "./audience/AudienceSection";
import { FinalCta } from "./cta/FinalCta";
import { DeadlinesSection } from "./deadlines/DeadlinesSection";
import { FaqSection } from "./faq/FaqSection";
import { HeroSection } from "./hero/HeroSection";
import { PricingSection } from "./pricing/PricingSection";
import { ShowcaseSection } from "./showcase/ShowcaseSection";
import { StorySection } from "./story/StorySection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  // La devise est choisie par le proxy (cookie, pays, langue du navigateur) ; elle rend la page dynamique.
  const requestHeaders = await headers();
  const detected = requestHeaders.get(CURRENCY_HEADER);
  const currency = isCurrency(detected) ? detected : DEFAULT_CURRENCY;
  const price = buildPriceView(locale, currency, dict.pricing);
  // Sans pays donné par l'hébergeur, le fuseau horaire du navigateur précise la devise.
  const source = requestHeaders.get(CURRENCY_SOURCE_HEADER);
  const checkTimeZone = source !== "geo";
  return (
    <MotionProvider>
      <DemoProvider locale={locale} dict={dict.demo}>
        <ScrollRestore locale={locale} />
        <Navbar locale={locale} dict={dict.nav} />
        <main>
          <HeroSection
            dict={dict.hero}
            trial={dict.trial}
            image={dict.images.dashboard}
          />
          <TrustStrip dict={dict.trust} />
          <StorySection dict={dict.story} />
          <ShowcaseSection
            dict={dict.showcase}
            inbox={dict.inbox}
            party={dict.party}
            lifecycle={dict.lifecycle}
            images={dict.images}
          />
          <DeadlinesSection
            dict={dict.deadlines}
            image={dict.images.deadlines}
          />
          <AudienceSection dict={dict.audience} />
          <PricingSection
            dict={dict.pricing}
            trial={dict.trial}
            price={price}
            checkTimeZone={checkTimeZone}
          />
          <FaqSection dict={dict.faq} />
          <FinalCta dict={dict.cta} />
        </main>
        <Footer
          locale={locale}
          dict={dict.footer}
          languageLabel={dict.nav.languageLabel}
        />
      </DemoProvider>
    </MotionProvider>
  );
}
