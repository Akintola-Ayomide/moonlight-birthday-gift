"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT, HERO_VIDEO_URL } from "@/data/content";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-label="Mercy feature presentation title"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 py-24 text-center"
    >
      {/* Background looping video */}
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />

      {/* Cinematic vignette & warm burgundy/charcoal gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,13,27,0.28)_0%,rgba(10,9,11,0.82)_72%,#0a090b_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--bg-void)] to-transparent"
      />

      {/* Foreground Title Card */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 flex max-w-3xl flex-col items-center"
      >
        <p className="font-reel text-[11px] tracking-[0.38em] text-[var(--gold)] uppercase sm:text-xs">
          {HERO_CONTENT.eyebrow}
        </p>

        <h1 className="font-cinema mt-4 bg-gradient-to-b from-[var(--cream)] via-[var(--cream-warm)] to-[var(--gold)] bg-clip-text text-6xl font-bold tracking-[0.16em] text-transparent drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)] sm:text-8xl md:text-9xl">
          {HERO_CONTENT.title}
        </h1>

        <p className="font-editorial mt-5 max-w-xl text-lg leading-relaxed italic text-[var(--cream-warm)]/90 sm:text-2xl">
          {HERO_CONTENT.tagline}
        </p>

        {/* Stat pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {HERO_CONTENT.stats.map((stat) => (
            <span
              key={stat}
              className="font-reel rounded-full border border-[var(--gold)]/35 bg-black/55 px-4 py-1.5 text-[11px] tracking-[0.18em] text-[var(--cream)] uppercase backdrop-blur-sm"
            >
              {stat}
            </span>
          ))}
        </div>

        <p className="font-reel mt-8 text-[11px] tracking-[0.3em] text-[var(--rose-soft)]/80 uppercase">
          {HERO_CONTENT.credit}
        </p>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#letter"
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="font-reel absolute bottom-8 z-10 text-[11px] tracking-[0.28em] text-[var(--cream)]/60 uppercase transition-colors hover:text-[var(--gold)]"
      >
        {HERO_CONTENT.scrollCue}
      </motion.a>
    </section>
  );
}
