"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Phone, ArrowRight, CheckCircle } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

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
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          onClose();
          setStatus("idle");
          setFormData({ name: "", email: "", phone: "" });
        }, 4000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.log(error);
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay sombre avec Blur (Glassmorphism) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-md z-100"
          />

          {/* Conteneur pour centrer le Modal */}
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
              {/* Bouton Fermer */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="absolute top-5 right-5 p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer z-50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 sm:p-10 relative z-10">
                {status === "success" ? (
                  /* --- ÉTAT DE SUCCÈS --- */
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
                      Demande confirmée !
                    </h3>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      Merci{" "}
                      <strong className="text-slate-700">
                        {formData.name}
                      </strong>
                      . Un expert BYCONTRACT va vous recontacter {"d'ici"} peu
                      pour planifier votre démonstration.
                    </p>
                  </motion.div>
                ) : (
                  /* --- FORMULAIRE --- */
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* En-tête du formulaire */}
                    <div className="mb-8">
                      <h2
                        id="demo-modal-title"
                        className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight mt-5"
                      >
                        Voir BYCONTRACT en action
                      </h2>
                      <p className="text-slate-500 font-medium">
                        Remplissez ces informations pour échanger avec un agent
                        et découvrir comment simplifier vos contrats.
                      </p>
                    </div>

                    {/* Champs de saisie */}
                    <div className="space-y-4">
                      {/* Nom */}
                      <div className="space-y-1.5">
                        <label htmlFor="demo-name" className="text-sm font-bold text-slate-700 ml-1">
                          Nom complet
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          </div>
                          <input
                            id="demo-name"
                            type="text"
                            autoComplete="name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                            placeholder="Jean Dupont"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="demo-email" className="text-sm font-bold text-slate-700 ml-1">
                          Email professionnel
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          </div>
                          <input
                            id="demo-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                            placeholder="jean@entreprise.com"
                          />
                        </div>
                      </div>

                      {/* Téléphone */}
                      <div className="space-y-1.5">
                        <label htmlFor="demo-phone" className="text-sm font-bold text-slate-700 ml-1">
                          Numéro de téléphone
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          </div>
                          <input
                            id="demo-phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all outline-none"
                            placeholder="06 12 34 56 78"
                          />
                        </div>
                      </div>
                    </div>

                    {status === "error" && (
                      <p className="text-sm text-red-500 font-medium bg-red-50 p-3 rounded-lg border border-red-100">
                        Une erreur est survenue lors de {"l'envoi"}. Veuillez
                        réessayer.
                      </p>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full mt-8 bg-brand-500 hover:bg-brand-600 cursor-pointer text-white font-bold py-4 px-4 rounded-xl shadow-[0_8px_20px_-6px_rgba(124,58,237,0.5)] hover:shadow-[0_12px_25px_-8px_rgba(124,58,237,0.6)] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5 disabled:hover:translate-y-0"
                    >
                      {status === "loading" ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Envoyer la demande <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                      Vos données sont sécurisées et ne seront jamais partagées.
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
