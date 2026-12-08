"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PracticeSession, { PracticeBand } from "@/components/PracticeSession";
import { allItems } from "@/data/content";
import { units } from "@/data/units";
import { loadReviewData } from "@/lib/review/persistence";
import {
  buildPracticeSession,
  countScheduled,
  getNextDue,
  type PracticeCard,
} from "@/lib/review/practice";
import { formatNextDue } from "@/lib/review/next-due";
import { waitForSpanishVoice } from "@/lib/listening/tts";
import { getNextUnit, loadUnitProgress } from "@/lib/units/progress";

interface ReviewState {
  cards: PracticeCard[];
  canPlay: boolean;
  scheduledCount: number;
  nextDueLabel: string | null;
  nextUnit: { id: string; titleEs: string } | null;
}

function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PracticeBand mode={null} />
      <div className="flex min-h-[55dvh] flex-col items-center bg-ground px-4 py-10">
        <main className="w-full max-w-2xl">
          <div className="sheet p-6 sm:p-10">
            <h1 className="font-display text-[2.6rem] text-ink">{title}</h1>
            {children}
          </div>
        </main>
      </div>
    </>
  );
}

export default function ReviewPage() {
  const [state, setState] = useState<ReviewState | null>(null);

  useEffect(() => {
    let cancelled = false;
    waitForSpanishVoice().then((canPlay) => {
      if (cancelled) return;
      const now = Date.now();
      const data = loadReviewData();
      const nextDue = getNextDue(allItems, data.schedules, now);
      const next = getNextUnit(units, loadUnitProgress());
      setState({
        cards: buildPracticeSession(allItems, data.schedules, now, canPlay),
        canPlay,
        scheduledCount: countScheduled(allItems, data.schedules),
        nextDueLabel: nextDue === null ? null : formatNextDue(nextDue, now),
        nextUnit: next === null ? null : { id: next.id, titleEs: next.titleEs },
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Loading — consistent background, no false content
  if (state === null) {
    return <div className="min-h-[calc(100dvh-3.5rem)] bg-ground" />;
  }

  if (state.scheduledCount === 0) {
    return (
      <EmptyState title="Noch nichts zu wiederholen.">
        <p className="mt-3 text-base leading-relaxed text-pretty text-stone-600">
          Nach jeder Lerneinheit kommen ihre wichtigsten Sätze hierher zurück, dazu alles, was noch nicht saß – nach einem Tag, dann nach zwei,
          vier und mehr Tagen. So bleiben sie hängen.
        </p>
        <Link
          href={state.nextUnit ? `/units/${state.nextUnit.id}` : "/units"}
          className="btn-primary mt-6 min-h-12 w-full"
        >
          {state.nextUnit ? `${state.nextUnit.titleEs} starten` : "Lerneinheiten ansehen"}
        </Link>
      </EmptyState>
    );
  }

  if (state.cards.length === 0) {
    return (
      <EmptyState title="Alles frisch.">
        <p className="mt-3 text-base leading-relaxed text-pretty text-stone-600">
          Gerade ist nichts fällig.
          {state.nextDueLabel !== null && ` Die nächste Wiederholung ist ${state.nextDueLabel} fällig.`}
        </p>
        <Link href="/" className="btn-secondary mt-6 min-h-12 w-full">
          Zurück zu Heute
        </Link>
      </EmptyState>
    );
  }

  return <PracticeSession cards={state.cards} canPlay={state.canPlay} />;
}
