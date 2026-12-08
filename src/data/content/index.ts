import type { ReviewItem } from "@/lib/types";
import { basicsItems } from "./basics";
import { restaurantItems } from "./restaurant";
import { navigationItems } from "./navigation";
import { timeItems } from "./time";
import { personalItems } from "./personal";
import { politenessItems } from "./politeness";
import { foodItems } from "./food";
import { shoppingItems } from "./shopping";
import { hotelItems } from "./hotel";
import { transportItems } from "./transport";
import { socialItems } from "./social";
import { unitPracticeItems, unitReviewItems } from "@/data/units";

/**
 * All review items, in deterministic order.
 *
 * Order matters: unseen items are introduced to the learner in this
 * array order (VOC-002 queue semantics). Existing items preserve
 * their original seed-items.ts sequence. New items follow.
 */

// Reconstruct original seed order for backward compatibility.
// The topic-file spread (basics, restaurant, navigation) does not naturally
// reproduce the original sequence (01,02,...,10), so we sort explicitly.
const ORIGINAL_SEED_ORDER = [
  "voc-001-01",
  "voc-001-02",
  "voc-001-03",
  "voc-001-04",
  "voc-001-05",
  "voc-001-06",
  "voc-001-07",
  "voc-001-08",
  "voc-001-09",
  "voc-001-10",
];

const existingItems: ReviewItem[] = [
  ...basicsItems,
  ...restaurantItems,
  ...navigationItems,
].sort((a, b) => ORIGINAL_SEED_ORDER.indexOf(a.id) - ORIGINAL_SEED_ORDER.indexOf(b.id));

/** The 60 curriculum-stage items (VOC-006). */
export const stageItems: ReviewItem[] = [
  ...existingItems,
  ...timeItems,
  ...personalItems,
  ...politenessItems,
  ...foodItems,
  ...shoppingItems,
  ...hotelItems,
  ...transportItems,
  ...socialItems,
];

/**
 * Every schedulable item: stage items first, then learning-unit review items
 * (ADR-007 §1), then the other unit items (ADR-011). Unit items are not in
 * curriculum stages; they enter the schedule on unit completion — review
 * items always, the others only when missed on the first try.
 */
export const allItems: ReviewItem[] = [...stageItems, ...unitReviewItems, ...unitPracticeItems];
