"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  Volume2,
  VolumeX,
} from "lucide-react";
import { MEMORIES_GALLERY, type MemoryItem } from "@/data/content";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [staticFlicker, setStaticFlicker] = useState(false);
  const [muted, setMuted] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);

  const activeMemory: MemoryItem | null =
    activeIndex !== null ? MEMORIES_GALLERY[activeIndex] : null;

  const selectMemory = (index: number) => {
    setMediaError(false);
    setStaticFlicker(true);
    window.setTimeout(() => setStaticFlicker(false), 260);
    setActiveIndex(index);
    if (screenRef.current) {
      screenRef.current.scrollTop = 0;
    }
  };

  const scrollScreen = (dir: "up" | "down") => {
    if (!screenRef.current) return;
    screenRef.current.scrollBy({
      top: dir === "down" ? 160 : -160,
      behavior: "smooth",
    });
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
      aria-label="26-memory interactive gallery"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-10 text-center">
        <p className="font-reel text-[11px] tracking-[0.34em] text-[var(--gold)] uppercase">
          REEL 02 · ARCHIVE
        </p>
        <h2 className="font-editorial mt-3 text-3xl italic text-[var(--cream)] sm:text-4xl">
          26 Memories
        </h2>
      </div>

      {/* Big TV + Side Remote */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center">
        {/* CRT TV Unit */}
        <div className="w-full max-w-[600px]">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#242128] to-[#141217] p-4 shadow-[0_30px_75px_rgba(0,0,0,0.85)] sm:p-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-[#0b0a0d] bg-[#070709] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:aspect-[16/11]">
              <div className="crt-scanlines pointer-events-none absolute inset-0 z-20" />
              <div
                ref={screenRef}
                className="thin-scroll relative h-full w-full overflow-y-auto overflow-x-hidden"
              >

              <AnimatePresence>
                {staticFlicker && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.85 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.16)_0px,rgba(0,0,0,0.45)_2px,rgba(216,180,101,0.12)_4px)]"
                  />
                )}
              </AnimatePresence>

              {!activeMemory && (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <span className="font-reel text-xs tracking-[0.32em] text-[var(--cream)]/45 uppercase sm:text-sm">
                    tap a CD below
                  </span>
                </div>
              )}

              {activeMemory && !mediaError && activeMemory.type === "image" && (
                <div className="flex min-h-full w-full items-center justify-center bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={activeMemory.src}
                    src={activeMemory.src}
                    alt={`Memory ${activeMemory.id}`}
                    loading="lazy"
                    onError={() => setMediaError(true)}
                    className="h-auto w-full object-contain"
                  />
                </div>
              )}

              {activeMemory && !mediaError && activeMemory.type === "video" && (
                <div className="relative flex h-full w-full items-center justify-center bg-black">
                  <video
                    key={activeMemory.src}
                    src={activeMemory.src}
                    autoPlay
                    loop
                    muted={muted}
                    playsInline
                    controls
                    onError={() => setMediaError(true)}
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
                    Media unavailable offline. Local fallback slot:{" "}
                    <code>{activeMemory.localFallbackPath}</code>
                  </p>
                </div>
              )}
              </div>
            </div>

            {/* TV Bottom Status Bar */}
            <div className="mt-3 flex items-center justify-between px-1">
              <span className="font-reel text-[10px] tracking-[0.28em] text-[var(--gold)]/85 uppercase">
                SOFTSITES
              </span>
              <div className="flex items-center gap-3">
                {activeMemory?.type === "video" && (
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    className="flex items-center gap-1 rounded border border-white/10 bg-black/50 px-2 py-0.5 font-reel text-[10px] text-[var(--cream)]/75 hover:border-[var(--gold)] hover:text-[var(--gold)]"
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
            SOFTSITES
          </span>
          <button
            type="button"
            onClick={() => stepMemory(-1)}
            aria-label="Previous memory CD"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollScreen("up")}
            aria-label="Scroll up"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollScreen("down")}
            aria-label="Scroll down"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepMemory(1)}
            aria-label="Next memory CD"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Hints */}
      <div className="mt-8 space-y-1 text-center">
        <p className="font-reel text-xs tracking-[0.18em] text-[var(--cream)]/75 uppercase">
          26 CDs, 26 memories — tap one to load it on screen
        </p>
        <p className="font-reel text-[11px] tracking-[0.15em] text-[var(--cream)]/45">
          use the remote if it doesn&apos;t fit the screen
        </p>
      </div>

      {/* 26-CD Memory Rack */}
      <div
        id="cdRack26"
        className="mx-auto mt-8 grid max-w-3xl grid-cols-4 gap-4 sm:grid-cols-6 md:grid-cols-7"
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
              className={`group relative mx-auto flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border cd-disc transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] sm:h-[70px] sm:w-[70px] ${
                isActive
                  ? "scale-105 border-[var(--gold)] shadow-[0_0_20px_rgba(216,180,101,0.45)]"
                  : "border-white/15 opacity-85 hover:scale-105 hover:border-[var(--gold)]/70 hover:opacity-100"
              }`}
            >
              <span className="h-4 w-4 rounded-full border border-white/30 bg-[#0b0a0d]" />
              <span className="font-reel mt-1 flex items-center gap-0.5 rounded bg-black/80 px-1.5 py-0.5 text-[9px] text-[var(--cream)]">
                {item.type === "video" ? (
                  <Film className="h-2.5 w-2.5 text-[var(--rose-soft)]" />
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
