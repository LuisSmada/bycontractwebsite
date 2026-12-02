import { DemoProvider } from "@/components/DemoProvider";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ScrollRestore } from "@/components/ScrollRestore";
import { TrustStrip } from "@/components/TrustStrip";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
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
            images={dict.images}
          />
          <DeadlinesSection
            dict={dict.deadlines}
            image={dict.images.deadlines}
          />
          <AudienceSection dict={dict.audience} />
          <PricingSection dict={dict.pricing} trial={dict.trial} />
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
