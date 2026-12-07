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

interface TodayState {
  total: number;
  dueCount: number;
  newCount: number;
  hasSchedules: boolean;
  hasTypedDue: boolean;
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

    const hasSchedules = Object.keys(data.schedules).length > 0;

    setToday({
      total: queue.length,
      dueCount,
      newCount: queue.length - dueCount,
      hasSchedules,
      hasTypedDue: typedSession.length > 0,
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

        <Link
          href="/review"
          className="mt-8 inline-block rounded-xl bg-amber-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
        >
          Heute lernen
        </Link>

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
