/**
 * Spoken-answer evaluation and attempt/retry state for unit drills
 * (ADR-007 §3, spec UNIT-001). No new grading logic: every alternative is
 * evaluated by the deterministic typed evaluator.
 */

import type { ReviewItem } from "@/lib/types";
import {
  evaluateTypedAnswer,
  type TypedEvaluation,
} from "@/lib/typed-production/evaluation";

export interface SpokenEvaluation {
  status: "correct" | "not_accepted";
  /** The matching alternative, or the first (best-ranked) alternative if none matched. Empty if no alternatives. */
  transcript: string;
  /** Accepted form that matched, or null. */
  matchedAnswer: string | null;
}

const RANK: Record<TypedEvaluation["status"], number> = {
  correct: 2,
  correct_with_writing_attention: 1,
  not_accepted: 0,
};

/**
 * Best status over all recognition alternatives. Speech has no spelling, so
 * writing-attention counts as correct. Empty alternatives → not accepted.
 */
export function evaluateSpoken(
  item: ReviewItem,
  alternatives: readonly string[],
): SpokenEvaluation {
  let best: { evaluation: TypedEvaluation; transcript: string } | null = null;
  for (const alternative of alternatives) {
    const evaluation = evaluateTypedAnswer(item, alternative);
    if (best === null || RANK[evaluation.status] > RANK[best.evaluation.status]) {
      best = { evaluation, transcript: alternative };
    }
  }
  if (best === null || best.evaluation.status === "not_accepted") {
    return {
      status: "not_accepted",
      transcript: alternatives[0] ?? "",
      matchedAnswer: null,
    };
  }
  return {
    status: "correct",
    transcript: best.transcript,
    matchedAnswer: best.evaluation.matchedAnswer,
  };
}

export type AttemptOutcome = "accepted" | "retry" | "reveal";

/**
 * One prompted retry: an accepted answer is accepted; a first not-accepted
 * answer allows a retry; a second not-accepted answer reveals the model.
 *
 * @param attemptNumber 1 for the first submit, 2 for the retry.
 */
export function resolveAttempt(
  accepted: boolean,
  attemptNumber: number,
): AttemptOutcome {
  if (accepted) return "accepted";
  return attemptNumber <= 1 ? "retry" : "reveal";
}

/** Counted for the summary only when accepted on the first submit. */
export function isFirstTryCorrect(
  accepted: boolean,
  attemptNumber: number,
): boolean {
  return accepted && attemptNumber === 1;
}
