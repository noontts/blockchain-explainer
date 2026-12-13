import type { SceneEntry } from "./types";
import SharedDatabaseScene from "@/scenes/01-shared-database/Scene";
import { sceneMeta as meta01 } from "@/scenes/01-shared-database/meta";
import Scene02 from "@/scenes/02-wallet-identity/Scene";
import { sceneMeta as meta02 } from "@/scenes/02-wallet-identity/meta";
import Scene03 from "@/scenes/03-transaction/Scene";
import { sceneMeta as meta03 } from "@/scenes/03-transaction/meta";
import Scene04 from "@/scenes/04-blocks-hash-chain/Scene";
import { sceneMeta as meta04 } from "@/scenes/04-blocks-hash-chain/meta";
import Scene05 from "@/scenes/05-pos-consensus/Scene";
import { sceneMeta as meta05 } from "@/scenes/05-pos-consensus/meta";
import Scene06 from "@/scenes/06-gas/Scene";
import { sceneMeta as meta06 } from "@/scenes/06-gas/meta";
import Scene07 from "@/scenes/07-smart-contract/Scene";
import { sceneMeta as meta07 } from "@/scenes/07-smart-contract/meta";
import Scene08 from "@/scenes/08-tokens/Scene";
import { sceneMeta as meta08 } from "@/scenes/08-tokens/meta";
import Scene09 from "@/scenes/09-full-flow/Scene";
import { sceneMeta as meta09 } from "@/scenes/09-full-flow/meta";
import Scene10 from "@/scenes/10-noon-stack/Scene";
import { sceneMeta as meta10 } from "@/scenes/10-noon-stack/meta";

type SceneMeta = {
  number: number;
  slug: string;
  title: string;
  caption: string;
  ready: boolean;
};

function entry(meta: SceneMeta, Scene: SceneEntry["Scene"]): SceneEntry {
  return {
    number: meta.number,
    slug: meta.slug,
    title: meta.title,
    caption: meta.caption,
    ready: meta.ready,
    Scene,
  };
}

export const scenes: SceneEntry[] = [
  entry(meta01, SharedDatabaseScene),
  entry(meta02, Scene02),
  entry(meta03, Scene03),
  entry(meta04, Scene04),
  entry(meta05, Scene05),
  entry(meta06, Scene06),
  entry(meta07, Scene07),
  entry(meta08, Scene08),
  entry(meta09, Scene09),
  entry(meta10, Scene10),
];

export function getSceneByNumber(n: number): SceneEntry | undefined {
  return scenes.find((s) => s.number === n);
}