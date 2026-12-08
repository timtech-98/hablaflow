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
import { units } from "@/data/units";
import { sceneColors, sceneNumber } from "@/components/poster/scene";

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

  const unitIndex = Math.max(0, units.findIndex((candidate) => candidate.id === unit.id));
  const colors = sceneColors(unitIndex);

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] bg-ground">
      <header className={`${colors.bg} ${colors.fg}`}>
        <div className="mx-auto w-full max-w-5xl px-4 pt-4 pb-16 sm:px-6 sm:pb-20">
          <div className="flex items-center gap-3">
            <Link
              href="/units"
              aria-label="Einheit verlassen"
              className="-ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-current transition-transform hover:rotate-90"
            >
              <ExitIcon />
            </Link>
          </div>

          <p
            lang="es"
            className="font-display mt-5 text-[clamp(2.25rem,8vw,5.5rem)] [overflow-wrap:break-word] [hyphens:manual]"
          >
            {unit.titleEs}
          </p>
          <h1 className="mt-3 text-xl font-bold sm:text-2xl">{unit.titleDe}</h1>
          <div className="font-label mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
            <p>
              Schritt {step + 1} von {STEP_NAMES.length} · {STEP_NAMES[step]}
            </p>
            <p className={colors.fgMuted}>
              Szene {sceneNumber(unitIndex)} · {unit.cefrLevel}
            </p>
          </div>
          <ol aria-hidden="true" className="mt-3 grid grid-cols-6 gap-1.5 sm:gap-2">
            {STEP_NAMES.map((name, index) => (
              <li key={name} className="min-w-0">
                <span
                  className={`block h-2 transition-colors duration-300 ${
                    index <= step ? "bg-current" : "bg-current opacity-25"
                  }`}
                />
                <span
                  className={`mt-2 hidden truncate text-xs font-semibold sm:block ${
                    index === step ? "" : "opacity-70"
                  }`}
                >
                  {index + 1} {name}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <main className="px-4 pb-16 sm:px-6">
        <div ref={regionRef} className="sheet mx-auto -mt-10 w-full max-w-2xl p-5 sm:p-10">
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
