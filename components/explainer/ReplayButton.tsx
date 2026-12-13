"use client";

type ReplayButtonProps = {
  onReplay: () => void;
  disabled?: boolean;
};

export function ReplayButton({ onReplay, disabled }: ReplayButtonProps) {
  return (
    <button
      type="button"
      onClick={onReplay}
      disabled={disabled}
      className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-1.5 text-sm font-medium text-zinc-200 transition hover:border-emerald-600/50 hover:bg-zinc-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      aria-label="Replay animation"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden
      >
        <path
          fillRule="evenodd"
          d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466A5.5 5.5 0 1112.823 6.4v2.036a.75.75 0 001.37.443l2.825-3.462a.75.75 0 00-.375-1.226H12.5a.75.75 0 00-.75.75v.004a.75.75 0 00.485.699 4 4 0 011.78.816 4 4 0 01-.703 4.016z"
          clipRule="evenodd"
        />
      </svg>
      Replay
    </button>
  );
}