"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";
import React from "react";

export const ProcessSection = () => {
  return (
    <>
      <section
        id="features"
        className="py-32 bg-white overflow-hidden scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center max-w-3xl mx-auto mb-24">
            <span className="text-purple-600 font-bold uppercase tracking-[0.15em] text-xs mb-4 block">
              Plus {"qu'un"} espace de stockage
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">
              Le cycle de vie complet.
            </h2>
            <p className="text-lg text-slate-600 font-medium">
              Un contrat ne s’arrête pas à sa rédaction. BYCONTRACT vous
              accompagne sur tout son cycle de vie.
            </p>
          </FadeUpWrapper>

          <FadeUpWrapper className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-4 md:gap-6 max-w-5xl mx-auto mb-32">
            <div className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full shadow-sm">
              <svg
                className="w-5 h-5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              <span className="font-bold text-slate-700">Créer</span>
            </div>
            <div className="text-slate-300 font-light text-2xl">+</div>
            <div className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full shadow-sm">
              <svg
                className="w-5 h-5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
              <span className="font-bold text-slate-700">Centraliser</span>
            </div>
            <div className="text-slate-300 font-light text-2xl">+</div>
            <div className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full shadow-sm">
              <svg
                className="w-5 h-5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
              <span className="font-bold text-slate-700">Faire signer</span>
            </div>
            <div className="text-purple-500 font-bold text-2xl">=</div>
            <div className="flex items-center gap-2 px-8 py-3 bg-purple-50 border border-purple-200 rounded-full shadow-sm">
              <svg
                className="w-5 h-5 text-purple-600 animate-pulse"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-extrabold text-purple-700">
                Suivre & Anticiper
              </span>
            </div>
          </FadeUpWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 max-w-5xl mx-auto">
            <FadeUpWrapper delay={100} className="relative">
              <div className="absolute -left-6 top-1 w-1 h-8 bg-blue-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Créer</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Générez un contrat parfait à partir {"d'un"} document vierge, de
                votre bibliothèque de modèles, ou en import. Fini les
                copiés-collés risqués.
              </p>
            </FadeUpWrapper>
            <FadeUpWrapper delay={200} className="relative">
              <div className="absolute -left-6 top-1 w-1 h-8 bg-purple-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Centraliser
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Tous les contrats sont regroupés. Filtrez instantanément par
                statut, partie, type, dates clés et documents associés.
              </p>
            </FadeUpWrapper>
            <FadeUpWrapper delay={300} className="relative">
              <div className="absolute -left-6 top-1 w-1 h-8 bg-green-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Faire signer
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Envoyez un contrat à une partie externe sans aucune friction.
                Inutile de lui imposer la création {"d'un"} compte pour signer
                légalement.
              </p>
            </FadeUpWrapper>
            <FadeUpWrapper delay={400} className="relative">
              <div className="absolute -left-6 top-1 w-1 h-8 bg-orange-500 rounded-full"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Suivre</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Gardez le contrôle total : échéances, renouvellements tacites,{" "}
                {"statuts d'avancement et historique d'activité"} centralisé.
              </p>
            </FadeUpWrapper>
          </div>
        </div>
      </section>

      {}
      <section
        id="how-it-works"
        className="py-32 bg-slate-50 border-t border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              De la création au suivi en quelques étapes
            </h2>
          </FadeUpWrapper>

          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-slate-200 transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {[
                {
                  title: "Créez ou choisissez un modèle",
                  align: "left",
                  step: 1,
                },
                {
                  title: "Ajoutez les parties concernées",
                  align: "right",
                  step: 2,
                },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className={`relative flex items-center md:justify-between flex-col ${s.align === "left" ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div
                    className={`md:w-5/12 w-full ${s.align === "left" ? "text-left md:text-right pl-20 md:pl-0 pr-0 md:pr-12" : "text-left pl-20 md:pl-12 pr-0"}`}
                  >
                    <h3 className="text-lg font-bold text-slate-900">
                      {s.title}
                    </h3>
                  </div>
                  <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-white border-[3px] border-slate-200 flex items-center justify-center transform md:-translate-x-1/2 text-slate-600 font-bold z-10">
                    {s.step}
                  </div>
                  <div className="md:w-5/12 w-full mt-2 md:mt-0"></div>
                </div>
              ))}

              <div className="relative py-8 z-20">
                <MacWindow
                  src={"/images/editContractImage.png"}
                  alt="Éditeur BYCONTRACT"
                  url="app.bycontract.com/edit"
                  className="max-w-3xl mx-auto"
                />
              </div>

              {[
                {
                  title: "Rédigez et personnalisez le contrat",
                  align: "left",
                  step: 3,
                },
                {
                  title: "Partagez ou envoyez pour signature",
                  align: "right",
                  step: 4,
                },
                { title: "Suivez son statut", align: "left", step: 5 },
              ].map((s, idx) => (
                <div
                  key={idx + 2}
                  className={`relative flex items-center md:justify-between flex-col ${s.align === "left" ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div
                    className={`md:w-5/12 w-full ${s.align === "left" ? "text-left md:text-right pl-20 md:pl-0 pr-0 md:pr-12" : "text-left pl-20 md:pl-12 pr-0"}`}
                  >
                    <h3 className="text-lg font-bold text-slate-900">
                      {s.title}
                    </h3>
                  </div>
                  <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-white border-[3px] border-slate-200 flex items-center justify-center transform md:-translate-x-1/2 text-slate-600 font-bold z-10">
                    {s.step}
                  </div>
                  <div className="md:w-5/12 w-full mt-2 md:mt-0"></div>
                </div>
              ))}

              <div className="relative flex items-center md:justify-between flex-col md:flex-row-reverse">
                <div className="md:w-5/12 text-left pl-20 md:pl-12 pr-0 w-full">
                  <h3 className="text-lg font-bold text-slate-900">
                    Recevez vos rappels {"pnmd'échéance"}
                  </h3>
                </div>
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full bg-purple-600 border-[4px] border-slate-50 flex items-center justify-center transform md:-translate-x-1/2 text-white font-bold z-10 shadow-lg">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="md:w-5/12 w-full mt-2 md:mt-0 pr-12"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
