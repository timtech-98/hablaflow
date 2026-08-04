"use client";

import { useState } from "react";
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

  const complete = isComplete(session);
  const currentItem = getCurrentItem(session);

  function handleReveal() {
    setSession((s) => revealAnswer(s));
  }

  function handleRate(rating: "correct" | "incorrect") {
    const now = Date.now();

    // Compute new session state from current snapshot
    const result = rateItem(session, rating, now);

    // Persist attempt + schedule (outside setState to avoid StrictMode double-call)
    try {
      const existing = loadSchedule(result.attempt.itemId);
      const schedule = existing ?? createInitialSchedule(result.attempt.itemId, now);
      const updated = updateSchedule(schedule, rating, now);
      persistAttemptAndSchedule(result.attempt, updated);
    } catch {
      // T9 will handle learner-facing error UX.
      // For now, session continues even if persistence fails.
    }

    setSession(result.session);
  }

  function handleRestart() {
    setSession(createSession(items));
  }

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
            <p className="text-sm font-medium tracking-wide text-stone-400 uppercase">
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
          </div>
        </div>
      </div>
    );
  }

  // Active review — currentItem is guaranteed non-null when not complete
  const item = currentItem!;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      {/* Header with progress */}
      <header className="flex items-center justify-between px-5 py-4">
        <p className="text-sm font-medium text-stone-400">HablaFlow</p>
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

            <p className="mt-4 text-sm text-stone-400">
              Formuliere die Antwort auf Spanisch.
            </p>

            {!session.revealed ? (
              /* Reveal button */
              <button
                onClick={handleReveal}
                className="mt-6 w-full rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
              >
                Antwort anzeigen
              </button>
            ) : (
              /* Revealed answer + rating */
              <div className="mt-6">
                <div className="rounded-xl bg-stone-50 p-4">
                  <p className="text-lg font-medium leading-relaxed text-stone-900">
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
        </div>
      </main>
    </div>
  );
}
