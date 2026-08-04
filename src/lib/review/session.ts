/**
 * Review session state management for VOC-001.
 *
 * Pure domain logic — no React, no DOM, no persistence, no browser APIs.
 *
 * A session walks through a queue of ReviewItems:
 *   PROMPT (hidden answer) → REVEAL → SELF-RATE → next item → ... → COMPLETE
 *
 * Invariants:
 *   1. An item cannot be rated before its answer is revealed.
 *   2. One item produces at most one rating per pass.
 *   3. The next item always starts unrevealed.
 *   4. Completion is derived from progress, not manually set.
 */

import type { ReviewItem, ReviewAttempt } from "@/lib/types";

/** Immutable snapshot of a review session's progress. */
export interface ReviewSessionState {
  readonly items: readonly ReviewItem[];
  readonly currentIndex: number;
  readonly revealed: boolean;
  readonly attempts: readonly ReviewAttempt[];
}

/**
 * Create a new review session from a list of items.
 *
 * An empty item list produces an immediately complete session.
 */
export function createSession(items: ReviewItem[]): ReviewSessionState {
  return {
    items: [...items],
    currentIndex: 0,
    revealed: false,
    attempts: [],
  };
}

/** Whether all items have been rated and the session is finished. */
export function isComplete(session: ReviewSessionState): boolean {
  return session.currentIndex >= session.items.length;
}

/** The item currently being reviewed, or null if the session is complete. */
export function getCurrentItem(
  session: ReviewSessionState,
): ReviewItem | null {
  if (isComplete(session)) return null;
  return session.items[session.currentIndex];
}

/**
 * Reveal the target Spanish answer for the current item.
 *
 * Idempotent: calling on an already-revealed item returns the same state.
 * Throws if the session is complete.
 */
export function revealAnswer(
  session: ReviewSessionState,
): ReviewSessionState {
  if (isComplete(session)) {
    throw new Error("Cannot reveal: session is complete.");
  }
  if (session.revealed) {
    return session;
  }
  return { ...session, revealed: true };
}

/**
 * Rate the current item and advance to the next.
 *
 * - Creates a ReviewAttempt with the supplied timestamp.
 * - Advances currentIndex by 1.
 * - Resets revealed to false for the next item.
 *
 * Throws if the answer has not been revealed (invariant 1).
 * Throws if the session is already complete.
 *
 * @param timestamp - Unix timestamp in ms. Pass explicitly for deterministic tests.
 */
export function rateItem(
  session: ReviewSessionState,
  rating: "correct" | "incorrect",
  timestamp: number,
): { session: ReviewSessionState; attempt: ReviewAttempt } {
  if (isComplete(session)) {
    throw new Error("Cannot rate: session is complete.");
  }
  if (!session.revealed) {
    throw new Error("Cannot rate: answer has not been revealed.");
  }

  const currentItem = session.items[session.currentIndex];
  const attempt: ReviewAttempt = {
    itemId: currentItem.id,
    rating,
    timestamp,
  };

  return {
    session: {
      ...session,
      currentIndex: session.currentIndex + 1,
      revealed: false,
      attempts: [...session.attempts, attempt],
    },
    attempt,
  };
}
