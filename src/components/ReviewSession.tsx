"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { ReviewItem } from "@/lib/types";
import {
  createSession,
  isComplete,
  getCurrentItem,
  revealAnswer,
  rateItem,
  type ReviewSessionState,
} from "@/lib/review/session";
import {
  createInitialSchedule,
  updateSchedule,
} from "@/lib/review/scheduling";
import {
  loadSchedule,
  persistAttemptAndSchedule,
} from "@/lib/review/persistence";

interface ReviewSessionProps {
  items: ReviewItem[];
}

export default function ReviewSession({ items }: ReviewSessionProps) {
  const [session, setSession] = useState<ReviewSessionState>(() =>
    createSession(items),
  );
  const [persistError, setPersistError] = useState(false);

  // Focus management
  const revealBtnRef = useRef<HTMLButtonElement>(null);
  const firstRatingBtnRef = useRef<HTMLButtonElement>(null);
  const hasInteracted = useRef(false);

  const complete = isComplete(session);
  const currentItem = getCurrentItem(session);

  // Focus first rating button after reveal
  useEffect(() => {
    if (hasInteracted.current && session.revealed) {
      firstRatingBtnRef.current?.focus();
    }
  }, [session.revealed]);

  // Focus reveal button after advancing to next item
  useEffect(() => {
    if (hasInteracted.current && !complete) {
      revealBtnRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.currentIndex]);

  function handleReveal() {
    hasInteracted.current = true;
    setSession((s) => revealAnswer(s));
  }

  function handleRate(rating: "correct" | "incorrect") {
    hasInteracted.current = true;
    const now = Date.now();
    const result = rateItem(session, rating, now);

    try {
      const existing = loadSchedule(result.attempt.itemId);
      const schedule =
        existing ?? createInitialSchedule(result.attempt.itemId, now);
      const updated = updateSchedule(schedule, rating, now);
      persistAttemptAndSchedule(result.attempt, updated);
      setPersistError(false);
    } catch {
      setPersistError(true);
    }

    setSession(result.session);
  }

  function handleRestart() {
    setSession(createSession(items));
    setPersistError(false);
  }

  // Empty state — no items available
  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-lg font-semibold text-stone-900">
              Gerade gibt es nichts zu wiederholen.
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Neue Ausdrücke werden bald verfügbar sein.
            </p>
          </div>
          <Link
            href="/"
            className="mt-4 inline-flex items-center text-sm text-stone-500 hover:text-stone-700 transition-colors py-3 -my-3"
          >
            ← Heute
          </Link>
        </div>
      </div>
    );
  }

  // Completion state
  if (complete) {
    const correctCount = session.attempts.filter(
      (a) => a.rating === "correct",
    ).length;
    const incorrectCount = session.attempts.filter(
      (a) => a.rating === "incorrect",
    ).length;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-sm font-medium tracking-wide text-stone-500 uppercase">
              Geschafft
            </p>
            <p className="mt-4 text-4xl font-semibold text-stone-900">
              {session.attempts.length} Ausdrücke
            </p>
            <p className="mt-1 text-stone-500">wiederholt</p>

            <div className="mt-8 flex justify-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-semibold text-emerald-700">
                  {correctCount}
                </p>
                <p className="mt-1 text-sm text-stone-500">Gewusst</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-rose-600">
                  {incorrectCount}
                </p>
                <p className="mt-1 text-sm text-stone-500">Nicht gewusst</p>
              </div>
            </div>

            <button
              onClick={handleRestart}
              className="mt-8 w-full rounded-xl bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800 active:bg-stone-700"
            >
              Nochmal üben
            </button>
            <Link
              href="/"
              className="mt-3 inline-block w-full text-center text-sm text-stone-500 hover:text-stone-700 transition-colors py-3"
            >
              ← Heute
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Active review
  const item = currentItem!;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      {/* Header with progress */}
      <header className="flex items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="text-sm font-medium text-stone-500 hover:text-stone-700 transition-colors py-3 -my-3"
          aria-label="Übung beenden"
        >
          ×
        </Link>
        <p className="text-sm font-medium text-stone-500">
          {session.currentIndex + 1} von {session.items.length}
        </p>
      </header>

      {/* Main content — centered */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 pb-8">
        <div className="w-full max-w-md">
          {/* Prompt card */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            {/* German prompt */}
            <p className="text-lg leading-relaxed text-stone-800">
              {item.promptDe}
            </p>

            <p className="mt-4 text-sm text-stone-500">
              Formuliere die Antwort auf Spanisch.
            </p>

            {!session.revealed ? (
              /* Reveal button */
              <button
                ref={revealBtnRef}
                onClick={handleReveal}
                className="mt-6 w-full rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
              >
                Antwort anzeigen
              </button>
            ) : (
              /* Revealed answer + rating */
              <div className="mt-6">
                <div className="rounded-xl bg-stone-50 p-4">
                  <p
                    className="text-lg font-medium leading-relaxed text-stone-900"
                    lang="es"
                  >
                    {item.targetEs}
                  </p>
                  {item.explanation && (
                    <p className="mt-2 text-sm leading-relaxed text-stone-500">
                      {item.explanation}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex gap-3">
                  <button
                    ref={firstRatingBtnRef}
                    onClick={() => handleRate("incorrect")}
                    className="flex-1 rounded-xl border-2 border-rose-200 bg-white px-4 py-3.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 active:bg-rose-100"
                  >
                    Nicht gewusst
                  </button>
                  <button
                    onClick={() => handleRate("correct")}
                    className="flex-1 rounded-xl border-2 border-emerald-200 bg-white px-4 py-3.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 active:bg-emerald-100"
                  >
                    Gewusst
                  </button>
                </div>

              </div>
            )}
          </div>

          {persistError && (
            <p
              className="mt-3 text-center text-sm text-stone-500"
              role="alert"
            >
              Dein Lernfortschritt konnte gerade nicht gespeichert werden.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
