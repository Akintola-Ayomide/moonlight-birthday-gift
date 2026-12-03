"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INTRO_CONTENT } from "@/data/content";

interface StageCurtainProps {
  onComplete: () => void;
}

export function StageCurtain({ onComplete }: StageCurtainProps) {
  const [opening, setOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(
      onComplete,
      shouldReduceMotion ? 250 : 2100
    );
  };

  return (
    <section
      aria-label="Opening cinema curtain"
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[var(--bg-void)]"
    >
      {/* Left curtain panel */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: opening ? "-103%" : 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 2.0,
          ease: [0.72, 0, 0.22, 1],
        }}
        className="velvet-curtain absolute inset-y-0 left-0 w-1/2 border-r border-[var(--gold)]/30"
      >
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/60 to-transparent" />
      </motion.div>

      {/* Right curtain panel */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: opening ? "103%" : 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 2.0,
          ease: [0.72, 0, 0.22, 1],
        }}
        className="velvet-curtain absolute inset-y-0 right-0 w-1/2 border-l border-[var(--gold)]/30"
      >
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/60 to-transparent" />
      </motion.div>

      {/* Center warm seam light */}
      <motion.div
        animate={{ opacity: opening ? 0 : [0.45, 0.85, 0.45] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--gold)] to-transparent shadow-[0_0_20px_rgba(216,180,101,0.5)]"
      />

      {/* Interactive tap zone */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={INTRO_CONTENT.curtainPrompt}
        className="group relative z-10 flex h-full w-full cursor-pointer flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        <motion.div
          animate={
            opening
              ? { opacity: 0, scale: 0.9 }
              : shouldReduceMotion
              ? { opacity: 1 }
              : { rotate: [-3, 3, -3], y: [0, -6, 0] }
          }
          transition={
            opening
              ? { duration: 0.45 }
              : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="mb-8 flex flex-col items-center"
        >
          {/* Bespoke Popcorn Bucket SVG */}
          <svg
            width="84"
            height="92"
            viewBox="0 0 84 92"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_14px_26px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-105"
          >
            {/* Popcorn puffs */}
            <circle cx="28" cy="24" r="10" fill="#F5EFE4" />
            <circle cx="42" cy="18" r="12" fill="#FFF8EB" />
            <circle cx="56" cy="24" r="10" fill="#F2E4C8" />
            <circle cx="34" cy="29" r="9" fill="#E9D6B0" />
            <circle cx="50" cy="29" r="9" fill="#FFF8EB" />
            <circle cx="42" cy="28" r="9" fill="#F5EFE4" />
            {/* Bucket body */}
            <path d="M18 32H66L58 84H26L18 32Z" fill="#5E1228" />
            <path d="M27 32H35L33 84H28L27 32Z" fill="#F5EFE4" opacity="0.92" />
            <path d="M49 32H57L56 84H51L49 32Z" fill="#F5EFE4" opacity="0.92" />
            <path d="M39 32H45L44.5 84H39.5L39 32Z" fill="#D8B465" opacity="0.85" />
            <rect x="15" y="30" width="54" height="6" rx="2" fill="#D8B465" />
          </svg>
        </motion.div>

        <motion.span
          animate={{ opacity: opening ? 0 : [0.55, 1, 0.55] }}
          transition={
            opening
              ? { duration: 0.35 }
              : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          }
          className="font-reel rounded-full border border-[var(--gold)]/35 bg-black/55 px-5 py-2.5 text-xs tracking-[0.26em] text-[var(--cream)] uppercase backdrop-blur-sm transition-colors group-hover:border-[var(--gold)] group-hover:text-[var(--gold)]"
        >
          {INTRO_CONTENT.curtainPrompt}
        </motion.span>
      </button>
    </section>
  );
}
