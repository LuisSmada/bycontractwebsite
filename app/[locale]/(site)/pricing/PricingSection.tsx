"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";

export const PricingSection = () => {
  return (
    <>
      <section
        id="pricing"
        className="py-32 bg-white relative scroll-mt-24 border-y border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUpWrapper className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Un prix simple, sans complexité.
            </h2>
          </FadeUpWrapper>

          <FadeUpWrapper delay={200} className="max-w-md mx-auto relative">
            <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden relative z-10 shadow-2xl">
              <div className="bg-purple-600 text-white text-center py-2.5 text-xs font-bold tracking-[0.2em] uppercase shadow-inner">
                Offre de lancement
              </div>

              <div className="p-10">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-extrabold text-slate-900">
                    BYCONTRACT
                  </h3>
                  <p className="text-slate-500 text-sm mt-1 font-medium">
                    Par organisation.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-1 mb-8">
                  <span className="text-2xl text-slate-400 line-through font-bold decoration-2">
                    24,90€
                  </span>
                  <div className="flex items-end text-purple-600">
                    <span className="text-7xl font-black tracking-tighter leading-none">
                      19,90
                    </span>
                    <span className="text-2xl font-bold mb-1 ml-1 text-slate-900">
                      € HT
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-500 mt-3 uppercase tracking-wider">
                    / mois (ou 249 € HT / an)
                  </span>
                </div>

                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-8 text-sm text-purple-800 text-center font-bold">
                  Rejoignez les premiers utilisateurs de BYCONTRACT et
                  bénéficiez du tarif fondateur.
                </div>

                <a
                  href="#demo"
                  className="btn-premium block w-full py-4 text-center font-bold rounded-xl transition-all shadow-lg text-sm"
                >
                  Essayer BYCONTRACT
                </a>

                <div className="mt-10">
                  <ul className="space-y-4">
                    {[
                      "Jusqu’à 5 utilisateurs",
                      "Contrats illimités",
                      "Modèles & Annuaire",
                      "Échéances et rappels",
                      "Gestion du cycle de vie & Dashboard",
                      "Signature électronique disponible selon l'offre",
                    ].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-slate-700 text-sm font-medium"
                      >
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>{" "}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeUpWrapper>
        </div>
      </section>

      <section className="py-24 bg-white border-b border-slate-200">
        <FadeUpWrapper className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">
            Vos contrats sont des données sensibles
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Données chiffrées",
              "Hébergement européen",
              "Authentification sécurisée",
              "Contrôle d’accès",
              "Sauvegardes",
              "Conformité RGPD",
            ].map((item) => (
              <span
                key={item}
                className="px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-slate-700 font-bold text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeUpWrapper>
      </section>
    </>
  );
};
