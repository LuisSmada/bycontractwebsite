"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, ArrowRight, CheckCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary["demo"];
}

const INPUT_CLASS =
  "block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none";
const ICON_CLASS =
  "h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors";

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  locale,
  dict,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  // Champ piège : invisible pour les humains, rempli par les robots.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/request-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website, locale }),
      });

      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          onClose();
          setStatus("idle");
          setFormData({ name: "", email: "", phone: "" });
          setWebsite("");
        }, 4000);
      } else {
        setErrorMessage(
          response.status === 429
            ? dict.errorRateLimit
            : response.status === 400
              ? dict.errorInvalid
              : dict.error,
        );
        setStatus("error");
      }
    } catch (error) {
      console.log(error);
      setErrorMessage(dict.error);
      setStatus("error");
    }
  };

  const fields = [
    {
      id: "demo-name",
      key: "name",
      type: "text",
      autoComplete: "name",
      label: dict.nameLabel,
      placeholder: dict.namePlaceholder,
      Icon: User,
    },
    {
      id: "demo-email",
      key: "email",
      type: "email",
      autoComplete: "email",
      label: dict.emailLabel,
      placeholder: dict.emailPlaceholder,
      Icon: Mail,
    },
    {
      id: "demo-phone",
      key: "phone",
      type: "tel",
      autoComplete: "tel",
      label: dict.phoneLabel,
      placeholder: dict.phonePlaceholder,
      Icon: Phone,
    },
  ] as const;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-md z-100"
          />

          <div className="fixed inset-0 flex items-center justify-center z-101 p-4 sm:p-6 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden pointer-events-auto"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={dict.close}
                className="absolute top-5 right-5 p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer z-50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 sm:p-10 relative z-10">
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                      className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 border border-green-100"
                    >
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </motion.div>
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">
                      {dict.successTitle}
                    </h3>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      {dict.successBefore}
                      <strong className="text-slate-700">
                        {formData.name}
                      </strong>
                      {dict.successAfter}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="mb-8">
                      <h2
                        id="demo-modal-title"
                        className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight mt-5"
                      >
                        {dict.title}
                      </h2>
                      <p className="text-slate-500 font-medium">
                        {dict.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {fields.map(
                        ({ id, key, type, autoComplete, label, placeholder, Icon }) => (
                          <div key={id} className="space-y-1.5">
                            <label
                              htmlFor={id}
                              className="text-sm font-bold text-slate-700 ml-1"
                            >
                              {label}
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Icon className={ICON_CLASS} />
                              </div>
                              <input
                                id={id}
                                type={type}
                                autoComplete={autoComplete}
                                required
                                value={formData[key]}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    [key]: e.target.value,
                                  })
                                }
                                className={INPUT_CLASS}
                                placeholder={placeholder}
                              />
                            </div>
                          </div>
                        ),
                      )}
                    </div>

                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {status === "error" && (
                      <p
                        role="alert"
                        className="text-sm text-red-500 font-medium bg-red-50 p-3 rounded-lg border border-red-100"
                      >
                        {errorMessage || dict.error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full mt-8 bg-brand-500 hover:bg-brand-600 cursor-pointer text-white font-bold py-4 px-4 rounded-xl shadow-[0_8px_20px_-6px_rgba(124,58,237,0.5)] hover:shadow-[0_12px_25px_-8px_rgba(124,58,237,0.6)] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5 disabled:hover:translate-y-0"
                    >
                      {status === "loading" ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          {dict.submit} <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                      {dict.privacy}
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
