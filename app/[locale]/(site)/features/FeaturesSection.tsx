"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";

interface FeatureData {
  icon: string;
  title: string;
  desc: string;
}

interface TargetData {
  title: string;
  desc: string;
}

const TARGETS_DATA: TargetData[] = [
  {
    title: "Freelances et indépendants",
    desc: "Créer un contrat de prestation, l’envoyer au client et suivre sa durée.",
  },
  {
    title: "PME",
    desc: "Centraliser les contrats clients, fournisseurs et partenaires dans un espace clair.",
  },
  {
    title: "Équipes RH",
    desc: "Créer et suivre contrats de travail, avenants et documents contractuels.",
  },
  {
    title: "Startups",
    desc: "Gérer NDA, prestations, partenariats et contrats commerciaux sans logiciel complexe.",
  },
];

const FEATURES_DATA: FeatureData[] = [
  {
    icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
    title: "Gestion des contrats",
    desc: "Retrouvez tous vos contrats depuis un tableau unique et filtrez-les.",
  },
  {
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
    title: "Éditeur intégré",
    desc: "Rédigez vos contrats directement dans BYCONTRACT sans passer par Word.",
  },
  {
    icon: "M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2",
    title: "Bibliothèque de modèles",
    desc: "Réutilisez vos modèles de NDA, prestation, contrats RH, avenants, etc.",
  },
  {
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    title: "Annuaire des parties",
    desc: "Centralisez les entreprises et personnes avec lesquelles vous contractualisez.",
  },
  {
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Échéances et rappels",
    desc: "Anticipez expirations, renouvellements et dates importantes.",
  },
  {
    icon: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",
    title: "Signature et partage",
    desc: "Partagez un contrat avec une partie externe via un parcours simple.",
  },
  {
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Suivi du cycle de vie",
    desc: "Brouillon, validation, signature, actif, expiré, archivé.",
  },
  {
    icon: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z",
    title: "Dashboard",
    desc: "Visualisez rapidement les contrats nécessitant votre attention.",
  },
];

export const FeaturesSection = () => {
  return (
    <>
      <section className="py-32 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
              8 fonctionnalités clés
            </h2>
          </FadeUpWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
            {FEATURES_DATA.map((feat, idx) => (
              <FadeUpWrapper
                key={idx}
                delay={idx * 50}
                className="py-8 border-t border-slate-100 flex gap-5"
              >
                <div className="mt-1 text-purple-500">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={feat.icon}
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </FadeUpWrapper>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <FadeUpWrapper className="lg:w-1/2 w-full relative">
              <MacWindow
                src={"/images/contractPageImage.png"}
                alt="Annuaire"
                url="app.bycontract.com/directory"
                className="max-w-lg mx-auto transform -rotate-2"
              />
            </FadeUpWrapper>

            <FadeUpWrapper delay={200} className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Toutes vos relations contractuelles au même endroit
              </h2>
              <p className="text-lg text-slate-600 mb-10 font-medium leading-relaxed">
                Chaque fiche regroupe ses contrats, informations et échéances.
                BYCONTRACT ne se limite pas aux entreprises. Une partie peut
                être :
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  { color: "bg-blue-500", label: "Une entreprise" },
                  { color: "bg-green-500", label: "Un client particulier" },
                  { color: "bg-orange-500", label: "Un freelance" },
                  { color: "bg-purple-500", label: "Un salarié" },
                  { color: "bg-pink-500", label: "Un fournisseur" },
                  { color: "bg-teal-500", label: "Un partenaire" },
                ].map((badge, idx) => (
                  <span
                    key={idx}
                    className="px-5 py-2.5 border border-slate-200 rounded-full text-sm font-semibold text-slate-700 bg-white flex items-center gap-2 shadow-sm"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${badge.color}`}
                    ></div>{" "}
                    {badge.label}
                  </span>
                ))}
              </div>
            </FadeUpWrapper>
          </div>
        </div>
      </section>

      <section className="py-32 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
              BYCONTRACT s’adapte à votre activité
            </h2>
          </FadeUpWrapper>

          <div className="space-y-0">
            {TARGETS_DATA.map((target, idx) => (
              <FadeUpWrapper
                key={idx}
                delay={idx * 100}
                className="flex flex-col md:flex-row md:items-baseline border-t border-slate-200 py-10 hover:bg-white transition-colors px-6 -mx-6 rounded-2xl group cursor-default"
              >
                <div className="md:w-1/3 mb-2 md:mb-0">
                  <h3 className="text-3xl font-extrabold text-slate-900 group-hover:text-purple-600 transition-colors">
                    {target.title}
                  </h3>
                </div>
                <div className="md:w-2/3">
                  <p className="text-xl text-slate-600 leading-relaxed font-medium">
                    {target.desc}
                  </p>
                </div>
              </FadeUpWrapper>
            ))}
          </div>
        </div>
      </section>

      {}
      <section className="py-32 bg-[#05050A] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUpWrapper className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
              La gestion contractuelle sans la complexité des solutions
              Enterprise.
            </h2>
            <p className="text-xl text-slate-400 font-medium">
              Nous ne résolvons pas exactement le même problème.
            </p>
          </FadeUpWrapper>

          <FadeUpWrapper
            delay={200}
            className="bg-[#0F111A] rounded-2xl border border-[#1F2233] overflow-hidden max-w-4xl mx-auto shadow-2xl"
          >
            <div className="grid grid-cols-2 bg-[#131520] border-b border-[#1F2233]">
              <div className="p-6 text-center font-bold text-slate-500 text-sm uppercase tracking-widest">
                Solutions traditionnelles
              </div>
              <div className="p-6 text-center font-extrabold text-purple-400 text-sm uppercase tracking-widest border-l border-[#1F2233] bg-purple-900/10">
                BYCONTRACT
              </div>
            </div>

            {[
              ["Mise en place complexe", "Prise en main rapide"],
              ["Pensées pour grands groupes", "Pensé pour indépendants et PME"],
              [
                "Nombreuses fonctionnalités inutilisées",
                "L’essentiel du cycle contractuel",
              ],
              ["Formation souvent nécessaire", "Interface simple"],
              ["Tarification élevée", "Prix accessible", true],
            ].map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-2 ${idx < 4 ? "border-b border-[#1F2233]/50" : ""}`}
              >
                <div className="p-6 text-slate-400 flex items-center justify-center text-center">
                  {row[0]}
                </div>
                <div
                  className={`p-6 flex items-center justify-center text-center border-l border-[#1F2233] bg-purple-900/5 ${row[2] ? "text-purple-400 font-bold" : "text-white font-semibold"}`}
                >
                  {row[1]}
                </div>
              </div>
            ))}
          </FadeUpWrapper>

          <FadeUpWrapper
            delay={400}
            className="mt-24 relative max-w-4xl mx-auto"
          >
            <MacWindow
              src={"/images/echeancesImage.png"}
              alt="Calendrier échéances"
              url="app.bycontract.com/alerts"
              dark={true}
              className="shadow-[0_0_50px_rgba(124,58,237,0.15)]"
            />
          </FadeUpWrapper>
        </div>
      </section>
    </>
  );
};
