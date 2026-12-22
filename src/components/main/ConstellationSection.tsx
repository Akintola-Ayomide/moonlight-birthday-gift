"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CONSTELLATION_CONTENT, type ConstellationStar } from "@/data/content";

export function ConstellationSection() {
  const [selected, setSelected] = useState<ConstellationStar | null>(null);
  const [visitedIds, setVisitedIds] = useState<number[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const handleSelect = (star: ConstellationStar) => {
    setSelected(star);
    setVisitedIds((prev) => (prev.includes(star.id) ? prev : [...prev, star.id]));
  };

  return (
    <section
      id="constellation"
      aria-label="Under the Moonlight interactive constellation"
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-8 text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
          {CONSTELLATION_CONTENT.eyebrow}
        </p>
        <h2 className="font-editorial mt-2 text-3xl italic text-[var(--cream)] sm:text-4xl">
          {CONSTELLATION_CONTENT.title}
        </h2>
        <p className="font-reel mt-2 text-[11px] tracking-[0.14em] text-[var(--cream)]/55">
          {CONSTELLATION_CONTENT.subtitle}
        </p>
      </div>

      {/* Night Sky Canvas */}
      <div className="relative mx-auto h-64 w-full overflow-hidden rounded-2xl border border-[var(--lavender)]/25 bg-[radial-gradient(ellipse_at_top,#1c1130_0%,#0c0912_72%,#08060b_100%)] shadow-[0_24px_65px_rgba(0,0,0,0.78)] sm:h-72">
        {/* Crescent Moon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-5 right-6 opacity-85"
        >
          <path
            d="M31.5 34.2C23.5 34.2 17 27.7 17 19.7C17 14.3 20 9.6 24.4 7.1C16.1 7.6 9.5 14.5 9.5 23C9.5 31.8 16.7 39 25.5 39C31.3 39 36.4 35.9 39.2 31.2C36.9 33.1 34.3 34.2 31.5 34.2Z"
            fill="#DFD2F7"
          />
        </svg>

        {/* Constellation Connecting Lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <polyline
            fill="none"
            stroke="rgba(166,130,230,0.28)"
            strokeWidth="0.4"
            strokeDasharray="1.5 1.5"
            points={CONSTELLATION_CONTENT.stars
              .map((s) => `${s.xPct},${s.yPct}`)
              .join(" ")}
          />
        </svg>

        {/* Clickable Stars */}
        {CONSTELLATION_CONTENT.stars.map((star) => {
          const isSelected = selected?.id === star.id;
          const isVisited = visitedIds.includes(star.id);

          return (
            <button
              key={star.id}
              type="button"
              onClick={() => handleSelect(star)}
              aria-label={`Reveal ${star.label}`}
              style={{ left: `${star.xPct}%`, top: `${star.yPct}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
            >
              <motion.span
                animate={
                  shouldReduceMotion
                    ? undefined
                    : isSelected
                    ? { scale: [1.1, 1.28, 1.1] }
                    : { scale: [1, 1.15, 1] }
                }
                transition={{ duration: 2.4, repeat: Infinity, delay: star.id * 0.3 }}
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                  isSelected
                    ? "border-[var(--gold)] bg-[var(--bg-plum)] text-[var(--gold)] shadow-[0_0_18px_rgba(216,180,101,0.55)]"
                    : isVisited
                    ? "border-[var(--lavender)]/70 bg-[#1a1129] text-[var(--lilac)]"
                    : "border-[var(--lavender)]/40 bg-black/60 text-[var(--cream)]/80 group-hover:border-[var(--gold)] group-hover:text-[var(--gold)]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            </button>
          );
        })}
      </div>

      {/* Selected Star Reveal */}
      <div className="mt-5 min-h-[72px] text-center">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-xl rounded-xl border border-[var(--lavender)]/25 bg-[#14101c] px-6 py-4"
            >
              <p className="font-reel text-[10px] tracking-[0.26em] text-[var(--gold)] uppercase">
                {selected.label}
              </p>
              <p className="font-editorial mt-1.5 text-lg italic text-[var(--cream)] sm:text-xl">
                {selected.note}
              </p>
            </motion.div>
          ) : (
            <p className="font-reel pt-4 text-[10px] tracking-[0.22em] text-[var(--cream)]/40 uppercase">
              {visitedIds.length} / {CONSTELLATION_CONTENT.stars.length} stars revealed
            </p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
