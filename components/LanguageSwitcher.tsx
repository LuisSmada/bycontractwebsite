"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { MouseEvent, useEffect, useRef, useState } from "react";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_META,
  type Locale,
} from "@/lib/i18n/config";
import { captureScrollAnchor } from "@/lib/scroll";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  variant?: "dropdown" | "inline";
  className?: string;
  // Chemin de la page courante après la langue, ex. "/legal" ; vide pour l'accueil.
  path?: string;
}

const setLocaleCookie = (target: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
};

export const LanguageSwitcher = ({
  locale,
  label,
  variant = "dropdown",
  className = "justify-center",
  path = "",
}: LanguageSwitcherProps) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const switchTo = (e: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    setLocaleCookie(target);
    e.preventDefault();
    setIsOpen(false);
    if (target === locale) return;
    if (!path) captureScrollAnchor();
    router.push(`/${target}${path}`, { scroll: !!path });
  };

  const links = LOCALES.map((l) => (
    <a
      key={l}
      href={`/${l}${path}`}
      hrefLang={LOCALE_META[l].hreflang}
      lang={l}
      aria-current={l === locale ? "true" : undefined}
      onClick={(e) => switchTo(e, l)}
      className={
        variant === "inline"
          ? `rounded-full px-4 py-2 text-base font-bold transition-colors ${l === locale ? "bg-brand-500 text-white" : "border border-slate-200 text-slate-700 hover:border-brand-300"}`
          : `flex items-center justify-between gap-6 rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-50 ${l === locale ? "text-brand-700" : "text-slate-700"}`
      }
    >
      {variant === "inline" ? (
        LOCALE_META[l].label
      ) : (
        <>
          {LOCALE_META[l].label}
          {l === locale && <Check className="h-4 w-4" aria-hidden="true" />}
        </>
      )}
    </a>
  ));

  if (variant === "inline") {
    return (
      <nav aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
        {links}
      </nav>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`${label}: ${LOCALE_META[locale].label}`}
        className="flex items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        {LOCALE_META[locale].short}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <nav
          aria-label={label}
          className="absolute right-0 top-full z-50 mt-2 min-w-40 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.2)]"
        >
          {links}
        </nav>
      )}
    </div>
  );
};
