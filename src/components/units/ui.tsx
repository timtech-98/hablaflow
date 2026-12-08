export const PRIMARY_BUTTON =
  "btn-primary w-full min-h-12";
export const OUTLINE_BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 border-2 border-ink bg-paper px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-60";
export const SMALL_BUTTON =
  "inline-flex min-h-11 items-center justify-center px-3 text-sm font-semibold text-ink underline decoration-2 underline-offset-4 transition-colors hover:decoration-4";

export type StatusKind = "check" | "attention" | "info";

export function StatusIcon({ kind }: { kind: StatusKind }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "mt-0.5 shrink-0",
  };
  if (kind === "check") {
    return (
      <svg {...common}>
        <path d="M4 10.5l4 4 8-9" />
      </svg>
    );
  }
  if (kind === "attention") {
    return (
      <svg {...common}>
        <path d="M10 5v6" />
        <path d="M10 14.5v.01" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 9v5" />
      <path d="M10 6.5v.01" />
    </svg>
  );
}

export function ExitIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="7" y="2.5" width="6" height="10" rx="3" />
      <path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.5" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4 2.5v11l9-5.5z" />
    </svg>
  );
}

export function StopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="3.5" y="3.5" width="9" height="9" rx="1" />
    </svg>
  );
}

/** Opening line of the repeat round for missed items (LOOP-001). */
export function RepeatIntro({ count, noun = "Sätze" }: { count: number; noun?: "Sätze" | "Wörter" }) {
  const subject =
    noun === "Wörter"
      ? count === 1
        ? "Dieses Wort saß"
        : `Diese ${count} Wörter saßen`
      : count === 1
        ? "Dieser Satz saß"
        : `Diese ${count} Sätze saßen`;
  return (
    <p
      role="status"
      className="flex items-start gap-2 bg-ground px-4 py-3 text-base leading-relaxed text-ink"
    >
      <StatusIcon kind="info" />
      <span>
        {subject} beim ersten Mal nicht. Noch ein Versuch, dann geht es weiter.
      </span>
    </p>
  );
}
