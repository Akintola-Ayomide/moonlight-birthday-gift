"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INTRO_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

interface StageCurtainProps {
  onComplete: () => void;
}

export function StageCurtain({ onComplete }: StageCurtainProps) {
  const [opening, setOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { startBackgroundMusic } = useBackgroundAudio();

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    void startBackgroundMusic();
    window.setTimeout(onComplete, shouldReduceMotion ? 250 : 2500);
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
          duration: shouldReduceMotion ? 0.2 : 2.4,
          ease: [0.7, 0, 0.2, 1],
        }}
        className="velvet-curtain absolute inset-y-0 left-0 w-1/2 border-r border-[var(--lavender)]/30"
      >
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/65 to-transparent" />
      </motion.div>

      {/* Right curtain panel */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: opening ? "103%" : 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 2.4,
          ease: [0.7, 0, 0.2, 1],
        }}
        className="velvet-curtain absolute inset-y-0 right-0 w-1/2 border-l border-[var(--lavender)]/30"
      >
        <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/65 to-transparent" />
      </motion.div>

      {/* Center soft lilac seam light */}
      <motion.div
        animate={{ opacity: opening ? 0 : [0.4, 0.8, 0.4] }}
        transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--lavender)] to-transparent"
      />

      {/* Interactive tap zone */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={INTRO_CONTENT.curtainPrompt}
        className="group relative z-10 flex h-full w-full cursor-pointer flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
      >
        <motion.div
          animate={
            opening
              ? { opacity: 0, scale: 0.92 }
              : shouldReduceMotion
              ? { opacity: 1 }
              : { rotate: [-2.5, 2.5, -2.5], y: [0, -5, 0] }
          }
          transition={
            opening
              ? { duration: 0.5 }
              : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="mb-7 flex flex-col items-center"
        >
          {/* Bespoke Royal Purple Popcorn Bucket SVG */}
          <svg
            width="86"
            height="94"
            viewBox="0 0 84 92"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-105"
          >
            <circle cx="28" cy="24" r="10" fill="#F7F3FC" />
            <circle cx="42" cy="18" r="12" fill="#FFFFFF" />
            <circle cx="56" cy="24" r="10" fill="#EBE3F6" />
            <circle cx="34" cy="29" r="9" fill="#DFD2F7" />
            <circle cx="50" cy="29" r="9" fill="#FFFFFF" />
            <circle cx="42" cy="28" r="9" fill="#F7F3FC" />
            <path d="M18 32H66L58 84H26L18 32Z" fill="#33164D" />
            <path d="M27 32H35L33 84H28L27 32Z" fill="#F7F3FC" opacity="0.92" />
            <path d="M49 32H57L56 84H51L49 32Z" fill="#F7F3FC" opacity="0.92" />
            <path d="M39 32H45L44.5 84H39.5L39 32Z" fill="#B79CED" opacity="0.9" />
            <rect x="15" y="30" width="54" height="6" rx="2" fill="#B79CED" />
          </svg>
        </motion.div>

        <motion.span
          animate={{ opacity: opening ? 0 : [0.65, 1, 0.65] }}
          transition={
            opening
              ? { duration: 0.35 }
              : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="font-reel rounded-full border border-[var(--lavender)]/45 bg-[#120a1c]/80 px-6 py-2.5 text-xs tracking-[0.26em] text-[var(--cream)] uppercase backdrop-blur-sm transition-colors group-hover:border-[var(--lavender)] group-hover:text-[var(--lilac)]"
        >
          {INTRO_CONTENT.curtainPrompt}
        </motion.span>

        {!opening && (
          <div className="mt-4">
            <GuidedPointer label="Tap to begin" direction="up" />
          </div>
        )}
      </button>
    </section>
  );
}
