"use client";

import { useScrollReveal } from "@/hooks/customHooks";
import { useState } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

export const FaqItem = ({ question, answer }: FaqItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-slate-300 transition-all duration-500 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
      >
        <span className="font-bold text-slate-900">{question}</span>
        <svg
          className={`w-5 h-5 text-purple-600 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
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
      <div
        className="transition-all duration-300 ease-in-out bg-slate-50"
        style={{
          maxHeight: isOpen ? "500px" : "0",
          opacity: isOpen ? 1 : 0,
          overflow: "hidden",
        }}
      >
        <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed font-medium">
          {answer}
        </div>
      </div>
    </div>
  );
};
