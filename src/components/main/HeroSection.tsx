"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO_CONTENT, HERO_VIDEO_URL } from "@/data/content";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-label="Moonlight feature presentation title"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 py-24 text-center"
    >
      {/* Background looping client video — fitted cleanly */}
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-contain object-center opacity-45 sm:object-cover"
      />

      {/* Cinematic charcoal & plum vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,24,95,0.28)_0%,rgba(10,9,11,0.84)_72%,#0a090b_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--bg-void)] to-transparent"
      />

      {/* Foreground Title Card (no circular PFP) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="relative z-10 flex max-w-3xl flex-col items-center"
      >
        <p className="font-reel text-[11px] tracking-[0.38em] text-[var(--gold)] uppercase sm:text-xs">
          {HERO_CONTENT.eyebrow}
        </p>

        <h1 className="font-cinema mt-4 bg-gradient-to-b from-[var(--cream)] via-[var(--cream-warm)] to-[var(--gold)] bg-clip-text text-5xl font-bold tracking-[0.16em] text-transparent drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)] sm:text-7xl md:text-8xl">
          {HERO_CONTENT.title}
        </h1>

        <p className="font-editorial mt-2 text-xl italic text-[var(--lilac)]/90 sm:text-2xl">
          {HERO_CONTENT.subtitleName}
        </p>

        <p className="font-editorial mt-4 max-w-xl text-base leading-relaxed italic text-[var(--cream-warm)]/90 sm:text-xl">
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

        {/* Credits */}
        <div className="mt-8 space-y-1.5">
          <p className="font-reel text-[11px] tracking-[0.26em] text-[var(--lilac)]/90 uppercase">
            {HERO_CONTENT.directorCredit}
          </p>
          <p className="font-reel text-[10px] tracking-[0.24em] text-[var(--gold)]/75 uppercase">
            {HERO_CONTENT.implementationCredit}
          </p>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#letter"
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="font-reel absolute bottom-8 z-10 text-[11px] tracking-[0.28em] text-[var(--cream)]/60 uppercase transition-colors hover:text-[var(--gold)]"
      >
        {HERO_CONTENT.scrollCue}
      </motion.a>
    </section>
  );
}
