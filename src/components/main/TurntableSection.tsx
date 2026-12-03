"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { TURNTABLE_CONTENT } from "@/data/content";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function TurntableSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="turntable"
      aria-label="Voice message record player"
      className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28"
    >
      <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
        {TURNTABLE_CONTENT.eyebrow}
      </p>
      <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
        {TURNTABLE_CONTENT.title}
      </h2>

      {/* Turntable Plinth */}
      <div className="mx-auto mt-10 max-w-md">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause voice message" : "Play voice message"}
          className="group relative flex w-full cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#231f26] to-[#131115] p-6 shadow-[0_26px_65px_rgba(0,0,0,0.8)] transition-colors hover:border-[var(--gold)]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] sm:p-8"
        >
          {/* Power LED */}
          <span
            aria-hidden="true"
            className={`absolute top-4 left-4 h-2.5 w-2.5 rounded-full transition-all ${
              playing
                ? "bg-[var(--rose)] shadow-[0_0_10px_rgba(201,59,107,0.9)]"
                : "bg-white/15"
            }`}
          />

          {/* Spinning Vinyl Record */}
          <motion.div
            animate={
              playing && !shouldReduceMotion ? { rotate: 360 } : { rotate: 0 }
            }
            transition={
              playing && !shouldReduceMotion
                ? { duration: 4.5, repeat: Infinity, ease: "linear" }
                : { duration: 0.4 }
            }
            className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-[#0d0c0f] shadow-[inset_0_0_24px_rgba(0,0,0,0.95),0_10px_30px_rgba(0,0,0,0.8)] sm:h-64 sm:w-64"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at center, #141317 0px, #141317 2px, #09090b 3px, #09090b 5px)",
            }}
          >
            {/* Center Burgundy/Gold Label */}
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[var(--gold)]/70 bg-[var(--bg-burgundy)] shadow-inner">
              <span className="font-reel text-[8px] tracking-[0.22em] text-[var(--gold)] uppercase">
                SIDE A
              </span>
              <span className="font-editorial mt-0.5 text-sm italic text-[var(--cream)]">
                Mercy
              </span>
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#0a090b]" />
            </div>
          </motion.div>

          {/* Gold Tonearm */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: playing ? -2 : -32 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
            style={{ transformOrigin: "12px 12px" }}
            className="pointer-events-none absolute top-6 right-7 h-40 w-6 sm:right-9"
          >
            {/* Pivot */}
            <div className="h-6 w-6 rounded-full border border-[var(--gold)]/60 bg-[#2b262d] shadow-md" />
            {/* Rod */}
            <div className="mx-auto h-28 w-1 rounded-full bg-gradient-to-b from-[var(--gold)] to-[#8a6d33]" />
            {/* Cartridge */}
            <div className="mx-auto h-5 w-3 rounded-sm bg-[#232026] ring-1 ring-[var(--gold)]/50" />
          </motion.div>
        </button>

        {/* Controls & Progress */}
        <div className="mt-5 flex flex-col items-center gap-3">
          <div className="flex w-full items-center gap-3 px-1">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/50 bg-[var(--bg-burgundy-deep)] text-[var(--gold)] transition-colors hover:bg-[var(--bg-burgundy)]"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5" />
              )}
            </button>

            <div className="flex-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--gold-muted)] to-[var(--gold)] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="font-reel mt-1.5 flex justify-between text-[10px] text-[var(--cream)]/55">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          <p className="font-reel text-xs tracking-[0.25em] text-[var(--rose-soft)]/85 uppercase">
            {playing
              ? TURNTABLE_CONTENT.promptPlaying
              : TURNTABLE_CONTENT.promptIdle}
          </p>
          <p className="font-reel text-[10px] text-[var(--cream)]/40">
            {TURNTABLE_CONTENT.placeholderNote}
          </p>
        </div>
      </div>

      <audio ref={audioRef} src={TURNTABLE_CONTENT.audioSrc} preload="metadata" />
    </section>
  );
}
