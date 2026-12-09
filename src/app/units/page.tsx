"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { units } from "@/data/units";
import { chapters } from "@/data/units/chapters";
import { loadUnitProgress, getNextUnit, isCompleted } from "@/lib/units/progress";
import type { UnitProgress } from "@/lib/units/progress";
import { sceneColors } from "@/components/poster/scene";
import ChapterPath from "@/components/path/ChapterPath";

export default function UnitsPage() {
  const [progress, setProgress] = useState<UnitProgress | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setProgress(loadUnitProgress());
  }, []);

  const nextId = progress === null ? null : (getNextUnit(units, progress)?.id ?? null);

  // Bring the next station into view when it is below the first screen (PATH-001).
  useEffect(() => {
    if (nextId === null) return;
    const station = document.getElementById(`station-${nextId}`);
    if (station == null || station.getBoundingClientRect().top < window.innerHeight * 0.75) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    station.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [nextId]);

  // Loading — consistent background, no false content
  if (progress === null) {
    return <div className="min-h-[calc(100dvh-3.5rem)] bg-ground" />;
  }

  const completedIds = new Set(units.filter((unit) => isCompleted(progress, unit.id)).map((unit) => unit.id));

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-6 pb-24 sm:px-6 lg:pt-10">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-sm font-semibold text-stone-600 transition-colors hover:text-ink"
      >
        ← Heute
      </Link>

      <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h1 className="font-display text-[clamp(3.25rem,8vw,6rem)] text-ink">Dein Lernweg</h1>
        <p className="font-label pb-2 text-sm text-stone-600">
          {completedIds.size} von {units.length} geschafft
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-700">
        Acht Kapitel, jedes mit drei oder vier Alltagsszenen in Spanien und Lateinamerika und einem Repaso, der alles
        mischt. Der Weg zeigt die empfohlene Reihenfolge – du kannst aber jede Station jederzeit öffnen.
      </p>

      {chapters.map((chapter, c) => {
        const doneInChapter = chapter.units.filter((unit) => completedIds.has(unit.id)).length;
        const previous = c > 0 ? chapters[c - 1].units.at(-1) : undefined;
        return (
          <section key={chapter.number} aria-labelledby={`chapter-${chapter.number}`} className="mt-14 first-of-type:mt-12">
            <div className="border-t-[3px] border-ink pt-5">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <div>
                  <h2 id={`chapter-${chapter.number}`} lang="es" className="font-display text-[clamp(2.4rem,6vw,3.75rem)] text-ink">
                    {chapter.titleEs}
                  </h2>
                  <p className="mt-2 text-lg font-bold text-ink">{chapter.titleDe}</p>
                </div>
                <p className="font-label pb-1 text-[0.75rem] text-stone-600">
                  Kapitel {chapter.number} · {chapter.cefrLevel} ·{" "}
                  {doneInChapter === chapter.units.length
                    ? "geschafft"
                    : `${doneInChapter} von ${chapter.units.length} geschafft`}
                </p>
              </div>
              <div aria-hidden="true" className="mt-4 flex gap-1">
                {chapter.units.map((unit, i) => (
                  <span
                    key={unit.id}
                    className={`h-1.5 flex-1 ${completedIds.has(unit.id) ? sceneColors(chapter.startIndex + i).bg : "bg-stone-300"}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-2">
              <ChapterPath
                chapter={chapter}
                completedIds={completedIds}
                nextId={nextId}
                expandNext
                leadIn={c > 0}
                leadInDone={previous != null && completedIds.has(previous.id)}
              />
            </div>
          </section>
        );
      })}
    </main>
  );
}
