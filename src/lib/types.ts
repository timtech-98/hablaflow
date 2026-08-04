/**
 * Domain types for the VOC-001 active-production review flow.
 *
 * These are plain domain types — no database, ORM, or API layer.
 */

/** CEFR proficiency levels. */
export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

/**
 * A learning item for active Spanish production.
 *
 * The learner sees a German prompt describing a communicative intent
 * and attempts to produce the target Spanish chunk/sentence.
 */
export interface ReviewItem {
  /** Stable unique identifier (e.g., "voc-001-01"). */
  id: string;
  /** Situational prompt in German — describes what to express in Spanish. */
  promptDe: string;
  /** Target Spanish chunk or sentence the learner should produce. */
  targetEs: string;
  /** Other acceptable Spanish productions (optional). */
  acceptedVariants?: string[];
  /** Brief explanation shown after reveal to aid understanding (optional). */
  explanation?: string;
  /** CEFR level of this item. */
  cefrLevel: CefrLevel;
  /** Content/skill tags (e.g., "restaurant", "request", "greeting"). */
  tags: string[];
}

/**
 * A single review attempt by the learner.
 * Created each time the learner rates an item.
 * (Used by later tasks — T5+ for state logic, T7 for persistence.)
 */
export interface ReviewAttempt {
  /** ID of the reviewed item. */
  itemId: string;
  /** Learner's self-rating. */
  rating: "correct" | "incorrect";
  /** Unix timestamp in milliseconds. */
  timestamp: number;
}

/**
 * Scheduling state for a single item.
 * Tracks review history and determines when the item is next due.
 *
 * Scheduling heuristic (temporary, VOC-001 only — NOT the final SRS):
 *   new → 1 day, correct → interval doubles, incorrect → reset to 1 day.
 *
 * (Used by later tasks — T5 for logic, T7 for persistence.)
 */
export interface ReviewSchedule {
  /** ID of the item this schedule belongs to. */
  itemId: string;
  /** Number of times rated correct. */
  correctCount: number;
  /** Number of times rated incorrect. */
  incorrectCount: number;
  /** Unix timestamp (ms) of last review, or null if never reviewed. */
  lastReviewed: number | null;
  /** Unix timestamp (ms) when this item is next due for review. */
  nextReview: number;
  /** Current interval in days. */
  intervalDays: number;
}
