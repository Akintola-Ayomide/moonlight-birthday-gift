"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LETTER_CONTENT } from "@/data/content";

function SprocketColumn({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden w-9 shrink-0 flex-col items-center justify-between border-[var(--gold)]/15 bg-[#0e0d10] py-6 sm:flex ${
        side === "left" ? "border-r" : "border-l"
      }`}
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="h-4 w-3 rounded-[2px] border border-white/10 bg-[var(--bg-void)] shadow-inner"
        />
      ))}
    </div>
  );
}

export function LetterSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="letter"
      aria-label="Personal letter from Ayo"
      className="relative mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
        className="flex overflow-hidden rounded-2xl border border-[var(--gold)]/25 bg-[#131116] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
      >
        <SprocketColumn side="left" />

        <div className="flex-1 px-6 py-10 sm:px-12 sm:py-14 md:px-16">
          <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
            {LETTER_CONTENT.reelLabel}
          </p>

          <h2 className="font-editorial mt-5 text-3xl italic text-[var(--cream)] sm:text-4xl">
            {LETTER_CONTENT.greeting}
          </h2>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.85] text-[var(--cream-warm)]/90 sm:text-base sm:leading-[1.9]">
            {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <p className="font-editorial mt-10 text-2xl font-semibold tracking-wider text-[var(--gold)]">
            {LETTER_CONTENT.signature}
          </p>

          <div className="mt-8 border-t border-dashed border-[var(--gold)]/30 pt-6">
            <p className="font-reel text-xs leading-relaxed italic text-[var(--rose-soft)]/85 sm:text-[13px]">
              {LETTER_CONTENT.postscript}
            </p>
          </div>
        </div>

        <SprocketColumn side="right" />
      </motion.div>
    </section>
  );
}
