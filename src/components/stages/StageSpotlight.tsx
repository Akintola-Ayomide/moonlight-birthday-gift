"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { INTRO_CONTENT } from "@/data/content";

interface StageSpotlightProps {
  onNext: () => void;
}

export function StageSpotlight({ onNext }: StageSpotlightProps) {
  const [exiting, setExiting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleContinue = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onNext, shouldReduceMotion ? 150 : 650);
  };

  return (
    <motion.section
      aria-label="Birthday spotlight greeting"
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1, x: exiting ? -60 : 0 }}
      transition={{ duration: shouldReduceMotion ? 0.15 : 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-between overflow-hidden bg-[var(--bg-void)] px-6 py-12 sm:py-16"
    >
      {/* Crossing soft spotlight beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 -left-24 h-[135%] w-[65%] origin-top-left -rotate-[22deg] opacity-30"
          style={{
            background:
              "linear-gradient(180deg, rgba(216,180,101,0.34) 0%, rgba(216,180,101,0.06) 55%, transparent 90%)",
            clipPath: "polygon(0 0, 24% 0, 100% 100%, 28% 100%)",
          }}
        />
        <div
          className="absolute -top-24 -right-24 h-[135%] w-[65%] origin-top-right rotate-[22deg] opacity-25"
          style={{
            background:
              "linear-gradient(180deg, rgba(232,180,200,0.3) 0%, rgba(232,180,200,0.05) 55%, transparent 90%)",
            clipPath: "polygon(76% 0, 100% 0, 72% 100%, 0 100%)",
          }}
        />
        <div className="absolute bottom-0 left-1/2 h-40 w-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(216,180,101,0.16),transparent_70%)]" />
      </div>

      {/* Top greeting lines */}
      <div className="relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-editorial text-2xl italic text-[var(--cream)] sm:text-3xl md:text-4xl"
        >
          {INTRO_CONTENT.spotlightLine1}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="font-editorial mt-2 text-2xl italic text-[var(--rose-soft)] sm:text-3xl md:text-4xl"
        >
          {INTRO_CONTENT.spotlightLine2}
        </motion.p>
      </div>

      {/* Center party-hat character & confetti */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 my-6 flex items-center justify-center"
      >
        <svg
          width="210"
          height="220"
          viewBox="0 0 210 220"
          fill="none"
          aria-label="Celebration character in a party hat"
          className="drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
        >
          {/* Confetti pieces */}
          <rect x="26" y="48" width="8" height="14" rx="2" transform="rotate(-24 26 48)" fill="#D8B465" />
          <circle cx="176" cy="54" r="5" fill="#E8B4C8" />
          <rect x="164" y="96" width="10" height="6" rx="2" transform="rotate(28 164 96)" fill="#D8B465" />
          <circle cx="38" cy="116" r="4" fill="#C93B6B" />
          <path d="M150 32L157 42L146 44Z" fill="#F5EFE4" />

          {/* Party hat */}
          <path d="M105 18L76 74H134L105 18Z" fill="#5E1228" stroke="#D8B465" strokeWidth="2" />
          <circle cx="105" cy="16" r="6" fill="#D8B465" />
          <path d="M88 52H122" stroke="#D8B465" strokeWidth="2.5" strokeDasharray="4 4" />

          {/* Character silhouette / warm gold pill figure */}
          <rect x="65" y="72" width="80" height="106" rx="40" fill="#E4BA5A" />
          {/* Overalls */}
          <path d="M66 130H144V146C144 166 127 180 105 180C83 180 66 166 66 146V130Z" fill="#232B42" />
          <rect x="84" y="136" width="42" height="22" rx="4" fill="#1B2236" />
          {/* Goggles */}
          <rect x="63" y="92" width="84" height="11" rx="4" fill="#222026" />
          <circle cx="105" cy="98" r="19" fill="#C8C4CE" stroke="#423E4A" strokeWidth="4" />
          <circle cx="105" cy="98" r="13" fill="#FAF7F2" />
          <circle cx="105" cy="98" r="6.5" fill="#4A2D1E" />
          <circle cx="107" cy="96" r="2.2" fill="#FFFFFF" />
          {/* Smile & party horn */}
          <path d="M95 123C100 127 110 127 115 123" stroke="#3A2218" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M114 123L162 110L165 119L114 126Z" fill="#C93B6B" />
          <circle cx="165" cy="114" r="5" fill="#D8B465" />
          {/* Shoes */}
          <ellipse cx="88" cy="186" rx="14" ry="7" fill="#18161B" />
          <ellipse cx="122" cy="186" rx="14" ry="7" fill="#18161B" />
        </svg>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="relative z-10"
      >
        <button
          type="button"
          onClick={handleContinue}
          className="font-reel inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--gold)]/60 bg-[var(--bg-burgundy-deep)]/90 px-7 py-3 text-xs tracking-[0.24em] text-[var(--cream)] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all hover:border-[var(--gold)] hover:bg-[var(--bg-burgundy)] hover:text-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
        >
          <span>{INTRO_CONTENT.spotlightCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>
    </motion.section>
  );
}
