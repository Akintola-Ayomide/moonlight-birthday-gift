"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";
import { FRIEND_MESSAGES, type FriendMessage } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function MessagesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [poppingId, setPoppingId] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [timeMap, setTimeMap] = useState<
    Record<string, { current: number; duration: number }>
  >({});

  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const shouldReduceMotion = useReducedMotion();
  const { setDucking } = useBackgroundAudio();

  useEffect(() => {
    const refs = audioRefs.current;
    return () => {
      Object.values(refs).forEach((el) => el?.pause());
      setDucking("friend-wishes", false);
    };
  }, [setDucking]);

  const activeMessage: FriendMessage | null =
    FRIEND_MESSAGES.find((m) => m.id === activeId) ?? null;

  const handleTubClick = (msg: FriendMessage) => {
    setHasInteracted(true);
    const targetAudio = audioRefs.current[msg.id];
    if (!targetAudio) return;

    // If clicking the currently playing tub, toggle pause/play
    if (activeId === msg.id) {
      if (!targetAudio.paused) {
        targetAudio.pause();
        setIsPlaying(false);
        setDucking("friend-wishes", false);
      } else {
        targetAudio
          .play()
          .then(() => {
            setIsPlaying(true);
            setDucking("friend-wishes", true);
          })
          .catch(() => {
            setIsPlaying(false);
            setDucking("friend-wishes", false);
          });
      }
      return;
    }

    // Pause any previously playing wish audio
    Object.entries(audioRefs.current).forEach(([key, audio]) => {
      if (key !== msg.id && audio && !audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    });

    setPoppingId(msg.id);
    window.setTimeout(() => setPoppingId(null), shouldReduceMotion ? 60 : 280);

    setActiveId(msg.id);
    targetAudio.currentTime = 0;
    targetAudio
      .play()
      .then(() => {
        setIsPlaying(true);
        setDucking("friend-wishes", true);
      })
      .catch(() => {
        setIsPlaying(false);
        setDucking("friend-wishes", false);
      });
  };

  return (
    <section
      id="messages"
      aria-label="Birthday voice wishes from family and friends"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-12 flex flex-col items-center text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--lavender)] uppercase">
          BIRTHDAY WISHES · FOR ODUNAYO
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          Messages
        </h2>
        <p className="font-reel mt-3 text-xs tracking-[0.2em] text-[var(--cream)]/55 uppercase">
          tap a tub to listen
        </p>
        {!hasInteracted && (
          <div className="mt-3">
            <GuidedPointer label="Tap to listen" direction="down" />
          </div>
        )}
      </div>

      {/* 6 Royal Purple Popcorn Tubs */}
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-6">
        {FRIEND_MESSAGES.map((msg) => {
          const isPopping = poppingId === msg.id;
          const isActive = activeId === msg.id;
          const isCurrentlyPlaying = isActive && isPlaying;

          return (
            <div key={msg.id} className="flex flex-col items-center">
              <motion.button
                type="button"
                onClick={() => handleTubClick(msg)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                animate={
                  isPopping ? { scale: [1, 1.08, 0.96, 1] } : { scale: 1 }
                }
                aria-label={`${isCurrentlyPlaying ? "Pause" : "Play"} birthday wish from ${msg.displayTitle}`}
                aria-pressed={isCurrentlyPlaying}
                className="group relative flex cursor-pointer flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
              >
                <svg
                  width="96"
                  height="104"
                  viewBox="0 0 104 112"
                  fill="none"
                  aria-hidden="true"
                  className={`drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105 ${
                    isCurrentlyPlaying
                      ? "ring-2 ring-[var(--lavender)]/60 rounded-2xl p-1"
                      : ""
                  }`}
                >
                  <circle cx="34" cy="28" r="12" fill="#F7F3FC" />
                  <circle cx="52" cy="20" r="14" fill="#FFFFFF" />
                  <circle cx="70" cy="28" r="12" fill="#EBE3F6" />
                  <circle cx="42" cy="35" r="10" fill="#DFD2F7" />
                  <circle cx="62" cy="35" r="10" fill="#FFFFFF" />
                  <circle cx="52" cy="34" r="11" fill="#F7F3FC" />
                  <path d="M20 38H84L74 102H30L20 38Z" fill="#33164D" />
                  <path d="M32 38H42L39 102H33L32 38Z" fill="#F7F3FC" />
                  <path d="M62 38H72L71 102H65L62 38Z" fill="#F7F3FC" />
                  <path d="M48 38H56L55.5 102H48.5L48 38Z" fill="#B79CED" />
                  <rect
                    x="17"
                    y="36"
                    width="70"
                    height="7"
                    rx="3"
                    fill="#B79CED"
                  />
                </svg>

                <span
                  className={`font-editorial mt-3 flex items-center gap-1.5 text-lg transition-colors ${
                    isCurrentlyPlaying
                      ? "text-[var(--lilac)]"
                      : "text-[var(--cream)] group-hover:text-[var(--lilac)]"
                  }`}
                >
                  {isCurrentlyPlaying ? (
                    <Pause className="h-3.5 w-3.5 text-[var(--lavender)]" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-[var(--lavender)]/75" />
                  )}
                  <span>{msg.displayTitle}</span>
                </span>
              </motion.button>

              <audio
                ref={(el) => {
                  audioRefs.current[msg.id] = el;
                }}
                src={msg.audioSrc}
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration || 0;
                  setTimeMap((prev) => ({
                    ...prev,
                    [msg.id]: {
                      current: prev[msg.id]?.current ?? 0,
                      duration: dur,
                    },
                  }));
                }}
                onTimeUpdate={(e) => {
                  const el = e.currentTarget;
                  const pct =
                    el.duration > 0 ? (el.currentTime / el.duration) * 100 : 0;
                  setProgressMap((prev) => ({ ...prev, [msg.id]: pct }));
                  setTimeMap((prev) => ({
                    ...prev,
                    [msg.id]: {
                      current: el.currentTime,
                      duration: el.duration || 0,
                    },
                  }));
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setDucking("friend-wishes", false);
                  setProgressMap((prev) => ({ ...prev, [msg.id]: 0 }));
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Active Voice Wish Player Bar */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mx-auto mt-10 max-w-md rounded-2xl border border-[var(--lavender)]/35 bg-[#140e1f] p-4 shadow-[0_18px_45px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleTubClick(activeMessage)}
                  aria-label={isPlaying ? "Pause wish" : "Play wish"}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--lavender)]/55 bg-[var(--bg-plum)] text-[var(--lilac)] transition-colors hover:bg-[var(--lavender)] hover:text-[#120a1c]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-0.5" />
                  )}
                </button>
                <div>
                  <p className="font-reel text-[10px] tracking-[0.22em] text-[var(--lavender)] uppercase">
                    Voice Wish
                  </p>
                  <p className="font-editorial text-lg text-[var(--cream)]">
                    {activeMessage.displayTitle}
                  </p>
                </div>
              </div>

              {/* Animated waveform */}
              <div className="flex items-center gap-2">
                <Volume2
                  className="h-3.5 w-3.5 text-[var(--lavender)]/75"
                  aria-hidden="true"
                />
                <div className="flex h-5 items-end gap-1" aria-hidden="true">
                  {[9, 16, 12, 19, 11].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        isPlaying && !shouldReduceMotion
                          ? { height: [5, h, 7, h * 0.7, 5] }
                          : { height: 5 }
                      }
                      transition={{
                        duration: 0.7,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                      className="w-1 rounded-full bg-[var(--lavender)]"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--lavender-muted)] to-[var(--lavender)] transition-all duration-150"
                  style={{ width: `${progressMap[activeMessage.id] ?? 0}%` }}
                />
              </div>
              <div className="font-reel mt-1.5 flex justify-between text-[10px] text-[var(--cream)]/55">
                <span>
                  {formatTime(timeMap[activeMessage.id]?.current ?? 0)}
                </span>
                <span>
                  {formatTime(timeMap[activeMessage.id]?.duration ?? 0)}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
