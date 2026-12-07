import { buildReviewQueue } from "@/lib/review/queue";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";

export const TYPED_PRODUCTION_EXCLUDED_IDS = [
  "voc-001-06",
  "es-038",
] as const;

export function getTypedProductionPool(
  allItems: readonly ReviewItem[],
  schedules: Readonly<Record<string, ReviewSchedule>>,
): ReviewItem[] {
  return allItems.filter(
    (item) =>
      schedules[item.id] != null &&
      !TYPED_PRODUCTION_EXCLUDED_IDS.some(
        (excludedId) => excludedId === item.id,
      ),
  );
}

export function buildTypedProductionSession(
  pool: readonly ReviewItem[],
  schedules: Readonly<Record<string, ReviewSchedule>>,
  now: number,
): ReviewItem[] {
  return buildReviewQueue(pool, schedules, now);
}
