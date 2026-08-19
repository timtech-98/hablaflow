/**
 * Listening domain logic: pool selection and session construction.
 *
 * Eligible items: schedules[item.id] != null AND item.id not in LISTENING_EXCLUDED_IDS
 * Session: random shuffle, capped at MAX_LISTENING_SESSION
 */

import type { ReviewItem, ReviewSchedule } from "@/lib/types";

export const MAX_LISTENING_SESSION = 10;

/**
 * Items excluded from Listening despite being valid production-review items.
 * These contain open templates and are not suitable as standalone Listening targets.
 */
export const LISTENING_EXCLUDED_IDS: readonly string[] = [
  "voc-001-06",
  "es-038",
];

/**
 * Return items eligible for Listening.
 *
 * An item is eligible when:
 * 1. schedules[item.id] != null (already introduced via production Review)
 * 2. item.id is not in LISTENING_EXCLUDED_IDS
 *
 * Order: same as allItems input order, filtered.
 */
export function getListeningPool(
  allItems: ReviewItem[],
  schedules: Record<string, ReviewSchedule>,
): ReviewItem[] {
  return allItems.filter(
    (item) =>
      schedules[item.id] != null &&
      !LISTENING_EXCLUDED_IDS.includes(item.id),
  );
}

/**
 * Build a session from the listening pool.
 *
 * Randomly shuffles the pool and returns up to maxSize items.
 * Returns empty array when pool is empty.
 */
export function buildListeningSession(
  pool: ReviewItem[],
  maxSize: number = MAX_LISTENING_SESSION,
): ReviewItem[] {
  if (pool.length === 0) {
    return [];
  }
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, maxSize);
}
