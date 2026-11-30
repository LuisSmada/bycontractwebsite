import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { Briefcase, Building, Check, Minus, Rocket, Users } from "lucide-react";

const AUDIENCE_ICONS = [Briefcase, Building, Rocket, Users];
const HIGHLIGHT_COLUMN = 2;

export const AudienceSection = ({ dict }: { dict: Dictionary["audience"] }) => (
  <section
    id="pour-qui"
    className="bg-section-soft scroll-mt-24 border-t border-slate-200 py-20 md:py-24"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeader eyebrow={dict.eyebrow} title={dict.title} />

      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {dict.items.map(({ title, scenario }, idx) => {
          const Icon = AUDIENCE_ICONS[idx];
          return (
            <li key={title}>
              <FadeUpWrapper
                delay={idx * 80}
                className="h-full rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">{scenario}</p>
              </FadeUpWrapper>
            </li>
          );
        })}
      </ul>

      <div className="mt-24">
        <SectionHeader
          title={dict.compareTitle}
          subtitle={dict.compareSubtitle}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {dict.columns.map((col, idx) => {
            const highlight = idx === HIGHLIGHT_COLUMN;
            return (
              <FadeUpWrapper
                key={col.name}
                delay={idx * 100}
                className={`rounded-2xl p-7 ${highlight ? "border-2 border-brand-500 bg-white shadow-[0_24px_60px_-28px_rgba(116,64,239,0.45)]" : "border border-slate-200 bg-white/70"}`}
              >
                <h3
                  className={`text-xl font-extrabold ${highlight ? "text-brand-700" : "text-slate-900"}`}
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
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${highlight ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-400"}`}
                      >
                        {highlight ? (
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
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
