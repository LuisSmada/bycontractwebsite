import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";
import { SectionHeader } from "@/components/SectionHeader";
import { BellRing, CalendarX2, Hourglass, RefreshCw } from "lucide-react";

const TYPES = [
  { icon: CalendarX2, title: "Expiration", text: "Sachez quand un contrat arrive à son terme." },
  { icon: RefreshCw, title: "Renouvellement", text: "Ne subissez plus une reconduction que vous n’aviez pas voulue." },
  { icon: Hourglass, title: "Préavis", text: "Gardez la possibilité de résilier dans les temps." },
  { icon: BellRing, title: "Échéance personnalisée", text: "Ajoutez vos propres dates importantes." },
];

export const DeadlinesSection = () => (
  <section id="echeances" className="bg-dark-glow relative scroll-mt-24 overflow-hidden py-20 text-white md:py-24">
    <div className="bg-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        dark
        eyebrow="Échéances"
        title="Le meilleur moment pour découvrir une échéance n’est pas le lendemain."
        subtitle="Vos contrats arrivent à échéance. BYCONTRACT vous prévient avant qu’il soit trop tard, pas après."
      />

      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TYPES.map(({ icon: Icon, title, text }, idx) => (
          <li key={title}>
            <FadeUpWrapper
              delay={idx * 80}
              className="h-full rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <Icon className="mb-4 h-6 w-6 text-brand-300" aria-hidden="true" />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {text}
              </p>
            </FadeUpWrapper>
          </li>
        ))}
      </ul>

      <FadeUpWrapper delay={200} className="mx-auto mt-16 max-w-4xl">
        <MacWindow
          dark
          src="/images/echeancesImage.png"
          alt="Calendrier des échéances BYCONTRACT"
          url="app.bycontract.com/echeances"
        />
      </FadeUpWrapper>
    </div>
  </section>
);
