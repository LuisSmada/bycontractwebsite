"use client";

import { DemoModal } from "@/components/DemoModal";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { ReactNode, useState } from "react";

interface IDemoProvider {
  locale: Locale;
  dict: Dictionary["demo"];
  children: ReactNode;
}

import { createContext, useContext } from "react";

const DemoContext = createContext<{ openDemo: () => void } | null>(null);

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo doit être utilisé dans DemoProvider");
  return ctx;
};

// Un seul formulaire de démo pour toute la page, ouvrable depuis la barre de navigation et le bloc final.
export const DemoProvider = ({ locale, dict, children }: IDemoProvider) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DemoContext.Provider value={{ openDemo: () => setIsOpen(true) }}>
      {children}
      <DemoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        locale={locale}
        dict={dict}
      />
    </DemoContext.Provider>
  );
};
