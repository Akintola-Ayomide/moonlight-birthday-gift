"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Music } from "lucide-react";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.38;
  }, []);

  const toggle = async () => {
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

  return (
    <>
      <button
        id="musicToggle"
        type="button"
        onClick={toggle}
        aria-label="Play or pause music"
        aria-pressed={playing}
        className="fixed bottom-5 left-5 z-40 flex h-11 items-center gap-2 rounded-full border border-[var(--gold)]/55 bg-[#1b1016]/90 px-3.5 text-[var(--cream)] shadow-[0_10px_28px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all hover:border-[var(--gold)] hover:text-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        <Music className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
        {playing ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <audio
        ref={audioRef}
        src="/media/audio/background-music.wav"
        loop
        preload="none"
      />
    </>
  );
}
