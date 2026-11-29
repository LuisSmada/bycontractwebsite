import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { SIGNUP_URL, TRIAL_LABEL } from "@/lib/links";
import { Check } from "lucide-react";

const INCLUDED = [
  "Jusqu’à 5 utilisateurs",
  "Contrats illimités",
  "Éditeur et bibliothèque de modèles",
  "Annuaire des parties",
  "Échéances et rappels",
  "Tableau de bord À traiter",
  "Signature simple intégrée",
];

const SECURITY = [
  "Données chiffrées",
  "Hébergement européen",
  "Authentification sécurisée",
  "Contrôle d’accès",
  "Sauvegardes",
  "Conformité RGPD",
];

export const PricingSection = () => (
  <section id="tarifs" className="bg-section-soft scroll-mt-24 border-t border-slate-200 py-20 md:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Tarifs"
        title="Un seul prix. Trente jours pour essayer."
        subtitle="Créez votre compte et commencez avec vos vrais contrats, sans carte bancaire."
      />

      <FadeUpWrapper delay={150} className="mx-auto mt-16 max-w-md">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.2)]">
          <div className="bg-brand-500 px-6 py-3 text-center text-sm font-bold text-white">
            30 jours gratuits, aucune carte bancaire requise
          </div>

          <div className="p-8 sm:p-10">
            <h3 className="text-center text-2xl font-extrabold text-slate-900">
              BYCONTRACT
            </h3>
            <p className="mt-1 text-center text-sm font-medium text-slate-500">
              Par organisation
            </p>

            <div className="my-8 text-center">
              <p className="text-lg font-bold text-slate-400 line-through decoration-2">
                24,90 €
              </p>
              <p className="flex items-end justify-center text-slate-900">
                <span className="text-7xl font-black leading-none tracking-tighter">
                  19,90
                </span>
                <span className="mb-1 ml-1 text-xl font-bold">€ HT</span>
              </p>
              <p className="mt-3 text-sm font-semibold text-slate-500">
                par mois, ou 249 € HT par an
              </p>
              <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-800">
                Tarif fondateur pour les premiers utilisateurs.
              </p>
            </div>

            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full py-4 text-base"
            >
              {TRIAL_LABEL}
            </a>
            <p className="mt-3 text-center text-sm font-medium text-slate-500">
              Aucune carte bancaire requise.
            </p>
            <p className="mt-2 text-center text-xs font-medium text-slate-500">
              Après l’essai, vos données restent accessibles en lecture seule.
            </p>

            <ul className="mt-8 space-y-3.5 border-t border-slate-100 pt-8">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-brand-500"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeUpWrapper>

      <FadeUpWrapper className="mx-auto mt-24 max-w-4xl text-center">
        <h3 className="text-2xl font-extrabold text-slate-900">
          Vos contrats sont des données sensibles
        </h3>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {SECURITY.map((item) => (
            <li
              key={item}
              className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </FadeUpWrapper>
    </div>
  </section>
);
