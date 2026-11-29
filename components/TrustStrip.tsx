import { CalendarCheck, CreditCard, Globe2, UserCheck } from "lucide-react";

const ITEMS = [
  { icon: CreditCard, label: "Aucune carte bancaire" },
  { icon: UserCheck, label: "Signature sans compte pour votre client" },
  { icon: CalendarCheck, label: "Alertes d’échéances" },
  { icon: Globe2, label: "Hébergement européen" },
];

export const TrustStrip = () => (
  <section
    aria-label="Points clés"
    className="border-y border-slate-200 bg-white"
  >
    <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
      {ITEMS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-3 text-sm font-semibold text-slate-700"
        >
          <Icon className="h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  </section>
);
