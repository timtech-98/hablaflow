"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { allItems } from "@/data/content";
import { stages } from "@/data/curriculum";
import { loadReviewData } from "@/lib/review/persistence";
import { buildReviewQueue } from "@/lib/review/queue";
import { getEligibleItems } from "@/lib/review/progression";
import {
  getTypedProductionPool,
  buildTypedProductionSession,
} from "@/lib/typed-production/session";
import { units } from "@/data/units";
import { loadUnitProgress, getNextUnit } from "@/lib/units/progress";

interface TodayState {
  total: number;
  dueCount: number;
  newCount: number;
  hasSchedules: boolean;
  hasTypedDue: boolean;
  nextUnit: { number: number; titleDe: string; id: string } | null;
}

const PRIMARY_LINK =
  "inline-block rounded-xl bg-amber-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700";
const SECONDARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-300 bg-white px-8 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100";
const TEXT_LINK =
  "inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors";

function UnitSection({
  nextUnit,
  primary,
}: {
  nextUnit: TodayState["nextUnit"];
  primary: boolean;
}) {
  return (
    <section
      aria-labelledby="unit-heading"
      className="mt-6 rounded-2xl bg-white p-6 shadow-sm"
    >
      <h2 id="unit-heading" className="text-sm font-medium text-stone-500">
        Lerneinheit
      </h2>
      {nextUnit !== null ? (
        <>
          <p className="mt-2 text-lg font-semibold text-stone-900">
            Einheit {nextUnit.number}: {nextUnit.titleDe}
          </p>
          <div className="mt-4">
            <Link
              href={`/units/${nextUnit.id}`}
              className={primary ? PRIMARY_LINK : SECONDARY_BUTTON}
            >
              {primary ? "Einheit starten" : "Einheit starten →"}
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="mt-2 text-lg font-semibold text-stone-900">
            Alle Einheiten erledigt
          </p>
          <div className="mt-4">
            <Link href="/units" className={SECONDARY_BUTTON}>
              Übersicht →
            </Link>
          </div>
        </>
      )}
      {nextUnit !== null && (
        <div className="mt-3">
          <Link href="/units" className={TEXT_LINK}>
            Alle Lerneinheiten →
          </Link>
        </div>
      )}
    </section>
  );
}

export default function Home() {
  const [today, setToday] = useState<TodayState | null>(null);

  useEffect(() => {
    const data = loadReviewData();
    const now = Date.now();
    const eligible = getEligibleItems(allItems, stages, data.schedules);
    const queue = buildReviewQueue(eligible, data.schedules, now);
    const typedSession = buildTypedProductionSession(
      getTypedProductionPool(allItems, data.schedules),
      data.schedules,
      now,
    );

    const dueCount = queue.filter(
      (item) => data.schedules[item.id] != null,
    ).length;

    const next = getNextUnit(units, loadUnitProgress());
    const nextUnit =
      next === null
        ? null
        : {
            number: units.indexOf(next) + 1,
            titleDe: next.titleDe,
            id: next.id,
          };

    const hasSchedules = Object.keys(data.schedules).length > 0;

    setToday({
      total: queue.length,
      dueCount,
      newCount: queue.length - dueCount,
      hasSchedules,
      hasTypedDue: typedSession.length > 0,
      nextUnit,
    });
  }, []);

  // Loading — consistent background, no false content
  if (today === null) {
    return <div className="min-h-screen bg-stone-50" />;
  }

  // Nothing available
  if (today.total === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4">
        <main className="w-full max-w-md text-center">
          <h1 className="text-3xl font-semibold text-stone-900">HablaFlow</h1>
          <p className="mt-2 text-stone-500">
            Spanisch lernen durch aktive Produktion
          </p>
          <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-lg font-semibold text-stone-900">
              Für jetzt bist du fertig.
            </p>
          </div>
          <UnitSection nextUnit={today.nextUnit} primary />
          {today.hasSchedules && (
            <div className="mt-4">
              <Link
                href="/listen"
                className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
              >
                Hörübung →
              </Link>
            </div>
          )}
          {today.hasTypedDue && (
            <div className="mt-2">
              <Link
                href="/write"
                className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
              >
                Schreibübung →
              </Link>
            </div>
          )}
        </main>
      </div>
    );
  }

  // Learning available
  const breakdownParts: string[] = [];
  if (today.dueCount > 0) {
    breakdownParts.push(
      `${today.dueCount} ${today.dueCount === 1 ? "Wiederholung" : "Wiederholungen"}`,
    );
  }
  if (today.newCount > 0) {
    breakdownParts.push(`${today.newCount} neu`);
  }

  // Due reviews take precedence; with none due the next unit leads (UNIT-001).
  // If every unit is done there is no unit to lead, so review stays primary.
  const reviewIsPrimary = today.dueCount > 0 || today.nextUnit === null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4">
      <main className="w-full max-w-md text-center">
        <h1 className="text-3xl font-semibold text-stone-900">HablaFlow</h1>
        <p className="mt-2 text-stone-500">
          Spanisch lernen durch aktive Produktion
        </p>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-4xl font-semibold text-stone-900">
            {today.total}
          </p>
          <p className="mt-1 text-stone-500">
            {today.total === 1 ? "Ausdruck bereit" : "Ausdrücke bereit"}
          </p>
          {breakdownParts.length > 0 && (
            <p className="mt-3 text-sm text-stone-500">
              {breakdownParts.join(" · ")}
            </p>
          )}
        </div>

        <div className="mt-8">
          <Link
            href="/review"
            className={reviewIsPrimary ? PRIMARY_LINK : SECONDARY_BUTTON}
          >
            Heute lernen
          </Link>
        </div>

        <UnitSection
          nextUnit={today.nextUnit}
          primary={!reviewIsPrimary}
        />

        <div className="mt-4">
          <Link
            href="/learn"
            className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
          >
            Lernpfad ansehen →
          </Link>
        </div>

        {today.hasSchedules && (
          <div className="mt-2">
            <Link
              href="/listen"
              className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
            >
              Hörübung →
            </Link>
          </div>
        )}
        {today.hasTypedDue && (
          <div className="mt-2">
            <Link
              href="/write"
              className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
            >
              Schreibübung →
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
