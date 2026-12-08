"use client";

import { useState } from "react";
import type { LearningUnit } from "@/lib/units/types";
import PromptExercise, { type ExerciseResult } from "./PromptExercise";

interface BuildStepProps {
  unit: LearningUnit;
  showPrivacyNote: boolean;
  onPrivacyNoteShown: () => void;
  /** Called once per drill with first-try correctness (for the step-6 summary). */
  onDrillResult: (itemId: string, firstTry: boolean) => void;
  onNext: () => void;
}

export default function BuildStep({
  unit,
  showPrivacyNote,
  onPrivacyNoteShown,
  onDrillResult,
  onNext,
}: BuildStepProps) {
  const drills = unit.patterns.flatMap((pattern) =>
    pattern.drills.map((drill) => ({ drill, frame: pattern.frame })),
  );
  const [index, setIndex] = useState(0);
  const current = drills[index];

  function complete(result: ExerciseResult) {
    onDrillResult(current.drill.id, result.firstTry);
    if (index + 1 >= drills.length) onNext();
    else setIndex(index + 1);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
          Bilden
        </h2>
        <p className="text-sm font-medium text-stone-600">
          Übung {index + 1} von {drills.length}
        </p>
      </div>
      <PromptExercise
        key={current.drill.id}
        item={current.drill}
        frameHint={current.frame}
        retryMessage={
          <>
            Noch nicht ganz. Nutze das Muster: <span lang="es">{current.frame}</span>
          </>
        }
        focusInputOnMount={index > 0}
        showPrivacyNote={showPrivacyNote}
        onPrivacyNoteShown={onPrivacyNoteShown}
        onComplete={complete}
      />
    </div>
  );
}
