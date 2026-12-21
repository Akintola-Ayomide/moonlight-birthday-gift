"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Volume2,
  VolumeX,
} from "lucide-react";
import { INTRO_CONTENT, MEMORIES_GALLERY, type MemoryItem } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [staticFlicker, setStaticFlicker] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const { setDucking } = useBackgroundAudio();

  const activeMemory: MemoryItem | null =
    activeIndex !== null ? MEMORIES_GALLERY[activeIndex] : null;

  // Pause background music when a CD video plays; resume when paused/finished/switched to image
  useEffect(() => {
    const shouldPauseBg = activeMemory?.type === "video" && videoPlaying;
    setDucking("gallery-video", Boolean(shouldPauseBg));
    return () => setDucking("gallery-video", false);
  }, [activeMemory, videoPlaying, setDucking]);

  const selectMemory = (index: number) => {
    const nextItem = MEMORIES_GALLERY[index];
    setMediaError(false);
    setMuted(true); // Muted by default on every CD video
    setVideoPlaying(nextItem.type === "video");
    setStaticFlicker(true);
    window.setTimeout(() => setStaticFlicker(false), 260);
    setActiveIndex(index);
  };

  const stepMemory = (delta: number) => {
    if (activeIndex === null) {
      selectMemory(0);
      return;
    }
    const next =
      (activeIndex + delta + MEMORIES_GALLERY.length) % MEMORIES_GALLERY.length;
    selectMemory(next);
  };

  return (
    <section
      id="gallery"
      aria-label="Interactive memory gallery"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-10 text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
          REEL 02 · ARCHIVE
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          Moments of Moonlight
        </h2>
      </div>

      {/* Big TV + Side Remote */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center">
        {/* CRT TV Unit */}
        <div className="w-full max-w-[600px]">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#242128] to-[#141217] p-4 shadow-[0_30px_75px_rgba(0,0,0,0.88)] sm:p-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-[#0b0a0d] bg-[#070709] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:aspect-[16/10]">
              <div className="crt-scanlines pointer-events-none absolute inset-0 z-20" />

              <AnimatePresence>
                {staticFlicker && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.85 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.14)_0px,rgba(0,0,0,0.45)_2px,rgba(166,130,230,0.14)_4px)]"
                  />
                )}
              </AnimatePresence>

              {!activeMemory && (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <span className="font-reel text-xs tracking-[0.32em] text-[var(--cream)]/45 uppercase sm:text-sm">
                    choose a CD below
                  </span>
                </div>
              )}

              {/* Full-fit Image (no scrolling required) */}
              {activeMemory && !mediaError && activeMemory.type === "image" && (
                <div className="flex h-full w-full items-center justify-center bg-black p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeMemory.src}
                    src={activeMemory.src}
                    alt={`Odunayo memory ${activeMemory.id}`}
                    loading="lazy"
                    onError={() => setMediaError(true)}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}

              {/* Full-fit Video (muted by default) */}
              {activeMemory && !mediaError && activeMemory.type === "video" && (
                <div className="relative flex h-full w-full items-center justify-center bg-black">
                  <video
                    key={activeMemory.src}
                    src={activeMemory.src}
                    autoPlay
                    muted={muted}
                    playsInline
                    controls
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    onEnded={() => setVideoPlaying(false)}
                    onError={() => {
                      setMediaError(true);
                      setVideoPlaying(false);
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              {activeMemory && mediaError && (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <p className="font-reel text-xs tracking-[0.22em] text-[var(--gold)] uppercase">
                    {activeMemory.label}
                  </p>
                  <p className="mt-2 text-xs text-[var(--cream)]/60">
                    Unable to load media file: <code>{activeMemory.src}</code>
                  </p>
                </div>
              )}
            </div>

            {/* TV Bottom Status Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="font-reel text-[10px] tracking-[0.28em] text-[var(--gold)]/85 uppercase">
                {INTRO_CONTENT.brandName}
              </span>
              {activeMemory && (
                <span className="font-reel text-[10px] text-[var(--cream)]/55">
                  {activeMemory.captionPlaceholder}
                </span>
              )}
              <div className="flex items-center gap-3">
                {activeMemory?.type === "video" && (
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    className="flex cursor-pointer items-center gap-1 rounded border border-white/10 bg-black/50 px-2 py-0.5 font-reel text-[10px] text-[var(--cream)]/80 hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
                  >
                    {muted ? (
                      <VolumeX className="h-3 w-3" />
                    ) : (
                      <Volume2 className="h-3 w-3" />
                    )}
                    <span>{muted ? "MUTED" : "SOUND"}</span>
                  </button>
                )}
                <span className="font-reel text-[10px] tracking-widest text-[var(--cream)]/55">
                  {activeMemory ? activeMemory.label : "STANDBY"}
                </span>
              </div>
            </div>
          </div>

          {/* TV Stand */}
          <div className="mx-auto h-3 w-36 rounded-b-lg bg-[#1b181f]" />
          <div className="mx-auto h-2 w-56 rounded-full bg-[#141217] shadow-lg" />
        </div>

        {/* Gallery Remote Control */}
        <div
          id="galleryRemote"
          className="flex flex-row items-center gap-2 rounded-2xl border border-white/15 bg-[#1b181f] p-3 shadow-xl lg:flex-col"
        >
          <span className="font-reel hidden text-[8px] tracking-[0.22em] text-[var(--gold)] uppercase lg:block">
            {INTRO_CONTENT.brandName}
          </span>
          <button
            type="button"
            onClick={() => stepMemory(-1)}
            aria-label="Previous memory CD"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepMemory(1)}
            aria-label="Next memory CD"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Hints & Guided Pointer */}
      <div className="mt-8 flex flex-col items-center gap-2 text-center">
        {activeIndex === null && (
          <GuidedPointer label="Choose a CD" direction="down" />
        )}
        <p className="font-reel text-xs tracking-[0.18em] text-[var(--cream)]/75 uppercase">
          {MEMORIES_GALLERY.length} CDs, {MEMORIES_GALLERY.length} moments — tap one to load it on screen
        </p>
      </div>

      {/* CD Memory Rack */}
      <div
        id="cdRack26"
        className="mx-auto mt-8 grid max-w-3xl grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-7"
      >
        {MEMORIES_GALLERY.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectMemory(idx)}
              aria-label={`Load memory ${item.id}`}
              aria-pressed={isActive}
              className={`group relative mx-auto flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border cd-disc transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)] sm:h-[70px] sm:w-[70px] ${
                isActive
                  ? "scale-105 border-[var(--lavender)] shadow-[0_0_20px_rgba(166,130,230,0.45)]"
                  : "border-white/15 opacity-85 hover:scale-105 hover:border-[var(--lavender)]/70 hover:opacity-100"
              }`}
            >
              <span className="h-4 w-4 rounded-full border border-white/30 bg-[#0b0a0d]" />
              <span className="font-reel mt-1 flex items-center gap-0.5 rounded bg-black/80 px-1.5 py-0.5 text-[9px] text-[var(--cream)]">
                {item.type === "video" ? (
                  <Film className="h-2.5 w-2.5 text-[var(--lilac)]" />
                ) : (
                  <ImageIcon className="h-2.5 w-2.5 text-[var(--gold)]" />
                )}
                <span>{String(item.id).padStart(2, "0")}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
