"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { loadUnitProgress, getNextUnit, isCompleted } from "@/lib/units/progress";
import type { UnitProgress } from "@/lib/units/progress";
import { sceneColors, sceneNumber } from "@/components/poster/scene";
import Stamp from "@/components/poster/Stamp";

export default function UnitsPage() {
  const [progress, setProgress] = useState<UnitProgress | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setProgress(loadUnitProgress());
  }, []);

  // Loading — consistent background, no false content
  if (progress === null) {
    return <div className="min-h-[calc(100dvh-3.5rem)] bg-ground" />;
  }

  const nextUnit = getNextUnit(units, progress);
  const doneCount = units.filter((unit) => isCompleted(progress, unit.id)).length;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 sm:px-6 lg:pt-10">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-sm font-semibold text-stone-600 transition-colors hover:text-ink"
      >
        ← Heute
      </Link>

      <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h1 className="font-display text-[clamp(3.25rem,8vw,6rem)] text-ink">Lerneinheiten</h1>
        <p className="font-label pb-2 text-sm text-stone-600">
          {doneCount} von {units.length} geschafft
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-700">
        Jede Einheit ist eine Alltagsszene – mal in Spanien, mal in Lateinamerika, von Mexiko
        über die Karibik bis nach Chile: Du hörst einen Dialog, lernst die wichtigsten
        Wörter, entdeckst Satzmuster und Verbformen, bildest eigene Sätze, spielst die Szene und
        erzählst am Ende frei. Nach je drei Szenen mischt ein Repaso alles in einer neuen Situation. Du lernst
        europäisches Spanisch; was man in Lateinamerika anders sagt, wird erklärt und zählt
        ebenfalls als richtig.
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {units.map((unit, index) => {
          const done = isCompleted(progress, unit.id);
          const isNext = nextUnit?.id === unit.id;
          const colors = sceneColors(index);
          return (
            <li key={unit.id}>
              <Link
                href={`/units/${unit.id}`}
                className={`group relative flex min-h-[22rem] flex-col overflow-hidden p-6 shadow-paste transition-transform duration-200 ease-out hover:-translate-y-1 hover:-rotate-[0.6deg] ${colors.bg} ${colors.fg}`}
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute -right-3 -bottom-8 text-[11rem] opacity-10 select-none"
                >
                  {sceneNumber(index)}
                </span>
                <span className="relative flex min-h-7 items-start justify-end gap-3">
                  <span className="sr-only">Einheit {index + 1}</span>
                  {done && <span className="sr-only">Erledigt</span>}
                  {unit.kind === "repaso" && (
                    <span className="font-label mr-auto border-2 border-current px-2 py-0.5 text-[0.7rem]">
                      Repaso
                    </span>
                  )}
                  {isNext && (
                    <span className="font-label bg-ink px-2 py-1 text-[0.7rem] text-white">
                      Als Nächstes
                    </span>
                  )}
                </span>
                <span lang="es" className="font-display relative mt-auto pt-10 text-[2.6rem] leading-[1] [overflow-wrap:break-word] [hyphens:manual]">
                  {unit.titleEs}
                </span>
                <span className="relative mt-3 block text-lg font-bold">{unit.titleDe}</span>
                <span className={`relative mt-1 line-clamp-3 block text-sm leading-relaxed ${colors.fgMuted}`}>
                  {unit.goalDe}
                </span>
                {done && (
                  <span className="absolute top-5 right-5">
                    <Stamp cut={colors.hex} />
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
