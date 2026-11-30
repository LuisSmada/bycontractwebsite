"use client";

import { MacWindow } from "@/components/MacWindow";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { SIGNUP_URL } from "@/lib/links";
import { Check, Clock } from "lucide-react";
import { motion, Variants } from "motion/react";

interface IHeroSection {
  dict: Dictionary["hero"];
  trial: Dictionary["trial"];
  image: string;
}

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const HeroSection = ({ dict, trial, image }: IHeroSection) => (
  <section
    id="top"
    className="relative overflow-hidden bg-white pt-36 pb-20 lg:pt-44 lg:pb-24"
  >
    <div
      className="bg-hero-glow pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
    <div
      className="bg-grid-fade pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto mb-16 max-w-4xl text-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={item}
          className="mx-auto mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-center text-sm font-semibold text-balance text-brand-700 shadow-sm backdrop-blur"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-brand-500"
            aria-hidden="true"
          />
          {dict.badge}
        </motion.p>

        <motion.h1
          variants={item}
          className="mb-7 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-6xl lg:text-[5rem]"
        >
          {dict.titleStart}{" "}
          <span className="text-brand-500">{dict.titleEmphasis}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mb-10 max-w-2xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl"
        >
          {dict.subtitle}
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full px-8 py-4 text-lg sm:w-auto"
          >
            {trial.label}
          </a>
          <a
            href="#comment-ca-marche"
            className="btn-secondary w-full px-8 py-4 text-lg sm:w-auto"
          >
            {dict.secondaryCta}
          </a>
        </motion.div>

        <motion.p
          variants={item}
          className="mt-5 text-sm font-semibold text-slate-500"
        >
          {trial.note}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        className="mockup-glow relative isolate mx-auto max-w-5xl"
      >
        <MacWindow
          src={image}
          alt={dict.dashboardAlt}
          url="app.bycontract.com"
          priority
        />

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          className="absolute -right-8 top-1/4 z-20 hidden items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl xl:flex"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {dict.statusLabel}
            </p>
            <p className="text-sm font-bold text-slate-900">
              {dict.statusValue}
            </p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
          className="absolute -left-8 bottom-1/4 z-20 hidden items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl xl:flex"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {dict.deadlineLabel}
            </p>
            <p className="text-sm font-bold text-slate-900">
              {dict.deadlineValue}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);
