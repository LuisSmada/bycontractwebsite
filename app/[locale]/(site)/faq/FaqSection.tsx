import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { FaqItem } from "@/components/FaqItem";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export const FaqSection = ({ dict }: { dict: Dictionary["faq"] }) => (
  <>
    <section
      id="faq"
      className="scroll-mt-24 border-t border-slate-200 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title={dict.title} />
        <div className="mt-14 space-y-3">
          {dict.items.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-slate-200 bg-slate-50 py-16">
      <FadeUpWrapper className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
          {dict.roadmapTitle}
        </h2>
        <div className="mt-12 grid gap-6 text-left md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-emerald-700">
              {dict.availableLabel}
            </h3>
            <ul className="space-y-3 font-medium text-slate-700">
              {dict.available.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-brand-600">
              {dict.upcomingLabel}
            </h3>
            <ul className="space-y-3 font-medium text-slate-500">
              {dict.upcoming.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </FadeUpWrapper>
    </section>
  </>
);
