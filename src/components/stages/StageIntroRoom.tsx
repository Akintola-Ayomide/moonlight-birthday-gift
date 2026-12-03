"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronUp, ChevronDown, Disc3 } from "lucide-react";
import { HERO_CONTENT, HERO_VIDEO_URL, INTRO_CONTENT } from "@/data/content";

interface StageIntroRoomProps {
  onEnterMain: () => void;
}

type RoomPhase =
  | "idle"
  | "cd1-playing"
  | "cd1-ejected"
  | "cd2-trailer"
  | "cd2-preview"
  | "zooming";

export function StageIntroRoom({ onEnterMain }: StageIntroRoomProps) {
  const [phase, setPhase] = useState<RoomPhase>("idle");
  const [staticBurst, setStaticBurst] = useState(false);
  const [scrolledBottom, setScrolledBottom] = useState(false);
  const messageBoxRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const triggerStatic = (ms = 320) => {
    setStaticBurst(true);
    window.setTimeout(() => setStaticBurst(false), ms);
  };

  const handleCd1Click = () => {
    if (phase !== "idle") return;
    triggerStatic(350);
    setPhase("cd1-playing");
  };

  const handleScrollRemote = (direction: "up" | "down") => {
    const el = messageBoxRef.current;
    if (!el) return;
    const delta = direction === "down" ? 130 : -130;
    el.scrollBy({ top: delta, behavior: "smooth" });
    window.setTimeout(() => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 16) {
        setScrolledBottom(true);
      }
    }, 260);
  };

  const handleEject = () => {
    if (phase !== "cd1-playing") return;
    triggerStatic(280);
    setPhase("cd1-ejected");
  };

  const handleCd2Click = () => {
    if (phase !== "cd1-ejected") return;
    triggerStatic(300);
    setPhase("cd2-trailer");

    window.setTimeout(() => {
      triggerStatic(340);
      setPhase("cd2-preview");
    }, shouldReduceMotion ? 600 : 1800);

    window.setTimeout(() => {
      setPhase("zooming");
    }, shouldReduceMotion ? 1200 : 4200);

    window.setTimeout(() => {
      onEnterMain();
    }, shouldReduceMotion ? 1500 : 5000);
  };

  const dvdTime =
    phase === "cd1-playing" || phase === "cd2-trailer" || phase === "cd2-preview" || phase === "zooming"
      ? "00:01"
      : "00:00";

  const promptText =
    phase === "idle"
      ? INTRO_CONTENT.roomPromptInitial
      : phase === "cd1-playing"
      ? INTRO_CONTENT.roomPromptRemote
      : phase === "cd1-ejected"
      ? INTRO_CONTENT.roomPromptCd2
      : "";

  return (
    <motion.section
      aria-label="Retro TV and DVD introduction room"
      initial={{ opacity: 0 }}
      animate={{
        opacity: phase === "zooming" ? 0 : 1,
        scale: phase === "zooming" ? (shouldReduceMotion ? 1 : 1.16) : 1,
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_center,#1b171d_0%,#0a090b_78%)] px-4 py-8"
    >
      <div className="relative flex w-full max-w-2xl flex-col items-center gap-5">
        {/* Retro CRT Television */}
        <div className="w-full max-w-[540px] rounded-2xl border border-white/10 bg-gradient-to-b from-[#232026] to-[#141217] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:p-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#0d0c10] bg-[#070709] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)]">
            {/* Scanline texture */}
            <div className="crt-scanlines absolute inset-0 z-20" />

            {/* Static flicker */}
            <AnimatePresence>
              {staticBurst && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.16)_0px,rgba(0,0,0,0.4)_2px,rgba(216,180,101,0.12)_4px)]"
                />
              )}
            </AnimatePresence>

            {/* Idle / Ejected: NO SIGNAL */}
            {(phase === "idle" || phase === "cd1-ejected") && (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <span className="font-reel text-sm tracking-[0.36em] text-[var(--cream)]/45 uppercase sm:text-base">
                  NO SIGNAL
                </span>
              </div>
            )}

            {/* CD 1 Greeting Message */}
            {phase === "cd1-playing" && (
              <div
                ref={messageBoxRef}
                onScroll={(e) => {
                  const el = e.currentTarget;
                  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 16) {
                    setScrolledBottom(true);
                  }
                }}
                className="thin-scroll relative z-10 h-full w-full overflow-y-auto px-6 py-6 sm:px-9 sm:py-8"
              >
                <div className="space-y-3.5 font-editorial text-base leading-relaxed italic text-[var(--rose-soft)] sm:text-lg">
                  {INTRO_CONTENT.cd1Greeting.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* CD 2 Flash Trailer Card */}
            {phase === "cd2-trailer" && (
              <div className="relative z-10 flex h-full w-full items-center justify-center bg-[var(--bg-void)] px-6 text-center">
                <motion.p
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="font-editorial text-2xl italic text-[var(--gold)] sm:text-3xl"
                >
                  {INTRO_CONTENT.cd2TrailerTitle}
                </motion.p>
              </div>
            )}

            {/* CD 2 Mini Hero Preview */}
            {(phase === "cd2-preview" || phase === "zooming") && (
              <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden">
                <video
                  src={HERO_VIDEO_URL}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/70" />
                <div className="relative z-10 px-6 text-center">
                  <p className="font-reel text-[10px] tracking-[0.34em] text-[var(--gold)] uppercase">
                    {HERO_CONTENT.eyebrow}
                  </p>
                  <h2 className="font-cinema mt-1 text-3xl font-bold tracking-[0.14em] text-[var(--cream)] sm:text-4xl">
                    {HERO_CONTENT.title}
                  </h2>
                  <p className="font-editorial mt-2 max-w-sm text-xs italic text-[var(--cream-warm)]/90 sm:text-sm">
                    {HERO_CONTENT.tagline}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* TV Bezel Brand Plate & LED */}
          <div className="mt-3 flex items-center justify-between px-1">
            <span className="font-reel text-[10px] tracking-[0.3em] text-[var(--gold)]/80 uppercase">
              SOFTSITES
            </span>
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                phase === "idle" || phase === "cd1-ejected"
                  ? "bg-white/15"
                  : "bg-[var(--gold)] shadow-[0_0_8px_rgba(216,180,101,0.75)]"
              }`}
            />
          </div>
        </div>

        {/* Retro DVD Player */}
        <div className="flex w-full max-w-[440px] items-center justify-between rounded-xl border border-white/10 bg-[#18161c] px-5 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <Disc3
              className={`h-4 w-4 text-[var(--gold)] ${
                dvdTime === "00:01" ? "animate-spin" : "opacity-40"
              }`}
              aria-hidden="true"
            />
            <span className="font-reel text-[10px] tracking-[0.26em] text-[var(--cream)]/70 uppercase">
              SOFTSITES
            </span>
          </div>
          <div className="h-1.5 w-28 rounded-full bg-black/80 shadow-inner sm:w-36" />
          <div className="rounded border border-white/10 bg-black/90 px-2.5 py-1">
            <span
              className={`font-reel text-xs tracking-widest ${
                dvdTime === "00:01" ? "text-[var(--rose-soft)]" : "text-white/35"
              }`}
            >
              {dvdTime}
            </span>
          </div>
        </div>

        {/* CD Rack */}
        <div className="flex flex-col items-center gap-3 pt-1">
          <p className="font-reel text-[11px] tracking-[0.28em] text-[var(--gold)]/85 uppercase">
            {phase === "cd1-ejected"
              ? INTRO_CONTENT.rackLabelCd2
              : INTRO_CONTENT.rackLabelInitial}
          </p>

          <div className="flex items-center gap-6">
            {/* CD 1 */}
            <AnimatePresence>
              {phase !== "cd1-playing" && (
                <motion.button
                  key="cd1"
                  type="button"
                  onClick={handleCd1Click}
                  disabled={phase !== "idle"}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: phase === "idle" ? 1 : 0.35,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, y: -24, scale: 0.7 }}
                  whileHover={phase === "idle" ? { scale: 1.06 } : undefined}
                  aria-label="Play CD 1"
                  className={`group relative flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/15 cd-disc shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                    phase === "idle"
                      ? "cursor-pointer hover:border-[var(--gold)]"
                      : "cursor-not-allowed grayscale"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full border border-white/30 bg-[#0d0c10]" />
                  <span className="font-reel mt-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px] tracking-widest text-[var(--cream)]">
                    CD 1
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* CD 2 */}
            <motion.button
              type="button"
              onClick={handleCd2Click}
              disabled={phase !== "cd1-ejected"}
              animate={
                phase === "cd1-ejected" && !shouldReduceMotion
                  ? { scale: [1, 1.06, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 1.6, repeat: Infinity }}
              aria-label="Play CD 2"
              className={`relative flex h-20 w-20 flex-col items-center justify-center rounded-full border cd-disc shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                phase === "cd1-ejected"
                  ? "cursor-pointer border-[var(--gold)] shadow-[0_0_22px_rgba(216,180,101,0.35)]"
                  : "cursor-not-allowed border-white/10 opacity-35 grayscale"
              }`}
            >
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#0d0c10]" />
              <span className="font-reel mt-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px] tracking-widest text-[var(--cream)]">
                CD 2
              </span>
            </motion.button>
          </div>
        </div>

        {/* Prompt */}
        {promptText && (
          <p className="font-reel text-center text-[11px] tracking-[0.22em] text-[var(--cream)]/70 uppercase">
            {promptText}
          </p>
        )}

        {/* Floating SOFTSITES Remote when CD 1 is playing */}
        <AnimatePresence>
          {phase === "cd1-playing" && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              className="fixed right-4 bottom-6 z-50 flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-[#1b181f]/95 p-3 shadow-2xl backdrop-blur-md sm:right-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
            >
              <span className="font-reel text-[8px] tracking-[0.22em] text-[var(--gold)] uppercase">
                SOFTSITES
              </span>
              <button
                type="button"
                onClick={() => handleScrollRemote("up")}
                aria-label="Scroll up"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollRemote("down")}
                aria-label="Scroll down"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleEject}
                aria-label="Eject CD 1"
                className={`mt-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-all ${
                  scrolledBottom
                    ? "animate-pulse border-[var(--gold)] bg-[var(--bg-burgundy)] text-[var(--gold)]"
                    : "border-white/10 bg-black/50 text-[var(--rose-soft)] hover:border-[var(--rose-soft)]"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 5L4 15h16L12 5zm-8 12v2h16v-2H4z" />
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
