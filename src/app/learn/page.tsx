"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { allItems } from "@/data/content";
import { stages } from "@/data/curriculum";
import { loadReviewData } from "@/lib/review/persistence";
import { buildReviewQueue } from "@/lib/review/queue";
import { getEligibleItems, getCurriculumProgress } from "@/lib/review/progression";
import type { StageProgress } from "@/lib/review/progression";

function StageCard({ progress }: { progress: StageProgress }) {
  const { stage, seen, total, status } = progress;
  const isLocked = status === "locked";

  return (
    <div
      className={[
        "rounded-2xl p-6 shadow-sm",
        isLocked
          ? "bg-stone-100 opacity-60"
          : "bg-white",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h2
            className={[
              "text-base font-semibold",
              isLocked ? "text-stone-400" : "text-stone-900",
            ].join(" ")}
          >
            {stage.name}
          </h2>
          <p
            className={[
              "mt-0.5 text-sm",
              isLocked ? "text-stone-400" : "text-stone-500",
            ].join(" ")}
          >
            {stage.description}
          </p>
        </div>

        {status === "current" && (
          <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            Aktuell
          </span>
        )}
      </div>

      {isLocked ? (
        <p className="mt-4 text-sm text-stone-400">Noch nicht freigeschaltet</p>
      ) : (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-stone-500">
              {seen} von {total} kennengelernt
            </span>
          </div>
          <div
            className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden"
            role="progressbar"
            aria-valuenow={seen}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label={`${stage.name}: ${seen} von ${total} kennengelernt`}
          >
            <div
              className={[
                "h-full rounded-full transition-all",
                status === "completed" ? "bg-stone-400" : "bg-amber-500",
              ].join(" ")}
              style={{ width: `${total > 0 ? (seen / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

interface LearnState {
  progress: StageProgress[];
  hasUnseenEligible: boolean;
  hasDueItems: boolean;
  allSeen: boolean;
}

export default function LearnPage() {
  const [state, setState] = useState<LearnState | null>(null);

  useEffect(() => {
    const data = loadReviewData();
    const progress = getCurriculumProgress(stages, data.schedules);
    const eligible = getEligibleItems(allItems, stages, data.schedules);
    const queue = buildReviewQueue(eligible, data.schedules, Date.now());

    const hasUnseenEligible = progress.some(
      (p) => p.status === "current" && p.seen < p.total,
    );
    const hasDueItems = queue.length > 0;
    const allSeen = progress.every((p) => p.seen === p.total);

    setState({ progress, hasUnseenEligible, hasDueItems, allSeen });
  }, []);

  if (state === null) {
    return <div className="min-h-screen bg-stone-50" />;
  }

  const { progress, hasUnseenEligible, hasDueItems, allSeen } = state;

  let cta: "weiterlernen" | "wiederholen" | "none" = "none";
  if (hasUnseenEligible) {
    cta = "weiterlernen";
  } else if (hasDueItems) {
    cta = "wiederholen";
  }

  return (
    <div className="flex min-h-screen items-start justify-center bg-stone-50 px-4 py-8">
      <main className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center py-3 -my-3 text-sm text-stone-500 hover:text-stone-700 transition-colors"
        >
          ← Heute
        </Link>

        <h1 className="mt-6 text-2xl font-semibold text-stone-900">
          Dein Lernpfad
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Spanisch Schritt für Schritt entdecken
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {progress.map((p) => (
            <StageCard key={p.stage.id} progress={p} />
          ))}
        </div>

        <div className="mt-8">
          {cta === "weiterlernen" && (
            <Link
              href="/review"
              className="inline-block w-full rounded-xl bg-amber-600 px-8 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
            >
              Weiterlernen
            </Link>
          )}

          {cta === "wiederholen" && (
            <Link
              href="/review"
              className="inline-block w-full rounded-xl bg-amber-600 px-8 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-amber-500 active:bg-amber-700"
            >
              Wiederholen
            </Link>
          )}

          {cta === "none" && allSeen && (
            <div className="rounded-2xl bg-white p-6 shadow-sm text-center">
              <p className="font-semibold text-stone-900">
                Alle verfügbaren Ausdrücke kennengelernt.
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Wiederhole regelmäßig, um sie zu festigen.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
