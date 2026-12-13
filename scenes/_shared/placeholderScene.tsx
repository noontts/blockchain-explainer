"use client";

import type { ComponentType } from "react";
import { ComingSoon } from "@/components/explainer/ComingSoon";
import type { SceneAnimationProps } from "@/lib/scenes/types";

export function createPlaceholderScene(
  sceneNumber: number,
  title: string,
): ComponentType<SceneAnimationProps> {
  function PlaceholderScene() {
    return <ComingSoon title={title} sceneNumber={sceneNumber} />;
  }
  PlaceholderScene.displayName = `Scene${sceneNumber}Placeholder`;
  return PlaceholderScene;
}