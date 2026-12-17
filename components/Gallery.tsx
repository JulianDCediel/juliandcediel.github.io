"use client";

import { useCallback, useEffect, useState } from "react";

type Shot = { src: string; caption: string };

export default function Gallery({ shots, closeLabel }: { shots: Shot[]; closeLabel: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const move = useCallback(
    (step: number) => setOpen((i) => (i === null ? i : (i + step + shots.length) % shots.length)),
    [shots.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, move]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {shots.map((s, i) => (
          <button
            key={s.src}
            onClick={() => setOpen(i)}
            className="group text-left focus:outline-none"
          >
            <div className="overflow-hidden rounded border border-zinc-200 dark:border-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                alt={s.caption}
                loading="lazy"
                width={1440}
                height={900}
                className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
              />
            </div>
            <span className="block mt-2 text-xs text-zinc-500">{s.caption}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex flex-col items-center justify-center p-4 sm:p-10"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={shots[open].caption}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shots[open].src}
            alt={shots[open].caption}
            className="max-h-[80vh] max-w-full rounded shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="mt-4 flex items-center gap-6 text-sm text-zinc-300" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => move(-1)} aria-label="←" className="px-2 hover:text-white">←</button>
            <span>
              {shots[open].caption} <span className="font-mono text-zinc-500">{open + 1}/{shots.length}</span>
            </span>
            <button onClick={() => move(1)} aria-label="→" className="px-2 hover:text-white">→</button>
          </div>
          <button
            onClick={() => setOpen(null)}
            className="absolute top-4 right-5 text-sm text-zinc-300 hover:text-white"
          >
            {closeLabel} ✕
          </button>
        </div>
      )}
    </>
  );
}
