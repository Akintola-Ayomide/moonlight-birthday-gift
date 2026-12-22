"use client";

import { OUTRO_CONTENT } from "@/data/content";
import { GuidedPointer } from "@/components/ui/GuidedPointer";

interface EndMovieSectionProps {
  onEndMovie: () => void;
}

export function EndMovieSection({ onEndMovie }: EndMovieSectionProps) {
  return (
    <section
      id="end-movie"
      aria-label="End of feature presentation"
      className="flex flex-col items-center justify-center gap-4 px-4 pt-24 pb-10 text-center sm:pt-32 sm:pb-12"
    >
      <button
        type="button"
        onClick={onEndMovie}
        className="font-reel inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--lavender)]/60 bg-[var(--bg-plum-deep)] px-8 py-4 text-xs tracking-[0.26em] text-[var(--cream)] uppercase shadow-[0_14px_40px_rgba(0,0,0,0.7)] transition-all hover:-translate-y-0.5 hover:border-[var(--lavender)] hover:bg-[var(--bg-plum)] hover:text-[var(--lilac)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lavender)]"
      >
        <span aria-hidden="true">🎬</span>
        <span>{OUTRO_CONTENT.endMovieButton}</span>
      </button>

      <GuidedPointer label="Continue to finale" direction="up" />

      <footer className="mt-16 pb-4">
        <p className="font-reel text-[10px] tracking-[0.24em] text-[var(--cream)]/35 lowercase">
          {OUTRO_CONTENT.footerInitial}
        </p>
      </footer>
    </section>
  );
}
