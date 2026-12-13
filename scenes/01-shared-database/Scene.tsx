"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SceneAnimationProps } from "@/lib/scenes/types";

type LedgerRow = { name: string; balance: number };

const NODES = ["A", "B", "C", "D", "E"] as const;

const INITIAL_LEDGER: LedgerRow[] = [
  { name: "Alice", balance: 100 },
  { name: "Bob", balance: 50 },
];

const AFTER_SIGNED: LedgerRow[] = [
  { name: "Alice", balance: 110 },
  { name: "Bob", balance: 40 },
];

type Phase = "idle" | "unsigned" | "signed-reject" | "signed-accept" | "settled";

const PHASE_LABEL: Record<Phase, string> = {
  idle: "Five peers, five identical ledgers—no one in charge.",
  unsigned: "Someone tries to change a balance without a valid signature…",
  "signed-reject": "Every node rejects the unsigned write.",
  "signed-accept": "A properly signed update is broadcast…",
  settled: "…and every copy updates in sync.",
};

export default function SharedDatabaseScene({ replayKey }: SceneAnimationProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [nodeFlash, setNodeFlash] = useState<"none" | "reject" | "accept">(
    "none",
  );

  useEffect(() => {
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        setTimeout(() => {
          if (!cancelled) resolve();
        }, ms);
      });

    async function run() {
      setPhase("idle");
      setLedger(INITIAL_LEDGER);
      setNodeFlash("none");
      await wait(1200);

      setPhase("unsigned");
      await wait(900);
      setPhase("signed-reject");
      setNodeFlash("reject");
      await wait(1600);
      setNodeFlash("none");

      setPhase("signed-accept");
      await wait(800);
      setLedger(AFTER_SIGNED);
      setNodeFlash("accept");
      await wait(1200);
      setNodeFlash("none");
      setPhase("settled");
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [replayKey]);

  const showUnsigned =
    phase === "unsigned" || phase === "signed-reject";
  const showSigned =
    phase === "signed-accept" || phase === "settled";

  return (
    <div className="space-y-4">
      <motion.p
        key={phase}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[2.5rem] text-center text-sm text-zinc-400 sm:text-base"
      >
        {PHASE_LABEL[phase]}
      </motion.p>

      <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mx-auto mb-6 flex max-w-xs flex-col items-center rounded-xl border border-dashed border-zinc-600/80 bg-zinc-950/60 px-4 py-3 text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Central authority
          </span>
          <span className="mt-1 text-lg text-zinc-600 line-through decoration-red-500/50">
            Admin
          </span>
          <span className="text-xs text-zinc-500">(empty — no single boss)</span>
        </motion.div>

        <AnimatePresence mode="wait">
          {showUnsigned && (
            <motion.div
              key="unsigned-req"
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-none absolute left-1/2 top-[28%] z-10 w-[min(100%,16rem)] -translate-x-1/2 rounded-lg border border-red-500/50 bg-red-950/80 px-3 py-2 text-center text-xs text-red-100 shadow-lg shadow-red-900/30 sm:top-[26%] sm:text-sm"
            >
              <span className="font-mono text-[10px] text-red-300/80">
                unsigned write
              </span>
              <p className="font-medium">Set Alice → 999 ETH</p>
              <p className="text-red-300/90">✗ no signature</p>
            </motion.div>
          )}
          {showSigned && (
            <motion.div
              key="signed-req"
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-none absolute left-1/2 top-[28%] z-10 w-[min(100%,16rem)] -translate-x-1/2 rounded-lg border border-emerald-500/50 bg-emerald-950/80 px-3 py-2 text-center text-xs text-emerald-100 shadow-lg shadow-emerald-900/30 sm:top-[26%] sm:text-sm"
            >
              <span className="font-mono text-[10px] text-emerald-300/80">
                signed write
              </span>
              <p className="font-medium">Bob → Alice: 10</p>
              <p className="text-emerald-300/90">✓ verified signature</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          layout
        >
          {NODES.map((id, i) => (
            <NodeCard
              key={id}
              id={id}
              ledger={ledger}
              flash={nodeFlash}
              delay={i * 0.05}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function NodeCard({
  id,
  ledger,
  flash,
  delay,
}: {
  id: string;
  ledger: LedgerRow[];
  flash: "none" | "reject" | "accept";
  delay: number;
}) {
  const border =
    flash === "reject"
      ? "border-red-500/70 ring-2 ring-red-500/20"
      : flash === "accept"
        ? "border-emerald-500/70 ring-2 ring-emerald-500/20"
        : "border-zinc-700/80";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`rounded-xl border bg-zinc-950/80 p-2.5 transition-colors sm:p-3 ${border}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold text-emerald-400/90">
          Node {id}
        </span>
        <AnimatePresence mode="wait">
          {flash === "reject" && (
            <motion.span
              key="x"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="text-red-400"
              aria-label="Rejected"
            >
              ✗
            </motion.span>
          )}
          {flash === "accept" && (
            <motion.span
              key="check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="text-emerald-400"
              aria-label="Accepted"
            >
              ✓
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <table className="w-full text-left text-[10px] sm:text-xs">
        <thead>
          <tr className="text-zinc-500">
            <th className="pb-1 font-medium">Account</th>
            <th className="pb-1 text-right font-medium">Bal</th>
          </tr>
        </thead>
        <tbody className="font-mono text-zinc-300">
          {ledger.map((row) => (
            <tr key={row.name}>
              <td className="py-0.5">{row.name}</td>
              <td className="py-0.5 text-right tabular-nums">{row.balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}