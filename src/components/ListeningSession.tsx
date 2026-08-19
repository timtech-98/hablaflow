"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import type { ReviewItem } from "@/lib/types";
import type { ListeningAttempt, ListeningRating } from "@/lib/listening/types";
import {
  checkTtsAvailability,
  speakSpanish,
} from "@/lib/listening/tts";

type SessionPhase =
  | "tts-unavailable"
  | "ready"
  | "listened"
  | "revealed"
  | "item-error"
  | "complete";

interface ListeningSessionProps {
  items: ReviewItem[];
}

export default function ListeningSession({ items }: ListeningSessionProps) {
  const [phase, setPhase] = useState<SessionPhase>("tts-unavailable");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState<ListeningAttempt[]>([]);
  const [skipped, setSkipped] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const hasInteracted = useRef(false);

  // Focus management refs
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const revealBtnRef = useRef<HTMLButtonElement>(null);
  const firstRatingBtnRef = useRef<HTMLButtonElement>(null);

  const currentItem = items[currentIndex] ?? null;

  // Check TTS on mount and on retry
  const checkTts = useCallback(() => {
    const { available, hasSpanishVoice } = checkTtsAvailability();
    if (available && hasSpanishVoice) {
      setPhase("ready");
    } else if (available && !hasSpanishVoice) {
      // Voices may not be populated yet — listen for voiceschanged event.
      // This handles Chrome's async voice population.
      const handleVoicesChanged = () => {
        const result = checkTtsAvailability();
        setPhase(result.hasSpanishVoice ? "ready" : "tts-unavailable");
        window.speechSynthesis.removeEventListener(
          "voiceschanged",
          handleVoicesChanged,
        );
      };
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.addEventListener(
          "voiceschanged",
          handleVoicesChanged,
        );
        // Show unavailable until voiceschanged fires or user retries manually
        setPhase("tts-unavailable");
      } else {
        setPhase("tts-unavailable");
      }
    } else {
      setPhase("tts-unavailable");
    }
  }, []);

  useEffect(() => {
    checkTts();
  }, [checkTts]);

  // Focus play button when phase changes to ready or listened (after item advance)
  useEffect(() => {
    if (hasInteracted.current && (phase === "ready" || phase === "listened")) {
      playBtnRef.current?.focus();
    }
  }, [currentIndex, phase]);

  // Focus reveal button when transitioning to listened
  useEffect(() => {
    if (hasInteracted.current && phase === "listened") {
      revealBtnRef.current?.focus();
    }
  }, [phase]);

  // Focus first rating button after reveal
  useEffect(() => {
    if (hasInteracted.current && phase === "revealed") {
      firstRatingBtnRef.current?.focus();
    }
  }, [phase]);

  async function handlePlay() {
    if (!currentItem) return;
    hasInteracted.current = true;
    setIsPlaying(true);
    try {
      await speakSpanish(currentItem.targetEs);
      setIsPlaying(false);
      setPhase("listened");
    } catch {
      setIsPlaying(false);
      setPhase("item-error");
    }
  }

  function handleReveal() {
    hasInteracted.current = true;
    setPhase("revealed");
  }

  function handleRate(rating: ListeningRating) {
    hasInteracted.current = true;
    if (!currentItem) return;

    const attempt: ListeningAttempt = { itemId: currentItem.id, rating };
    const newAttempts = [...attempts, attempt];
    setAttempts(newAttempts);

    const nextIndex = currentIndex + 1;
    if (nextIndex >= items.length) {
      setPhase("complete");
    } else {
      setCurrentIndex(nextIndex);
      setPhase("ready");
    }
  }

  function handleSkip() {
    hasInteracted.current = true;
    setSkipped((s) => s + 1);
    const nextIndex = currentIndex + 1;
    if (nextIndex >= items.length) {
      setPhase("complete");
    } else {
      setCurrentIndex(nextIndex);
      setPhase("ready");
    }
  }

  function handleRetryItem() {
    setPhase("ready");
  }

  function handleRestart() {
    hasInteracted.current = false;
    setCurrentIndex(0);
    setAttempts([]);
    setSkipped(0);
    setPhase("ready");
  }

  // Empty state — no items available (no schedules)
  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="text-lg font-semibold text-stone-900">
              Lerne zuerst einige Ausdrücke kennen, damit du sie hören kannst.
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Übe zuerst in der Wiederholung, dann erscheinen Ausdrücke hier.
            </p>
            <Link
              href="/review"
              className="mt-6 inline-block w-full rounded-xl bg-amber-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
            >
              Heute lernen
            </Link>
          </div>
          <Link
            href="/"
            className="mt-4 inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
          >
            ← Heute
          </Link>
        </div>
      </div>
    );
  }

  // TTS Unavailable state — blocking, no items shown
  if (phase === "tts-unavailable") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-2xl" aria-hidden="true">🔇</p>
            <h1 className="mt-4 text-lg font-semibold text-stone-900">
              Audio derzeit nicht verfügbar
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Für Hörübungen wird eine Spanisch-Stimme im Browser benötigt.
            </p>
            <button
              onClick={checkTts}
              className="mt-6 w-full rounded-xl bg-amber-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
            >
              Erneut versuchen
            </button>
          </div>
          <Link
            href="/"
            className="mt-4 inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
          >
            ← Heute
          </Link>
        </div>
      </div>
    );
  }

  // Completion state
  if (phase === "complete") {
    const understoodCount = attempts.filter(
      (a) => a.rating === "understood",
    ).length;
    const notUnderstoodCount = attempts.filter(
      (a) => a.rating === "not_understood",
    ).length;
    const totalRated = attempts.length;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4">
        <div className="w-full max-w-md text-center">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-sm font-medium tracking-wide text-stone-500 uppercase">
              Geschafft!
            </p>
            <p className="mt-4 text-4xl font-semibold text-stone-900">
              {understoodCount} von {totalRated}
            </p>
            <p className="mt-1 text-stone-500">verstanden</p>

            {skipped > 0 && (
              <p className="mt-2 text-sm text-stone-400">
                {skipped} {skipped === 1 ? "Ausdruck" : "Ausdrücke"} übersprungen
              </p>
            )}

            <div className="mt-8 flex justify-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-semibold text-emerald-700">
                  {understoodCount}
                </p>
                <p className="mt-1 text-sm text-stone-500">Verstanden</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-rose-600">
                  {notUnderstoodCount}
                </p>
                <p className="mt-1 text-sm text-stone-500">Nicht verstanden</p>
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

  // Active session: ready, listened, revealed, item-error
  const item = currentItem!;
  const totalItems = items.length;
  const progressLabel = `${currentIndex + 1} von ${totalItems}`;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      {/* Header with progress and exit */}
      <header className="flex items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="text-sm font-medium text-stone-500 hover:text-stone-700 transition-colors py-3 -my-3"
          aria-label="Übung beenden"
        >
          ×
        </Link>
        <p className="text-sm font-medium text-stone-500">{progressLabel}</p>
      </header>

      {/* Main card */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 pb-8">
        <div className="w-full max-w-md">
          <div className="rounded-2xl bg-white p-6 shadow-sm">

            {/* Item error state */}
            {phase === "item-error" && (
              <div>
                <p
                  className="text-base font-semibold text-stone-900"
                  role="alert"
                >
                  Audio konnte nicht abgespielt werden
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  Versuche es erneut oder überspringe diesen Ausdruck.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <button
                    onClick={handleRetryItem}
                    className="w-full rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
                  >
                    Erneut versuchen
                  </button>
                  <button
                    onClick={handleSkip}
                    className="w-full rounded-xl border border-stone-200 bg-white px-6 py-3.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 active:bg-stone-100"
                  >
                    Überspringen
                  </button>
                </div>
              </div>
            )}

            {/* Ready state — no text shown, just instruction + play */}
            {phase === "ready" && (
              <div>
                <p className="text-sm text-stone-500">
                  Hör zu und versuche zu verstehen
                </p>
                <button
                  ref={playBtnRef}
                  onClick={handlePlay}
                  disabled={isPlaying}
                  aria-busy={isPlaying}
                  className="mt-6 w-full rounded-xl bg-amber-600 px-6 py-4 text-base font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span aria-live="polite">
                    {isPlaying ? "Wird abgespielt…" : "Anhören"}
                  </span>
                </button>
              </div>
            )}

            {/* Listened state — replay + reveal button, still no text */}
            {phase === "listened" && (
              <div>
                <p className="text-sm text-stone-500">
                  Hör zu und versuche zu verstehen
                </p>
                <button
                  ref={playBtnRef}
                  onClick={handlePlay}
                  disabled={isPlaying}
                  aria-busy={isPlaying}
                  className="mt-6 w-full rounded-xl border border-stone-200 bg-white px-6 py-3.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 active:bg-stone-100 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span aria-live="polite">
                    {isPlaying ? "Wird abgespielt…" : "Nochmal hören"}
                  </span>
                </button>
                <button
                  ref={revealBtnRef}
                  onClick={handleReveal}
                  className="mt-3 w-full rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
                >
                  Antwort anzeigen
                </button>
              </div>
            )}

            {/* Revealed state — shows Spanish + German + explanation + rating */}
            {phase === "revealed" && (
              <div>
                {/* Spanish text — what was heard */}
                <div className="rounded-xl bg-stone-50 p-4">
                  <p
                    className="text-lg font-medium leading-relaxed text-stone-900"
                    lang="es"
                  >
                    {item.targetEs}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-stone-700">
                    {item.promptDe}
                  </p>
                  {item.explanation && (
                    <p className="mt-2 text-sm leading-relaxed text-stone-500">
                      {item.explanation}
                    </p>
                  )}
                </div>

                {/* Replay */}
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  aria-busy={isPlaying}
                  className="mt-4 w-full rounded-xl border border-stone-200 bg-white px-6 py-3.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 active:bg-stone-100 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span aria-live="polite">
                    {isPlaying ? "Wird abgespielt…" : "Nochmal hören"}
                  </span>
                </button>

                {/* Rating buttons — only after reveal */}
                <div className="mt-4 flex gap-3">
                  <button
                    ref={firstRatingBtnRef}
                    onClick={() => handleRate("not_understood")}
                    className="flex-1 rounded-xl border-2 border-rose-200 bg-white px-4 py-3.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 active:bg-rose-100"
                  >
                    Nicht verstanden
                  </button>
                  <button
                    onClick={() => handleRate("understood")}
                    className="flex-1 rounded-xl border-2 border-emerald-200 bg-white px-4 py-3.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 active:bg-emerald-100"
                  >
                    Verstanden
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Exit link */}
          <div className="mt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
            >
              Beenden
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
