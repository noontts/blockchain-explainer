"use client";

import { motion } from "framer-motion";

type ComingSoonProps = {
  title: string;
  sceneNumber: number;
};

export function ComingSoon({ title, sceneNumber }: ComingSoonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[min(420px,55vh)] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700/80 bg-zinc-900/40 px-6 py-12 text-center"
    >
      <span className="mb-3 font-mono text-xs uppercase tracking-widest text-emerald-500/90">
        Scene {sceneNumber}
      </span>
      <h2 className="mb-2 text-xl font-semibold text-zinc-100 sm:text-2xl">
        {title}
      </h2>
      <p className="max-w-md text-sm text-zinc-400">
        Coming soon — this scene will be added in a future update.
      </p>
      <div className="mt-8 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-zinc-600"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}