"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3 } from "lucide-react";
import { INTRO_CONTENT, OUTRO_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

interface StageOutroRoomProps {
  onContinue: () => void;
}

export function StageOutroRoom({ onContinue }: StageOutroRoomProps) {
  const [played, setPlayed] = useState(false);
  const [staticBurst, setStaticBurst] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const handlePlayMe = () => {
    if (played) return;
    setStaticBurst(true);
    window.setTimeout(() => setStaticBurst(false), 320);
    setPlayed(true);
  };

  return (
    <motion.section
      aria-label="Outro TV and final video message"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#1b122b_0%,#08060d_78%)] px-4 pt-12 pb-4 sm:py-8"
    >
      <div className="flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:gap-4">
        {/* Retro CRT TV */}
        <div className="w-full max-w-[490px] rounded-2xl border border-[var(--lavender)]/15 bg-gradient-to-b from-[#211a30] to-[#120d1c] p-3 shadow-[0_28px_75px_rgba(0,0,0,0.88)] sm:p-4">
          <div className="relative aspect-[16/10] max-h-[38dvh] w-full overflow-hidden rounded-xl border-2 border-[#0c0912] bg-[#07050b] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:max-h-[44dvh]">
            <div className="crt-scanlines absolute inset-0 z-20" />

            <AnimatePresence>
              {staticBurst && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.14)_0px,rgba(0,0,0,0.45)_2px,rgba(183,156,237,0.14)_4px)]"
                />
              )}
            </AnimatePresence>

            {!played ? (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-reel text-sm tracking-[0.36em] text-[var(--cream)]/45 uppercase sm:text-base">
                  NO SIGNAL
                </span>
              </div>
            ) : !videoMissing ? (
              <div className="relative z-10 flex h-full w-full items-center justify-center bg-black">
                <video
                  src="/media/video/outro-message.mp4"
                  autoPlay
                  controls
                  playsInline
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                <p className="font-editorial text-lg italic text-[var(--lilac)] sm:text-xl">
                  {OUTRO_CONTENT.videoPlaceholderText}
                </p>
                <p className="font-reel text-[10px] text-[var(--cream)]/45">
                  Replace with /public/media/video/outro-message.mp4
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between px-1">
            <span className="font-reel text-[10px] tracking-[0.3em] text-[var(--lavender)]/85 uppercase">
              {INTRO_CONTENT.brandName}
            </span>
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                played
                  ? "bg-[var(--lavender)] shadow-[0_0_8px_rgba(183,156,237,0.75)]"
                  : "bg-white/15"
              }`}
            />
          </div>
        </div>

        {/* DVD Player with Motorized Tray */}
        <div className="flex w-full max-w-[400px] items-center justify-between rounded-xl border border-[var(--lavender)]/15 bg-[#161022] px-4 py-2.5 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Disc3
              className={`h-4 w-4 text-[var(--lavender)] ${
                played ? "animate-spin" : "opacity-40"
              }`}
              aria-hidden="true"
            />
            <span className="font-reel text-[10px] tracking-[0.26em] text-[var(--cream)]/75 uppercase">
              {INTRO_CONTENT.brandName}
            </span>
          </div>
          <div className="relative flex flex-col items-center">
            <div className="h-1.5 w-24 rounded-full bg-black/85 shadow-inner sm:w-32" />
            <motion.div
              aria-hidden="true"
              animate={{
                scaleY: staticBurst ? 1 : 0,
                opacity: staticBurst ? 1 : 0,
              }}
              transition={{ duration: 0.35 }}
              style={{ transformOrigin: "top center" }}
              className="mt-0.5 h-1.5 w-20 rounded-b border-x border-b border-[var(--lavender)]/40 bg-[#2a2238] sm:w-28"
            />
          </div>
          <div className="rounded border border-white/10 bg-black/90 px-2 py-0.5">
            <span
              className={`font-reel text-[11px] tracking-widest ${
                played ? "text-[var(--lilac)]" : "text-white/35"
              }`}
            >
              {played ? "00:01" : "00:00"}
            </span>
          </div>
        </div>

        {/* CD Rack or Continue CTA */}
        {!played ? (
          <div className="flex flex-col items-center gap-3 pt-1">
            <p className="font-reel text-[11px] tracking-[0.28em] text-[var(--lavender)]/85 uppercase">
              {OUTRO_CONTENT.rackLabel}
            </p>
            <button
              type="button"
              onClick={handlePlayMe}
              aria-label="Play final message CD"
              className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border border-[var(--lavender)]/70 cd-disc shadow-[0_0_24px_rgba(183,156,237,0.3)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
            >
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#0d0a14]" />
              <span className="font-reel mt-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] tracking-wider text-[var(--cream)]">
                {OUTRO_CONTENT.cdLabel}
              </span>
            </button>
            <GuidedPointer label={OUTRO_CONTENT.prompt} direction="up" />
          </div>
        ) : (
          <div className="mt-2 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={onContinue}
              className="font-reel cursor-pointer rounded-full border border-[var(--lavender)] bg-[var(--bg-plum-deep)] px-7 py-3 text-xs tracking-[0.24em] text-[var(--lilac)] uppercase shadow-lg transition-colors hover:bg-[var(--bg-plum)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
            >
              {OUTRO_CONTENT.continueButton}
            </motion.button>
            <GuidedPointer label="Next surprise" direction="up" />
          </div>
        )}
      </div>
    </motion.section>
  );
}
