/**
 * Review queue construction for VOC-002.
 *
 * Selects and orders items for a review session based on stored
 * schedules and the current timestamp.
 *
 * Pure domain logic — no persistence, no browser APIs, no Date.now().
 */

import type { ReviewItem, ReviewSchedule } from "@/lib/types";

/** Maximum number of items in a single review session. */
export const MAX_SESSION_SIZE = 10;

/** Maximum number of unseen/new items introduced per session. */
export const MAX_NEW_ITEMS = 3;

/**
 * Build a review queue from available items and stored schedules.
 *
 * Classification:
 *   DUE:    schedule exists AND nextReview <= now
 *   FUTURE: schedule exists AND nextReview > now
 *   UNSEEN: no schedule exists for the item
 *
 * Selection & ordering:
 *   1. Due items first, ordered by lowest nextReview (most overdue first).
 *   2. Then unseen items, preserving input order.
 *   3. Total capped at MAX_SESSION_SIZE.
 *   4. Unseen items capped at MAX_NEW_ITEMS.
 *   5. Future items are never included.
 *
 * Tie-breaking for equal nextReview: input array order is preserved
 * (stable sort behavior).
 *
 * @param items    - All available review items.
 * @param schedules - Stored schedules keyed by item ID.
 * @param now      - Current timestamp in ms. Determines due/future.
 */
export function buildReviewQueue(
  items: readonly ReviewItem[],
  schedules: Readonly<Record<string, ReviewSchedule>>,
  now: number,
): ReviewItem[] {
  const due: { item: ReviewItem; nextReview: number }[] = [];
  const unseen: ReviewItem[] = [];

  for (const item of items) {
    const schedule = schedules[item.id];
    if (schedule == null) {
      unseen.push(item);
    } else if (schedule.nextReview <= now) {
      due.push({ item, nextReview: schedule.nextReview });
    }
    // future items (nextReview > now): skip
  }

  // Sort due items: most overdue first (lowest nextReview).
  // Array.prototype.sort is stable in ES2019+/all modern engines,
  // so equal nextReview values preserve input order.
  due.sort((a, b) => a.nextReview - b.nextReview);

  const result: ReviewItem[] = [];

  // Add due items up to session capacity
  for (const entry of due) {
    if (result.length >= MAX_SESSION_SIZE) break;
    result.push(entry.item);
  }

  // Add unseen items into remaining capacity, up to MAX_NEW_ITEMS
  const remainingSlots = MAX_SESSION_SIZE - result.length;
  const newItemLimit = Math.min(remainingSlots, MAX_NEW_ITEMS);
  for (let i = 0; i < unseen.length && i < newItemLimit; i++) {
    result.push(unseen[i]);
  }

  return result;
}
