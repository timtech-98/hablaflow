"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { ReviewAttempt, ReviewItem } from "@/lib/types";
import {
  evaluateTypedAnswer,
  type TypedEvaluation,
  type TypedEvaluationStatus,
} from "@/lib/typed-production/evaluation";
import { updateSchedule } from "@/lib/review/scheduling";
import {
  loadSchedule,
  persistAttemptAndSchedule,
} from "@/lib/review/persistence";

type Rating = "correct" | "incorrect";
type Phase = "input" | "feedback" | "complete";

interface Outcome {
  status: TypedEvaluationStatus;
  rating: Rating;
}

interface TypedProductionSessionProps {
  items: ReviewItem[];
  hasIntroducedItems: boolean;
}

const PRIMARY_BUTTON =
  "w-full min-h-12 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-600";
const SECONDARY_BUTTON =
  "w-full min-h-12 rounded-xl border-2 bg-white px-4 py-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";
const TEXT_LINK =
  "inline-flex min-h-11 items-center text-sm text-stone-500 hover:text-stone-700 transition-colors";

const STATUS_STYLE: Record<
  TypedEvaluationStatus,
  { heading: string; tone: string; icon: "check" | "attention" | "info" }
> = {
  correct: {
    heading: "Richtig.",
    tone: "bg-emerald-50 text-emerald-900",
    icon: "check",
  },
  correct_with_writing_attention: {
    heading: "Inhaltlich richtig — achte auf die Schreibweise.",
    tone: "bg-amber-50 text-amber-900",
    icon: "attention",
  },
  not_accepted: {
    heading: "Nicht automatisch erkannt.",
    tone: "bg-stone-100 text-stone-800",
    icon: "info",
  },
};

const ISSUE_LABEL = {
  diacritics: "Akzentzeichen prüfen",
  sentence_punctuation: "Spanische Satzzeichen prüfen",
} as const;

const DISPOSITION_LABEL: Record<Rating, string> = {
  correct: "Sinngleich gewusst",
  incorrect: "Noch nicht gewusst",
};

