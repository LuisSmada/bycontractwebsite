import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { CalendarCheck, CreditCard, Globe2, UserCheck } from "lucide-react";

const ICONS = [CreditCard, UserCheck, CalendarCheck, Globe2];

export const TrustStrip = ({ dict }: { dict: Dictionary["trust"] }) => (
  <section
    aria-label={dict.ariaLabel}
    className="border-y border-slate-200 bg-white"
  >
    <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
      {dict.items.map((label, idx) => {
        const Icon = ICONS[idx];
        return (
          <li
            key={label}
            className="flex items-center gap-3 text-sm font-semibold text-slate-700"
          >
            <Icon className="h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
            {label}
          </li>
        );
      })}
    </ul>
  </section>
);
