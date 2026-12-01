import { CheckCircleIcon } from "@phosphor-icons/react";
import { TOPICS } from "./data";

export default function MaterialProgress({
  step,
  onGoTo,
}: {
  step: number;
  onGoTo: (nextStep: number) => void;
}) {
  const isIntro = step === -1;
  const isComplete = step === TOPICS.length;

  const progress = isIntro
    ? 0
    : isComplete
      ? 100
      : ((step + 1) / TOPICS.length) * 100;

  const label = isIntro
    ? "Siap untuk belajar?"
    : isComplete
      ? "Pembelajaran selesai!"
      : `Materi ${step + 1} dari ${TOPICS.length}`;

  return (
    <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 dark:border-white/10 dark:bg-[#141633] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-ink-soft">
            Progres pembelajaran
          </p>

          <p className="mt-1 text-sm font-extrabold text-ink">{label}</p>
        </div>

        <span className="text-sm font-extrabold text-primary">
          {Math.round(progress)}%
        </span>
      </div>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-stone-100 dark:bg-white/10"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TOPICS.map((topic, index) => {
          const TopicIcon = topic.icon;
          const selected = step === index;
          const completed = step > index;

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onGoTo(index)}
              aria-current={selected ? "step" : undefined}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                selected
                  ? "bg-primary text-white"
                  : completed
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                    : "bg-stone-50 text-ink-soft hover:bg-stone-100 dark:bg-white/5 dark:hover:bg-white/10"
              }`}
            >
              {completed ? (
                <CheckCircleIcon size={17} weight="fill" />
              ) : (
                <TopicIcon size={17} weight="bold" />
              )}

              <span className="hidden sm:inline">{topic.label}</span>
              <span className="sm:hidden">{index + 1}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
