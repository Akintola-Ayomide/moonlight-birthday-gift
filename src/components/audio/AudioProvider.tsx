"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  isPausedByMedia: boolean;
  startBackgroundMusic: () => Promise<void>;
  stopBackgroundMusic: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setDucking: (sourceId: string, active: boolean) => void;
}

const BgAudioContext = createContext<AudioContextValue | null>(null);

const BASE_VOLUME = 0.16;

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const userWantedPlayRef = useRef(false);
  const pauseSourcesRef = useRef<Set<string>>(new Set());

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPausedByMedia, setIsPausedByMedia] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = BASE_VOLUME;
  }, []);

  const startBackgroundMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    userWantedPlayRef.current = true;
    if (pauseSourcesRef.current.size > 0) return;

    try {
      audio.volume = BASE_VOLUME;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const stopBackgroundMusic = useCallback(() => {
    const audio = audioRef.current;
    userWantedPlayRef.current = false;
    pauseSourcesRef.current.clear();
    setIsPausedByMedia(false);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      userWantedPlayRef.current = false;
      audio.pause();
      setIsPlaying(false);
    } else {
      userWantedPlayRef.current = true;
      if (pauseSourcesRef.current.size === 0) {
        try {
          audio.volume = BASE_VOLUME;
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  }, [isMuted]);

  const setDucking = useCallback((sourceId: string, active: boolean) => {
    const audio = audioRef.current;
    if (active) {
      pauseSourcesRef.current.add(sourceId);
    } else {
      pauseSourcesRef.current.delete(sourceId);
    }

    const shouldPause = pauseSourcesRef.current.size > 0;
    setIsPausedByMedia(shouldPause);

    if (!audio) return;

    if (shouldPause) {
      if (!audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
    } else if (userWantedPlayRef.current && audio.paused) {
      audio.volume = BASE_VOLUME;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  return (
    <BgAudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        isPausedByMedia,
        startBackgroundMusic,
        stopBackgroundMusic,
        togglePlay,
        toggleMute,
        setDucking,
      }}
    >
      {children}
      <audio
        ref={audioRef}
        src="/media/audio/our-song.mp3"
        loop
        preload="none"
      />
    </BgAudioContext.Provider>
  );
}

export function useBackgroundAudio() {
  const ctx = useContext(BgAudioContext);
  if (!ctx) {
    throw new Error("useBackgroundAudio must be used within AudioProvider");
  }
  return ctx;
}
