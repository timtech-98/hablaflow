"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { allItems } from "@/data/content";
import { loadReviewData } from "@/lib/review/persistence";
import {
  countScheduled,
  describeSources,
  estimateMinutes,
  getDueItems,
  getNextDue,
} from "@/lib/review/practice";
import { formatNextDue } from "@/lib/review/next-due";
import { units } from "@/data/units";
import { loadUnitProgress, getNextUnit, isCompleted } from "@/lib/units/progress";
import { sceneColors, sceneNumber } from "@/components/poster/scene";
import CurrentChapter from "@/components/path/CurrentChapter";
import { chapters } from "@/data/units/chapters";
import { chapterOf } from "@/lib/units/chapters";

interface TodayState {
  dueCount: number;
  sources: string[];
  scheduledCount: number;
  nextDueLabel: string | null;
  nextUnitIndex: number | null;
  completedIds: Set<string>;
}

/** Label for review items that come from the earlier phrase practice. */
const EARLIER_SOURCE = "früheren Übungen";

function joinGerman(parts: string[]): string {
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} und ${parts[parts.length - 1]}`;
}

function NextScenePoster({
  nextUnitIndex,
  primary,
}: {
  nextUnitIndex: number | null;
  primary: boolean;
}) {
  if (nextUnitIndex === null) {
    return (
      <section
        aria-labelledby="unit-heading"
        className="animate-paste relative flex min-h-[22rem] flex-col justify-between overflow-hidden bg-ink p-6 text-white shadow-paste sm:p-10 lg:col-span-8 lg:min-h-[30rem]"
      >
        <h2 id="unit-heading" className="sr-only">
          Lerneinheit
        </h2>
        <div className="mt-auto">
          <p lang="es" className="font-display text-[clamp(3.5rem,9vw,7.5rem)] text-amarillo">
            ¡Todo visto!
          </p>
          <p className="mt-4 text-xl font-bold">Alle Einheiten erledigt</p>
        </div>
        <div className="mt-8">
          <Link href="/units" className="btn-secondary">
            Ganzer Lernweg →
          </Link>
        </div>
      </section>
    );
  }

  const unit = units[nextUnitIndex];
  const colors = sceneColors(nextUnitIndex);

  return (
    <section
      aria-labelledby="unit-heading"
      className={`animate-paste relative flex min-h-[24rem] flex-col overflow-hidden p-6 shadow-paste sm:p-10 lg:col-span-8 lg:min-h-[32rem] ${colors.bg} ${colors.fg}`}
    >
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-4 -bottom-10 text-[clamp(12rem,26vw,22rem)] opacity-10 select-none"
      >
        {sceneNumber(nextUnitIndex)}
      </span>

      <h2 id="unit-heading" className="sr-only">
        Lerneinheit
      </h2>

      <div className="relative mt-auto pt-4">
        <p lang="es" className="font-display text-[clamp(2.25rem,10vw,8.5rem)] break-words hyphens-auto">
          {unit.titleEs}
        </p>
        <p className="mt-5 text-xl font-bold sm:text-2xl">
          Einheit {nextUnitIndex + 1}: {unit.titleDe}
        </p>
        <p className={`mt-2 max-w-xl text-base leading-relaxed ${colors.fgMuted}`}>{unit.goalDe}</p>
        <p className="font-label mt-4 text-[0.78rem]">Hören · Schreiben · Sprechen · ca. 20 Min.</p>
      </div>

      <div className="relative mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href={`/units/${unit.id}`}
          data-variant={primary ? "primary" : "secondary"}
          className={primary ? "btn-primary" : "btn-secondary"}
        >
          {primary ? "Einheit starten" : "Einheit starten →"}
        </Link>
        <Link
          href="/units"
          className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          Ganzer Lernweg →
        </Link>
        <p className="font-label relative ml-auto text-[0.7rem]">
          Szene {sceneNumber(nextUnitIndex)} von {units.length} · {unit.cefrLevel}
          {unit.kind === "repaso" ? " · Repaso" : ""}
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const [today, setToday] = useState<TodayState | null>(null);

  useEffect(() => {
    const data = loadReviewData();
    const now = Date.now();
    const due = getDueItems(allItems, data.schedules, now);
    const nextDue = getNextDue(allItems, data.schedules, now);
    const progress = loadUnitProgress();
    const next = getNextUnit(units, progress);
    const unitTitles = new Map(units.map((unit) => [unit.id, unit.titleEs]));

    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setToday({
      dueCount: due.length,
      sources: describeSources(due, unitTitles, EARLIER_SOURCE),
      scheduledCount: countScheduled(allItems, data.schedules),
      nextDueLabel: nextDue === null ? null : formatNextDue(nextDue, now),
      nextUnitIndex: next === null ? null : units.indexOf(next),
      completedIds: new Set(units.filter((u) => isCompleted(progress, u.id)).map((u) => u.id)),
    });
  }, []);

  // Loading — consistent background, no false content
  if (today === null) {
    return <div className="min-h-[calc(100dvh-3.5rem)] bg-ground" />;
  }

  // Due reviews come first (they are short and time-bound); otherwise the
  // next unit leads (FLOW-001).
  const reviewIsPrimary = today.dueCount > 0;

  const nextId = today.nextUnitIndex === null ? null : units[today.nextUnitIndex].id;
  // After the last unit the path ends in the last chapter (PATH-001).
  const currentChapter = (nextId === null ? null : chapterOf(chapters, nextId)) ?? chapters[chapters.length - 1];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 sm:px-6 lg:pt-10">
      <h1 className="sr-only">Heute</h1>

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <NextScenePoster nextUnitIndex={today.nextUnitIndex} primary={!reviewIsPrimary} />

        <section
          aria-labelledby="review-heading"
          // On narrow screens the primary action must not sit below the poster.
          className={`sheet flex flex-col p-6 sm:p-8 lg:col-span-4 ${reviewIsPrimary ? "order-first lg:order-none" : ""}`}
        >
          <h2 id="review-heading" className="font-label text-sm text-ink">
            Wiederholen
          </h2>

          {today.dueCount > 0 ? (
            <div className="mt-2">
              <p className="font-display text-[7rem] text-ink">{today.dueCount}</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {today.dueCount === 1 ? "Satz fällig" : "Sätze fällig"}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                aus {joinGerman(today.sources)} · ca. {estimateMinutes(Math.min(today.dueCount, 10))} Min.
              </p>
              <Link href="/review" data-variant="primary" className="btn-primary mt-6 w-full">
                Jetzt wiederholen
              </Link>
            </div>
          ) : today.scheduledCount > 0 ? (
            <div className="mt-2">
              <p className="font-display text-[2.6rem] text-ink">Alles frisch.</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {today.nextDueLabel !== null
                  ? `Die nächste Wiederholung ist ${today.nextDueLabel} fällig.`
                  : "Gerade ist nichts fällig."}
              </p>
            </div>
          ) : (
            <div className="mt-2">
              <p className="font-display text-[2.6rem] text-ink">Noch nichts zu wiederholen.</p>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-stone-600">
                Nach jeder Einheit kommen ihre wichtigsten Sätze hierher zurück, dazu alles, was noch nicht saß – nach einem Tag, dann nach zwei,
                vier und mehr Tagen. Gemischt zum Hören, Schreiben und Sprechen.
              </p>
            </div>
          )}

          {today.scheduledCount > 0 && (
            <p className="mt-auto border-t-2 border-ink pt-4 text-sm font-semibold text-ink">
              {today.scheduledCount === 1
                ? "1 Satz in deiner Wiederholung"
                : `${today.scheduledCount} Sätze in deiner Wiederholung`}
            </p>
          )}
        </section>
      </div>

      <CurrentChapter
        chapter={currentChapter}
        chapterCount={chapters.length}
        completedIds={today.completedIds}
        nextId={nextId}
      />
    </main>
  );
}
