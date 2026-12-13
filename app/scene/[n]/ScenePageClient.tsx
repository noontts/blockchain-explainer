"use client";

import { notFound } from "next/navigation";
import { ExplainerShell } from "@/components/explainer/ExplainerShell";
import { getSceneByNumber } from "@/lib/scenes/registry";

type ScenePageClientProps = {
  sceneNumber: number;
};

export function ScenePageClient({ sceneNumber }: ScenePageClientProps) {
  const scene = getSceneByNumber(sceneNumber);
  if (!scene) notFound();
  return <ExplainerShell scene={scene} />;
}