import {
  GraduationCapIcon,
  HouseIcon,
  PlayIcon,
} from "@phosphor-icons/react";

export default function MaterialComplete({
  onHome,
  onRestart,
}: {
  onHome: () => void;
  onRestart: () => void;
}) {
  return (
    <section className="mt-8">
      <div className="rounded-3xl border border-stone-200 bg-white p-6 text-center dark:border-white/10 dark:bg-[#141633] sm:p-10">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-primary-soft text-primary">
          <GraduationCapIcon size={42} weight="bold" />
        </div>

        <p className="mt-5 text-sm font-bold text-ink-soft">
          Hasil pembelajaran
        </p>

        <h2 className="mt-2 text-3xl font-extrabold text-ink">
          Materi selesai!
        </h2>

        <p className="mt-2 text-sm text-ink-soft">
          Terima kasih telah menyelesaikan seluruh materi literasi digital.
          Sekarang uji kemampuanmu mendeteksi video AI lewat game, atau
          kembali ke halaman utama.
        </p>

        <div className="mx-auto mt-8 grid max-w-md gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-extrabold text-white transition hover:brightness-110 active:scale-[0.98]"
          >
            <PlayIcon size={19} weight="fill" />
            Mulai Game Lagi
          </button>

          <button
            type="button"
            onClick={onHome}
            className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 px-5 py-4 text-sm font-extrabold text-ink transition hover:bg-bg-soft active:scale-[0.98] dark:border-white/10"
          >
            <HouseIcon size={19} weight="bold" />
            Kembali ke Home
          </button>
        </div>
      </div>
    </section>
  );
}
