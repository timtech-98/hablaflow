/**
 * Unit completion (ADR-007 §2): pure transition + thin persistence wrapper.
 */

import { isReviewDataWritable, loadReviewData, saveReviewData } from "@/lib/review/persistence";
import type { PersistedReviewData } from "@/lib/review/persistence";
import type { ReviewSchedule } from "@/lib/types";
import { isUnitProgressWritable, loadUnitProgress, saveUnitProgress } from "./progress";
import type { UnitProgress } from "./progress";
import type { LearningUnit } from "./types";

const DAY_MS = 86_400_000;

export interface UnitCompletionResult {
  reviewData: PersistedReviewData;
  progress: UnitProgress;
  /** Number of review items that received a new schedule (no prior schedule). */
  scheduledCount: number;
}

/**
 * Apply unit completion without side effects.
 *
 * - Every `reviewItemIds` item WITHOUT an existing schedule gets
 *   `{0, 0, lastReviewed: now, nextReview: now + 1 day, intervalDays: 1}`.
 * - Existing schedules are never overwritten; no attempts are added.
 * - The unit is marked completed; an earlier completion time is kept.
 */
export function completeUnit(
  unit: LearningUnit,
  reviewData: PersistedReviewData,
  progress: UnitProgress,
  now: number,
): UnitCompletionResult {
  const schedules: Record<string, ReviewSchedule> = { ...reviewData.schedules };
  let scheduledCount = 0;
  for (const itemId of unit.reviewItemIds) {
    if (schedules[itemId] != null) continue;
    schedules[itemId] = {
      itemId,
      correctCount: 0,
      incorrectCount: 0,
      lastReviewed: now,
      nextReview: now + DAY_MS,
      intervalDays: 1,
    };
    scheduledCount += 1;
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
): { scheduledCount: number } {
  if (!isReviewDataWritable() || !isUnitProgressWritable()) {
    throw new Error("Stored data is unreadable; not overwriting");
  }
  const result = completeUnit(unit, loadReviewData(), loadUnitProgress(), now);
  saveReviewData(result.reviewData);
  saveUnitProgress(result.progress);
  return { scheduledCount: result.scheduledCount };
}
