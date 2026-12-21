"use client";

import { Pause, Play, Music, Volume2, VolumeX } from "lucide-react";
import { useBackgroundAudio } from "@/components/audio/AudioProvider";

export function MusicToggle() {
  const { isPlaying, isMuted, isPausedByMedia, togglePlay, toggleMute } =
    useBackgroundAudio();

  const statusLabel = isPausedByMedia
    ? "Our Song · Paused for video"
    : !isPlaying
    ? "Our Song · Paused"
    : isMuted
    ? "Our Song · Muted"
    : "Our Song · Playing";

  return (
    <div className="fixed bottom-5 left-5 z-40 flex items-center gap-1.5 rounded-full border border-[var(--lavender)]/45 bg-[#14101c]/90 p-1.5 pr-3 text-[var(--cream)] shadow-[0_10px_28px_rgba(0,0,0,0.7)] backdrop-blur-md">
      <button
        id="musicToggle"
        type="button"
        onClick={() => void togglePlay()}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--bg-plum)] text-[var(--lilac)] transition-colors hover:bg-[var(--lavender)] hover:text-[#120a1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        aria-pressed={isMuted}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/35 text-[var(--cream)]/80 transition-colors hover:border-[var(--lavender)] hover:text-[var(--lilac)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <div className="hidden items-center gap-1.5 pl-1 sm:flex">
        <Music
          className={`h-3 w-3 text-[var(--lavender)] ${
            isPlaying && !isMuted ? "animate-pulse" : "opacity-50"
          }`}
          aria-hidden="true"
        />
        <span className="font-reel text-[10px] tracking-[0.12em] text-[var(--cream)]/85">
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
