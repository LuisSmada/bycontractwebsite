"use client";

import { useDemo } from "@/components/DemoProvider";
import { CurrencyTimeZoneSync } from "@/components/CurrencyTimeZoneSync";
import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import type { PriceView } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { Check } from "lucide-react";

interface IPricingSection {
  dict: Dictionary["pricing"];
  trial: Dictionary["trial"];
  price: PriceView;
  checkTimeZone: boolean;
}

export const PricingSection = ({
  dict,
  price,
  checkTimeZone,
}: IPricingSection) => {
  const { openDemo } = useDemo();

  return (
    <section
      id="tarifs"
      className="bg-section-soft scroll-mt-24 border-t border-slate-200 py-20 md:py-24"
    >
      {checkTimeZone && <CurrencyTimeZoneSync current={price.currency} />}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.eyebrow}
          title={dict.title}
          subtitle={dict.subtitle}
        />

        <FadeUpWrapper delay={150} className="mx-auto mt-10 max-w-sm">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.2)]">
            <div className="bg-brand-500 px-5 py-2.5 text-center text-xs font-bold text-white sm:text-sm">
              {dict.banner}
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="text-center text-xl font-extrabold text-slate-900">
                BYCONTRACT
              </h3>
              <p className="mt-1 text-center text-sm font-medium text-slate-500">
                {dict.perOrg}
              </p>

              <div className="my-6 text-center">
                <p className="text-base font-bold text-slate-400 line-through decoration-2">
                  {price.oldPrice}
                </p>
                <p className="flex flex-wrap items-end justify-center text-slate-900">
                  {price.symbolFirst && (
                    <span className="mb-1 mr-1 text-xl font-bold">
                      {price.symbol}
                    </span>
                  )}
                  <span className="text-5xl font-black leading-none tracking-tighter">
                    {price.number}
                  </span>
                  <span className="mb-1 ml-1 text-lg font-bold">
                    {price.symbolFirst
                      ? price.unit
                      : `${price.symbol} ${price.unit}`}
                  </span>
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-500">
                  {price.billing}
                </p>
                <p className="mt-3 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-bold text-brand-800">
                  {dict.founder}
                </p>
              </div>

              <button
                type="button"
                onClick={openDemo}
                // href={SIGNUP_URL}
                // target="_blank"
                // rel="noopener noreferrer"
                className="btn-primary w-full py-3 text-base"
              >
                {dict.demo}
              </button>
              <p className="mt-2.5 text-center text-sm font-medium text-slate-500">
                {dict.noCard}
              </p>
              <p className="mt-1.5 text-center text-xs font-medium text-slate-500">
                {dict.readOnly}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6">
                {dict.included.map((item) => (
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
            {dict.securityTitle}
          </h3>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {dict.security.map((item) => (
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
};
