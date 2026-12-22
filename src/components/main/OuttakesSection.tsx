"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { OUTTAKES_CONTENT } from "@/data/content";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

export function OuttakesSection() {
  const [activeTakeId, setActiveTakeId] = useState<number | null>(null);
  const [progress, setProgress] = useState<Record<number, number>>({});
  const audioRefs = useRef<Record<number, HTMLAudioElement | null>>({});
  const shouldReduceMotion = useReducedMotion();
  const { setDucking } = useBackgroundAudio();

  useEffect(() => {
    const refs = audioRefs.current;
    return () => {
      Object.values(refs).forEach((el) => el?.pause());
      setDucking("outtakes", false);
    };
  }, [setDucking]);

  const toggleTake = async (id: number) => {
    const target = audioRefs.current[id];
    if (!target) return;

    Object.entries(audioRefs.current).forEach(([key, audio]) => {
      if (Number(key) !== id && audio && !audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    });

    if (activeTakeId === id && !target.paused) {
      target.pause();
      setActiveTakeId(null);
      setDucking("outtakes", false);
    } else {
      try {
        await target.play();
        setActiveTakeId(id);
        setDucking("outtakes", true);
      } catch {
        setActiveTakeId(null);
        setDucking("outtakes", false);
      }
    }
  };

  return (
    <section
      id="outtakes"
      aria-label="Outtake clips"
      className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="rounded-2xl border border-[var(--lavender)]/25 bg-[#120d1b] p-6 shadow-[0_24px_65px_rgba(0,0,0,0.75)] sm:p-10"
      >
        <div className="text-center">
          <h2 className="font-cinema text-2xl tracking-[0.14em] text-[var(--cream)] sm:text-3xl">
            {OUTTAKES_CONTENT.title}
          </h2>
          <p className="font-reel mt-2 text-xs tracking-[0.2em] text-[var(--lilac)]/80 uppercase">
            {OUTTAKES_CONTENT.eyebrow}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {OUTTAKES_CONTENT.takes.map((take) => {
            const isPlaying = activeTakeId === take.id;
            const pct = progress[take.id] ?? 0;

            return (
              <div
                key={take.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isPlaying
                    ? "border-[var(--lavender)] bg-[var(--bg-plum-deep)]/85"
                    : "border-white/10 bg-[#181126]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTake(take.id)}
                  aria-label={`${isPlaying ? "Pause" : "Play"} ${take.title}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={
                        isPlaying && !shouldReduceMotion
                          ? { rotate: 360 }
                          : { rotate: 0 }
                      }
                      transition={
                        isPlaying && !shouldReduceMotion
                          ? { duration: 2.2, repeat: Infinity, ease: "linear" }
                          : { duration: 0.25 }
                      }
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--lavender)]/50 bg-[#0c0814] text-[var(--lilac)]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-0.5" />
                      )}
                    </motion.div>

                    <div>
                      <p className="font-editorial text-lg text-[var(--cream)]">
                        {take.title}
                      </p>
                      <p className="font-reel text-[10px] text-[var(--cream)]/50">
                        {take.durationLabel}
                      </p>
                    </div>
                  </div>

                  {/* 5-bar waveform */}
                  <div className="flex h-6 items-end gap-1" aria-hidden="true">
                    {[10, 18, 14, 22, 12].map((h, barIdx) => (
                      <motion.span
                        key={barIdx}
                        animate={
                          isPlaying && !shouldReduceMotion
                            ? { height: [6, h, 8, h * 0.7, 6] }
                            : { height: 6 }
                        }
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          delay: barIdx * 0.1,
                        }}
                        className="w-1 rounded-full bg-[var(--lavender)]"
                      />
                    ))}
                  </div>
                </button>

                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-[var(--lavender)] transition-all duration-150"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <p className="font-reel mt-2 text-[9px] text-[var(--cream)]/40">
                  {take.note}
                </p>

                <audio
                  ref={(el) => {
                    audioRefs.current[take.id] = el;
                  }}
                  src={take.audioSrc}
                  preload="metadata"
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    const nextPct =
                      el.duration > 0 ? (el.currentTime / el.duration) * 100 : 0;
                    setProgress((prev) => ({ ...prev, [take.id]: nextPct }));
                  }}
                  onEnded={() => {
                    setActiveTakeId(null);
                    setDucking("outtakes", false);
                    setProgress((prev) => ({ ...prev, [take.id]: 0 }));
                  }}
                />
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
