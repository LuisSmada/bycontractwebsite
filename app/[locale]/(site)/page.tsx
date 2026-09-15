"use client";

import { DemoModal } from "@/components/DemoModal";
import { FaqSection } from "./faq/FaqSection";
import { FeaturesSection } from "./features/FeaturesSection";
import { HeroSection } from "./hero/HeroSection";
import { PricingSection } from "./pricing/PricingSection";
import { ProcessSection } from "./process/ProcessSection";
import { ProductSection } from "./product/ProductSection";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  return (
    <>
      <Navbar setIsDemoModalOpen={setIsDemoModalOpen} />
      <main>
        <HeroSection setIsDemoModalOpen={setIsDemoModalOpen} />
        <ProductSection />
        <ProcessSection />
        <FeaturesSection />
        <PricingSection />
        <FaqSection setIsDemoModalOpen={setIsDemoModalOpen} />
        <DemoModal
          isOpen={isDemoModalOpen}
          onClose={() => setIsDemoModalOpen(false)}
        />
      </main>
      <Footer />
    </>
  );
}
