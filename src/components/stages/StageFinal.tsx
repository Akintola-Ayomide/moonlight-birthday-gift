"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { OUTRO_CONTENT } from "@/data/content";

interface StageFinalProps {
  onCurtainsClosed?: () => void;
  onReplay: () => void;
}

export function StageFinal({ onCurtainsClosed, onReplay }: StageFinalProps) {
  const [step, setStep] = useState<"wish" | "credits" | "curtains" | "done">(
    "wish"
  );
  const shouldReduceMotion = useReducedMotion();
  const onCurtainsClosedRef = useRef(onCurtainsClosed);

  useEffect(() => {
    onCurtainsClosedRef.current = onCurtainsClosed;
  }, [onCurtainsClosed]);

  // Run once on mount: 5s wish -> fade out -> 5s director credit -> fade out -> 2.6s curtains close -> done
  useEffect(() => {
    const t1 = window.setTimeout(() => setStep("credits"), 5000);
    const t2 = window.setTimeout(() => setStep("curtains"), 10200);
    const t3 = window.setTimeout(() => {
      setStep("done");
      onCurtainsClosedRef.current?.();
    }, 12900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <section
      aria-label="Closing birthday wish and curtain call"
      className="fixed inset-0 z-30 flex h-[100dvh] items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 text-center"
    >
      <AnimatePresence mode="wait">
        {step === "wish" && (
          <motion.div
            key="wish"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.0 }}
            className="font-editorial relative z-10 max-w-xl text-2xl leading-relaxed italic text-[var(--cream)] sm:text-4xl"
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
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.0 }}
            className="relative z-10 space-y-3"
          >
            <p className="font-reel text-xs tracking-[0.3em] text-[var(--lilac)] uppercase sm:text-sm">
              {OUTRO_CONTENT.directorCredit}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closing Velvet Curtains (z-50 above FireworksCanvas z-[45]) */}
      {(step === "curtains" || step === "done") && (
        <>
          <motion.div
            initial={{ x: "-102%" }}
            animate={{ x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 2.5,
              ease: [0.7, 0, 0.2, 1],
            }}
            className="velvet-curtain fixed inset-y-0 left-0 z-50 w-1/2 border-r border-[var(--lavender)]/30"
          />
          <motion.div
            initial={{ x: "102%" }}
            animate={{ x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 2.5,
              ease: [0.7, 0, 0.2, 1],
            }}
            className="velvet-curtain fixed inset-y-0 right-0 z-50 w-1/2 border-l border-[var(--lavender)]/30"
          />
          <div className="pointer-events-none fixed inset-y-0 left-1/2 z-50 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--lavender)] to-transparent opacity-70" />
        </>
      )}

      {/* Replay option once curtains close */}
      {step === "done" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-[60] flex flex-col items-center gap-6"
        >
          <button
            type="button"
            onClick={onReplay}
            className="font-reel inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--lavender)]/55 bg-black/75 px-6 py-3 text-xs tracking-[0.22em] text-[var(--cream)] uppercase backdrop-blur-sm transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Watch Again</span>
          </button>
          <span className="font-reel text-[10px] tracking-[0.24em] text-[var(--cream)]/40 lowercase">
            {OUTRO_CONTENT.footerInitial}
          </span>
        </motion.div>
      )}
    </section>
  );
}
