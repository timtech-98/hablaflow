import type { ReviewItem } from "@/lib/types";
import type { LearningUnit } from "./types";

/**
 * Every item a learner produces in „Bilden“ and „Anwenden“: pattern drills,
 * form drills (FORM-001), role-play turns — in the order they are asked.
 * Vocabulary is separate (`unit.vocabulary`).
 */
export function unitItems(unit: LearningUnit): ReviewItem[] {
  return [
    ...unit.patterns.flatMap((pattern) => pattern.drills),
    ...(unit.forms?.drills ?? []),
    ...unit.rolePlay.turns.map((turn) => turn.learner),
  ];
}
