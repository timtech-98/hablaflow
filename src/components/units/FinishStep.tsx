"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { completeUnit, persistUnitCompletion } from "@/lib/units/completion";
import { loadUnitProgress } from "@/lib/units/progress";
import { loadReviewData } from "@/lib/review/persistence";
import type { LearningUnit } from "@/lib/units/types";
import { PRIMARY_BUTTON, StatusIcon } from "./ui";

interface FinishStepProps {
  unit: LearningUnit;
  /** First-try correctness per drill / role-play item id. */
  firstTry: Record<string, boolean>;
}

type SaveState = "saving" | "saved" | "failed";

const SECONDARY_LINK =
  "inline-flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-stone-400";

function reviewSentence(count: number): string {
  if (count === 0) return "Alle Sätze dieser Einheit sind schon in deiner Wiederholung.";
  if (count === 1) return "1 Satz kommt in 24 Stunden in deine Wiederholung.";
  return `${count} Sätze kommen in 24 Stunden in deine Wiederholung.`;
}

export default function FinishStep({ unit, firstTry }: FinishStepProps) {
  const [state, setState] = useState<SaveState>("saving");
  const [scheduledCount, setScheduledCount] = useState(0);
  const running = useRef(false);
  const plannedCount = useRef<number | null>(null);

  const total =
    unit.patterns.reduce((sum, pattern) => sum + pattern.drills.length, 0) +
    unit.rolePlay.turns.length;
  const correct = Object.values(firstTry).filter(Boolean).length;

  function save() {
    // Guard against double execution (StrictMode, repeated clicks): one write sequence at a time.
    if (running.current) return;
    running.current = true;
    const now = Date.now();
    try {
      if (plannedCount.current === null) {
        plannedCount.current = completeUnit(
          unit,
          loadReviewData(),
          loadUnitProgress(),
          now,
        ).scheduledCount;
      }
      persistUnitCompletion(unit, now);
      setScheduledCount(plannedCount.current);
      setState("saved");
    } catch {
      running.current = false;
      setState("failed");
      return;
    }
  }

  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    save();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once on arrival
  }, []);

  function retry() {
    setState("saving");
    save();
  }

  const position = units.findIndex((candidate) => candidate.id === unit.id);
  const nextUnit = position >= 0 ? units[position + 1] : undefined;

  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="text-xl font-semibold text-stone-900">
        Einheit geschafft
      </h2>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-base leading-relaxed text-stone-800">{unit.goalDe}</p>
        <dl className="mt-5 space-y-3">
          <div className="rounded-xl bg-stone-50 p-4">
            <dt className="text-sm font-medium text-stone-600">
              Beim ersten Versuch richtig
            </dt>
            <dd className="mt-1 text-lg font-semibold text-stone-900">
              {correct} von {total}
            </dd>
          </div>
        </dl>
        {state === "saved" && (
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-stone-800">
            <StatusIcon kind="check" />
            <span>{reviewSentence(scheduledCount)}</span>
          </p>
        )}
      </section>

      {state === "failed" && (
        <div role="alert" className="rounded-2xl bg-amber-50 p-5">
          <p className="flex items-start gap-2 text-base font-semibold text-amber-900">
            <StatusIcon kind="attention" />
            <span>Dein Fortschritt konnte nicht gespeichert werden.</span>
          </p>
          <button type="button" onClick={retry} className={`mt-4 ${PRIMARY_BUTTON}`}>
            Erneut versuchen
          </button>
        </div>
      )}

      {state === "saved" && (
        <div className="space-y-3">
          {nextUnit ? (
            <Link
              href={`/units/${nextUnit.id}`}
              className={`${PRIMARY_BUTTON} inline-flex items-center justify-center`}
            >
              Nächste Einheit
            </Link>
          ) : (
            <Link
              href="/units"
              className={`${PRIMARY_BUTTON} inline-flex items-center justify-center`}
            >
              Zur Übersicht
            </Link>
          )}
          <Link href="/" className={SECONDARY_LINK}>
            ← Heute
          </Link>
        </div>
      )}
    </div>
  );
}
