import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import {
  CalendarClock,
  CalendarDays,
  FilePlus2,
  FileText,
  FileType,
  FolderOpen,
  Mail,
  PenLine,
  Send,
  Sheet,
} from "lucide-react";

const TOOL_ICONS = [FileText, FileType, Mail, FolderOpen, Sheet, CalendarDays];
const STEP_ICONS = [FilePlus2, Send, PenLine, CalendarClock];

export const StorySection = ({ dict }: { dict: Dictionary["story"] }) => (
  <>
    <section className="bg-section-soft border-b border-slate-200 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={dict.eyebrow} title={dict.title} />

        <FadeUpWrapper className="mt-12">
          <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
            {dict.tools.map((label, idx) => {
              const Icon = TOOL_ICONS[idx];
              return (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700"
                >
                  <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  {label}
                </li>
              );
            })}
          </ul>

          <div
            className="mx-auto my-2 flex h-14 w-px flex-col items-center bg-linear-to-b from-slate-300 to-brand-500"
            aria-hidden="true"
          >
            <span className="mt-auto h-2.5 w-2.5 rounded-full bg-brand-500 ring-4 ring-brand-200" />
          </div>

          <div className="relative mx-auto mt-2 max-w-3xl">
            <div
              className="absolute -inset-3 rounded-[2rem] bg-brand-500/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl bg-linear-to-r from-brand-300 via-brand-500 to-indigo-400 p-px shadow-[0_20px_50px_-30px_rgba(116,64,239,0.4)]">
              <div className="bg-dark-glow relative overflow-hidden rounded-[calc(1.5rem-1px)] px-6 py-10 text-center sm:px-12 sm:py-12">
                <div
                  className="bg-grid-dark pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-brand-300">
                  {dict.answerEyebrow}
                </p>
                <p className="relative mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                  {dict.answerLead}{" "}
                  <span className="bg-linear-to-r from-brand-300 via-white to-brand-300 bg-clip-text text-transparent">
                    {dict.answerEmphasis}
                  </span>
                </p>
                <p className="relative mx-auto mt-4 max-w-xl text-base font-medium text-slate-300 sm:text-lg">
                  {dict.answerSub}
                </p>
              </div>
            </div>
          </div>
        </FadeUpWrapper>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-x-12 md:grid-cols-2">
          {dict.questions.map((q, idx) => (
            <li key={q}>
              <FadeUpWrapper
                delay={idx * 60}
                className="border-t border-slate-200 py-5 text-lg font-semibold leading-snug text-slate-800"
              >
                {q}
              </FadeUpWrapper>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section
      id="comment-ca-marche"
      className="scroll-mt-24 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.howEyebrow}
          title={dict.howTitle}
          subtitle={dict.howSubtitle}
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {dict.steps.map(({ title, text }, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <li key={title}>
                <FadeUpWrapper delay={idx * 100} className="relative h-full">
                  <div className="mb-5 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    {idx < dict.steps.length - 1 && (
                      <span
                        className="hidden h-px flex-1 bg-slate-200 md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-sm font-bold text-slate-400">
                    {dict.stepLabel} {idx + 1}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
                </FadeUpWrapper>
              </li>
            );
          })}
        </ol>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm font-medium text-slate-500">
          {dict.signatureNote}
        </p>
      </div>
    </section>
  </>
);
