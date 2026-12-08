import type { ReviewItem } from "@/lib/types";
import type { LearningUnit } from "@/lib/units/types";
import { unit01 } from "./u01-vorstellen";
import { unit02 } from "./u02-cafe";
import { unit03 } from "./u03-weg";
import { unit04 } from "./u04-restaurante";
import { unit05 } from "./u05-hotel";
import { unit06 } from "./u06-compras";
import { unit07 } from "./u07-familia";
import { unit08 } from "./u08-dia";
import { unit09 } from "./u09-piso";
import { unit10 } from "./u10-tiempo-libre";
import { unit11 } from "./u11-transporte";
import { unit12 } from "./u12-farmacia";
import { unit13 } from "./u13-oficina";
import { unit14 } from "./u14-viaje";
import { unit15 } from "./u15-planes";
import { unit16 } from "./u16-mercado";
import { unit17 } from "./u17-problema";
import { unit18 } from "./u18-charla";

/** All learning units in recommended order (European Spanish model, Latin American forms accepted; A1 u01–u12, A2 u13–u18; ADR-010). */
export const units: readonly LearningUnit[] = [
  unit01,
  unit02,
  unit03,
  unit04,
  unit05,
  unit06,
  unit07,
  unit08,
  unit09,
  unit10,
  unit11,
  unit12,
  unit13,
  unit14,
  unit15,
  unit16,
  unit17,
  unit18,
];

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
