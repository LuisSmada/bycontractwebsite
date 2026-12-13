"use client";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useDemo } from "@/components/DemoProvider";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface INavbar {
  locale: Locale;
  dict: Dictionary["nav"];
}

const NAV_ANCHORS = [
  { href: "#comment-ca-marche", key: "how" },
  { href: "#fonctionnalites", key: "features" },
  { href: "#tarifs", key: "pricing" },
  { href: "#faq", key: "faq" },
] as const;

export const Navbar = ({ locale, dict }: INavbar) => {
  const { openDemo } = useDemo();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 z-50 px-4 transition-[top] duration-300 ${isScrolled ? "top-2" : "top-4"}`}
      >
        <nav
          aria-label={dict.ariaLabel}
          className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border bg-white/85 px-5 backdrop-blur-lg transition-all duration-300 ${isScrolled ? "border-slate-200 py-2.5 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.12)]" : "border-slate-200/70 py-3.5"}`}
        >
          <a href="#top" aria-label={dict.logoLabel} className="shrink-0">
            <Image
              src="/svg/BYCONTRACT.svg"
              alt="BYCONTRACT"
              className="w-25 h-auto"
              width={100}
              height={32}
              loading="eager"
            />
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ANCHORS.map(({ href, key }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600"
                >
                  {dict.links[key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher locale={locale} label={dict.languageLabel} />
            {/* <a
              href={LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              {dict.login}
            </a> */}
            <button
              type="button"
              onClick={openDemo}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              {dict.demo}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label={dict.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="rounded-full p-2 text-slate-700 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </motion.header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={dict.menuLabel}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-7 bg-white/97 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label={dict.closeMenu}
            className="absolute right-6 top-6 rounded-full p-2 text-slate-600"
            autoFocus
          >
            <X className="h-7 w-7" />
          </button>

          {NAV_ANCHORS.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-bold text-slate-900"
            >
              {dict.links[key]}
            </a>
          ))}
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-semibold text-slate-500"
          >
            {dict.login}
          </a>
          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              openDemo();
            }}
            className="btn-primary mt-2 px-8 py-4 text-lg"
          >
            {dict.demo}
          </button>
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-bold text-brand-600"
          >
            {dict.cta}
          </a>
          <p className="text-sm font-medium text-slate-500">
            {dict.mobileNote}
          </p>
          <LanguageSwitcher
            locale={locale}
            label={dict.languageLabel}
            variant="inline"
          />
        </div>
      )}
    </>
  );
};
