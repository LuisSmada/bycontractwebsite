"use client";

import { MacWindow } from "@/components/MacWindow";
import { Check, Clock } from "lucide-react";
import { motion, Variants } from "motion/react";
import { FC } from "react";

interface IHeroSection {
  setIsDemoModalOpen: (v: boolean) => void;
}

export const HeroSection: FC<IHeroSection> = ({ setIsDemoModalOpen }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Délai entre l'apparition de chaque élément
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const titleVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 1.15,
      y: -20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        duration: 0.8,
      },
    },
  };

  return (
    <section className="relative pt-44 pb-32 lg:pt-52 lg:pb-40 overflow-hidden bg-white min-h-[95vh] flex flex-col justify-center">
      {/* Background technique */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[40px_40px] opacity-60"></div>
      <motion.div
        animate={{
          x: [-40, 40, -40],
          y: [-20, 30, -20],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-purple-100/60 blur-[100px] rounded-full pointer-events-none"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* TEXTE ET BOUTONS */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={titleVariants}
            className="text-5xl md:text-6xl lg:text-[5.5rem] font-extrabold tracking-tighter text-slate-900 mb-8 leading-[1.05]"
          >
            Gérez tous vos contrats simplement,{" "}
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-600 via-fuchsia-500 to-indigo-500">
              de la création à l’échéance.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10 font-medium leading-relaxed tracking-tight"
          >
            BYCONTRACT centralise la création, le suivi, les signatures, les
            parties et les échéances de vos contrats dans un seul espace pensé
            pour les indépendants, PME et équipes opérationnelles.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full sm:w-auto px-10 py-4 bg-linear-to-r from-purple-700 to-indigo-600 text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_8px_20px_-6px_rgba(124,58,237,0.5)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Essayer BYCONTRACT
            </button>
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full sm:w-auto px-10 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 shadow-sm rounded-full font-bold text-lg transition-colors flex items-center justify-center cursor-pointer"
            >
              Voir une démo
            </button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm font-medium text-slate-500"
          >
            Sans installation. Simple à prendre en main. Pensé pour les équipes
            qui n’ont pas besoin d’un CLM complexe.
          </motion.p>
        </motion.div>

        {/* MOCKUP FLOTTANT */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94, rotateX: 5 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          viewport={{
            once: true, // L'animation ne se joue qu'une seule fois
            margin: "-100px", // Optionnel : déclenche l'animation un peu avant que l'élément soit totalement visible
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          style={{ perspective: 2000 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Reflet au sol */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-purple-500/10 blur-[80px] rounded-full"></div>

          {/* Lévitation du dashboard */}
          <motion.div className="relative z-10">
            <MacWindow
              src="/images/dashboardImage.png"
              alt="Dashboard BYCONTRACT"
              url="app.bycontract.com"
              priority={true}
            />
          </motion.div>

          {/* Badge flottant 1 : Statut (Désynchronisé) */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 1, 0],
            }}
            transition={{
              duration: 5.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="absolute -right-8 top-1/4 bg-white rounded-2xl shadow-xl p-4 hidden lg:flex items-center gap-4 border border-slate-100 z-20"
          >
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Statut
              </p>
              <p className="text-sm font-bold text-slate-900">
                Signé par le client
              </p>
            </div>
          </motion.div>

          {/* Badge flottant 2 : Alerte (Désynchronisé) */}
          <motion.div
            animate={{
              y: [0, 10, 0],
              x: [0, -3, 0],
            }}
            transition={{
              duration: 6.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="absolute -left-8 bottom-1/4 bg-white rounded-2xl shadow-xl p-4 hidden lg:flex items-center gap-4 border border-slate-100 z-20"
          >
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Alerte
              </p>
              <p className="text-sm font-bold text-slate-900">
                Renouvellement J-30
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
