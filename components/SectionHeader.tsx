import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  className = "",
}: SectionHeaderProps) => (
  <FadeUpWrapper
    className={`${align === "center" ? "text-center mx-auto" : ""} max-w-3xl ${className}`}
  >
    {eyebrow && (
      <p
        className={`mb-4 text-sm font-bold uppercase tracking-[0.14em] ${dark ? "text-brand-300" : "text-brand-600"}`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] ${dark ? "text-white" : "text-slate-900"}`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-6 text-lg md:text-xl font-medium leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}
      >
        {subtitle}
      </p>
    )}
  </FadeUpWrapper>
);
