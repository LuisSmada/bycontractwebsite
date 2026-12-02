"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { useDemo } from "@/components/DemoProvider";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { SIGNUP_URL } from "@/lib/links";

export const FinalCta = ({ dict }: { dict: Dictionary["cta"] }) => {
  const { openDemo } = useDemo();

  return (
    <section
      id="cta"
      className="bg-dark-glow relative overflow-hidden py-20 text-center text-white md:py-28"
    >
      <div
        className="bg-grid-dark pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <FadeUpWrapper className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
          {dict.title}
        </h2>
        <p className="mt-6 text-lg font-medium text-slate-300 md:text-xl">
          {dict.subtitle}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full px-9 py-4 text-lg sm:w-auto"
          >
            {dict.primary}
          </a>
          <button
            type="button"
            onClick={openDemo}
            className="w-full rounded-full border border-white/20 px-9 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10 sm:w-auto cursor-pointer"
          >
            {dict.demo}
          </button>
        </div>
        <p className="mt-5 text-sm font-medium text-slate-400">{dict.note}</p>
      </FadeUpWrapper>
    </section>
  );
};