function StatusIcon({ kind }: { kind: "check" | "attention" | "info" }) {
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

function ExitIcon() {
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

function AnswerBlock({
  label,
  text,
  note,
}: {
  label: string;
  text: string;
  note?: string;
}) {
  return (
    <div className="rounded-xl bg-stone-50 p-4">
      <dt className="text-sm font-medium text-stone-600">{label}</dt>
      <dd
        lang="es"
        className="mt-1 text-lg font-medium leading-relaxed break-words text-stone-900"
      >
        {text}
      </dd>
      {note && <dd className="mt-1 text-sm text-stone-600">{note}</dd>}
    </div>
  );
}

function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

export default function TypedProductionSession({
  items,
  hasIntroducedItems,
}: TypedProductionSessionProps) {
  const [phase, setPhase] = useState<Phase>("input");
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [evaluation, setEvaluation] = useState<TypedEvaluation | null>(null);
  const [pendingRating, setPendingRating] = useState<Rating | null>(null);
  const [busy, setBusy] = useState(false);
  const [persistError, setPersistError] = useState(false);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackHeadingRef = useRef<HTMLHeadingElement>(null);
  const completeHeadingRef = useRef<HTMLHeadingElement>(null);
  const retryRef = useRef<HTMLButtonElement>(null);
  const hasInteracted = useRef(false);
  const submitLock = useRef(false);
  const persistLock = useRef(false);
  const pendingAttempt = useRef<ReviewAttempt | null>(null);

  const item = items[index] ?? null;

  useEffect(() => {
    if (!hasInteracted.current) return;
    if (phase === "feedback") feedbackHeadingRef.current?.focus();
    if (phase === "input") inputRef.current?.focus();
    if (phase === "complete") completeHeadingRef.current?.focus();
  }, [phase, index]);

  useEffect(() => {
    if (persistError) retryRef.current?.focus();
  }, [persistError]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!item || submitLock.current || isBlank(value)) return;
    submitLock.current = true;
    hasInteracted.current = true;
    setEvaluation(evaluateTypedAnswer(item, value));
    setPhase("feedback");
  }

  function persistDisposition(rating: Rating) {
    if (!item || !evaluation || persistLock.current) return;
    persistLock.current = true;
    hasInteracted.current = true;
    setBusy(true);
    setPendingRating(rating);

    if (pendingAttempt.current?.rating !== rating) {
      pendingAttempt.current = {
        itemId: item.id,
        rating,
        timestamp: Date.now(),
      };
    }
    const attempt = pendingAttempt.current as ReviewAttempt;

    try {
      const existing = loadSchedule(item.id);
      if (existing == null) {
        throw new Error("Typed Production item has no existing schedule");
      }
      const updated = updateSchedule(existing, rating, attempt.timestamp);
      persistAttemptAndSchedule(attempt, updated);
    } catch {
      setPersistError(true);
      setBusy(false);
      persistLock.current = false;
      return;
    }

    pendingAttempt.current = null;
    setPersistError(false);
    setOutcomes((previous) => [
      ...previous,
      { status: evaluation.status, rating },
    ]);
    setPendingRating(null);
    setEvaluation(null);
    setValue("");
    setBusy(false);
    submitLock.current = false;
    persistLock.current = false;

    if (index + 1 >= items.length) {
      setPhase("complete");
    } else {
      setIndex(index + 1);
      setPhase("input");
    }
  }

  // Empty state — nothing introduced yet
  if (items.length === 0 && !hasIntroducedItems) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4">
        <main className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-lg font-semibold text-stone-900">
              Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.
            </h1>
            <Link
              href="/review"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-amber-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
            >
              Heute lernen
            </Link>
          </div>
          <Link href="/" className={`mt-4 ${TEXT_LINK}`}>
            ← Heute
          </Link>
        </main>
      </div>
    );
  }

  // Empty state — introduced items exist but none are due
  if (items.length === 0) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4">
        <main className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-lg font-semibold text-stone-900">
              Gerade ist keine Schreibübung fällig.
            </h1>
          </div>
          <Link href="/" className={`mt-4 ${TEXT_LINK}`}>
            ← Heute
          </Link>
        </main>
      </div>
    );
  }

  // Completion
  if (phase === "complete") {
    const countOf = (status: TypedEvaluationStatus, rating?: Rating) =>
      outcomes.filter(
        (o) => o.status === status && (rating == null || o.rating === rating),
      ).length;
    const rows: { label: string; count: number }[] = [
      { label: "Automatisch akzeptiert", count: countOf("correct") },
      {
        label: "Mit Hinweis zur Schreibweise",
        count: countOf("correct_with_writing_attention"),
      },
      {
        label: "Selbst als sinngleich bestätigt",
        count: countOf("not_accepted", "correct"),
      },
      {
        label: "Noch nicht gewusst",
        count: countOf("not_accepted", "incorrect"),
      },
    ];

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-4">
        <main className="w-full max-w-md">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h1
              ref={completeHeadingRef}
              tabIndex={-1}
              className="text-xl font-semibold text-stone-900"
            >
              Geschafft
            </h1>
            <p className="mt-1 text-stone-600">
              {outcomes.length}{" "}
              {outcomes.length === 1 ? "Ausdruck" : "Ausdrücke"} geschrieben
            </p>
            <dl className="mt-6 divide-y divide-stone-100">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="text-sm text-stone-700">{row.label}</dt>
                  <dd className="text-lg font-semibold text-stone-900">
                    {row.count}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800 active:bg-stone-700"
            >
              ← Heute
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const current = item as ReviewItem;
  const style = evaluation ? STATUS_STYLE[evaluation.status] : null;
  const matchedIsVariant =
    evaluation != null &&
    evaluation.matchedCandidateIndex != null &&
    evaluation.matchedCandidateIndex > 0;

  return (
    <div className="flex min-h-dvh flex-col bg-stone-50">
      <header className="flex items-center justify-between px-5 py-2">
        <Link
          href="/"
          className="-ml-3 inline-flex h-11 w-11 items-center justify-center text-stone-500 hover:text-stone-700 transition-colors"
          aria-label="Übung beenden"
        >
          <ExitIcon />
        </Link>
        <p className="text-sm font-medium text-stone-500">
          {index + 1} von {items.length}
        </p>
      </header>

      <main className="flex flex-1 flex-col items-center justify-start px-5 pt-2 pb-8 sm:justify-center">
        <div className="w-full max-w-md">
          <h1 className="sr-only">Schreibübung</h1>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p
              id="typed-prompt"
              className="text-lg leading-relaxed text-stone-800"
            >
              {current.promptDe}
            </p>

            {phase === "input" && (
              <form onSubmit={handleSubmit} className="mt-5" noValidate>
                <label
                  htmlFor="typed-answer"
                  className="block text-sm font-medium text-stone-700"
                >
                  Deine Antwort auf Spanisch
                </label>
                <input
                  id="typed-answer"
                  ref={inputRef}
                  type="text"
                  lang="es"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  enterKeyHint="send"
                  aria-describedby="typed-prompt"
                  className="mt-2 block min-h-12 w-full rounded-xl border-2 border-stone-300 bg-white px-4 py-2.5 text-base text-stone-900 focus:border-stone-500"
                />
                <button
                  type="submit"
                  disabled={isBlank(value) || busy}
                  aria-busy={busy}
                  className={`mt-5 ${PRIMARY_BUTTON}`}
                >
                  Antwort prüfen
                </button>
              </form>
            )}

            {phase === "feedback" && evaluation && style && (
              <div className="mt-5" aria-busy={busy}>
                <h2
                  ref={feedbackHeadingRef}
                  tabIndex={-1}
                  className={`flex items-start gap-2 rounded-xl px-4 py-3 text-base font-semibold ${style.tone}`}
                >
                  <StatusIcon kind={style.icon} />
                  <span>{style.heading}</span>
                </h2>

                {evaluation.status === "not_accepted" && (
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    HablaFlow kann hier nur hinterlegte Antworten sicher
                    prüfen. Vergleiche deine Form mit der Musterantwort.
                  </p>
                )}

                <dl className="mt-4 space-y-3">
                  <AnswerBlock
                    label="Deine Antwort"
                    text={evaluation.submitted}
                  />
                  {evaluation.status === "correct" &&
                    !matchedIsVariant && (
                      <AnswerBlock
                        label="Musterantwort"
                        text={evaluation.canonicalAnswer}
                      />
                    )}
                  {evaluation.status !== "not_accepted" &&
                    (evaluation.status !== "correct" || matchedIsVariant) && (
                      <AnswerBlock
                        label="Akzeptierte Form"
                        text={evaluation.matchedAnswer as string}
                        note={
                          matchedIsVariant
                            ? "Diese Variante ist akzeptiert."
                            : undefined
                        }
                      />
                    )}
                  {matchedIsVariant && (
                    <AnswerBlock
                      label="Musterantwort"
                      text={evaluation.canonicalAnswer}
                    />
                  )}
                  {evaluation.status === "not_accepted" && (
                    <AnswerBlock
                      label="Musterantwort"
                      text={evaluation.canonicalAnswer}
                    />
                  )}
                </dl>

                {evaluation.issues.length > 0 && (
                  <ul className="mt-3 space-y-1 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
                    {evaluation.issues.map((issue) => (
                      <li key={issue}>{ISSUE_LABEL[issue]}</li>
                    ))}
                  </ul>
                )}

                {current.explanation && (
                  <p className="mt-4 text-sm leading-relaxed text-stone-600">
                    {current.explanation}
                  </p>
                )}

                {evaluation.status === "not_accepted" &&
                  (current.acceptedVariants?.length ?? 0) > 0 && (
                    <details className="mt-4 rounded-xl border border-stone-200 px-4">
                      <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-stone-700">
                        Weitere akzeptierte Antworten
                      </summary>
                      <ul className="space-y-1 pb-3">
                        {current.acceptedVariants!.map((variant) => (
                          <li
                            key={variant}
                            lang="es"
                            className="text-base text-stone-900 break-words"
                          >
                            {variant}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                {persistError && (
                  <p
                    className="mt-4 text-sm font-medium text-stone-800"
                    role="alert"
                  >
                    Dein Lernfortschritt konnte gerade nicht gespeichert
                    werden.
                    {evaluation.status === "not_accepted" &&
                      pendingRating != null &&
                      ` Deine Auswahl: ${DISPOSITION_LABEL[pendingRating]}.`}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3">
                  {evaluation.status !== "not_accepted" && (
                    <button
                      ref={persistError ? retryRef : undefined}
                      type="button"
                      onClick={() => persistDisposition("correct")}
                      disabled={busy}
                      aria-busy={busy}
                      className={PRIMARY_BUTTON}
                    >
                      {persistError ? "Erneut versuchen" : "Weiter"}
                    </button>
                  )}

                  {evaluation.status === "not_accepted" && !persistError && (
                    <>
                      <button
                        type="button"
                        onClick={() => persistDisposition("correct")}
                        disabled={busy}
                        aria-busy={busy}
                        className={`${SECONDARY_BUTTON} border-emerald-300 text-emerald-800 hover:bg-emerald-50 active:bg-emerald-100`}
                      >
                        {DISPOSITION_LABEL.correct}
                      </button>
                      <button
                        type="button"
                        onClick={() => persistDisposition("incorrect")}
                        disabled={busy}
                        aria-busy={busy}
                        className={`${SECONDARY_BUTTON} border-rose-300 text-rose-800 hover:bg-rose-50 active:bg-rose-100`}
                      >
                        {DISPOSITION_LABEL.incorrect}
                      </button>
                    </>
                  )}

                  {evaluation.status === "not_accepted" &&
                    persistError &&
                    pendingRating != null && (
                      <button
                        ref={retryRef}
                        type="button"
                        onClick={() => persistDisposition(pendingRating)}
                        disabled={busy}
                        aria-busy={busy}
                        className={PRIMARY_BUTTON}
                      >
                        Erneut versuchen
                      </button>
                    )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 text-center">
            <Link href="/" className={TEXT_LINK}>
              Beenden
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
