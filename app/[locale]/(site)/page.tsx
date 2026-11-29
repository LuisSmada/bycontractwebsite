"use client";

import { DemoModal } from "@/components/DemoModal";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { TrustStrip } from "@/components/TrustStrip";
import { MotionConfig } from "motion/react";
import { useState } from "react";
import { AudienceSection } from "./audience/AudienceSection";
import { FinalCta } from "./cta/FinalCta";
import { DeadlinesSection } from "./deadlines/DeadlinesSection";
import { FaqSection } from "./faq/FaqSection";
import { HeroSection } from "./hero/HeroSection";
import { PricingSection } from "./pricing/PricingSection";
import { ShowcaseSection } from "./showcase/ShowcaseSection";
import { StorySection } from "./story/StorySection";

export default function HomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <StorySection />
        <ShowcaseSection />
        <DeadlinesSection />
        <AudienceSection />
        <PricingSection />
        <FaqSection />
        <FinalCta onOpenDemo={() => setIsDemoModalOpen(true)} />
      </main>
      <Footer />
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </MotionConfig>
  );
}
