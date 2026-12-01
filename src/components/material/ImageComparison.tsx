"use client";

import { useState } from "react";
import { ImageIcon } from "@phosphor-icons/react";

export default function ImageComparison({
  src,
  caption,
  variant,
}: {
  src: string;
  caption: string;
  variant: "ai" | "real";
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-white/10 dark:bg-[#141633]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-white/5">
        {!failed ? (
          <img
            src={src}
            alt={caption}
            className="size-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-slate-400">
            <ImageIcon size={34} />
            <span className="text-xs">Gambar belum tersedia</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4">
        <span className="text-sm font-extrabold text-slate-900 dark:text-white">
          {caption}
        </span>

        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
            variant === "ai"
              ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
          }`}
        >
          {variant === "ai" ? "AI Generated" : "Original"}
        </span>
      </div>
    </div>
  );
}
