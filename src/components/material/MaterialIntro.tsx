import {
  ArrowRightIcon,
  GraduationCapIcon,
  HouseIcon,
  PlayIcon,
} from "@phosphor-icons/react";
import { TOPICS } from "./data";

export default function MaterialIntro({
  onStart,
  onHome,
}: {
  onStart: () => void;
  onHome: () => void;
}) {
  return (
    <section className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-white/10 dark:bg-[#141633]">
      <div className="grid items-center gap-6 p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
            <GraduationCapIcon size={16} />
            Materi Interaktif
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            Cara Mendeteksi Video Buatan AI
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            Video buatan AI semakin sulit dibedakan dari video asli.
            Pelajari cara mengenali kejanggalan melalui gerakan tangan,
            audio, detail objek, serta pencahayaan.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-ink-soft">
            <span className="rounded-lg bg-bg-soft px-3 py-2">
              4 Materi
            </span>
            <span className="rounded-lg bg-bg-soft px-3 py-2">
              Belajar Mandiri
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-extrabold text-white transition hover:brightness-110 active:scale-[0.98] sm:flex-1"
            >
              <PlayIcon size={19} weight="fill" />
              Mulai Belajar
              <ArrowRightIcon size={18} weight="bold" />
            </button>

            <button
              type="button"
              onClick={onHome}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-300 px-6 py-4 text-sm font-extrabold text-ink transition hover:bg-bg-soft active:scale-[0.98] dark:border-white/10 sm:flex-1"
            >
              <HouseIcon size={19} weight="bold" />
              Kembali ke Home
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TOPICS.map((topic) => {
            const TopicIcon = topic.icon;

            return (
              <div
                key={topic.id}
                className="flex min-h-32 flex-col justify-between rounded-2xl bg-bg-soft p-4"
              >
                <div
                  className={`grid size-10 place-items-center rounded-xl ${topic.color} ${topic.text}`}
                >
                  <TopicIcon size={23} weight="bold" />
                </div>

                <p className="mt-4 text-sm font-extrabold text-ink">
                  {topic.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
