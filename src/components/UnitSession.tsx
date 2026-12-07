"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LearningUnit } from "@/lib/units/types";
import BuildStep from "@/components/units/BuildStep";
import NoticeStep from "@/components/units/NoticeStep";
import UnderstandStep from "@/components/units/UnderstandStep";
import FinishStep from "@/components/units/FinishStep";
import RolePlayStep from "@/components/units/RolePlayStep";
import ShadowStep from "@/components/units/ShadowStep";
import { ExitIcon } from "@/components/units/ui";

export const STEP_NAMES = [
  "Verstehen",
  "Bemerken",
  "Bilden",
  "Anwenden",
  "Flüssig sprechen",
  "Abschluss",
] as const;

interface UnitSessionProps {
  unit: LearningUnit;
}

export default function UnitSession({ unit }: UnitSessionProps) {
  const [step, setStep] = useState(0);
  /** First-try correctness per drill / role-play item id, for the step-6 summary. */
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [speechNoteSeen, setSpeechNoteSeen] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const hasAdvanced = useRef(false);

  useEffect(() => {
    if (!hasAdvanced.current) return;
    regionRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus();
  }, [step]);

  const next = useCallback(() => {
    hasAdvanced.current = true;
    setStep((current) => Math.min(current + 1, STEP_NAMES.length - 1));
  }, []);

  const recordResult = useCallback((itemId: string, firstTry: boolean) => {
    setFirstTry((previous) => ({ ...previous, [itemId]: firstTry }));
  }, []);

  const markNoteSeen = useCallback(() => setSpeechNoteSeen(true), []);

  return (
    <div className="min-h-dvh bg-stone-50">
      <header className="px-5 py-2">
        <div className="mx-auto flex w-full max-w-md items-center gap-2">
          <Link
            href="/units"
            aria-label="Einheit verlassen"
            className="-ml-3 inline-flex h-11 w-11 shrink-0 items-center justify-center text-stone-500 transition-colors hover:text-stone-700"
          >
            <ExitIcon />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold text-stone-900">{unit.titleDe}</h1>
            <p className="text-sm text-stone-600">
              Schritt {step + 1} von {STEP_NAMES.length} · {STEP_NAMES[step]}
            </p>
          </div>
        </div>
      </header>

      <main className="px-5 pt-2 pb-10">
        <div ref={regionRef} className="mx-auto w-full max-w-md">
          {step === 0 && <UnderstandStep unit={unit} onNext={next} />}
          {step === 1 && <NoticeStep unit={unit} onNext={next} />}
          {step === 2 && (
            <BuildStep
              unit={unit}
              showPrivacyNote={!speechNoteSeen}
              onPrivacyNoteShown={markNoteSeen}
              onDrillResult={recordResult}
              onNext={next}
            />
          )}
          {step === 3 && (
            <RolePlayStep
              unit={unit}
              showPrivacyNote={!speechNoteSeen}
              onPrivacyNoteShown={markNoteSeen}
              onTurnResult={recordResult}
              onNext={next}
            />
          )}
          {step === 4 && <ShadowStep unit={unit} onNext={next} />}
          {step === 5 && <FinishStep unit={unit} firstTry={firstTry} />}
        </div>
      </main>
    </div>
  );
}
