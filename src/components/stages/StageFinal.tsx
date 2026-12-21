"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { OUTRO_CONTENT } from "@/data/content";

interface StageFinalProps {
  onReplay: () => void;
}

export function StageFinal({ onReplay }: StageFinalProps) {
  const [step, setStep] = useState<"wish" | "credits" | "curtains" | "done">(
    "wish"
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t1 = window.setTimeout(
      () => setStep("credits"),
      shouldReduceMotion ? 900 : 3800
    );
    const t2 = window.setTimeout(
      () => setStep("curtains"),
      shouldReduceMotion ? 1600 : 7200
    );
    const t3 = window.setTimeout(
      () => setStep("done"),
      shouldReduceMotion ? 2000 : 9800
    );

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      aria-label="Closing birthday wish and curtain call"
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 text-center"
    >
      <AnimatePresence mode="wait">
        {step === "wish" && (
          <motion.div
            key="wish"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 1.0 }}
            className="font-editorial max-w-xl text-2xl leading-relaxed italic text-[var(--cream)] sm:text-4xl"
          >
            <p>{OUTRO_CONTENT.finalWishLine1}</p>
            <p className="mt-2 text-[var(--lavender)]">
              {OUTRO_CONTENT.finalWishLine2}
            </p>
          </motion.div>
        )}

        {step === "credits" && (
          <motion.div
            key="credits"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="space-y-3"
          >
            <p className="font-reel text-xs tracking-[0.3em] text-[var(--lilac)] uppercase sm:text-sm">
              {OUTRO_CONTENT.directorCredit}
            </p>
            <p className="font-reel text-[11px] tracking-[0.26em] text-[var(--lavender)]/80 uppercase sm:text-xs">
              {OUTRO_CONTENT.implementationCredit}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closing Velvet Curtains */}
      {(step === "curtains" || step === "done") && (
        <>
          <motion.div
            initial={{ x: "-102%" }}
            animate={{ x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 2.4,
              ease: [0.7, 0, 0.2, 1],
            }}
            className="velvet-curtain absolute inset-y-0 left-0 w-1/2 border-r border-[var(--lavender)]/30"
          />
          <motion.div
            initial={{ x: "102%" }}
            animate={{ x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 2.4,
              ease: [0.7, 0, 0.2, 1],
            }}
            className="velvet-curtain absolute inset-y-0 right-0 w-1/2 border-l border-[var(--lavender)]/30"
          />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--lavender)] to-transparent opacity-70" />
        </>
      )}

      {/* Replay option once curtains close */}
      {step === "done" && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onReplay}
          className="font-reel relative z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--lavender)]/55 bg-black/75 px-6 py-3 text-xs tracking-[0.22em] text-[var(--cream)] uppercase backdrop-blur-sm transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Watch Again</span>
        </motion.button>
      )}
    </section>
  );
}
