"use client";

import { useEffect, useState } from "react";
import { PlayIcon } from "@phosphor-icons/react";
import DecisionBar from "@/components/DecisionBar";
import FeedbackPopup from "@/components/FeedbackPopup";
import GameHeader from "@/components/GameHeader";
import MaterialScreen from "@/components/MaterialScreen";
import VideoPlayer from "@/components/VideoPlayer";
import ZoomModal from "@/components/ZoomModal";
import { makeSession, parseSessionCookie } from "@/lib/questions";
import type { Question } from "@/lib/questions";
import { calcScore, MULTS, GAME_DIFFICULTY } from "@/lib/score";
import type { Answer } from "@/lib/types";
import { useRouter } from "next/navigation";
import { readCookie, setCookie } from "@/lib/cookies";

type GamePhase = "intro" | "playing" | "material" | "loading";

type FeedbackState = {
  isCorrect: boolean;
  correctAnswer: Answer;
  hint: string;
} | null;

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
  const [bestScore, setBestScore] = useState<number | null>(() => {
    // if (typeof window === "undefined") {

    // }
    const previousBest = Number(
      window.localStorage.getItem("vid-dle-best-score"),
    );
    return previousBest ? previousBest : null;
  });

  const summary = calcScore(answers, mults);
  const unlockedFraction = GAME_DIFFICULTY[gameDifficulty] ?? 1;
  const soundOn = gameDifficulty >= 1;

  const [currentSession, setCurrentSession] = useState<Question[]>([]);

  const restartGame = () => {
    const sessions = parseSessionCookie();
    setCurrentSession(sessions.secondCycle);
    document.cookie = "session=; path=/; max-age=0;"; // hapus session cookie
    document.cookie = "onSecondCycle=; path=/; max-age=0;";
    setHint(undefined);
    setCurrentIndex(0);
    setGameDifficulty(0);
    setFeedback(null);
    setZoomOpen(false);
    setPhase("playing");
  };

  useEffect(() => {
    if (readCookie("game-phase") === "playing") {
      const onSecondCycle = readCookie("onSecondCycle");
      if (onSecondCycle) {
        restartGame();
      } else {
        makeSession();
        const sessions = parseSessionCookie();
        setCurrentSession(sessions.firstCycle);
      }
      setPhase("playing");
    } else {
      router.replace("/home");
    }
  }, [router]);

  useEffect(() => {
    if (gameDifficulty == 4) {
      setHint(question.hint);
    }
  }, [gameDifficulty]);

  const question = currentSession[currentIndex];

  const handleUnsure = () => {
    setGameDifficulty((g) => g + 1);
    if (gameDifficulty == 3) {
      setHint(question.hint);
    }
  };

  const handleChoose = (answer: Answer) => {
    if (!question || feedback) return;
    const isCorrect = answer === question.answer;

    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = isCorrect;
      return next;
    });
    setMults((prev) => [...prev, MULTS[gameDifficulty]]);
    setFeedback({
      isCorrect,
      correctAnswer: question.answer,
      hint: question.hint,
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
      const previoustBest = Number(
        window.localStorage.getItem("vid-dle-best-score"),
      );
      const best = previoustBest
        ? summary.finalScore
        : Math.max(previoustBest, summary.finalScore);
      window.localStorage.setItem("vid-dle-best-score", String(best));
      setBestScore(best);
      setCookie("summary", JSON.stringify(summary));
      router.push("/results");
    }
  };

  if (phase === "loading" || !question) return null;

  if (phase === "material")
    return (
      <MaterialScreen
        onRestart={restartGame}
        onHome={() => {router.push("/home")}}
      />
    );

  if (!question) return null;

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
          onOpenZoom={() => setZoomOpen(true)}
        />

        <aside className="flex flex-col gap-5 rounded-2xl border border-stone-300 p-5 dark:border-white/10">
          <GameHeader
            currentIndex={currentIndex}
            score={summary.finalScore ?? 0}
          />
          <DecisionBar
            canUnsure={gameDifficulty < GAME_DIFFICULTY.length - 1}
            locked={feedback !== null}
            onChoose={handleChoose}
            onUnsure={handleUnsure}
            hint={hint}
          />
          <p className="text-center text-[11px] leading-relaxed text-ink-soft">
            {soundOn
              ? "Suara sudah aktif — gunakan tombol Periksa Detail untuk zoom."
              : "Tonton 20% dulu. Kurang yakin? Buka lebih banyak — skor tidak berpengaruh."}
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
          onNext={handleNext}
        />
      ) : null}
    </main>
  );
}
