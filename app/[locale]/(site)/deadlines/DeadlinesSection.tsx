import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { BellRing, CalendarX2, Hourglass, RefreshCw } from "lucide-react";

const TYPE_ICONS = [CalendarX2, RefreshCw, Hourglass, BellRing];

interface IDeadlinesSection {
  dict: Dictionary["deadlines"];
  image: string;
}

export const DeadlinesSection = ({ dict, image }: IDeadlinesSection) => (
  <section
    id="echeances"
    className="bg-dark-glow relative scroll-mt-24 overflow-hidden py-20 text-white md:py-24"
  >
    <div
      className="bg-grid-dark pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        dark
        eyebrow={dict.eyebrow}
        title={dict.title}
        subtitle={dict.subtitle}
      />

      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dict.types.map(({ title, text }, idx) => {
          const Icon = TYPE_ICONS[idx];
          return (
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
          );
        })}
      </ul>

      <FadeUpWrapper delay={200} className="mx-auto mt-16 max-w-4xl">
        <MacWindow
          dark
          src={image}
          alt={dict.alt}
          url="app.bycontract.com/deadlines"
        />
      </FadeUpWrapper>
    </div>
  </section>
);
