"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { SceneEntry } from "@/lib/scenes/types";
import { SCENE_COUNT } from "@/lib/scenes/types";
import { SceneNav } from "./SceneNav";
import { ReplayButton } from "./ReplayButton";

type ExplainerShellProps = {
  scene: SceneEntry;
  showReplay?: boolean;
};

export function ExplainerShell({
  scene,
  showReplay = scene.ready,
}: ExplainerShellProps) {
  const router = useRouter();
  const [replayKey, setReplayKey] = useState(0);

  const goPrev = useCallback(() => {
    if (scene.number > 1) router.push(`/scene/${scene.number - 1}`);
  }, [router, scene.number]);

  const goNext = useCallback(() => {
    if (scene.number < SCENE_COUNT) router.push(`/scene/${scene.number + 1}`);
  }, [router, scene.number]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  const SceneComponent = scene.Scene;

  return (
    <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-6 border-b border-zinc-800 pb-6 sm:mb-8">
        <p className="mb-1 font-mono text-xs uppercase tracking-widest text-emerald-500/80">
          Blockchain Explainer
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SceneTitle sceneNumber={scene.number} title={scene.title} />
          {showReplay && (
            <ReplayButton onReplay={() => setReplayKey((k) => k + 1)} />
          )}
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {scene.caption}
        </p>
      </header>

      <main className="flex-1">
        <SceneComponent key={replayKey} replayKey={replayKey} />
      </main>

      <footer className="mt-8 border-t border-zinc-800 pt-6 sm:mt-10">
        <SceneNav current={scene.number} />
        <p className="mt-4 text-center text-xs text-zinc-600">
          Use ← → arrow keys to move between scenes
        </p>
      </footer>
    </div>
  );
}

function SceneTitle({
  sceneNumber,
  title,
}: {
  sceneNumber: number;
  title: string;
}) {
  return (
    <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
      <span className="text-zinc-500">{sceneNumber}.</span> {title}
    </h1>
  );
}