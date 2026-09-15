"use client";

import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="bg-white text-slate-500 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Image
              src={"/svg/BYCONTRACT.svg"}
              alt="BYCONTRACT Logo"
              className="w-18"
              width={32}
              height={32}
              loading="eager"
            />
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a
              href="#features"
              className="hover:text-slate-900 transition-colors"
            >
              Produit
            </a>
            <a
              href="#pricing"
              className="hover:text-slate-900 transition-colors"
            >
              Tarifs
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Mentions légales
            </a>
          </div>
          <p className="text-xs">
            &copy; 2026 BYCONTRACT. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
