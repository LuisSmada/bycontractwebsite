import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Briefcase, Building, Check, Minus, Rocket, Users } from "lucide-react";

const AUDIENCES = [
  {
    icon: Briefcase,
    title: "Freelances et indépendants",
    scenario:
      "Créez le client, rédigez un contrat de prestation, envoyez-le, faites-le signer, suivez son échéance. Sans Word ni boîte mail.",
  },
  {
    icon: Building,
    title: "TPE et PME",
    scenario:
      "Contrats clients, fournisseurs, NDA, abonnements : un espace commun, même sans juriste dans l’équipe.",
  },
  {
    icon: Rocket,
    title: "Startups",
    scenario:
      "NDA, prestataires, partenariats, recrutements : une solution moderne, sans projet CLM.",
  },
  {
    icon: Users,
    title: "RH et administration",
    scenario:
      "Contrats de travail, avenants, engagements de confidentialité et dates clés au même endroit.",
  },
];

const COLUMNS = [
  {
    name: "Outils dispersés",
    sub: "Word + Drive + emails + calendrier",
    highlight: false,
    rows: [
      "Rien ne relie contrat, partie et date",
      "Statut de signature à demander par email",
      "Échéances à retenir soi-même",
    ],
  },
  {
    name: "CLM Enterprise",
    sub: "Puissant, mais complexe",
    highlight: false,
    rows: [
      "Mise en place longue",
      "Formation souvent nécessaire",
      "Pensé pour des équipes juridiques",
    ],
  },
  {
    name: "BYCONTRACT",
    sub: "L’essentiel, tout de suite",
    highlight: true,
    rows: [
      "Un workflow unique, de la création à l’échéance",
      "Prise en main sans formation",
      "Pensé pour les indépendants et les PME",
    ],
  },
];

export const AudienceSection = () => (
  <section
    id="pour-qui"
    className="bg-section-soft scroll-mt-24 border-t border-slate-200 py-20 md:py-24"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Pour qui ?"
        title="La gestion contractuelle pensée pour ceux dont ce n’est pas le métier."
      />

      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {AUDIENCES.map(({ icon: Icon, title, scenario }, idx) => (
          <li key={title}>
            <FadeUpWrapper
              delay={idx * 80}
              className="h-full rounded-2xl border border-slate-200 bg-white p-7"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{scenario}</p>
            </FadeUpWrapper>
          </li>
        ))}
      </ul>

      <div className="mt-24">
        <SectionHeader
          title="La gestion contractuelle sans le projet CLM."
          subtitle="Nous n’avons pas ajouté de fonctionnalités. Nous avons supprimé la complexité inutile."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {COLUMNS.map((col, idx) => (
            <FadeUpWrapper
              key={col.name}
              delay={idx * 100}
              className={`rounded-2xl p-7 ${col.highlight ? "border-2 border-brand-500 bg-white shadow-[0_24px_60px_-28px_rgba(116,64,239,0.45)]" : "border border-slate-200 bg-white/70"}`}
            >
              <h3
                className={`text-xl font-extrabold ${col.highlight ? "text-brand-700" : "text-slate-900"}`}
              >
                {col.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500">
                {col.sub}
              </p>
              <ul className="mt-5 space-y-3.5">
                {col.rows.map((row) => (
                  <li key={row} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${col.highlight ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-400"}`}
                    >
                      {col.highlight ? (
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      ) : (
                        <Minus className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      )}
                    </span>
                    <span className="font-medium text-slate-700">{row}</span>
                  </li>
                ))}
              </ul>
            </FadeUpWrapper>
          ))}
        </div>
      </div>
    </div>
  </section>
);
