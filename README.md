# blockchain-explainer

Animated, step-by-step explainer of blockchain basics — built for Noon (TypeScript / React / Convex) ahead of [ETHChiangmai](https://ethchiangmai.com/) (Dec 26–27, 2026).

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion. Everything runs in the browser; there is no backend and no chain calls.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you land on **Scene 1**. Use **Prev / Next**, progress dots, or **← / →** to move between scenes.

```bash
npm run build   # production build
npm run start   # serve production build
```

## Architecture

```
app/
  page.tsx                 → redirects to /scene/1
  scene/[n]/page.tsx       → one route per scene (SSG for scenes 1–10)
components/explainer/      → shell, nav, replay, coming-soon placeholder
lib/scenes/
  types.ts                 → SceneEntry, SCENE_COUNT
  registry.ts              → imports every scene module (single source for routes)
scenes/
  01-shared-database/      → meta.ts (title, caption, ready) + Scene.tsx (animation)
  02-wallet-identity/      → same shape; placeholder until implemented
  …
  10-noon-stack/
```

Each scene is **one folder** with:

| File | Role |
|------|------|
| `meta.ts` | `number`, `slug`, `title`, `caption`, `ready` |
| `Scene.tsx` | Client component; receives `{ replayKey }` from the shell when `ready: true` |

`lib/scenes/registry.ts` wires `meta` + `Scene` into `scenes[]` and `getSceneByNumber(n)`.

`ExplainerShell` renders the header (title, caption), the scene component, **Replay** (only when `ready`), and footer navigation.

## Adding a new scene (or finishing a placeholder)

1. If the folder already exists (e.g. `scenes/03-transaction/`), replace `Scene.tsx` with your animation.
2. Set `ready: true` in that scene’s `meta.ts`.
3. No route changes needed — `generateStaticParams` already covers `1..SCENE_COUNT`.

**Scene component contract:**

```tsx
"use client";

import type { SceneAnimationProps } from "@/lib/scenes/types";

export default function MyScene({ replayKey }: SceneAnimationProps) {
  // restart timelines when replayKey changes
  return <div>…</div>;
}
```

4. Run `npm run build` and click through `/scene/n`.

## Scene roadmap

| # | Slug | Status |
|---|------|--------|
| 1 | shared-database | **Live** — replicated ledgers, unsigned reject, signed propagate |
| 2 | wallet-identity | Placeholder |
| 3 | transaction | Placeholder |
| 4 | blocks-hash-chain | Placeholder |
| 5 | pos-consensus | Placeholder |
| 6 | gas | Placeholder |
| 7 | smart-contract | Placeholder |
| 8 | tokens | Placeholder |
| 9 | full-flow | Placeholder |
| 10 | noon-stack | Placeholder |

## License

MIT (hackathon learning project).