"use client";

import { motion, useReducedMotion } from "framer-motion";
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
        <h2 className="font-editorial text-3xl italic text-[var(--cream)] sm:text-4xl">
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
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--lavender)]/30 bg-[#140e1f] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
          >
            {/* Poster Frame with Client Photo */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0d0814]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={poster.imageSrc}
                alt={`Odunayo portrait ${poster.id}`}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded border border-[var(--lavender)]/25"
              />
            </div>

            <figcaption className="font-editorial mt-4 px-2 pb-2 text-center text-base leading-relaxed italic text-[var(--cream-warm)]/90 sm:text-lg">
              {poster.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
