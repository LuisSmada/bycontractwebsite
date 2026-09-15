"use client";

import { FC, useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";

interface INavbar {
  setIsDemoModalOpen: (v: boolean) => void;
}

export const Navbar: FC<INavbar> = ({ setIsDemoModalOpen }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.1,
        }}
        className={`fixed w-full z-50 transition-[padding,top] duration-300 ${isScrolled ? "top-2 px-4" : "top-4 px-4 sm:px-6 lg:px-8"}`}
      >
        <nav
          className={`max-w-5xl mx-auto rounded-full px-6 flex justify-between items-center transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-slate-200 py-3" : "bg-white/70 backdrop-blur-lg border border-slate-200/80 py-4"}`}
        >
          <div
            className="shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Image
              src={"/svg/BYCONTRACT.svg"}
              alt="BYCONTRACT Logo"
              className="w-25"
              width={32}
              height={32}
              loading="eager"
            />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {["features", "how-it-works", "pricing"].map((tab) => {
              return (
                <a
                  key={tab}
                  href={tab} // Gardé pour l'accessibilité ou au cas où le JS est désactivé
                  className="text-sm font-bold text-slate-600 hover:text-purple-600 transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.getElementById(tab);
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  {tab === "features"
                    ? "Produit"
                    : tab === "pricing"
                      ? "Tarifs"
                      : "Processus"}
                </a>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://bycontractnew-production.up.railway.app"
              className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors px-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connexion
            </a>
            <a
              onClick={() => setIsDemoModalOpen(true)}
              className="btn-premium px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer"
            >
              Demander une démo
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-slate-600 p-2"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </motion.div>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-100 bg-white/95 backdrop-blur-xl flex-col justify-center items-center space-y-8 transition-all duration-300 ${isMobileMenuOpen ? "opacity-100 flex" : "opacity-0 hidden"}`}
      >
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-8 right-8 text-slate-500 p-2"
        >
          <X className="h-8 w-8" />
        </button>

        {["features", "how-it-works", "pricing"].map((tab) => {
          return (
            <a
              key={tab}
              href={tab} // Gardé pour l'accessibilité ou au cas où le JS est désactivé
              className="text-2xl font-bold text-slate-900 hover:text-purple-600"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                const target = document.getElementById(tab);
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {tab === "features"
                ? "Produit"
                : tab === "pricing"
                  ? "Tarifs"
                  : "Processus"}
            </a>
          );
        })}
        <a
          href="https://bycontractnew-production.up.railway.app"
          className="text-2xl font-bold text-slate-600 mt-8"
          target="_blank"
          rel="noopener noreferrer"
        >
          Connexion
        </a>
        <a
          onClick={() => setIsDemoModalOpen(true)}
          className="btn-premium px-10 py-4 rounded-full text-xl font-bold mt-4"
        >
          Demander une démo
        </a>
      </div>
    </>
  );
};
