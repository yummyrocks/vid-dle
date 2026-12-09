"use client";

import { FlameIcon, LightningIcon, SparkleIcon } from "@phosphor-icons/react";
import { MULTS } from "@/lib/score";

type MultiplierMeterProps = {
  baseScore: number;
  difficultyIndex: number;
};

export function formatMult(mult: number): string {
  return `${mult}×`;
}

export function getMultTierStyle(mult: number): {
  chip: string;
  activeStep: string;
  label: string;
} {
  if (mult >= 4) {
    return {
      chip: "bg-[#c6e84a] text-slate-900 border-slate-900/10",
      activeStep: "bg-[#c6e84a] text-slate-900 border-slate-900/15",
      label: "Maksimal",
    };
  }
  if (mult >= 3) {
    return {
      chip: "bg-[#63e6be] text-slate-900 border-slate-900/10",
      activeStep: "bg-[#63e6be] text-slate-900 border-slate-900/15",
      label: "Tinggi",
    };
  }
  if (mult >= 2) {
    return {
      chip: "bg-[#8ed4fa] text-slate-900 border-slate-900/10",
      activeStep: "bg-[#8ed4fa] text-slate-900 border-slate-900/15",
      label: "Sedang",
    };
  }
  if (mult >= 1.5) {
    return {
      chip: "bg-[#fcd34d] text-slate-900 border-slate-900/10",
      activeStep: "bg-[#fcd34d] text-slate-900 border-slate-900/15",
      label: "Aman",
    };
  }
  return {
    chip: "bg-bg-soft text-ink border-line",
    activeStep: "bg-ink text-bg border-ink",
    label: "Dasar",
  };
}

export function MultTierIcon({ mult, size = 16 }: { mult: number; size?: number }) {
  if (mult >= 4) return <FlameIcon size={size} weight="fill" aria-hidden="true" />;
  if (mult >= 2) return <LightningIcon size={size} weight="fill" aria-hidden="true" />;
  return <SparkleIcon size={size} weight="fill" aria-hidden="true" />;
}

export default function MultiplierMeter({
  baseScore,
  difficultyIndex,
}: MultiplierMeterProps) {
  const activeMult = MULTS[difficultyIndex] ?? 1;
  const potentialScore = Math.round(baseScore * activeMult);
  const tier = getMultTierStyle(activeMult);

  return (
    <section
      aria-label="Skor dasar dan pengali saat ini"
      className="rounded-2xl bg-card-soft p-3.5 ring-1 ring-line"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold text-ink-soft">Potensi skor ronde ini</p>
          <p className="mt-0.5 flex flex-wrap items-baseline gap-1.5 tabular-nums">
            <span className="text-sm font-bold text-ink-soft">{baseScore}</span>
            <span className="text-xs font-bold text-ink-soft" aria-hidden="true">
              ×
            </span>
            <span className="text-sm font-extrabold text-ink">
              {formatMult(activeMult)}
            </span>
            <span className="text-xs font-bold text-ink-soft" aria-hidden="true">
              =
            </span>
            <span
              key={potentialScore}
              className="anim-score-pop text-lg font-extrabold text-primary"
            >
              +{potentialScore}
            </span>
          </p>
        </div>

        <div
          key={activeMult}
          className={[
            "anim-mult-shift flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-base font-extrabold tabular-nums",
            tier.chip,
          ].join(" ")}
          title={`Pengali aktif ${formatMult(activeMult)} (${tier.label})`}
        >
          <MultTierIcon mult={activeMult} size={16} />
          <span>{formatMult(activeMult)}</span>
        </div>
      </div>

      <div
        className="mt-3 grid grid-cols-5 gap-1.5"
        role="list"
        aria-label="Tingkatan pengali"
      >
        {MULTS.map((mult, idx) => {
          const isPassed = idx < difficultyIndex;
          const isCurrent = idx === difficultyIndex;
          const stepTier = getMultTierStyle(mult);

          return (
            <div
              key={mult}
              role="listitem"
              aria-current={isCurrent ? "step" : undefined}
              className={[
                "flex h-8 items-center justify-center rounded-lg border text-xs font-extrabold tabular-nums transition-[transform,background-color,color,opacity] duration-200",
                isCurrent
                  ? `${stepTier.activeStep} scale-[1.03]`
                  : isPassed
                    ? "border-transparent bg-line/60 text-ink-soft/45 line-through"
                    : "border-line bg-card text-ink-soft",
              ].join(" ")}
            >
              {formatMult(mult)}
            </div>
          );
        })}
      </div>
    </section>
  );
}
