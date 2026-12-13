"use client";

import Link from "next/link";
import { SCENE_COUNT } from "@/lib/scenes/types";

type SceneNavProps = {
  current: number;
};

export function SceneNav({ current }: SceneNavProps) {
  const prev = current > 1 ? current - 1 : null;
  const next = current < SCENE_COUNT ? current + 1 : null;

  return (
  <>
      <div className="flex items-center justify-between gap-4">
        {prev ? (
          <Link
            href={`/scene/${prev}`}
            className="inline-flex min-w-[5.5rem] items-center justify-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
          >
            <span aria-hidden>←</span> Prev
          </Link>
        ) : (
          <span className="min-w-[5.5rem]" />
        )}
        <span className="font-mono text-xs text-zinc-500 sm:text-sm">
          {current} / {SCENE_COUNT}
        </span>
        {next ? (
          <Link
            href={`/scene/${next}`}
            className="inline-flex min-w-[5.5rem] items-center justify-center gap-1 rounded-lg border border-emerald-700/60 bg-emerald-950/40 px-4 py-2 text-sm font-medium text-emerald-100 transition hover:border-emerald-600 hover:bg-emerald-900/50"
          >
            Next <span aria-hidden>→</span>
          </Link>
        ) : (
          <span className="min-w-[5.5rem]" />
        )}
      </div>

      <nav
        className="mt-6 flex flex-wrap items-center justify-center gap-2"
        aria-label="Scene progress"
      >
        {Array.from({ length: SCENE_COUNT }, (_, i) => i + 1).map((n) => {
          const isCurrent = n === current;
          return (
            <Link
              key={n}
              href={`/scene/${n}`}
              className="group flex flex-col items-center gap-1 p-1"
              aria-label={`Scene ${n}`}
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full transition ${
                  isCurrent
                    ? "bg-emerald-400 ring-2 ring-emerald-400/30 ring-offset-2 ring-offset-zinc-950"
                    : "bg-zinc-700 group-hover:bg-zinc-500"
                }`}
              />
            </Link>
          );
        })}
      </nav>
    </>
  );
}