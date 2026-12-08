"use client";

import { useState, type ReactNode } from "react";
import type { ReviewItem } from "@/lib/types";
import type { LearningUnit, UnitPattern } from "@/lib/units/types";
import PromptExercise, { type ExerciseResult } from "./PromptExercise";
import { RepeatIntro } from "./ui";

interface BuildStepProps {
  unit: LearningUnit;
  showPrivacyNote: boolean;
  onPrivacyNoteShown: () => void;
  /** Called once per drill with first-try correctness (for the step-6 summary). */
  onDrillResult: (itemId: string, firstTry: boolean) => void;
  onNext: () => void;
}

type Round = "first" | "repeat";

/**
 * Pattern drills in the order they are asked: pattern by pattern, or for a
 * repaso interleaved across patterns (REP-001): p1d1, p2d1, p3d1, p1d2 …
 */
export function drillOrder(unit: LearningUnit): { pattern: UnitPattern; drill: ReviewItem }[] {
  const pairs = unit.patterns.map((pattern) => pattern.drills.map((drill) => ({ pattern, drill })));
  if (unit.kind !== "repaso") return pairs.flat();
  const longest = Math.max(0, ...pairs.map((list) => list.length));
  return Array.from({ length: longest }, (_, round) =>
    pairs.flatMap((list) => (round < list.length ? [list[round]] : [])),
  ).flat();
}

/**
 * Pattern drills. Drills missed on the first try come back once, in order,
 * after the last drill (LOOP-001). The repeat round does not report results.
 */
export default function BuildStep({
  unit,
  showPrivacyNote,
  onPrivacyNoteShown,
  onDrillResult,
  onNext,
}: BuildStepProps) {
  const forms = unit.forms;
  const drills: { drill: ReviewItem; frame: string; hint: ReactNode }[] = [
    ...drillOrder(unit).map(({ pattern, drill }) => ({
        drill,
        frame: pattern.frame,
        hint: (
          <>
            Noch nicht ganz. Nutze das Muster: <span lang="es">{pattern.frame}</span>
          </>
        ),
      })),
    ...(forms
      ? forms.drills.map((drill) => ({
          drill,
          frame: `${forms.verb} · ${forms.tenseDe}`,
          hint: (
            <>
              Noch nicht ganz. Schau auf die Formen von <span lang="es">{forms.verb}</span>.
            </>
          ),
        }))
      : []),
  ];
  const [round, setRound] = useState<Round>("first");
  const [missed, setMissed] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const queue = round === "first" ? drills : missed.map((position) => drills[position]);
  const current = queue[index];

  function complete(result: ExerciseResult) {
    if (round === "repeat") {
      if (index + 1 >= queue.length) onNext();
      else setIndex(index + 1);
      return;
    }
    onDrillResult(current.drill.id, result.firstTry);
    const nextMissed = result.firstTry ? missed : [...missed, index];
    setMissed(nextMissed);
    if (index + 1 < drills.length) {
      setIndex(index + 1);
    } else if (nextMissed.length === 0) {
      onNext();
    } else {
      setRound("repeat");
      setIndex(0);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
          Bilden
        </h2>
        <p className="text-sm font-medium text-stone-600">
          {round === "first" ? "Übung" : "Noch einmal ·"} {index + 1} von {queue.length}
        </p>
      </div>
      {round === "repeat" && <RepeatIntro count={queue.length} />}
      <PromptExercise
        key={`${round}-${current.drill.id}`}
        item={current.drill}
        frameHint={current.frame}
        retryMessage={current.hint}
        focusInputOnMount={index > 0 || round === "repeat"}
        showPrivacyNote={showPrivacyNote}
        onPrivacyNoteShown={onPrivacyNoteShown}
        onComplete={complete}
      />
    </div>
  );
}
