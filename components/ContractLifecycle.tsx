"use client";

import { StatusBadge, type StatusTone } from "@/components/StatusBadge";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { ArrowRight, FileText } from "lucide-react";
import { useState } from "react";

const STEP_TONES: StatusTone[] = [
  "draft",
  "pending",
  "done",
  "done",
  "watch",
  "draft",
];

const INITIAL_STEP = 3;

export const ContractLifecycle = ({
  dict,
}: {
  dict: Dictionary["lifecycle"];
}) => {
  const [active, setActive] = useState(INITIAL_STEP);
  const step = dict.steps[active];

  return (
    <div
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.25)] sm:p-6"
      role="group"
      aria-label={dict.ariaLabel}
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <FileText className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold text-slate-900">
              {dict.contractName}
            </p>
            <p className="truncate text-sm text-slate-500">{dict.partyName}</p>
          </div>
        </div>
        <StatusBadge tone={STEP_TONES[active]}>{step.status}</StatusBadge>
      </div>

      <ol className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {dict.steps.map(({ label }, idx) => {
          const isActive = idx === active;
          const isPast = idx < active;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => setActive(idx)}
                aria-current={isActive ? "step" : undefined}
                className={`flex w-full flex-col items-center gap-2 rounded-xl px-1 py-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${
                  isActive
                    ? "bg-brand-50 ring-1 ring-brand-200"
                    : "hover:bg-slate-50"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    isActive
                      ? "bg-brand-600 text-white"
                      : isPast
                        ? "bg-brand-100 text-brand-700"
                        : "bg-slate-100 text-slate-500"
                  }`}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <span
                  className={`text-xs leading-tight font-bold ${
                    isActive ? "text-brand-700" : "text-slate-600"
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div
        className="mt-5 grid rounded-xl border border-slate-100 bg-slate-50/70 p-4"
        aria-live="polite"
      >
        {dict.steps.map(({ label, detail, next }, idx) => (
          <div
            key={label}
            className={`col-start-1 row-start-1 ${idx === active ? "" : "invisible"}`}
            aria-hidden={idx === active ? undefined : true}
          >
            <p className="font-semibold leading-relaxed text-slate-800">
              {detail}
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm font-medium text-slate-500">
              <ArrowRight
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
              <span>
                <span className="font-bold text-slate-700">
                  {dict.nextLabel}{" "}
                </span>
                {next}
              </span>
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs font-medium text-slate-400">
        {dict.hint}
      </p>
    </div>
  );
};
