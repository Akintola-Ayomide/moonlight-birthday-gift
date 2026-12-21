"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mic, Volume2, VolumeX } from "lucide-react";
import { OUTRO_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

interface StageCakeProps {
  onComplete: () => void;
}

const CONFETTI_COLORS = ["#A682E6", "#D8C6F7", "#D8B465", "#F5EFE4", "#3B185F"];

export function StageCake({ onComplete }: StageCakeProps) {
  const [blownOut, setBlownOut] = useState(false);
  const [flash, setFlash] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [songMuted, setSongMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const micCleanupRef = useRef<(() => void) | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { setDucking } = useBackgroundAudio();

  useEffect(() => {
    const audio = audioRef.current;
    setDucking("cake-song", true);
    if (audio) {
      audio.volume = 0.42;
      audio.play().catch(() => {});
    }
    return () => {
      micCleanupRef.current?.();
      audio?.pause();
      setDucking("cake-song", false);
    };
  }, [setDucking]);

  const triggerBlowOut = useCallback(() => {
    if (blownOut) return;
    setBlownOut(true);
    micCleanupRef.current?.();
    window.setTimeout(() => setFlash(true), 320);
    window.setTimeout(() => setFlash(false), 680);
    window.setTimeout(onComplete, shouldReduceMotion ? 600 : 2100);
  }, [blownOut, onComplete, shouldReduceMotion]);

  const enableMicBlow = async () => {
    if (micActive || blownOut) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      let rafId = 0;
      const checkLevel = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((sum, v) => sum + v, 0) / data.length;
        if (avg > 48) {
          triggerBlowOut();
          return;
        }
        rafId = requestAnimationFrame(checkLevel);
      };
      rafId = requestAnimationFrame(checkLevel);

      micCleanupRef.current = () => {
        cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
      };
    } catch {
      setMicActive(false);
    }
  };

  return (
    <motion.section
      aria-label="Birthday cake and candle interaction"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-void)] px-6 py-12 text-center"
    >
      {/* Lavender spotlight beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[120%] w-[520px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(166,130,230,0.22)_0%,transparent_70%)]"
      />

      {/* Birthday song mute toggle (top-left so it never overlaps StageProgress) */}
      <button
        type="button"
        onClick={() => {
          const audio = audioRef.current;
          if (!audio) return;
          audio.muted = !songMuted;
          setSongMuted(!songMuted);
        }}
        aria-label={songMuted ? "Unmute birthday melody" : "Mute birthday melody"}
        className="absolute top-4 left-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-[var(--cream)] hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
      >
        {songMuted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </button>

      {/* Cake & Candle */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 46 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <button
          type="button"
          onClick={triggerBlowOut}
          aria-label="Blow out the birthday candle"
          className="group relative mb-1 flex cursor-pointer flex-col items-center focus:outline-none"
        >
          <AnimatePresence>
            {!blownOut && (
              <motion.div
                exit={{ opacity: 0, scale: 0.2, y: -10 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { scale: [1, 1.07, 0.96, 1], rotate: [-2, 2, -1, 0] }
                }
                transition={{ duration: 1.0, repeat: Infinity }}
                className="relative mb-0.5 h-9 w-5 rounded-full bg-gradient-to-t from-[#d97706] via-[#fbbf24] to-[#fef3c7] shadow-[0_0_24px_rgba(251,191,36,0.8)]"
                style={{ borderRadius: "50% 50% 50% 50% / 65% 65% 35% 35%" }}
              />
            )}
          </AnimatePresence>

          <div className="h-2 w-0.5 bg-[#3a2c44]" />
          <div className="h-14 w-3.5 rounded-t-sm border border-[var(--gold)]/60 bg-gradient-to-b from-[#f5efe4] to-[#d8b465] shadow-md" />
        </button>

        {/* Charcoal & Gold/Lilac Two-Tier Cake */}
        <svg
          width="240"
          height="150"
          viewBox="0 0 240 150"
          fill="none"
          aria-label="Odunayo's 23rd birthday cake"
          className="drop-shadow-[0_24px_50px_rgba(0,0,0,0.85)]"
        >
          <rect x="65" y="14" width="110" height="46" rx="8" fill="#1C1920" stroke="#D8B465" strokeWidth="2" />
          <path d="M65 26C78 36 90 22 104 30C118 38 130 22 144 30C158 38 166 26 175 26" stroke="#A682E6" strokeWidth="2.5" strokeLinecap="round" />

          <rect x="35" y="60" width="170" height="62" rx="10" fill="#141217" stroke="#D8B465" strokeWidth="2" />
          <path d="M35 74C52 84 68 70 86 78C104 86 122 70 140 78C158 86 176 72 205 74" stroke="#A682E6" strokeWidth="2.5" strokeLinecap="round" />

          <ellipse cx="120" cy="128" rx="105" ry="11" fill="#2A2218" stroke="#D8B465" strokeWidth="2" />

          <text
            x="120"
            y="103"
            textAnchor="middle"
            fill="#F5EFE4"
            fontSize="12"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Moonlight · 23
          </text>
        </svg>
      </motion.div>

      {/* Prompts & Fallback */}
      <div className="relative z-10 mt-8 flex flex-col items-center gap-3">
        <p className="font-editorial text-2xl italic text-[var(--cream)] sm:text-3xl">
          {OUTRO_CONTENT.cakePrompt}
        </p>

        {!blownOut && (
          <GuidedPointer label="Tap candle or use mic" direction="up" />
        )}

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={enableMicBlow}
            disabled={micActive || blownOut}
            className="font-reel inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] tracking-[0.16em] text-[var(--cream)]/85 uppercase transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)] disabled:opacity-50"
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{micActive ? "Listening — blow now" : "Use mic to blow"}</span>
          </button>

          <button
            type="button"
            onClick={triggerBlowOut}
            disabled={blownOut}
            className="font-reel cursor-pointer rounded-full border border-[var(--lavender)]/60 bg-[var(--bg-plum-deep)] px-5 py-2 text-[11px] tracking-[0.18em] text-[var(--lilac)] uppercase transition-colors hover:bg-[var(--bg-plum)]"
          >
            {OUTRO_CONTENT.cakeFallbackBtn}
          </button>
        </div>
      </div>

      {/* Confetti Burst */}
      {blownOut && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ x: "50vw", y: "42vh", scale: 0, rotate: 0 }}
              animate={{
                x: `${15 + ((i * 29) % 70)}vw`,
                y: `${10 + ((i * 43) % 78)}vh`,
                scale: [0, 1.1, 0.8],
                rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 18),
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute h-3 w-2 rounded-sm"
              style={{
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              }}
            />
          ))}
        </div>
      )}

      {/* Camera Flash */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none fixed inset-0 z-50 bg-white"
          />
        )}
      </AnimatePresence>

      <audio ref={audioRef} src="/media/audio/birthday-song.wav" preload="auto" />
    </motion.section>
  );
}
