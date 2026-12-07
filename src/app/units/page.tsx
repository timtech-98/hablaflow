"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { loadUnitProgress, getNextUnit, isCompleted } from "@/lib/units/progress";
import type { UnitProgress } from "@/lib/units/progress";

export default function UnitsPage() {
  const [progress, setProgress] = useState<UnitProgress | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setProgress(loadUnitProgress());
  }, []);

  // Loading — consistent background, no false content
  if (progress === null) {
    return <div className="min-h-dvh bg-stone-50" />;
  }

  const nextUnit = getNextUnit(units, progress);

  return (
    <div className="min-h-dvh bg-stone-50 px-4 py-6">
      <main className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg text-sm text-stone-500 transition-colors hover:text-stone-700"
        >
          ← Heute
        </Link>

        <h1 className="mt-2 text-2xl font-semibold text-stone-900">
          Lerneinheiten
        </h1>

        <ul className="mt-6 space-y-3">
          {units.map((unit, index) => {
            const done = isCompleted(progress, unit.id);
            const isNext = nextUnit?.id === unit.id;
            return (
              <li key={unit.id}>
                <Link
                  href={`/units/${unit.id}`}
                  className="block rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-sm text-stone-500">
                      Einheit {index + 1}
                    </span>
                    {done && (
                      <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                        <span aria-hidden="true">✓ </span>Erledigt
                      </span>
                    )}
                    {isNext && (
                      <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
                        Als Nächstes
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-stone-900">
                    {unit.titleDe}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm text-stone-600">
                    {unit.goalDe}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
