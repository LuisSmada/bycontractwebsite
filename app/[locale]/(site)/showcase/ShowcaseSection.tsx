import { ActionInbox } from "@/components/ActionInbox";
import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";
import { StatusBadge } from "@/components/StatusBadge";
import { Building2, Check, User } from "lucide-react";
import { ReactNode } from "react";

interface ShowcaseRowProps {
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  visual: ReactNode;
  reverse?: boolean;
  tinted?: boolean;
}

const ShowcaseRow = ({
  eyebrow,
  title,
  text,
  points,
  visual,
  reverse = false,
  tinted = false,
}: ShowcaseRowProps) => (
  <div className={`py-16 md:py-20 ${tinted ? "bg-section-soft border-y border-slate-200" : "bg-white"}`}>
    <div
      className={`mx-auto flex max-w-7xl flex-col items-center gap-14 px-4 sm:px-6 lg:flex-row lg:gap-20 lg:px-8 ${reverse ? "lg:flex-row-reverse" : ""}`}
    >
      <FadeUpWrapper className="w-full lg:w-5/12">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h2>
        <p className="mt-5 text-lg font-medium leading-relaxed text-slate-600">
          {text}
        </p>
        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="font-medium">{p}</span>
            </li>
          ))}
        </ul>
      </FadeUpWrapper>

      <FadeUpWrapper delay={150} className="w-full lg:w-7/12">
        {visual}
      </FadeUpWrapper>
    </div>
  </div>
);

const PartyCard = () => (
  <div
    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.25)]"
    role="img"
    aria-label="Exemple de fiche partie : ACME SAS, entreprise, avec ses contrats et ses échéances"
  >
    <div aria-hidden="true">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Building2 className="h-6 w-6" />
        </span>
        <div>
          <p className="text-lg font-extrabold text-slate-900">ACME SAS</p>
          <p className="text-sm text-slate-500">Entreprise · Client</p>
        </div>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
        Contrats associés
      </p>
      <ul className="mt-3 space-y-2">
        {[
          ["Contrat de prestation", "Actif", "done"],
          ["Avenant n°1", "Signé", "done"],
          ["NDA", "En attente", "pending"],
        ].map(([name, status, tone]) => (
          <li
            key={name}
            className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
          >
            <span className="font-semibold text-slate-800">{name}</span>
            <StatusBadge tone={tone as "done" | "pending"}>{status}</StatusBadge>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
        Échéances liées
      </p>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-red-100 bg-red-50/60 px-4 py-3">
        <span className="font-semibold text-slate-800">
          Préavis de résiliation
        </span>
        <StatusBadge tone="urgent">Dans 8 jours</StatusBadge>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
        <User className="h-4 w-4" />
        Une partie peut aussi être une personne : Jean Dupont, un freelance, un salarié.
      </div>
    </div>
  </div>
);

export const ShowcaseSection = () => (
  <section id="fonctionnalites" className="scroll-mt-24">
    <ShowcaseRow
      eyebrow="Votre tableau de bord"
      title="Ouvrez BYCONTRACT. Sachez quoi faire."
      text="Pas de graphiques à interpréter. Un seul bloc, À traiter, qui vous montre ce qui mérite votre attention aujourd’hui."
      points={[
        "Les préavis et expirations les plus proches en premier",
        "Les signatures en attente, avec le bon bouton pour relancer",
        "Les brouillons à terminer",
      ]}
      visual={<ActionInbox />}
    />

    <ShowcaseRow
      tinted
      reverse
      eyebrow="Vos contrats"
      title="Chaque contrat, son statut, sa prochaine date."
      text="Retrouvez tous vos contrats dans un seul tableau. Filtrez par statut et sachez en un coup d’œil ce qui est signé, actif ou en attente."
      points={[
        "Du brouillon à l’archivage, un statut clair à chaque étape",
        "La bonne version, toujours au même endroit",
        "Téléchargez le document quand vous en avez besoin",
      ]}
      visual={
        <MacWindow
          src="/images/contractPageImage.png"
          alt="Liste des contrats dans BYCONTRACT"
          url="app.bycontract.com/contrats"
        />
      }
    />

    <ShowcaseRow
      eyebrow="Création et modèles"
      title="Ne repartez plus de zéro à chaque contrat."
      text="Arrêtez de repartir du dernier fichier Word trouvé dans un dossier. Rédigez dans l’éditeur intégré, à partir d’un document vierge ou de l’un de vos modèles."
      points={[
        "Une bibliothèque de modèles : NDA, prestation, RH, avenant, fournisseur",
        "Un contrat créé depuis un modèle devient indépendant : le modèle reste intact",
        "Parties, statut et dates visibles autour du document",
      ]}
      visual={
        <MacWindow
          src="/images/editContractImage.png"
          alt="Éditeur de contrat BYCONTRACT"
          url="app.bycontract.com/edition"
        />
      }
    />

    <ShowcaseRow
      tinted
      reverse
      eyebrow="Parties"
      title="Toute l’histoire d’une relation, au même endroit."
      text="Retrouvez instantanément tous les contrats liés à un client, un fournisseur ou un collaborateur. Une partie peut être une entreprise ou une personne."
      points={[
        "Coordonnées, contacts et informations légales",
        "Tous les contrats associés à la partie",
        "Les échéances à venir de cette relation",
      ]}
      visual={<PartyCard />}
    />
  </section>
);
