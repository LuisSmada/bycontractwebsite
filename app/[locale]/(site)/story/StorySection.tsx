import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CalendarClock,
  CalendarDays,
  FilePlus2,
  FileText,
  FileType,
  FolderOpen,
  Mail,
  PenLine,
  Send,
  Sheet,
} from "lucide-react";

const SCATTERED = [
  { icon: FileText, label: "Word" },
  { icon: FileType, label: "PDF" },
  { icon: Mail, label: "Emails" },
  { icon: FolderOpen, label: "Drive" },
  { icon: Sheet, label: "Excel" },
  { icon: CalendarDays, label: "Calendrier" },
];

const QUESTIONS = [
  "Un contrat existe quelque part… mais où ?",
  "Cette version est-elle la dernière ?",
  "Le client a-t-il déjà signé ?",
  "Avons-nous encore le temps de le résilier ?",
];

const STEPS = [
  {
    icon: FilePlus2,
    title: "Créer",
    text: "Partez d’un document vierge ou d’un modèle, rédigez dans l’éditeur et associez les parties.",
  },
  {
    icon: Send,
    title: "Signer",
    text: "Envoyez le contrat : le document est figé, votre client le consulte et le signe sans créer de compte.",
  },
  {
    icon: PenLine,
    title: "Suivre",
    text: "Statut, parties, version, dates : chaque contrat garde son historique au même endroit.",
  },
  {
    icon: CalendarClock,
    title: "Anticiper",
    text: "Expirations, renouvellements, préavis : vous êtes prévenu avant qu’il soit trop tard.",
  },
];

export const StorySection = () => (
  <>
    <section className="bg-section-soft border-b border-slate-200 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Le constat"
          title="Vos contrats sont partout. Votre visibilité, nulle part."
        />

        <FadeUpWrapper className="mt-12">
          <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
            {SCATTERED.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700"
              >
                <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <div
            className="mx-auto my-2 flex h-14 w-px flex-col items-center bg-linear-to-b from-slate-300 to-brand-500"
            aria-hidden="true"
          >
            <span className="mt-auto h-2.5 w-2.5 rounded-full bg-brand-500 ring-4 ring-brand-200" />
          </div>

          <div className="relative mx-auto mt-2 max-w-3xl">
            <div
              className="absolute -inset-3 rounded-[2rem] bg-brand-500/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl bg-linear-to-r from-brand-300 via-brand-500 to-indigo-400 p-px shadow-[0_20px_50px_-30px_rgba(116,64,239,0.4)]">
              <div className="bg-dark-glow relative overflow-hidden rounded-[calc(1.5rem-1px)] px-6 py-10 text-center sm:px-12 sm:py-12">
                <div
                  className="bg-grid-dark pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-brand-300">
                  La réponse
                </p>
                <p className="relative mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                  BYCONTRACT les rassemble dans{" "}
                  <span className="whitespace-nowrap bg-linear-to-r from-brand-300 via-white to-brand-300 bg-clip-text text-transparent">
                    un seul workflow.
                  </span>
                </p>
                <p className="relative mx-auto mt-4 max-w-xl text-base font-medium text-slate-300 sm:text-lg">
                  Un contrat, ses parties, son statut et ses dates : tout au
                  même endroit.
                </p>
              </div>
            </div>
          </div>
        </FadeUpWrapper>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-x-12 md:grid-cols-2">
          {QUESTIONS.map((q, idx) => (
            <li key={q}>
              <FadeUpWrapper
                delay={idx * 60}
                className="border-t border-slate-200 py-5 text-lg font-semibold leading-snug text-slate-800"
              >
                {q}
              </FadeUpWrapper>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section
      id="comment-ca-marche"
      className="scroll-mt-24 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Comment ça marche"
          title="Créer, signer, suivre, anticiper."
          subtitle="Un contrat n’est pas un fichier. C’est un engagement qui vit, change de statut et arrive à échéance."
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {STEPS.map(({ icon: Icon, title, text }, idx) => (
            <li key={title}>
              <FadeUpWrapper delay={idx * 100} className="relative h-full">
                <div className="mb-5 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  {idx < STEPS.length - 1 && (
                    <span
                      className="hidden h-px flex-1 bg-slate-200 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-sm font-bold text-slate-400">
                  Étape {idx + 1}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </FadeUpWrapper>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm font-medium text-slate-500">
          Signature simple intégrée : consentement, signature dessinée,
          horodatage, document verrouillé. Un prestataire de signature
          électronique spécialisé est prévu.
        </p>
      </div>
    </section>
  </>
);
