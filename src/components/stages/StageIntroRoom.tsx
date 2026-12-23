"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronUp, ChevronDown, Disc3, Heart } from "lucide-react";
import { INTRO_CD2_VIDEO_URL, INTRO_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

interface StageIntroRoomProps {
  onEnterMain: () => void;
}

type RoomPhase =
  | "idle"
  | "cd1-loading"
  | "cd1-playing"
  | "cd1-ejected"
  | "cd2-loading"
  | "cd2-trailer"
  | "cd2-video"
  | "zooming";

export function StageIntroRoom({ onEnterMain }: StageIntroRoomProps) {
  const [phase, setPhase] = useState<RoomPhase>("idle");
  const [staticBurst, setStaticBurst] = useState(false);
  const [typedWordCount, setTypedWordCount] = useState(0);
  const [scrolledBottom, setScrolledBottom] = useState(false);
  const messageBoxRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const greetingLinesWords = useMemo(
    () => INTRO_CONTENT.cd1Greeting.map((line) => line.split(/\s+/)),
    []
  );
  const totalWords = useMemo(
    () => greetingLinesWords.reduce((sum, words) => sum + words.length, 0),
    [greetingLinesWords]
  );

  const triggerStatic = (ms = 300) => {
    setStaticBurst(true);
    window.setTimeout(() => setStaticBurst(false), ms);
  };

  // Word-by-word typing effect at comfortable human reading speed (~165 WPM -> ~360ms/word)
  useEffect(() => {
    if (phase !== "cd1-playing") return;
    setTypedWordCount(1);
    setScrolledBottom(false);

    const interval = window.setInterval(() => {
      setTypedWordCount((prev) => {
        if (prev >= totalWords) {
          window.clearInterval(interval);
          setScrolledBottom(true);
          return prev;
        }
        return prev + 1;
      });
    }, 340);

    return () => window.clearInterval(interval);
  }, [phase, totalWords]);

  // Smooth auto-scroll down as words are typed
  useEffect(() => {
    if (phase !== "cd1-playing" || !messageBoxRef.current) return;
    const el = messageBoxRef.current;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [typedWordCount, phase]);

  const handleCd1Click = () => {
    if (phase !== "idle") return;
    triggerStatic(300);
    setPhase("cd1-loading");
    window.setTimeout(() => setPhase("cd1-playing"), 5000);
  };

  const handleScrollRemote = (direction: "up" | "down") => {
    const el = messageBoxRef.current;
    if (!el) return;
    const delta = direction === "down" ? 110 : -110;
    el.scrollBy({ top: delta, behavior: "smooth" });
    window.setTimeout(() => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
        setScrolledBottom(true);
      }
    }, 260);
  };

  const handleEject = () => {
    if (phase !== "cd1-playing") return;
    triggerStatic(260);
    setPhase("cd1-ejected");
  };

  const finishCd2 = () => {
    if (phase === "zooming") return;
    setPhase("zooming");
    window.setTimeout(onEnterMain, shouldReduceMotion ? 250 : 850);
  };

  const handleCd2Click = () => {
    if (phase !== "cd1-ejected") return;
    triggerStatic(300);
    setPhase("cd2-loading");

    window.setTimeout(() => {
      setPhase("cd2-trailer");
    }, 5000);

    window.setTimeout(() => {
      triggerStatic(300);
      setPhase("cd2-video");
    }, 8200);
  };

  const dvdTime =
    phase === "idle" || phase === "cd1-ejected" ? "00:00" : "00:01";

  const promptText =
    phase === "idle"
      ? INTRO_CONTENT.roomPromptInitial
      : phase === "cd1-playing"
      ? INTRO_CONTENT.roomPromptRemote
      : phase === "cd1-ejected"
      ? INTRO_CONTENT.roomPromptCd2
      : "";

  const showCd1InRack = phase === "idle";
  const showCd2InRack = phase === "idle" || phase === "cd1-ejected";

  let remainingWords = typedWordCount;

  return (
    <motion.section
      aria-label="Retro TV and DVD introduction room"
      initial={{ opacity: 0 }}
      animate={{
        opacity: phase === "zooming" ? 0 : 1,
        scale: phase === "zooming" ? (shouldReduceMotion ? 1 : 1.08) : 1,
      }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#1d1429_0%,#0a090b_78%)] px-4 pt-12 pb-4 sm:py-8"
    >
      <div className="relative flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:gap-4">
        {/* Retro CRT Television */}
        <div className="w-full max-w-[490px] rounded-2xl border border-white/10 bg-gradient-to-b from-[#232026] to-[#141217] p-3 shadow-[0_24px_65px_rgba(0,0,0,0.88)] sm:p-4">
          <div className="relative aspect-[16/10] max-h-[38dvh] w-full overflow-hidden rounded-xl border-2 border-[#0d0c10] bg-[#07050b] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:max-h-[44dvh]">
            <div className="crt-scanlines absolute inset-0 z-20" />

            <AnimatePresence>
              {staticBurst && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.14)_0px,rgba(0,0,0,0.45)_2px,rgba(166,130,230,0.16)_4px)]"
                />
              )}
            </AnimatePresence>

            {/* Idle / Ejected: NO SIGNAL */}
            {(phase === "idle" || phase === "cd1-ejected") && (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <span className="font-reel text-xs tracking-[0.36em] text-[var(--cream)]/45 uppercase sm:text-sm">
                  NO SIGNAL
                </span>
              </div>
            )}

            {/* Love Loading Animation */}
            {(phase === "cd1-loading" || phase === "cd2-loading") && (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 bg-[#08060d]">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.24, 1, 1.18, 1] }
                  }
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--lavender)]/40 bg-[var(--bg-plum-deep)] text-[var(--lilac)] shadow-[0_0_24px_rgba(166,130,230,0.35)]"
                >
                  <Heart className="h-6 w-6 fill-current" aria-hidden="true" />
                </motion.div>
                <p className="font-reel text-[10px] tracking-[0.28em] text-[var(--lilac)] uppercase">
                  Loading with love...
                </p>
              </div>
            )}

            {/* CD 1 Word-by-Word Typing Reveal */}
            {phase === "cd1-playing" && (
              <div
                ref={messageBoxRef}
                onScroll={(e) => {
                  const el = e.currentTarget;
                  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
                    setScrolledBottom(true);
                  }
                }}
                className="thin-scroll relative z-10 h-full w-full overflow-y-auto px-5 py-5 sm:px-8 sm:py-7"
              >
                <div className="space-y-4 font-editorial text-sm leading-relaxed italic text-[var(--lilac)] sm:text-base md:text-lg">
                  {greetingLinesWords.map((words, lineIdx) => {
                    if (remainingWords <= 0) return null;
                    const take = Math.min(words.length, remainingWords);
                    remainingWords -= take;
                    const visibleText = words.slice(0, take).join(" ");
                    const isCurrentlyTyping =
                      remainingWords === 0 && typedWordCount < totalWords;

                    return (
                      <p key={lineIdx}>
                        {visibleText}
                        {isCurrentlyTyping && (
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[var(--lilac)] align-middle"
                          />
                        )}
                      </p>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CD 2 Flash Trailer Card */}
            {phase === "cd2-trailer" && (
              <div className="relative z-10 flex h-full w-full items-center justify-center bg-[var(--bg-void)] px-6 text-center">
                <motion.p
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="font-editorial text-2xl italic text-[var(--gold)] sm:text-3xl"
                >
                  {INTRO_CONTENT.cd2TrailerTitle}
                </motion.p>
              </div>
            )}

            {/* CD 2 Video Playback — fitted cleanly inside TV */}
            {(phase === "cd2-video" || phase === "zooming") && (
              <div className="relative z-10 flex h-full w-full items-center justify-center bg-black">
                <video
                  src={INTRO_CD2_VIDEO_URL}
                  autoPlay
                  muted
                  playsInline
                  controls
                  onEnded={finishCd2}
                  onError={finishCd2}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={finishCd2}
                  className="font-reel absolute right-2.5 bottom-2.5 z-20 cursor-pointer rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[9px] tracking-[0.18em] text-[var(--cream)]/85 uppercase backdrop-blur-sm hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
                >
                  Continue →
                </button>
              </div>
            )}
          </div>

          {/* TV Bezel LED */}
          <div className="mt-2.5 flex items-center justify-end px-1">
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                phase === "idle" || phase === "cd1-ejected"
                  ? "bg-white/15"
                  : "bg-[var(--lavender)] shadow-[0_0_8px_rgba(166,130,230,0.75)]"
              }`}
            />
          </div>
        </div>

        {/* Retro DVD Player with Motorized Tray */}
        <div className="relative flex w-full max-w-[400px] items-center justify-between rounded-xl border border-white/10 bg-[#18161c] px-4 py-2.5 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Disc3
              className={`h-4 w-4 text-[var(--gold)] ${
                dvdTime === "00:01" ? "animate-spin" : "opacity-40"
              }`}
              aria-hidden="true"
            />
            <span className="font-reel text-[10px] tracking-[0.22em] text-[var(--cream)]/60 uppercase">
              DVD
            </span>
          </div>
          <div className="relative flex flex-col items-center">
            <div className="h-1.5 w-24 rounded-full bg-black/85 shadow-inner sm:w-32" />
            <motion.div
              aria-hidden="true"
              animate={{
                scaleY:
                  phase === "cd1-loading" || phase === "cd2-loading" ? 1 : 0,
                opacity:
                  phase === "cd1-loading" || phase === "cd2-loading" ? 1 : 0,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="mt-0.5 h-1.5 w-20 rounded-b border-x border-b border-[var(--lavender)]/40 bg-[#2a2238] sm:w-28"
            />
          </div>
          <div className="rounded border border-white/10 bg-black/90 px-2 py-0.5">
            <span
              className={`font-reel text-[11px] tracking-widest ${
                dvdTime === "00:01" ? "text-[var(--lilac)]" : "text-white/35"
              }`}
            >
              {dvdTime}
            </span>
          </div>
        </div>

        {/* CD Rack — discs smoothly slide out into player & stay removed */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-reel text-[10px] tracking-[0.28em] text-[var(--gold)]/85 uppercase">
            {phase === "cd1-ejected"
              ? INTRO_CONTENT.rackLabelCd2
              : INTRO_CONTENT.rackLabelInitial}
          </p>

          <div className="flex min-h-[74px] items-center justify-center gap-5">
            <AnimatePresence mode="popLayout">
              {showCd1InRack && (
                <motion.button
                  key="cd1"
                  type="button"
                  onClick={handleCd1Click}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: -52,
                    scale: 0.45,
                    rotate: 120,
                    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                  }}
                  whileHover={{ scale: 1.06 }}
                  aria-label="Play CD 1"
                  className="group relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border border-white/15 cd-disc shadow-lg hover:border-[var(--lavender)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)] sm:h-[72px] sm:w-[72px]"
                >
                  <span className="h-4 w-4 rounded-full border border-white/30 bg-[#0d0c10]" />
                  <span className="font-reel mt-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] tracking-widest text-[var(--cream)]">
                    CD 1
                  </span>
                </motion.button>
              )}

              {showCd2InRack && (
                <motion.button
                  key="cd2"
                  type="button"
                  onClick={handleCd2Click}
                  disabled={phase !== "cd1-ejected"}
                  animate={
                    phase === "cd1-ejected" && !shouldReduceMotion
                      ? { scale: [1, 1.05, 1] }
                      : { scale: 1 }
                  }
                  exit={{
                    opacity: 0,
                    y: -52,
                    scale: 0.45,
                    rotate: 120,
                    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                  }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  aria-label="Play CD 2"
                  className={`relative flex h-16 w-16 flex-col items-center justify-center rounded-full border cd-disc shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)] sm:h-[72px] sm:w-[72px] ${
                    phase === "cd1-ejected"
                      ? "cursor-pointer border-[var(--lavender)] shadow-[0_0_20px_rgba(166,130,230,0.35)]"
                      : "cursor-not-allowed border-white/10 opacity-35 grayscale"
                  }`}
                >
                  <span className="h-4 w-4 rounded-full border border-white/30 bg-[#0d0c10]" />
                  <span className="font-reel mt-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] tracking-widest text-[var(--cream)]">
                    CD 2
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Context-aware Guided Pointer */}
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <GuidedPointer key="gp-cd1" label="Choose CD 1" direction="up" />
          )}
          {phase === "cd1-playing" && (
            <GuidedPointer
              key="gp-remote"
              label={
                scrolledBottom
                  ? "Press Eject on remote"
                  : "Scroll or eject when ready"
              }
              direction="right"
            />
          )}
          {phase === "cd1-ejected" && (
            <GuidedPointer key="gp-cd2" label="Choose CD 2" direction="up" />
          )}
        </AnimatePresence>

        {promptText && (
          <p className="font-reel text-center text-[10px] tracking-[0.22em] text-[var(--cream)]/65 uppercase">
            {promptText}
          </p>
        )}

        {/* Floating Remote when CD 1 is playing */}
        <AnimatePresence>
          {phase === "cd1-playing" && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              className="fixed right-3 bottom-4 z-50 flex flex-col items-center gap-1.5 rounded-2xl border border-white/15 bg-[#1b181f]/95 p-2.5 shadow-2xl backdrop-blur-md sm:right-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:p-3"
            >
              <button
                type="button"
                onClick={() => handleScrollRemote("up")}
                aria-label="Scroll up"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollRemote("down")}
                aria-label="Scroll down"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleEject}
                aria-label="Eject CD 1"
                className={`mt-0.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-all ${
                  scrolledBottom
                    ? "animate-pulse border-[var(--lavender)] bg-[var(--bg-plum)] text-[var(--lilac)]"
                    : "border-white/10 bg-black/50 text-[var(--lilac)] hover:border-[var(--lavender)]"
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
