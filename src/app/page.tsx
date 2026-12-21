"use client";

import { useEffect, useState } from "react";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { StageCurtain } from "@/components/stages/StageCurtain";
import { StageSpotlight } from "@/components/stages/StageSpotlight";
import { StageIntroRoom } from "@/components/stages/StageIntroRoom";
import { StageOutroRoom } from "@/components/stages/StageOutroRoom";
import { StageCake } from "@/components/stages/StageCake";
import { StageFinal } from "@/components/stages/StageFinal";
import { HeroSection } from "@/components/main/HeroSection";
import { LetterSection } from "@/components/main/LetterSection";
import { TicketsSection } from "@/components/main/TicketsSection";
import { TurntableSection } from "@/components/main/TurntableSection";
import { GallerySection } from "@/components/main/GallerySection";
import { PostersSection } from "@/components/main/PostersSection";
import { OuttakesSection } from "@/components/main/OuttakesSection";
import { MessagesSection } from "@/components/main/MessagesSection";
import { SecretReelSection } from "@/components/main/SecretReelSection";
import { EndMovieSection } from "@/components/main/EndMovieSection";
import { MusicToggle } from "@/components/main/MusicToggle";

type AppStage =
  | "curtain"
  | "spotlight"
  | "intro-room"
  | "main"
  | "outro-room"
  | "cake"
  | "final";

function StageProgress({ stage }: { stage: AppStage }) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    if (stage !== "main") return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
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
      ? `Feature · ${scrollPct}%`
      : stage === "outro-room"
      ? "Finale · Surprise"
      : stage === "cake"
      ? "Finale · Wish"
      : "Curtain Call";

  return (
    <div
      aria-label="Presentation progress"
      className="fixed top-4 right-4 z-50 rounded-full border border-[var(--lavender)]/35 bg-[#120a1c]/85 px-3.5 py-1.5 backdrop-blur-md"
    >
      <span className="font-reel text-[10px] tracking-[0.2em] text-[var(--lilac)] uppercase">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [stage, setStage] = useState<AppStage>("curtain");

  const handleReplay = () => {
    window.scrollTo({ top: 0 });
    setStage("curtain");
  };

  return (
    <AudioProvider>
      <main className="relative min-h-screen bg-[var(--bg-void)] text-[var(--cream)]">
        <StageProgress stage={stage} />

        {stage === "curtain" && (
          <StageCurtain onComplete={() => setStage("spotlight")} />
        )}

        {stage === "spotlight" && (
          <StageSpotlight onNext={() => setStage("intro-room")} />
        )}

        {stage === "intro-room" && (
          <StageIntroRoom onEnterMain={() => setStage("main")} />
        )}

        {stage === "main" && (
          <div id="main-site" className="relative overflow-x-clip pb-16">
            <MusicToggle />
            <HeroSection />
            <LetterSection />
            <TicketsSection />
            <TurntableSection />
            <GallerySection />
            <PostersSection />
            <OuttakesSection />
            <MessagesSection />
            <SecretReelSection />
            <EndMovieSection onEndMovie={() => setStage("outro-room")} />
          </div>
        )}

        {stage === "outro-room" && (
          <StageOutroRoom onContinue={() => setStage("cake")} />
        )}

        {stage === "cake" && <StageCake onComplete={() => setStage("final")} />}

        {stage === "final" && <StageFinal onReplay={handleReplay} />}
      </main>
    </AudioProvider>
  );
}
