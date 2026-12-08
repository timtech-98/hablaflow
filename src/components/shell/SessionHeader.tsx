import Link from "next/link";

function ExitGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  );
}

/**
 * Practice-session header (UI-003): a 44px exit square and the poster
 * progress strip, aligned to the session sheet. The "n von m" text stays
 * as the readable progress label.
 */
export default function SessionHeader({
  current,
  total,
  label,
}: {
  current: number;
  total: number;
  /** Optional step name shown before the count, e.g. „Hören“. */
  label?: string;
}) {
  return (
    <header className="px-5 pt-6 pb-4">
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Übung beenden"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink bg-paper text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ExitGlyph />
          </Link>
          <p className="font-label text-xs text-ink">
            {label != null && <>{label} · </>}
            {current} von {total}
          </p>
        </div>
        <div aria-hidden="true" className="mt-4 flex gap-1">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={`h-2 flex-1 transition-colors duration-300 ${index < current ? "bg-ink" : "bg-stone-300"}`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}
