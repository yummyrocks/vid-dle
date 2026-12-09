"use client";

import { useEffect, useState } from "react";
import { PlayIcon } from "@phosphor-icons/react";
import DecisionBar from "@/components/DecisionBar";
import FeedbackPopup from "@/components/FeedbackPopup";
import GameHeader from "@/components/GameHeader";
import MultiplierMeter, { formatMult } from "@/components/MultiplierMeter";
import VideoPlayer from "@/components/VideoPlayer";
import ZoomModal from "@/components/ZoomModal";
import { makeSession, parseSessionCookie } from "@/lib/questions";
import type { Question } from "@/lib/questions";
import { BASE_SCORE, calcScore, MULTS, GAME_DIFFICULTY } from "@/lib/score";
import { playMultStepSound, playSuccessSound, playWrongSound } from "@/lib/sound";
import type { Answer } from "@/lib/types";
import { useRouter } from "next/navigation";
import { readCookie, setCookie } from "@/lib/cookies";

type GamePhase = "intro" | "playing" | "material" | "loading";

type FeedbackState = {
  isCorrect: boolean;
  correctAnswer: Answer;
  hint: string;
  baseScore: number;
  mult: number;
  earnedScore: number;
  totalScore: number;
} | null;

const NEXT_STEP_ACTION = [
  "Buka suara",
  "Buka 40% video",
  "Buka full video",
  "Tampilkan petunjuk",
] as const;

export default function Home() {
  const router = useRouter();
  const [phase, setPhase] = useState<GamePhase>("loading");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameDifficulty, setGameDifficulty] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [mults, setMults] = useState<number[]>([]); // index = nomor ke brp, isi array = nilai multipliernya
  const [zoomOpen, setZoomOpen] = useState(false);
  const [hint, setHint] = useState<string | undefined>(undefined);

  const summary = calcScore(answers, mults);
  const unlockedFraction = GAME_DIFFICULTY[gameDifficulty] ?? 1;
  const soundOn = gameDifficulty >= 1;
  const currentBaseScore = BASE_SCORE[currentIndex] ?? 20;
  const nextMult = MULTS[gameDifficulty + 1];
  const unsureSublabel =
    nextMult !== undefined
      ? `${NEXT_STEP_ACTION[gameDifficulty] ?? "Buka bantuan"}, pengali jadi ${formatMult(nextMult)}`
      : undefined;

  const [currentSession, setCurrentSession] = useState<Question[]>([]);

  const startGame = (onSecondCycle: boolean) => {
    const sessions = parseSessionCookie();
    setCurrentSession(onSecondCycle ? sessions.secondCycle : sessions.firstCycle);
    setCurrentIndex(0);
    setHint(undefined);
    setGameDifficulty(0);
    setFeedback(null);
    setAnswers([]);
    setMults([]);
    setZoomOpen(false);
    setPhase("playing");
  };

  useEffect(() => {
    if (readCookie("game-phase") === "playing") {
      if (readCookie("onSecondCycle") && readCookie("session")) {
        startGame(true);
      } else {
        makeSession();
        startGame(false);
      }
      setPhase("playing");
    } else {
      router.replace("/home");
    }
  }, [router]);

  const question = currentSession[currentIndex];

  const handleUnsure = () => {
    if (gameDifficulty >= GAME_DIFFICULTY.length - 1) return;
    const nextDifficulty = gameDifficulty + 1;
    setGameDifficulty(nextDifficulty);
    playMultStepSound(MULTS[nextDifficulty] ?? 1);
    if (nextDifficulty === 4 && question) {
      setHint(question.hint);
    }
  };

  const handleChoose = (answer: Answer) => {
    if (!question || feedback) return;
    const isCorrect = answer === question.answer;
    const activeMult = MULTS[gameDifficulty] ?? 1;
    const baseScore = BASE_SCORE[currentIndex] ?? 20;
    const earnedScore = isCorrect ? Math.round(baseScore * activeMult) : 0;

    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = isCorrect;
    const nextMults = [...mults];
    nextMults[currentIndex] = activeMult;
    const nextSummary = calcScore(nextAnswers, nextMults);

    setAnswers(nextAnswers);
    setMults(nextMults);

    if (isCorrect) {
      playSuccessSound(activeMult);
    } else {
      playWrongSound();
    }

    setFeedback({
      isCorrect,
      correctAnswer: question.answer,
      hint: question.hint,
      baseScore,
      mult: activeMult,
      earnedScore,
      totalScore: nextSummary.finalScore,
    });
  };

  const handleNext = () => {
    setFeedback(null);
    setGameDifficulty(0);
    setZoomOpen(false);
    setHint(undefined);
    const isLast = currentIndex + 1 >= currentSession.length;
    if (!isLast) {
      setCurrentIndex((index) => index + 1);
    } else {
      const previousBest = Number(
        window.localStorage.getItem("vid-dle-best-score"),
      );
      const best = Math.max(previousBest, summary.finalScore);
      window.localStorage.setItem("vid-dle-best-score", String(best));
      setCookie("summary", JSON.stringify(summary));
      router.push("/results");
    }
  };

  if (phase === "loading" || !question) return null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 lg:py-8">
      <header className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary">
            <PlayIcon size={18} weight="fill" className="text-white" />
          </span>
          <h1 className="text-xl font-extrabold tracking-tight text-ink">
            Vid-dle
          </h1>
          <p className="hidden text-xs text-ink-soft sm:block">
            AI atau buatan manusia? Tebak dengan teliti.
          </p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <VideoPlayer
          key={question.id}
          src={question.src}
          unlockedFraction={unlockedFraction}
          soundOn={soundOn}
          forcePause={feedback !== null}
          onOpenZoom={() => setZoomOpen(true)}
        />

        <aside className="flex flex-col gap-4 rounded-2xl border border-stone-300 p-5 dark:border-white/10">
          <GameHeader
            currentIndex={currentIndex}
            score={summary.finalScore ?? 0}
          />
          <MultiplierMeter
            baseScore={currentBaseScore}
            difficultyIndex={gameDifficulty}
          />
          <DecisionBar
            canUnsure={gameDifficulty < GAME_DIFFICULTY.length - 1}
            locked={feedback !== null}
            onChoose={handleChoose}
            onUnsure={handleUnsure}
            hint={hint}
            unsureSublabel={unsureSublabel}
          />
          <p className="text-center text-[11px] leading-relaxed text-ink-soft">
            {soundOn
              ? "Suara sudah aktif. Gunakan tombol Periksa Detail untuk melihat lebih dekat."
              : "Jawab lebih cepat untuk menjaga pengali 4×. Membuka bantuan menurunkan pengali."}
          </p>
        </aside>
      </div>

      {zoomOpen ? (
        <ZoomModal
          src={question.src}
          unlockedFraction={unlockedFraction}
          soundOn={soundOn}
          onClose={() => setZoomOpen(false)}
        />
      ) : null}

      {feedback ? (
        <FeedbackPopup
          correct={feedback.isCorrect}
          correctAnswer={feedback.correctAnswer}
          hint={feedback.hint}
          baseScore={feedback.baseScore}
          mult={feedback.mult}
          earnedScore={feedback.earnedScore}
          totalScore={feedback.totalScore}
          onNext={handleNext}
        />
      ) : null}
    </main>
  );
}
