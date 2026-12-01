"use client";

import { useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { readCookie, setCookie } from "@/lib/cookies";
import { TOPICS } from "@/components/material/data";
import MaterialComplete from "@/components/material/MaterialComplete";
import MaterialIntro from "@/components/material/MaterialIntro";
import MaterialProgress from "@/components/material/MaterialProgress";
import TopicContent from "@/components/material/TopicContent";
import VidleMark from "@/components/material/VidleMark";

export default function MaterialScreen() {
  const router = useRouter();

  const [step, setStep] = useState(-1);

  const isIntro = step === -1;
  const isComplete = step === TOPICS.length;

  const active = TOPICS[step] ?? TOPICS[0];

  const goHome = () => router.push("/home");

  const restartGame = () => {
    if (readCookie("onSecondCycle")) {
      document.cookie = "session=; path=/; max-age=0;";
      document.cookie = "onSecondCycle=; path=/; max-age=0;";
    } else {
      setCookie("onSecondCycle", "true");
    }
    router.push("/");
  };

  const goTo = (nextStep: number) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    goTo(Math.min(step + 1, TOPICS.length));
  };

  const handlePrevious = () => {
    goTo(Math.max(step - 1, -1));
  };

  return (
    <main className="relative mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
      {/* HEADER */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <VidleMark />

          <div>
            <p className="text-xs font-bold text-ink-soft">
              Pusat Pembelajaran
            </p>
            <h1 className="text-lg font-extrabold text-ink sm:text-xl">
              Materi Literasi Digital
            </h1>
          </div>
        </div>
      </header>

      {/* PROGRESS */}
      <MaterialProgress step={step} onGoTo={goTo} />

      {/* INTRO */}
      {isIntro && <MaterialIntro onStart={handleNext} onHome={goHome} />}

      {/* TOPIC CONTENT */}
      {!isIntro && !isComplete && (
        <TopicContent topic={active} index={step} />
      )}

      {/* SELESAI */}
      {isComplete && <MaterialComplete onHome={goHome} onRestart={restartGame} />}

      {/* NAVIGASI MATERI */}
      {!isIntro && !isComplete && (
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-stone-200 pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 px-5 py-3.5 text-sm font-bold text-ink transition hover:bg-bg-soft dark:border-white/10"
          >
            <ArrowLeftIcon size={18} weight="bold" />
            Sebelumnya
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-extrabold text-white transition hover:brightness-110"
          >
            {step === TOPICS.length - 1 ? "Selesai" : "Materi Selanjutnya"}

            <ArrowRightIcon size={18} weight="bold" />
          </button>
        </div>
      )}
    </main>
  );
}
