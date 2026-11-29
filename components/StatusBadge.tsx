import { ReactNode } from "react";

export type StatusTone = "urgent" | "watch" | "pending" | "draft" | "done";

const TONES: Record<StatusTone, string> = {
  urgent: "bg-red-50 text-red-700 ring-red-200",
  watch: "bg-amber-50 text-amber-800 ring-amber-200",
  pending: "bg-blue-50 text-blue-700 ring-blue-200",
  draft: "bg-slate-100 text-slate-600 ring-slate-200",
  done: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export const StatusBadge = ({
  tone,
  children,
}: {
  tone: StatusTone;
  children: ReactNode;
}) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${TONES[tone]}`}
  >
    {children}
  </span>
);
