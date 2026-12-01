import { IMAGES, type Topic } from "./data";
import ImageComparison from "./ImageComparison";
import VidleMark from "./VidleMark";

export default function TopicContent({
  topic,
  index,
}: {
  topic: Topic;
  index: number;
}) {
  const images = IMAGES[topic.id];

  return (
    <section className="mt-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-primary">
          <span>Pembelajaran</span>
          <span>/</span>
          <span>{topic.label}</span>
        </div>

        <div className="mt-3 flex items-start gap-4">
          <div
            className={`grid size-14 shrink-0 place-items-center rounded-2xl ${topic.color} ${topic.text}`}
          >
            <topic.icon size={30} weight="bold" />
          </div>

          <div>
            <p className="text-sm font-bold text-ink-soft">
              Materi {index + 1}
            </p>

            <h2 className="mt-1 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
              {topic.title}
            </h2>
          </div>
        </div>
      </div>

      {/* PENJELASAN DAN TIPS */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-[#141633] sm:p-7">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-ink">
          <VidleMark className="size-7 rounded-lg" iconSize={14} />
          Apa yang perlu diperhatikan?
        </h3>

        <p className="mt-3 text-sm leading-7 text-ink-soft sm:text-base">
          {topic.body} {topic.example}
        </p>
      </div>

      {/* PERBANDINGAN GAMBAR */}
      <div className="mt-6">
        <div className="mb-4">
          <h3 className="text-lg font-extrabold text-ink">
            Perhatikan perbedaannya
          </h3>

          <p className="mt-1 text-sm text-ink-soft">
            Bandingkan contoh gambar AI dan video nyata berikut.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ImageComparison
            src={images.ai}
            caption="Contoh Video AI"
            variant="ai"
          />

          <ImageComparison
            src={images.real}
            caption="Contoh Video Nyata"
            variant="real"
          />
        </div>
      </div>
    </section>
  );
}
