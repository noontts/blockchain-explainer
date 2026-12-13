import { notFound } from "next/navigation";
import { SCENE_COUNT } from "@/lib/scenes/types";
import { ScenePageClient } from "./ScenePageClient";

type PageProps = {
  params: Promise<{ n: string }>;
};

export function generateStaticParams() {
  return Array.from({ length: SCENE_COUNT }, (_, i) => ({
    n: String(i + 1),
  }));
}

export default async function ScenePage({ params }: PageProps) {
  const { n } = await params;
  const sceneNumber = Number.parseInt(n, 10);
  if (!Number.isFinite(sceneNumber) || sceneNumber < 1 || sceneNumber > SCENE_COUNT) {
    notFound();
  }
  return <ScenePageClient sceneNumber={sceneNumber} />;
}