"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { completeUnit, persistUnitCompletion } from "@/lib/units/completion";
import { loadUnitProgress } from "@/lib/units/progress";
import { loadReviewData } from "@/lib/review/persistence";
import type { LearningUnit } from "@/lib/units/types";
import { unitItems } from "@/lib/units/items";
import { PRIMARY_BUTTON, StatusIcon } from "./ui";
import Stamp from "@/components/poster/Stamp";
import { sceneColors } from "@/components/poster/scene";

interface FinishStepProps {
  unit: LearningUnit;
  /** First-try correctness per drill / role-play item id. */
  firstTry: Record<string, boolean>;
  /** Items asked in this run (drills of the plan + role-play turns); defaults to all unit items. */
  total?: number;
}

type SaveState = "saving" | "saved" | "failed";

const SECONDARY_LINK = "btn-secondary w-full";

interface Planned {
  scheduledCount: number;
  /** Vocabulary items among `scheduledCount` (VOC-009); missed items are always sentences. */
  wordCount?: number;
  missedCount: number;
}

export function reviewSentence({ scheduledCount, wordCount = 0, missedCount: missed }: Planned): string {
  if (scheduledCount === 0) return "Alles aus dieser Einheit ist schon in deiner Wiederholung.";
  const count = scheduledCount - wordCount;
  const parts = [
    ...(count > 0 ? [count === 1 ? "1 Satz" : `${count} Sätze`] : []),
    ...(wordCount > 0 ? [wordCount === 1 ? "1 Wort" : `${wordCount} Wörter`] : []),
  ];
  const verb = scheduledCount === 1 ? "kommt" : "kommen";
  const lead = `${parts.join(" und ")} ${verb} in 24 Stunden in deine Wiederholung`;
  if (missed === 0) return `${lead}.`;
  if (count === 1) return `${lead} – der Satz saß heute noch nicht.`;
  if (missed === 1) return `${lead}, darunter ein Satz, der heute noch nicht saß.`;
  if (missed === count) return `${lead} – alle Sätze saßen heute noch nicht.`;
  return `${lead}, darunter ${missed} Sätze, die heute noch nicht saßen.`;
}

export default function FinishStep({ unit, firstTry, total: totalProp }: FinishStepProps) {
  const [state, setState] = useState<SaveState>("saving");
  const [planned, setPlanned] = useState<Planned>({ scheduledCount: 0, wordCount: 0, missedCount: 0 });
  const running = useRef(false);
  const plannedRef = useRef<Planned | null>(null);
  // Missed on the first try → also scheduled for tomorrow (LOOP-001, ADR-011).
  const missedIds = Object.entries(firstTry)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);

  const total = totalProp ?? unitItems(unit).length;
  const correct = Object.values(firstTry).filter(Boolean).length;

  function save() {
    // Guard against double execution (StrictMode, repeated clicks): one write sequence at a time.
    if (running.current) return;
    running.current = true;
    const now = Date.now();
    try {
      if (plannedRef.current === null) {
        const { scheduledCount, wordCount, missedCount } = completeUnit(
          unit,
          loadReviewData(),
          loadUnitProgress(),
          now,
          missedIds,
        );
        plannedRef.current = { scheduledCount, wordCount, missedCount };
      }
      persistUnitCompletion(unit, now, missedIds);
      setPlanned(plannedRef.current);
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
            <span>{reviewSentence(planned)}</span>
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
