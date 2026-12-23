"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, List } from "lucide-react";
import { AudioProvider, useBackgroundAudio } from "@/components/audio/AudioProvider";
import { StageCurtain } from "@/components/stages/StageCurtain";
import { StageSpotlight } from "@/components/stages/StageSpotlight";
import { StageIntroRoom } from "@/components/stages/StageIntroRoom";
import { StageOutroRoom } from "@/components/stages/StageOutroRoom";
import { StageCake } from "@/components/stages/StageCake";
import { StageFinal } from "@/components/stages/StageFinal";
import { HeroSection } from "@/components/main/HeroSection";
import { ConstellationSection } from "@/components/main/ConstellationSection";
import { LetterSection } from "@/components/main/LetterSection";
import { TicketsSection } from "@/components/main/TicketsSection";
import { TurntableSection } from "@/components/main/TurntableSection";
import { GallerySection } from "@/components/main/GallerySection";
import { PostersSection } from "@/components/main/PostersSection";
import { MessagesSection } from "@/components/main/MessagesSection";
import { SecretReelSection } from "@/components/main/SecretReelSection";
import { EndMovieSection } from "@/components/main/EndMovieSection";
import { MusicToggle } from "@/components/main/MusicToggle";
import { FireworksCanvas } from "@/components/ui/FireworksCanvas";

type AppStage =
  | "curtain"
  | "spotlight"
  | "intro-room"
  | "main"
  | "outro-room"
  | "cake"
  | "final";

const SCENE_CHAPTERS = [
  { id: "hero", label: "Title Card" },
  { id: "constellation", label: "Under the Moonlight" },
  { id: "letter", label: "The Letter" },
  { id: "tickets", label: "10 Reasons" },
  { id: "turntable", label: "A Voice, Just for Moonlight" },
  { id: "gallery", label: "Moments of Moonlight" },
  { id: "posters", label: "How I'd Describe You" },
  { id: "messages", label: "Messages" },
  { id: "secret-reel", label: "Closing Dedication" },
  { id: "end-movie", label: "Finale" },
];

function StageProgress({ stage }: { stage: AppStage }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    if (stage !== "main") return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(
        max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [stage]);

  const label =
    stage === "curtain"
      ? "Act I · Curtain"
      : stage === "spotlight"
      ? "Act I · Arrival"
      : stage === "intro-room"
      ? "Act I · Prologue"
      : stage === "main"
      ? `Scenes · ${scrollPct}%`
      : stage === "outro-room"
      ? "Finale · Surprise"
      : stage === "cake"
      ? "Finale · Wish"
      : "Curtain Call";

  const jumpToScene = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed top-4 right-4 z-[55] flex flex-col items-end">
      {stage === "main" ? (
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Open scene index"
          className="font-reel inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--lavender)]/40 bg-[#120a1c]/90 px-3.5 py-1.5 text-[10px] tracking-[0.2em] text-[var(--lilac)] uppercase backdrop-blur-md transition-colors hover:border-[var(--lavender)]"
        >
          <List className="h-3 w-3" aria-hidden="true" />
          <span>{label}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform ${
              menuOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      ) : (
        <div
          aria-label="Presentation progress"
          className="rounded-full border border-[var(--lavender)]/35 bg-[#120a1c]/85 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="font-reel text-[10px] tracking-[0.2em] text-[var(--lilac)] uppercase">
            {label}
          </span>
        </div>
      )}

      <AnimatePresence>
        {stage === "main" && menuOpen && (
          <motion.nav
            aria-label="Scene index"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-2 w-56 rounded-2xl border border-[var(--lavender)]/30 bg-[#120c1a]/95 p-2 shadow-2xl backdrop-blur-md"
          >
            {SCENE_CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpToScene(chapter.id)}
                className="font-reel block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[10px] tracking-[0.14em] text-[var(--cream)]/80 uppercase transition-colors hover:bg-[var(--bg-plum)]/60 hover:text-[var(--lilac)]"
              >
                {chapter.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

function PresentationApp() {
  const [stage, setStage] = useState<AppStage>("curtain");
  const [fireworksActive, setFireworksActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { stopBackgroundMusic } = useBackgroundAudio();

  const handleCurtainsClosed = useCallback(() => {
    setFireworksActive(false);
    stopBackgroundMusic();
  }, [stopBackgroundMusic]);

  const handleReplay = () => {
    setFireworksActive(false);
    window.scrollTo({ top: 0 });
    setStage("curtain");
  };

  const stageTransition = {
    duration: shouldReduceMotion ? 0.15 : 0.7,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <main className="relative min-h-screen bg-[var(--bg-void)] text-[var(--cream)]">
        <StageProgress stage={stage} />

        {fireworksActive && <FireworksCanvas />}

        <AnimatePresence mode="wait">
          {stage === "curtain" && (
            <motion.div
              key="curtain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={stageTransition}
            >
              <StageCurtain onComplete={() => setStage("spotlight")} />
            </motion.div>
          )}

          {stage === "spotlight" && (
            <motion.div
              key="spotlight"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.02 }}
              transition={stageTransition}
            >
              <StageSpotlight onNext={() => setStage("intro-room")} />
            </motion.div>
          )}

          {stage === "intro-room" && (
            <motion.div
              key="intro-room"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
              transition={stageTransition}
            >
              <StageIntroRoom onEnterMain={() => setStage("main")} />
            </motion.div>
          )}

          {stage === "main" && (
            <motion.div
              key="main"
              id="main-site"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={stageTransition}
              className="relative overflow-x-clip pb-16"
            >
              <MusicToggle />
              <HeroSection />
              <ConstellationSection />
              <LetterSection />
              <TicketsSection />
              <TurntableSection />
              <GallerySection />
              <PostersSection />
              <MessagesSection />
              <SecretReelSection />
              <EndMovieSection onEndMovie={() => setStage("outro-room")} />
            </motion.div>
          )}

          {stage === "outro-room" && (
            <motion.div
              key="outro-room"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={stageTransition}
            >
              <StageOutroRoom onContinue={() => setStage("cake")} />
            </motion.div>
          )}

          {stage === "cake" && (
            <motion.div
              key="cake"
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={stageTransition}
            >
              <StageCake
                onBlowOut={() => setFireworksActive(true)}
                onComplete={() => setStage("final")}
              />
            </motion.div>
          )}

          {stage === "final" && (
            <motion.div
              key="final"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={stageTransition}
            >
              <StageFinal
                onCurtainsClosed={handleCurtainsClosed}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
  );
}

export default function Home() {
  return (
    <AudioProvider>
      <PresentationApp />
    </AudioProvider>
  );
}
