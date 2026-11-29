import Image from "next/image";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/links";

const COLUMNS = [
  {
    title: "Produit",
    links: [
      { href: "#comment-ca-marche", label: "Comment ça marche" },
      { href: "#fonctionnalites", label: "Tableau de bord et contrats" },
      { href: "#echeances", label: "Échéances et rappels" },
      { href: "#comment-ca-marche", label: "Signature de contrats" },
    ],
  },
  {
    title: "Pour qui ?",
    links: [
      { href: "#pour-qui", label: "Freelances et indépendants" },
      { href: "#pour-qui", label: "TPE et PME" },
      { href: "#pour-qui", label: "Startups" },
      { href: "#pour-qui", label: "RH et administration" },
    ],
  },
  {
    title: "Commencer",
    links: [
      { href: "#tarifs", label: "Tarifs" },
      { href: "#faq", label: "Questions fréquentes" },
      { href: SIGNUP_URL, label: "Essai gratuit 30 jours", external: true },
      { href: LOGIN_URL, label: "Connexion", external: true },
    ],
  },
];

export const Footer = () => (
  <footer className="border-t border-slate-200 bg-white pt-16 pb-10 text-slate-500">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Image
            src="/svg/BYCONTRACT.svg"
            alt="BYCONTRACT"
            className="h-auto w-24"
            width={96}
            height={32}
          />
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-slate-600">
            Le logiciel de gestion de contrats pour les indépendants, startups
            et PME : créez, signez, suivez et anticipez vos échéances, sans la
            complexité d’un CLM.
          </p>
          <p className="mt-4 text-sm font-bold text-slate-800">
            30 jours gratuits. Aucune carte bancaire.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-bold text-slate-900">{col.title}</h2>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...("external" in l
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="transition-colors hover:text-brand-600"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-14 flex flex-col gap-3 border-t border-slate-200 pt-8 text-xs md:flex-row md:justify-between">
        <p>
          &copy; 2026 BYCONTRACT, logiciel de gestion de contrats. Une solution
          éditée par Groupe BEYOND.
        </p>
        <p>
          BYCONTRACT organise et suit vos contrats ; il ne remplace pas le
          conseil d’un avocat.
        </p>
      </div>
    </div>
  </footer>
);
