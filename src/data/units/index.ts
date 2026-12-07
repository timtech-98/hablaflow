import type { ReviewItem } from "@/lib/types";
import type { LearningUnit } from "@/lib/units/types";
import { unit01 } from "./u01-vorstellen";
import { unit02 } from "./u02-cafe";
import { unit03 } from "./u03-weg";
import { unit04 } from "./u04-restaurante";
import { unit05 } from "./u05-hotel";
import { unit06 } from "./u06-compras";

/** All learning units in recommended order (Spain variety, A1). */
export const units: readonly LearningUnit[] = [unit01, unit02, unit03, unit04, unit05, unit06];

/** Every drill and role-play item of a unit. */
export function unitItems(unit: LearningUnit): ReviewItem[] {
  return [
    ...unit.patterns.flatMap((pattern) => pattern.drills),
    ...unit.rolePlay.turns.map((turn) => turn.learner),
  ];
}

/**
 * Unit items that enter the shared review schedule on unit completion
 * (`reviewItemIds` of every unit), in unit order.
 */
export const unitReviewItems: readonly ReviewItem[] = units.flatMap((unit) => {
  const byId = new Map(unitItems(unit).map((item) => [item.id, item]));
  return unit.reviewItemIds.map((id) => {
    const item = byId.get(id);
    if (item == null) throw new Error(`Unknown review item ${id} in ${unit.id}`);
    return item;
  });
});
