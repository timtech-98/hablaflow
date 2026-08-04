/**
 * Temporary scheduling heuristic for VOC-001.
 *
 * ⚠ This is a VOC-001-only heuristic — NOT the final SRS implementation.
 * The product vision specifies FSRS or comparable architecture for the
 * full system. This simple doubling heuristic will be replaced.
 *
 * Heuristic:
 *   New item:    intervalDays = 1
 *   Correct:     nextReview = reviewedAt + intervalDays, then intervalDays doubles
 *                Sequence of review gaps: 1 → 2 → 4 → 8 → 16 → 32 days ...
 *   Incorrect:   intervalDays resets to 1, nextReview = reviewedAt + 1 day
 *
 * Time handling: all functions accept an explicit timestamp parameter
 * for deterministic, testable behavior. No hidden Date.now() calls.
 */

import type { ReviewSchedule } from "@/lib/types";

const MS_PER_DAY = 86_400_000;

/**
 * Create a schedule for an item that has never been reviewed.
 *
 * The item is immediately due (nextReview = timestamp).
 *
 * @param itemId - ID of the review item.
 * @param timestamp - Unix timestamp in ms (typically "now").
 */
export function createInitialSchedule(
  itemId: string,
  timestamp: number,
): ReviewSchedule {
  return {
    itemId,
    correctCount: 0,
    incorrectCount: 0,
    lastReviewed: null,
    nextReview: timestamp,
    intervalDays: 1,
  };
}

/**
 * Update a schedule after a review.
 *
 * Correct: schedule the next review using the current intervalDays,
 *          then double intervalDays for the subsequent review.
 * Incorrect: reset intervalDays to 1, schedule next review in 1 day.
 *
 * @param schedule - Current schedule state for the item.
 * @param rating - Learner's self-rating.
 * @param reviewedAt - Unix timestamp in ms when the review happened.
 */
export function updateSchedule(
  schedule: ReviewSchedule,
  rating: "correct" | "incorrect",
  reviewedAt: number,
): ReviewSchedule {
  if (rating === "correct") {
    return {
      ...schedule,
      correctCount: schedule.correctCount + 1,
      lastReviewed: reviewedAt,
      nextReview: reviewedAt + schedule.intervalDays * MS_PER_DAY,
      intervalDays: schedule.intervalDays * 2,
    };
  }

  return {
    ...schedule,
    incorrectCount: schedule.incorrectCount + 1,
    lastReviewed: reviewedAt,
    nextReview: reviewedAt + 1 * MS_PER_DAY,
    intervalDays: 1,
  };
}
