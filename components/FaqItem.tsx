"use client";

import { useScrollReveal } from "@/hooks/customHooks";
import { useId, useState } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

export const FaqItem = ({ question, answer }: FaqItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, isVisible] = useScrollReveal();
  const panelId = useId();

  return (
    <div
      ref={ref}
      className={`bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 transition-all duration-500 transform motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <h3>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full text-left px-6 py-5 flex justify-between items-center gap-4"
        >
          <span className="font-bold text-slate-900">{question}</span>
          <svg
            aria-hidden="true"
            className={`w-5 h-5 shrink-0 text-brand-600 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        hidden={!isOpen}
        className="bg-slate-50"
      >
        <p className="px-6 pb-5 pt-3 text-slate-600 leading-relaxed font-medium">
          {answer}
        </p>
      </div>
    </div>
  );
};
