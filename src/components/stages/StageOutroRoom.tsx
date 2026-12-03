"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3 } from "lucide-react";
import { OUTRO_CONTENT } from "@/data/content";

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
    window.setTimeout(() => setStaticBurst(false), 300);
    setPlayed(true);
  };

  return (
    <motion.section
      aria-label="Outro TV and final video message"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_center,#1b171d_0%,#0a090b_78%)] px-4 py-8"
    >
      <div className="flex w-full max-w-2xl flex-col items-center gap-5">
        {/* Retro CRT TV */}
        <div className="w-full max-w-[540px] rounded-2xl border border-white/10 bg-gradient-to-b from-[#232026] to-[#141217] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:p-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#0d0c10] bg-[#070709] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)]">
            <div className="crt-scanlines absolute inset-0 z-20" />

            <AnimatePresence>
              {staticBurst && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.16)_0px,rgba(0,0,0,0.45)_2px,rgba(216,180,101,0.12)_4px)]"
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
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="font-editorial text-lg italic text-[var(--rose-soft)] sm:text-xl">
                  {OUTRO_CONTENT.videoPlaceholderText}
                </p>
                <p className="font-reel text-[10px] text-[var(--cream)]/45">
                  Replace with /public/media/video/outro-message.mp4
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between px-1">
            <span className="font-reel text-[10px] tracking-[0.3em] text-[var(--gold)]/80 uppercase">
              SOFTSITES
            </span>
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                played
                  ? "bg-[var(--gold)] shadow-[0_0_8px_rgba(216,180,101,0.75)]"
                  : "bg-white/15"
              }`}
            />
          </div>
        </div>

        {/* DVD Player */}
        <div className="flex w-full max-w-[440px] items-center justify-between rounded-xl border border-white/10 bg-[#18161c] px-5 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <Disc3
              className={`h-4 w-4 text-[var(--gold)] ${
                played ? "animate-spin" : "opacity-40"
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
                played ? "text-[var(--rose-soft)]" : "text-white/35"
              }`}
            >
              {played ? "00:01" : "00:00"}
            </span>
          </div>
        </div>

        {/* CD Rack or Continue CTA */}
        {!played ? (
          <div className="flex flex-col items-center gap-3 pt-1">
            <p className="font-reel text-[11px] tracking-[0.28em] text-[var(--gold)]/85 uppercase">
              {OUTRO_CONTENT.rackLabel}
            </p>
            <button
              type="button"
              onClick={handlePlayMe}
              aria-label="Play final message CD"
              className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border border-[var(--gold)]/70 cd-disc shadow-[0_0_24px_rgba(216,180,101,0.3)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
            >
              <span className="h-5 w-5 rounded-full border border-white/30 bg-[#0d0c10]" />
              <span className="font-reel mt-1 rounded bg-black/80 px-1.5 py-0.5 text-[8px] tracking-wider text-[var(--cream)]">
                {OUTRO_CONTENT.cdLabel}
              </span>
            </button>
            <p className="font-reel text-[11px] tracking-[0.22em] text-[var(--cream)]/70 uppercase">
              {OUTRO_CONTENT.prompt}
            </p>
          </div>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onContinue}
            className="font-reel mt-2 cursor-pointer animate-pulse rounded-full border border-[var(--gold)] bg-[var(--bg-burgundy-deep)] px-7 py-3 text-xs tracking-[0.24em] text-[var(--gold)] uppercase shadow-lg transition-colors hover:bg-[var(--bg-burgundy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            {OUTRO_CONTENT.continueButton}
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
