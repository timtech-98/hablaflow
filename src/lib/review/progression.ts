/**
 * Curriculum progression logic for VOC-005.
 *
 * Pure functions — no side effects, no Date.now(), no localStorage.
 * These operate on the same ReviewItem/ReviewSchedule types used by the
 * existing queue and persistence layer.
 */

import type { ReviewItem, ReviewSchedule } from "@/lib/types";
import type { CurriculumStage } from "@/data/curriculum";

export type StageStatus = "current" | "completed" | "locked";

export interface StageProgress {
  stage: CurriculumStage;
  seen: number;
  total: number;
  status: StageStatus;
}

/**
 * Return the items eligible to enter the review queue.
 *
 * Eligibility rules:
 * - Stage 0 (index 0) is always eligible for new content.
 * - Stage N is eligible for new content if every itemId in Stage N-1
 *   has a key in `schedules` (has been seen at least once).
 * - Eligibility is sequential: if Stage N is not eligible, all later stages
 *   are also not eligible.
 *
 * Items ALWAYS included (regardless of stage eligibility):
 * - Any item that already has a schedule (due or future — the caller's
 *   buildReviewQueue decides whether due/future items enter the session).
 *
 * Items included only when their stage is eligible:
 * - Unseen items (no schedule) from eligible stages, in stage itemIds order.
 *
 * Items excluded:
 * - Unseen items from ineligible stages.
 *
 * Output ordering:
 * - Items with schedules appear in their original allItems order.
 * - Unseen items from eligible stages are appended in stage itemIds order
 *   (which determines introduction order in buildReviewQueue).
 *
 * @param allItems  - Full registry of all review items.
 * @param stages    - Ordered curriculum stages.
 * @param schedules - Stored schedules keyed by item ID.
 */
export function getEligibleItems(
  allItems: readonly ReviewItem[],
  stages: readonly CurriculumStage[],
  schedules: Readonly<Record<string, ReviewSchedule>>,
): ReviewItem[] {
  // Build a lookup map for fast item access
  const itemById = new Map<string, ReviewItem>();
  for (const item of allItems) {
    itemById.set(item.id, item);
  }

  // Determine which stages are eligible for new content (unseen items)
  const eligibleStageIds = new Set<string>();
  for (let i = 0; i < stages.length; i++) {
    if (i === 0) {
      eligibleStageIds.add(stages[i].id);
    } else {
      const previousStage = stages[i - 1];
      const previousFullySeen = previousStage.itemIds.every(
        (id) => schedules[id] != null,
      );
      if (!previousFullySeen) {
        // Sequential: once a stage is not eligible, stop
        break;
      }
      eligibleStageIds.add(stages[i].id);
    }
  }

  // Collect items that have schedules (always included)
  const scheduledItems: ReviewItem[] = [];
  for (const item of allItems) {
    if (schedules[item.id] != null) {
      scheduledItems.push(item);
    }
  }

  // Collect unseen items from eligible stages, in stage itemIds order
  const unseenEligible: ReviewItem[] = [];
  for (const stage of stages) {
    if (!eligibleStageIds.has(stage.id)) continue;
    for (const id of stage.itemIds) {
      if (schedules[id] == null) {
        const item = itemById.get(id);
        if (item != null) {
          unseenEligible.push(item);
        }
      }
    }
  }

  // Combine: scheduled items first (preserving allItems order), then unseen eligible
  return [...scheduledItems, ...unseenEligible];
}

/**
 * Compute display progress for all curriculum stages.
 *
 * - `seen`  = count of stage.itemIds that exist as keys in schedules.
 * - `total` = stage.itemIds.length.
 * - `status`:
 *   - `'current'`   — stage is eligible AND has unseen items (seen < total).
 *                     At most ONE stage is current: the first eligible stage with
 *                     unseen items. If all items are seen in all stages, the last
 *                     eligible stage is NOT current — all are 'completed'.
 *   - `'completed'` — seen === total (all items introduced).
 *   - `'locked'`    — stage is not eligible (previous stage not fully seen).
 *
 * @param stages    - Ordered curriculum stages.
 * @param schedules - Stored schedules keyed by item ID.
 */
export function getCurriculumProgress(
  stages: readonly CurriculumStage[],
  schedules: Readonly<Record<string, ReviewSchedule>>,
): StageProgress[] {
  // Determine eligibility for each stage (same logic as getEligibleItems)
  const eligibleStageIds = new Set<string>();
  for (let i = 0; i < stages.length; i++) {
    if (i === 0) {
      eligibleStageIds.add(stages[i].id);
    } else {
      const previousStage = stages[i - 1];
      const previousFullySeen = previousStage.itemIds.every(
        (id) => schedules[id] != null,
      );
      if (!previousFullySeen) break;
      eligibleStageIds.add(stages[i].id);
    }
  }

  // Find the first eligible stage that has unseen items → that is 'current'
  let currentStageId: string | null = null;
  for (const stage of stages) {
    if (!eligibleStageIds.has(stage.id)) break;
    const seen = stage.itemIds.filter((id) => schedules[id] != null).length;
    if (seen < stage.itemIds.length) {
      currentStageId = stage.id;
      break;
    }
  }

  return stages.map((stage) => {
    const seen = stage.itemIds.filter((id) => schedules[id] != null).length;
    const total = stage.itemIds.length;
    const isEligible = eligibleStageIds.has(stage.id);

    let status: StageStatus;
    if (!isEligible) {
      status = "locked";
    } else if (stage.id === currentStageId) {
      status = "current";
    } else {
      // eligible and not current → completed (seen === total)
      status = "completed";
    }

    return { stage, seen, total, status };
  });
}
