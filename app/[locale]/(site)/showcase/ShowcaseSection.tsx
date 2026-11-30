import { ActionInbox } from "@/components/ActionInbox";
import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { MacWindow } from "@/components/MacWindow";
import { StatusBadge, StatusTone } from "@/components/StatusBadge";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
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
  <div
    className={`py-16 md:py-20 ${tinted ? "bg-section-soft border-y border-slate-200" : "bg-white"}`}
  >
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

const CONTRACT_TONES: StatusTone[] = ["done", "done", "pending"];

const PartyCard = ({ dict }: { dict: Dictionary["party"] }) => (
  <div
    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.25)]"
    role="img"
    aria-label={dict.ariaLabel}
  >
    <div aria-hidden="true">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Building2 className="h-6 w-6" />
        </span>
        <div>
          <p className="text-lg font-extrabold text-slate-900">{dict.name}</p>
          <p className="text-sm text-slate-500">{dict.meta}</p>
        </div>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
        {dict.contractsLabel}
      </p>
      <ul className="mt-3 space-y-2">
        {dict.contracts.map(({ name, status }, idx) => (
          <li
            key={name}
            className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
          >
            <span className="font-semibold text-slate-800">{name}</span>
            <StatusBadge tone={CONTRACT_TONES[idx]}>{status}</StatusBadge>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
        {dict.deadlinesLabel}
      </p>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-red-100 bg-red-50/60 px-4 py-3">
        <span className="font-semibold text-slate-800">{dict.deadline}</span>
        <StatusBadge tone="urgent">{dict.deadlineBadge}</StatusBadge>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
        <User className="h-4 w-4 shrink-0" />
        {dict.note}
      </div>
    </div>
  </div>
);

interface IShowcaseSection {
  dict: Dictionary["showcase"];
  inbox: Dictionary["inbox"];
  party: Dictionary["party"];
  images: Dictionary["images"];
}

export const ShowcaseSection = ({
  dict,
  inbox,
  party,
  images,
}: IShowcaseSection) => {
  const [dashboard, contracts, editor, parties] = dict.rows;

  return (
    <section id="fonctionnalites" className="scroll-mt-24">
      <ShowcaseRow {...dashboard} visual={<ActionInbox dict={inbox} />} />

      <ShowcaseRow
        {...contracts}
        tinted
        reverse
        visual={
          <MacWindow
            src={images.contracts}
            alt={dict.contractsAlt}
            url="app.bycontract.com/contracts"
          />
        }
      />

      <ShowcaseRow
        {...editor}
        visual={
          <MacWindow
            src={images.editor}
            alt={dict.editorAlt}
            url="app.bycontract.com/editor"
          />
        }
      />

      <ShowcaseRow
        {...parties}
        tinted
        reverse
        visual={<PartyCard dict={party} />}
      />
    </section>
  );
};
