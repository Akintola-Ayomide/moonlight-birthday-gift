"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { SECRET_REEL_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

export function SecretReelSection() {
  const [opened, setOpened] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenEnvelope = () => {
    setOpened(true);
    window.setTimeout(
      () => setModalOpen(true),
      shouldReduceMotion ? 80 : 450
    );
  };

  return (
    <section
      id="secret-reel"
      aria-label="Unmarked reel closing dedication"
      className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28"
    >
      <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--lavender)] uppercase">
        {SECRET_REEL_CONTENT.eyebrow}
      </p>

      {/* Wax-Sealed Envelope */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <button
          type="button"
          onClick={handleOpenEnvelope}
          aria-label="Open unmarked reel envelope"
          className="group relative flex h-44 w-72 cursor-pointer items-center justify-center rounded-xl border border-[var(--lavender)]/40 bg-gradient-to-b from-[#231438] to-[#120a1f] shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--lavender)]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)] sm:h-48 sm:w-80"
        >
          <motion.div
            aria-hidden="true"
            animate={{ rotateX: opened ? 180 : 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            style={{ transformOrigin: "top center" }}
            className="absolute inset-x-0 top-0 h-24 rounded-t-xl border-b border-[var(--lavender)]/25 bg-[#2d1a47]"
          />

          <motion.div
            animate={{ opacity: opened ? 0.35 : 1, scale: opened ? 0.9 : 1 }}
            className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--lavender)]/70 bg-[var(--bg-plum)] text-lg text-[var(--lilac)] shadow-[0_6px_18px_rgba(0,0,0,0.6)]"
          >
            ✦
          </motion.div>

          <span className="font-reel absolute bottom-4 text-[10px] tracking-[0.26em] text-[var(--cream)]/60 uppercase group-hover:text-[var(--lilac)]">
            {SECRET_REEL_CONTENT.prompt}
          </span>
        </button>

        {!opened && <GuidedPointer label="Click to reveal" direction="up" />}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Unmarked reel closing dedication"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="thin-scroll relative max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--lavender)]/35 bg-[#140e1f] p-7 text-left text-[var(--cream-warm)] shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-10"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close unmarked reel"
                className="sticky top-0 float-right flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-reel text-[11px] tracking-[0.28em] text-[var(--lavender)] uppercase">
                {SECRET_REEL_CONTENT.eyebrow}
              </p>

              <div className="font-editorial mt-5 whitespace-pre-line text-lg leading-[1.85] italic text-[var(--cream)] sm:text-xl">
                {SECRET_REEL_CONTENT.letter}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
