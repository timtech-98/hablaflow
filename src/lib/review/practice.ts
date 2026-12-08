/**
 * Mixed review („Wiederholen“, FLOW-001 / ADR-008).
 *
 * Only items the learner already has a schedule for are reviewed — new
 * material enters through learning units. Each due item is practised in one
 * of three modes, rotating so a session mixes writing, speaking and listening.
 *
 * Pure domain logic — no persistence, no browser APIs, no Date.now().
 */

import type { ReviewItem, ReviewSchedule } from "@/lib/types";

/** Maximum number of items in one review session. */
export const MAX_PRACTICE_SESSION = 10;

/** Rough time per sentence, used for the „ca. N Min.“ estimate. */
const SECONDS_PER_ITEM = 30;

export type PracticeMode = "write" | "speak" | "listen";

const ROTATION: readonly PracticeMode[] = ["write", "speak", "listen"];

/**
 * Items with open templates (e.g. „Me llamo …“). They cannot be checked
 * against typed input, so they are only practised by speaking.
 */
export const SPEAK_ONLY_IDS: readonly string[] = ["voc-001-06", "es-038"];

export interface PracticeCard {
  item: ReviewItem;
  mode: PracticeMode;
}

type Schedules = Readonly<Record<string, ReviewSchedule>>;

/** Scheduled items that are due now, most overdue first. */
export function getDueItems(
  items: readonly ReviewItem[],
  schedules: Schedules,
  now: number,
): ReviewItem[] {
  return items
    .filter((item) => {
      const schedule = schedules[item.id];
      return schedule != null && schedule.nextReview <= now;
    })
    .map((item, index) => ({ item, index, due: schedules[item.id].nextReview }))
    .sort((a, b) => a.due - b.due || a.index - b.index)
    .map((entry) => entry.item);
}

/**
 * Mode for one card: rotation over the item's review count plus its
 * position in the session, so consecutive cards differ and an item changes
 * mode from one review to the next.
 */
export function pickMode(
  item: ReviewItem,
  schedule: ReviewSchedule | undefined,
  position: number,
  canListen: boolean,
): PracticeMode {
  if (SPEAK_ONLY_IDS.includes(item.id)) return "speak";
  const reviews = schedule == null ? 0 : schedule.correctCount + schedule.incorrectCount;
  const mode = ROTATION[(reviews + position) % ROTATION.length];
  return mode === "listen" && !canListen ? "write" : mode;
}

/** The cards of one review session (max {@link MAX_PRACTICE_SESSION}). */
export function buildPracticeSession(
  items: readonly ReviewItem[],
  schedules: Schedules,
  now: number,
  canListen: boolean,
): PracticeCard[] {
  return getDueItems(items, schedules, now)
    .slice(0, MAX_PRACTICE_SESSION)
    .map((item, position) => ({
      item,
      mode: pickMode(item, schedules[item.id], position, canListen),
    }));
}

/** Earliest future due time among scheduled items, or null. */
export function getNextDue(
  items: readonly ReviewItem[],
  schedules: Schedules,
  now: number,
): number | null {
  let next: number | null = null;
  for (const item of items) {
    const due = schedules[item.id]?.nextReview;
    if (due != null && due > now && (next === null || due < next)) next = due;
  }
  return next;
}

/** Number of items that have a schedule. */
export function countScheduled(items: readonly ReviewItem[], schedules: Schedules): number {
  return items.filter((item) => schedules[item.id] != null).length;
}

/** „ca. N Min.“ for a session of `count` sentences (at least 1). */
export function estimateMinutes(count: number): number {
  return Math.max(1, Math.ceil((count * SECONDS_PER_ITEM) / 60));
}

/**
 * Where the given items come from: unit titles via `unitTitleById` in
 * first-seen order, then one `fallback` label for items outside any unit.
 */
export function describeSources(
  items: readonly ReviewItem[],
  unitTitleById: ReadonlyMap<string, string>,
  fallback: string,
): string[] {
  const sources: string[] = [];
  let hasOther = false;
  for (const item of items) {
    const unitId = item.tags.includes("unit") ? item.id.split("-")[0] : null;
    const label = unitId != null ? unitTitleById.get(unitId) : undefined;
    if (label == null) hasOther = true;
    else if (!sources.includes(label)) sources.push(label);
  }
  return hasOther ? [...sources, fallback] : sources;
}
