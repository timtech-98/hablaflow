"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { completeUnit, persistUnitCompletion } from "@/lib/units/completion";
import { loadUnitProgress } from "@/lib/units/progress";
import { loadReviewData } from "@/lib/review/persistence";
import type { LearningUnit } from "@/lib/units/types";
import { PRIMARY_BUTTON, StatusIcon } from "./ui";
import Stamp from "@/components/poster/Stamp";
import { sceneColors } from "@/components/poster/scene";

interface FinishStepProps {
  unit: LearningUnit;
  /** First-try correctness per drill / role-play item id. */
  firstTry: Record<string, boolean>;
}

type SaveState = "saving" | "saved" | "failed";

const SECONDARY_LINK = "btn-secondary w-full";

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
      <div
        className={`relative -mx-5 -mt-5 flex min-h-48 items-end justify-between gap-4 overflow-hidden p-5 sm:-mx-10 sm:-mt-10 sm:p-10 ${sceneColors(position).bg} ${sceneColors(position).fg}`}
      >
        <div>
          <h2
            data-step-heading
            tabIndex={-1}
            className="font-display text-[clamp(2.75rem,7vw,4.5rem)] focus:outline-none"
          >
            Einheit geschafft
          </h2>
          <p lang="es" className="mt-3 text-lg font-bold">
            ¡Escena completada!
          </p>
        </div>
        {state === "saved" && (
          <span className="shrink-0 self-center">
            <Stamp size="lg" animate cut={sceneColors(position).hex} />
          </span>
        )}
      </div>

      <section className="border-t-2 border-ink pt-5">
        <p className="text-base leading-relaxed text-stone-800">{unit.goalDe}</p>
        <dl className="mt-5 space-y-3">
          <div className="bg-ground p-4">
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
        <div role="alert" className="bg-amarillo/25 p-5">
          <p className="flex items-start gap-2 text-base font-semibold text-ink">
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
