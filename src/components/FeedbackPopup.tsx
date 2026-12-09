"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  CheckCircleIcon,
  EyeIcon,
  LightbulbIcon,
  RobotIcon,
  UserIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import {
  formatMult,
  getMultTierStyle,
  MultTierIcon,
} from "@/components/MultiplierMeter";
import type { Answer } from "@/lib/types";

type FeedbackPopupProps = {
  correct: boolean;
  correctAnswer: Answer;
  hint: string;
  baseScore: number;
  mult: number;
  earnedScore: number;
  totalScore: number;
  onNext: () => void;
};

const ANSWER_BADGE: Record<
  Answer,
  { label: string; pill: string; clueHeading: string }
> = {
  ai: {
    label: "AI",
    pill: "bg-[#63e6be] text-slate-900 border-slate-900/10",
    clueHeading: "Petunjuk video AI",
  },
  human: {
    label: "Bukan AI",
    pill: "bg-[#8ed4fa] text-slate-900 border-slate-900/10",
    clueHeading: "Petunjuk video asli",
  },
};

const BURST_RAYS = [
  { angle: "0deg", color: "bg-[#c6e84a]", delay: "40ms" },
  { angle: "45deg", color: "bg-[#63e6be]", delay: "70ms" },
  { angle: "90deg", color: "bg-[#7b5cff]", delay: "50ms" },
  { angle: "135deg", color: "bg-[#8ed4fa]", delay: "90ms" },
  { angle: "180deg", color: "bg-[#c6e84a]", delay: "60ms" },
  { angle: "225deg", color: "bg-[#63e6be]", delay: "80ms" },
  { angle: "270deg", color: "bg-[#7b5cff]", delay: "40ms" },
  { angle: "315deg", color: "bg-[#8ed4fa]", delay: "75ms" },
] as const;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function FeedbackPopup({
  correct,
  correctAnswer,
  hint,
  baseScore,
  mult,
  earnedScore,
  totalScore,
  onNext,
}: FeedbackPopupProps) {
  const startValue = mult > 1 ? baseScore : 0;

  const [displayedScore, setDisplayedScore] = useState<number>(() => {
    if (!correct || prefersReducedMotion()) return earnedScore;
    return startValue;
  });

  const [landed, setLanded] = useState<boolean>(
    () => !correct || prefersReducedMotion(),
  );

  useEffect(() => {
    if (!correct || prefersReducedMotion()) return;

    let rafId = 0;
    const countDuration = mult > 1 ? 420 : 320;
    const from = mult > 1 ? baseScore : 0;

    const timerId = window.setTimeout(() => {
      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / countDuration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.round(from + (earnedScore - from) * eased);
        setDisplayedScore(current);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayedScore(earnedScore);
          setLanded(true);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    }, 600);

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(rafId);
    };
  }, [correct, baseScore, mult, earnedScore]);

  const tier = getMultTierStyle(mult);
  const answerBadge = ANSWER_BADGE[correctAnswer];
  const successTitle = mult >= 3 ? "Tepat sekali!" : "Benar!";

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/55 p-4">
      <div
        className={[
          "anim-modal-enter w-full max-w-md rounded-2xl bg-card p-5 ring-2 sm:p-6",
          correct ? "ring-success/50" : "ring-danger/50",
        ].join(" ")}
        role="alertdialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div className="relative grid size-11 shrink-0 place-items-center">
            {correct
              ? BURST_RAYS.map((ray) => (
                  <span
                    key={ray.angle}
                    aria-hidden="true"
                    style={
                      {
                        "--ray-angle": ray.angle,
                        "--ray-delay": ray.delay,
                      } as CSSProperties
                    }
                    className={`anim-confetti-ray pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-1 -ml-0.5 -mt-1.5 rounded-full ${ray.color}`}
                  />
                ))
              : null}
            {correct ? (
              <CheckCircleIcon
                size={42}
                className="relative text-success"
                weight="fill"
              />
            ) : (
              <XCircleIcon
                size={42}
                className="relative text-danger"
                weight="fill"
              />
            )}
          </div>

          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            {correct ? successTitle : "Belum tepat"}
          </h2>
        </div>

        {correct ? (
          <div className="mt-5 rounded-2xl border border-success/25 bg-success-soft p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-1.5 sm:gap-2">
              <div className="anim-eq-base min-w-0 flex-1 text-center">
                <p className="flex h-9 items-center justify-center text-[clamp(1.25rem,5vw,1.75rem)] font-extrabold leading-none tabular-nums text-ink">
                  {baseScore}
                </p>
                <p className="mt-1 text-[11px] font-bold text-ink-soft">
                  Skor dasar
                </p>
              </div>

              <span
                className="anim-eq-mult -mt-4 shrink-0 text-base font-extrabold text-ink-soft sm:text-lg"
                aria-hidden="true"
              >
                ×
              </span>

              <div className="anim-eq-mult flex min-w-0 flex-1 flex-col items-center">
                <div className="flex h-9 items-center justify-center">
                  <span
                    className={[
                      "inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[clamp(1rem,4.2vw,1.35rem)] font-extrabold leading-none tabular-nums",
                      tier.chip,
                    ].join(" ")}
                  >
                    <MultTierIcon mult={mult} size={14} />
                    <span>{formatMult(mult)}</span>
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-bold text-ink-soft">
                  Pengali
                </p>
              </div>

              <span
                className="anim-eq-total -mt-4 shrink-0 text-base font-extrabold text-ink-soft sm:text-lg"
                aria-hidden="true"
              >
                =
              </span>

              <div className="anim-eq-total min-w-0 flex-1 text-center">
                <p
                  className={[
                    "flex h-9 items-center justify-center text-[clamp(1.35rem,5.5vw,1.9rem)] font-extrabold leading-none tabular-nums text-success",
                    landed ? "anim-result-land" : "",
                  ].join(" ")}
                  aria-live="polite"
                >
                  +{displayedScore}
                </p>
                <p className="mt-1 text-[11px] font-bold text-success">
                  Poin ronde
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-card/80 px-3 py-2 text-xs">
              <span className="truncate font-bold text-ink-soft">
                Pengali {tier.label}
              </span>
              <span className="shrink-0 whitespace-nowrap font-extrabold tabular-nums text-ink">
                Total: {totalScore} poin
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm">
            <span className="font-bold tabular-nums text-ink-soft line-through">
              {baseScore} × {formatMult(mult)}
            </span>
            <span className="font-extrabold tabular-nums text-danger">
              +0 poin
            </span>
          </div>
        )}

        <section
          aria-label={answerBadge.clueHeading}
          className="relative mt-4 overflow-hidden rounded-2xl bg-card-soft p-4 ring-1 ring-line"
        >
          <EyeIcon
            size={64}
            weight="duotone"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -right-2 rotate-[-12deg] text-primary/10"
          />

          <div className="relative flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#fcd34d] text-slate-900">
                <LightbulbIcon size={16} weight="fill" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-extrabold text-ink">
                Petunjuk
              </h3>
            </div>

            <span
              className={[
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-extrabold",
                answerBadge.pill,
              ].join(" ")}
            >
              {correctAnswer === "ai" ? (
                <RobotIcon size={13} weight="bold" aria-hidden="true" />
              ) : (
                <UserIcon size={13} weight="bold" aria-hidden="true" />
              )}
              <span>{answerBadge.label}</span>
            </span>
          </div>

          <p className="relative mt-2.5 text-sm font-semibold leading-relaxed text-ink/85">
            {hint}
          </p>
        </section>

        <button
          type="button"
          onClick={onNext}
          autoFocus
          className="mt-5 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-[0.98]"
        >
          Lanjut
        </button>
      </div>
    </div>
  );
}
