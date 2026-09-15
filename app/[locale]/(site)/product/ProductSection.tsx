"use client";

import { FadeUpWrapper } from "@/components/FadeUpWrapper";
import { AuroraText } from "@/components/ui/aurora-text";
import { Clock } from "lucide-react";
import { motion } from "motion/react";

export const ProductSection = () => {
  return (
    <>
      <section className="py-32 bg-[#0B0F19] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUpWrapper className="text-center max-w-4xl mx-auto mb-20">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold uppercase tracking-widest">
              Le constat actuel
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white leading-tight">
              Vos contrats ne devraient pas être dispersés entre Word, vos
              emails et vos dossiers.
            </h2>
            <p className="text-xl text-slate-400 font-medium">
              Une organisation fragmentée crée des failles invisibles mais
              coûteuses.
            </p>
          </FadeUpWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-55">
            <FadeUpWrapper
              delay={100}
              className="md:col-span-2 row-span-1 bg-[#15192B] border border-slate-800 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2 text-white">
                  Stockage fragmenté
                </h3>
                <p className="text-slate-400 text-base leading-relaxed max-w-md">
                  Contrats stockés à plusieurs endroits (Drive, local).
                  Difficulté à retrouver la bonne version et informations
                  dispersées.
                </p>
              </div>
            </FadeUpWrapper>

            <FadeUpWrapper
              delay={200}
              className="md:col-span-1 row-span-2 bg-[#15192B] border border-slate-800 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 blur-[60px] rounded-full"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">
                  Échéances oubliées
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Renouvellements subis et dates de préavis ratées à cause{" "}
                  {"d'une absence d'alertes"} proactives.
                </p>
              </div>
            </FadeUpWrapper>

            <FadeUpWrapper
              delay={300}
              className="md:col-span-1 row-span-1 bg-[#15192B] border border-slate-800 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2 text-white">
                  Modèles Word dupliqués
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Erreurs humaines fréquentes dues au copier-coller infini de
                  vieux fichiers avec clauses obsolètes.
                </p>
              </div>
            </FadeUpWrapper>

            <FadeUpWrapper
              delay={400}
              className="md:col-span-1 row-span-1 bg-[#15192B] border border-slate-800 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2 text-white">
                  Suivi par e-mail
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Absence totale de visibilité sur les contrats en cours,
                  signatures en attente et bloqueurs.
                </p>
              </div>
            </FadeUpWrapper>
          </div>
        </div>
      </section>

      {}
      <section className="py-32 bg-[#05050A] relative overflow-hidden border-y border-purple-900/30">
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          whileInView={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-purple-600/30 blur-[150px] rounded-full pointer-events-none"
        ></motion.div>

        <FadeUpWrapper className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.3, // Délai entre l'apparition de la ligne 1 et 2
                },
              },
            }}
            className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.8, ease: "easeOut" },
                },
              }}
              className="block mb-2 md:mb-4"
            >
              BYCONTRACT transforme cette organisation fragmentée en
            </motion.span>
            {/* <br className="hidden md:block" /> */}
            <motion.span
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 20 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: {
                    type: "spring",
                    stiffness: 150,
                    damping: 15, // Un léger rebond
                  },
                },
              }}
              className="block"
            >
              <AuroraText
                colors={["#c084fc", "#e879f9", "#818cf8", "#c084fc"]}
                className="font-extrabold"
              >
                un espace contractuel unique.
              </AuroraText>
            </motion.span>
          </motion.h2>
        </FadeUpWrapper>
      </section>
    </>
  );
};
