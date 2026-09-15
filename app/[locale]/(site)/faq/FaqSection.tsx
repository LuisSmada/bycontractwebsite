"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { FaqItem } from "@/components/FaqItem";
import { FC } from "react";

interface FaqData {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqData[] = [
  {
    question: "BYCONTRACT est-il un logiciel juridique ?",
    answer:
      "BYCONTRACT est un outil de gestion contractuelle. Il aide à créer, organiser et suivre les contrats mais ne remplace pas le conseil d’un professionnel du droit.",
  },
  {
    question: "Puis-je utiliser mes propres modèles ?",
    answer:
      "Oui. Vous pouvez utiliser vos documents vierges ou créer des modèles pour les réutiliser à l'infini.",
  },
  {
    question: "Le client doit-il avoir un compte BYCONTRACT ?",
    answer:
      "Non, pour consulter ou signer un document qui lui est envoyé, la partie adverse n'a pas besoin de créer de compte.",
  },
  {
    question: "Puis-je gérer des contrats avec des particuliers ?",
    answer:
      "Oui. Une partie peut être une entreprise ou une personne physique dans votre annuaire.",
  },
];

interface IFaqSection {
  setIsDemoModalOpen: (v: boolean) => void;
}

export const FaqSection: FC<IFaqSection> = ({ setIsDemoModalOpen }) => {
  return (
    <>
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Questions Fréquentes
            </h2>
          </FadeUpWrapper>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => (
              <FaqItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-b border-slate-200">
        <FadeUpWrapper className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-8">
            BYCONTRACT évolue avec vos besoins
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-16">
            <div>
              <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-wider text-sm">
                Disponible
              </h3>
              <ul className="text-slate-600 text-sm space-y-3 font-medium">
                <li>Gestion des contrats</li>
                <li>Modèles</li>
                <li>Échéances</li>
                <li>Annuaire</li>
                <li>Éditeur</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-purple-600 mb-4 uppercase tracking-wider text-sm">
                À venir
              </h3>
              <ul className="text-slate-400 text-sm space-y-3 font-medium italic">
                <li>Workflows avancés</li>
                <li>Intégrations (API)</li>
                <li>Automatisations</li>
                <li>Analyse intelligente des contrats</li>
              </ul>
            </div>
          </div>
        </FadeUpWrapper>
      </section>

      <section
        id="demo"
        className="py-32 bg-[#05050A] relative overflow-hidden scroll-mt-24 text-center"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-100 bg-linear-to-r from-purple-600 via-fuchsia-600 to-indigo-600 blur-[120px] rounded-full opacity-30 animate-pulse-glow pointer-events-none"></div>

        <FadeUpWrapper className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Vos contrats méritent mieux qu’un dossier partagé.
          </h2>
          <p className="text-xl text-slate-300 mb-10 font-medium">
            Créez, centralisez et suivez l’ensemble de vos relations
            contractuelles depuis BYCONTRACT.
          </p>
          <button
            onClick={() => setIsDemoModalOpen(true)}
            className="inline-flex px-10 py-5 bg-white text-slate-900 rounded-full font-extrabold text-xl transition-transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Commencer avec BYCONTRACT
          </button>
        </FadeUpWrapper>
      </section>
    </>
  );
};
