"use client";

import { OUTRO_CONTENT } from "@/data/content";

interface EndMovieSectionProps {
  onEndMovie: () => void;
}

export function EndMovieSection({ onEndMovie }: EndMovieSectionProps) {
  return (
    <section
      id="end-movie"
      aria-label="End of feature presentation"
      className="flex flex-col items-center justify-center px-4 py-24 text-center sm:py-32"
    >
      <button
        type="button"
        onClick={onEndMovie}
        className="font-reel inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--gold)]/60 bg-[var(--bg-burgundy-deep)] px-8 py-4 text-xs tracking-[0.26em] text-[var(--cream)] uppercase shadow-[0_14px_40px_rgba(0,0,0,0.7)] transition-all hover:-translate-y-0.5 hover:border-[var(--gold)] hover:bg-[var(--bg-burgundy)] hover:text-[var(--gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        <span aria-hidden="true">🎬</span>
        <span>{OUTRO_CONTENT.endMovieButton}</span>
      </button>
    </section>
  );
}
