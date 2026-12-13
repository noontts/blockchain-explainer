import type { ComponentType } from "react";

export type SceneAnimationProps = {
  replayKey: number;
};

export type SceneEntry = {
  number: number;
  slug: string;
  title: string;
  caption: string;
  ready: boolean;
  Scene: ComponentType<SceneAnimationProps>;
};

export const SCENE_COUNT = 10;