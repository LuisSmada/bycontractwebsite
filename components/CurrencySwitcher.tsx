"use client";

import { CURRENCIES, CURRENCY_COOKIE, type Currency } from "@/lib/currency";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

interface CurrencySwitcherProps {
  current: Currency;
  label: string;
}

// Le choix est mémorisé dans un cookie ; la page est ensuite rechargée côté serveur avec la nouvelle devise.
export const CurrencySwitcher = ({ current, label }: CurrencySwitcherProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const choose = (currency: Currency) => {
    if (currency === current) return;
    document.cookie = `${CURRENCY_COOKIE}=${currency}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <div className="mt-10 flex flex-col items-center gap-2">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
      <div
        role="group"
        aria-label={label}
        aria-busy={isPending}
        className={`flex flex-wrap justify-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm transition-opacity ${isPending ? "opacity-60" : ""}`}
      >
        {CURRENCIES.map((currency) => (
          <button
            key={currency}
            type="button"
            onClick={() => choose(currency)}
            aria-pressed={currency === current}
            disabled={isPending}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${currency === current ? "bg-brand-500 text-white" : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"}`}
          >
            {currency}
          </button>
        ))}
      </div>
    </div>
  );
};
