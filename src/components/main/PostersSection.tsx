"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Film } from "lucide-react";
import { POSTERS_CONTENT } from "@/data/content";

export function PostersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="posters"
      aria-label="How I'd describe you posters"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-12 text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
          STARRING ROLE · CHARACTER STUDY
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          {POSTERS_CONTENT.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {POSTERS_CONTENT.posters.map((poster, idx) => (
          <motion.figure
            key={poster.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--gold)]/30 bg-[#151218] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
          >
            {/* Poster Frame */}
            <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-b from-[#231018] via-[#151217] to-[#0c0b0e] p-6 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded border border-[var(--gold)]/20"
              />
              <Film
                className="mb-3 h-7 w-7 text-[var(--gold)]/55"
                aria-hidden="true"
              />
              <p className="font-reel text-[10px] tracking-[0.22em] text-[var(--gold)]/80 uppercase">
                POSTER 0{poster.id}
              </p>
              <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-[var(--cream)]/45">
                {poster.placeholderNote}
              </p>
            </div>

            <figcaption className="font-editorial mt-4 px-2 pb-2 text-center text-lg italic text-[var(--cream)]">
              {poster.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
