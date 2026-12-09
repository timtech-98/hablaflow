import type { ReviewItem } from "@/lib/types";
import type { LearningUnit } from "@/lib/units/types";
import { unitItems } from "@/lib/units/items";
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
import { unit19 } from "./u19-ciudad";
import { unit20 } from "./u20-cocina";
import { unit21 } from "./u21-pequeno";
import { unit22 } from "./u22-paso";
import { unit23 } from "./u23-correos";
import { unit24 } from "./u24-gustaria";
import { unit25 } from "./u25-hora";
import { repaso01 } from "./r01-intercambio";
import { repaso02 } from "./r02-primer-dia";
import { repaso03 } from "./r03-habitacion";
import { repaso04 } from "./r04-playa";
import { repaso05 } from "./r05-lunes";
import { repaso06 } from "./r06-mercado-central";
import { repaso07 } from "./r07-comida-familia";
import { repaso08 } from "./r08-de-vuelta";

/** All learning units in recommended order (ORD-001; European Spanish model, Latin American forms accepted; A1 then A2, a repaso after every three units; ADR-010, REP-001). */
export const units: readonly LearningUnit[] = [
  unit01,
  unit07, // ORD-001: family right after introductions (tener, mi/mis, numbers)
  unit02,
  repaso01, // REP-001: a repaso after every three units
  unit25, // CONT-004: numbers and the time before the units that use them (u03, u04, u08, u05)
  unit03,
  unit04,
  unit08, // ORD-001: time of day before the hotel unit uses it
  repaso02,
  unit05,
  unit06,
  unit09,
  repaso03,
  unit10,
  unit11,
  unit12,
  repaso04,
  unit13,
  unit14,
  unit15,
  repaso05,
  unit16,
  unit17,
  unit18,
  repaso06,
  unit19, // CONT-003: A2 grammar core
  unit20,
  unit21,
  repaso07,
  unit22,
  unit23,
  unit24,
  repaso08,
];

export { unitItems };

/** Positions of the words a repaso recycles from each unit (REP-001): w01, w04, w07, w10. */
const RECYCLED_WORD_POSITIONS = [0, 3, 6, 9];

/**
 * Words of the „Wörter“ step: the unit's own vocabulary, or for a repaso
 * 4 words from each recycled unit (VOC-009, REP-001).
 */
export function unitWords(unit: LearningUnit): ReviewItem[] {
  if (unit.kind !== "repaso") return unit.vocabulary;
  return (unit.recycles ?? []).flatMap((id) => {
    const source = units.find((candidate) => candidate.id === id);
    if (source == null) throw new Error(`Unknown recycled unit ${id} in ${unit.id}`);
    return RECYCLED_WORD_POSITIONS.map((index) => source.vocabulary[index]).filter(Boolean);
  });
}

/**
 * Unit items that enter the shared review schedule on unit completion
 * (`reviewItemIds`, then the unit's vocabulary — VOC-009), in unit order.
 */
export const unitReviewItems: readonly ReviewItem[] = units.flatMap((unit) => {
  const byId = new Map(unitItems(unit).map((item) => [item.id, item]));
  const sentences = unit.reviewItemIds.map((id) => {
    const item = byId.get(id);
    if (item == null) throw new Error(`Unknown review item ${id} in ${unit.id}`);
    return item;
  });
  return [...sentences, ...unit.vocabulary];
});

/**
 * The remaining unit items (not in `reviewItemIds`), in unit order. They are
 * schedulable so that items missed in a unit can come back (ADR-011).
 */
export const unitPracticeItems: readonly ReviewItem[] = units.flatMap((unit) => {
  const review = new Set(unit.reviewItemIds);
  return unitItems(unit).filter((item) => !review.has(item.id));
});
