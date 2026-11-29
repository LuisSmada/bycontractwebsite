"use client";

import { LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#comment-ca-marche", label: "Comment ça marche" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
];

export const Navbar = () => {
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
          aria-label="Navigation principale"
          className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border bg-white/85 px-5 backdrop-blur-lg transition-all duration-300 ${isScrolled ? "border-slate-200 py-2.5 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.12)]" : "border-slate-200/70 py-3.5"}`}
        >
          <a href="#top" aria-label="BYCONTRACT, retour en haut" className="shrink-0">
            <Image
              src="/svg/BYCONTRACT.svg"
              alt="BYCONTRACT"
              className="w-25 h-auto"
              width={100}
              height={32}
              loading="eager"
            />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              Connexion
            </a>
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Essayer gratuitement
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="rounded-full p-2 text-slate-700 md:hidden"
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
          aria-label="Menu"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-7 bg-white/97 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fermer le menu"
            className="absolute right-6 top-6 rounded-full p-2 text-slate-600"
            autoFocus
          >
            <X className="h-7 w-7" />
          </button>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-bold text-slate-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl font-semibold text-slate-500"
          >
            Connexion
          </a>
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-2 px-8 py-4 text-lg"
          >
            Essayer gratuitement
          </a>
          <p className="text-sm font-medium text-slate-500">
            30 jours gratuits, sans carte bancaire.
          </p>
        </div>
      )}
    </>
  );
};
