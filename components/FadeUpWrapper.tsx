"use client";

import { useScrollReveal } from "@/hooks/customHooks";
import { ReactNode } from "react";

interface FadeUpWrapperProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const FadeUpWrapper: React.FC<FadeUpWrapperProps> = ({
  children,
  delay = 0,
  className = "",
}) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 transform motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"} ${className}`}
    >
      {children}
    </div>
  );
};
