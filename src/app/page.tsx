"use client";

import { useState } from "react";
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

export default function Home() {
  const [stage, setStage] = useState<AppStage>("curtain");

  const handleReplay = () => {
    window.scrollTo({ top: 0 });
    setStage("curtain");
  };

  return (
    <main className="relative min-h-screen bg-[var(--bg-void)] text-[var(--cream)]">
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
  );
}
