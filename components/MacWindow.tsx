"use client";

import Image from "next/image";
import { Lock } from "lucide-react";

interface MacWindowProps {
  src: string;
  alt: string;
  url: string;
  dark?: boolean;
  className?: string;
  priority?: boolean;
}

export const MacWindow: React.FC<MacWindowProps> = ({
  src,
  alt,
  url,
  dark = false,
  className = "",
  priority = false,
}) => {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = `https://placehold.co/1200x800/${dark ? "0F111A/ffffff" : "f8fafc/64748b"}?text=${encodeURIComponent(alt)}`;
  };
  return (
    <div
      className={`rounded-xl overflow-hidden w-full ${dark ? "bg-[#0F111A] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]" : "bg-white border border-black/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)]"} ${className}`}
    >
      <div
        className={`px-4 py-3 flex items-center ${dark ? "bg-[#151828] border-b border-white/5" : "bg-slate-50/90 border-b border-slate-200"}`}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
        </div>
        <div
          className={`mx-auto px-4 py-1 rounded-md flex items-center gap-2 text-[11px] font-semibold tracking-wide ${dark ? "bg-[#1F2233] text-slate-400" : "bg-slate-100 text-slate-500"}`}
        >
          <Lock className="w-3 h-3 opacity-70" />
          {url}
        </div>
        <div className="w-10"></div>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        priority={priority}
        // 1. Force la qualité maximale
        // quality={100}
        // 2. Désactive la compression si c'est une capture d'interface (PNG)
        unoptimized={true}
        // 3. Aide le navigateur à choisir la bonne résolution selon l'écran
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
        className={`w-full h-auto ${dark ? "opacity-90 border-t border-white/5" : "border-t border-slate-100"}`}
        onError={handleError}
      />
    </div>
  );
};
