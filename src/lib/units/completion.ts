/**
 * Unit completion (ADR-007 §2): pure transition + thin persistence wrapper.
 */

import { isReviewDataWritable, loadReviewData, saveReviewData } from "@/lib/review/persistence";
import type { PersistedReviewData } from "@/lib/review/persistence";
import type { ReviewSchedule } from "@/lib/types";
import { isUnitProgressWritable, loadUnitProgress, saveUnitProgress } from "./progress";
import type { UnitProgress } from "./progress";
import type { LearningUnit } from "./types";
import { unitItems } from "./items";

const DAY_MS = 86_400_000;

export interface UnitCompletionResult {
  reviewData: PersistedReviewData;
  progress: UnitProgress;
  /**
   * Items that are due in one day because of this completion: new schedules
   * plus missed items whose existing review moved earlier.
   */
  scheduledCount: number;
  /** How many of `scheduledCount` are vocabulary items (VOC-009). */
  wordCount: number;
  /** How many of `scheduledCount` were missed on the first try (ADR-011). */
  missedCount: number;
}

function newSchedule(itemId: string, now: number): ReviewSchedule {
  return {
    itemId,
    correctCount: 0,
    incorrectCount: 0,
    lastReviewed: now,
    nextReview: now + DAY_MS,
    intervalDays: 1,
  };
}

/**
 * Apply unit completion without side effects (ADR-007 §2, ADR-011).
 *
 * - Every `reviewItemIds` item, every vocabulary item (VOC-009) and every missed item WITHOUT an existing
 *   schedule gets `{0, 0, lastReviewed: now, nextReview: now + 1 day, intervalDays: 1}`.
 * - A missed item WITH a schedule keeps its counts; its interval resets to 1
 *   day and `nextReview` becomes the earlier of the existing date and now + 1 day.
 * - Other existing schedules are never changed; no attempts are added.
 * - The unit is marked completed; an earlier completion time is kept.
 * - Idempotent: applying the result again changes nothing.
 */
export function completeUnit(
  unit: LearningUnit,
  reviewData: PersistedReviewData,
  progress: UnitProgress,
  now: number,
  missedItemIds: readonly string[] = [],
): UnitCompletionResult {
  const schedules: Record<string, ReviewSchedule> = { ...reviewData.schedules };
  const unitIds = new Set(unitItems(unit).map((item) => item.id));
  const missed = new Set(missedItemIds.filter((id) => unitIds.has(id)));
  const words = new Set(unit.vocabulary.map((word) => word.id));
  let scheduledCount = 0;
  let wordCount = 0;
  let missedCount = 0;
  const tomorrow = now + DAY_MS;

  for (const itemId of new Set([...unit.reviewItemIds, ...words, ...missed])) {
    const existing = schedules[itemId];
    if (existing == null) {
      schedules[itemId] = newSchedule(itemId, now);
      scheduledCount += 1;
      if (words.has(itemId)) wordCount += 1;
      if (missed.has(itemId)) missedCount += 1;
      continue;
    }
    if (!missed.has(itemId)) continue;
    const nextReview = Math.min(existing.nextReview, tomorrow);
    if (nextReview < existing.nextReview) {
      scheduledCount += 1;
      missedCount += 1;
    }
    schedules[itemId] = { ...existing, intervalDays: 1, nextReview };
  }

  return {
    reviewData: { ...reviewData, schedules },
    progress: {
      ...progress,
      completed: {
        ...progress.completed,
        [unit.id]: progress.completed[unit.id] ?? { completedAt: now },
      },
    },
    scheduledCount,
    wordCount,
    missedCount,
  };
}

/**
 * Load, complete and persist. Review data is written first, then unit
 * progress: a failure between the two writes is safe to retry because
 * existing schedules are never overwritten. Throws on storage failure, and
 * without writing anything if stored review data or progress is unreadable
 * (never overwrite invalid data with fresh data).
 */
export function persistUnitCompletion(
  unit: LearningUnit,
  now: number,
  missedItemIds: readonly string[] = [],
): { scheduledCount: number; wordCount: number; missedCount: number } {
  if (!isReviewDataWritable() || !isUnitProgressWritable()) {
    throw new Error("Stored data is unreadable; not overwriting");
  }
  const result = completeUnit(unit, loadReviewData(), loadUnitProgress(), now, missedItemIds);
  saveReviewData(result.reviewData);
  saveUnitProgress(result.progress);
  return {
    scheduledCount: result.scheduledCount,
    wordCount: result.wordCount,
    missedCount: result.missedCount,
  };
}
