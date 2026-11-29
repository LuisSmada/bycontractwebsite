import { StatusBadge, StatusTone } from "@/components/StatusBadge";
import { ArrowRight } from "lucide-react";

const KPIS = [
  { label: "Contrats actifs", value: "12" },
  { label: "En attente de signature", value: "3" },
  { label: "Échéances sous 30 jours", value: "2" },
  { label: "Brouillons", value: "4" },
];

const TASKS: {
  title: string;
  detail: string;
  badge: string;
  tone: StatusTone;
  action: string;
}[] = [
  {
    title: "Préavis ACME",
    detail: "Dans 8 jours",
    badge: "Urgent",
    tone: "urgent",
    action: "Voir",
  },
  {
    title: "NDA Vercel",
    detail: "Signature en attente depuis 4 jours",
    badge: "En attente",
    tone: "pending",
    action: "Relancer",
  },
  {
    title: "Contrat fournisseur",
    detail: "Expiration dans 23 jours",
    badge: "À surveiller",
    tone: "watch",
    action: "Traiter",
  },
  {
    title: "Contrat Martin",
    detail: "Brouillon depuis 10 jours",
    badge: "Brouillon",
    tone: "draft",
    action: "Continuer",
  },
];

// Illustration de l'écran d'accueil : la liste reprend les cas d'usage décrits sur la page.
export const ActionInbox = () => (
  <div
    className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.25)] overflow-hidden"
    role="img"
    aria-label="Aperçu du bloc À traiter : préavis ACME dans 8 jours, NDA Vercel en attente de signature, contrat fournisseur à renouveler, brouillon Martin à poursuivre"
  >
    <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 border-b border-slate-100 bg-slate-50/60">
      {KPIS.map((k) => (
        <div key={k.label} className="p-4 sm:p-5">
          <p className="text-2xl font-extrabold text-slate-900">{k.value}</p>
          <p className="mt-1 text-xs font-semibold text-slate-500">{k.label}</p>
        </div>
      ))}
    </div>

    <div className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-slate-900">À traiter</h3>
        <span className="text-xs font-semibold text-slate-500">4 actions</span>
      </div>
      <ul className="space-y-3" aria-hidden="true">
        {TASKS.map((t) => (
          <li
            key={t.title}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-bold text-slate-900">{t.title}</p>
                <StatusBadge tone={t.tone}>{t.badge}</StatusBadge>
              </div>
              <p className="mt-1 text-sm text-slate-500">{t.detail}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white">
              {t.action}
              <ArrowRight className="h-4 w-4" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
