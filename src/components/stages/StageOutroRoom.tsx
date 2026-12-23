"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Disc3, Heart } from "lucide-react";
import { OUTRO_CONTENT, OUTRO_VIDEO_URL } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

interface StageOutroRoomProps {
  onContinue: () => void;
}

type OutroPhase = "idle" | "loading" | "playing";

export function StageOutroRoom({ onContinue }: StageOutroRoomProps) {
  const [phase, setPhase] = useState<OutroPhase>("idle");
  const [staticBurst, setStaticBurst] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handlePlayMe = () => {
    if (phase !== "idle") return;
    setStaticBurst(true);
    window.setTimeout(() => setStaticBurst(false), 300);
    setPhase("loading");
    window.setTimeout(() => {
      setStaticBurst(true);
      window.setTimeout(() => setStaticBurst(false), 260);
      setPhase("playing");
    }, 5000);
  };

  return (
    <motion.section
      aria-label="Outro TV and final video message"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#1b122b_0%,#08060d_78%)] px-4 pt-12 pb-4 sm:py-8"
    >
      <div className="flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:gap-4">
        {/* Retro CRT TV */}
        <div className="w-full max-w-[490px] rounded-2xl border border-[var(--lavender)]/15 bg-gradient-to-b from-[#211a30] to-[#120d1c] p-3 shadow-[0_28px_75px_rgba(0,0,0,0.88)] sm:p-4">
          <div className="relative aspect-[16/10] max-h-[38dvh] w-full overflow-hidden rounded-xl border-2 border-[#0c0912] bg-[#07050b] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:max-h-[44dvh]">
            <div className="crt-scanlines absolute inset-0 z-20" />

            <AnimatePresence>
              {staticBurst && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.14)_0px,rgba(0,0,0,0.45)_2px,rgba(183,156,237,0.14)_4px)]"
                />
              )}
            </AnimatePresence>

            {phase === "idle" && (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-reel text-sm tracking-[0.36em] text-[var(--cream)]/45 uppercase sm:text-base">
                  NO SIGNAL
                </span>
              </div>
            )}

            {phase === "loading" && (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 bg-[#08060d]">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.24, 1, 1.18, 1] }
                  }
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--lavender)]/40 bg-[var(--bg-plum-deep)] text-[var(--lilac)] shadow-[0_0_24px_rgba(166,130,230,0.35)]"
                >
                  <Heart className="h-6 w-6 fill-current" aria-hidden="true" />
                </motion.div>
                <p className="font-reel text-[10px] tracking-[0.28em] text-[var(--lilac)] uppercase">
                  Loading with love...
                </p>
              </div>
            )}

            {phase === "playing" && (
              <div className="relative z-10 flex h-full w-full items-center justify-center bg-black">
                <video
                  src={OUTRO_VIDEO_URL}
                  autoPlay
                  muted
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-end px-1">
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                phase !== "idle"
                  ? "bg-[var(--lavender)] shadow-[0_0_8px_rgba(183,156,237,0.75)]"
                  : "bg-white/15"
              }`}
            />
          </div>
        </div>

        {/* DVD Player with Motorized Tray */}
        <div className="relative flex w-full max-w-[400px] items-center justify-between rounded-xl border border-[var(--lavender)]/15 bg-[#161022] px-4 py-2.5 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Disc3
              className={`h-4 w-4 text-[var(--lavender)] ${
                phase !== "idle" ? "animate-spin" : "opacity-40"
              }`}
              aria-hidden="true"
            />
            <span className="font-reel text-[10px] tracking-[0.22em] text-[var(--cream)]/60 uppercase">
              DVD
            </span>
          </div>
          <div className="relative flex flex-col items-center">
            <div className="h-1.5 w-24 rounded-full bg-black/85 shadow-inner sm:w-32" />
            <motion.div
              aria-hidden="true"
              animate={{
                scaleY: phase === "loading" ? 1 : 0,
                opacity: phase === "loading" ? 1 : 0,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="mt-0.5 h-1.5 w-20 rounded-b border-x border-b border-[var(--lavender)]/40 bg-[#2a2238] sm:w-28"
            />
          </div>
          <div className="rounded border border-white/10 bg-black/90 px-2 py-0.5">
            <span
              className={`font-reel text-[11px] tracking-widest ${
                phase !== "idle" ? "text-[var(--lilac)]" : "text-white/35"
              }`}
            >
              {phase !== "idle" ? "00:01" : "00:00"}
            </span>
          </div>
        </div>

        {/* CD Rack (disc smoothly slides out and disappears when played) */}
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div
              key="outro-rack"
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              className="flex flex-col items-center gap-3 pt-1"
            >
              <p className="font-reel text-[11px] tracking-[0.28em] text-[var(--lavender)]/85 uppercase">
                {OUTRO_CONTENT.rackLabel}
              </p>
              <motion.button
                type="button"
                onClick={handlePlayMe}
                whileHover={{ scale: 1.06 }}
                exit={{
                  opacity: 0,
                  y: -52,
                  scale: 0.45,
                  rotate: 120,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                }}
                aria-label="Play final message CD"
                className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border border-[var(--lavender)]/70 cd-disc shadow-[0_0_24px_rgba(183,156,237,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
              >
                <span className="h-5 w-5 rounded-full border border-white/30 bg-[#0d0a14]" />
                <span className="font-reel mt-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] tracking-wider text-[var(--cream)]">
                  {OUTRO_CONTENT.cdLabel}
                </span>
              </motion.button>
              <GuidedPointer label={OUTRO_CONTENT.prompt} direction="up" />
            </motion.div>
          )}

          {phase === "playing" && (
            <motion.div
              key="outro-continue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 flex flex-col items-center gap-3"
            >
              <button
                type="button"
                onClick={onContinue}
                className="font-reel cursor-pointer rounded-full border border-[var(--lavender)] bg-[var(--bg-plum-deep)] px-7 py-3 text-xs tracking-[0.24em] text-[var(--lilac)] uppercase shadow-lg transition-colors hover:bg-[var(--bg-plum)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
              >
                {OUTRO_CONTENT.continueButton}
              </button>
              <GuidedPointer label="Next surprise" direction="up" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
