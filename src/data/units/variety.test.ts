import { describe, it, expect } from "vitest";
import { units, unitItems } from "./index";
import { allItems } from "@/data/content";
import { evaluateTypedAnswer } from "@/lib/typed-production/evaluation";
import type { ReviewItem } from "@/lib/types";
import formsBefore from "@/data/__fixtures__/forms-before-var-001.json";
import formsAfter from "@/data/__fixtures__/forms-after-var-001.json";

/**
 * VAR-002 / ADR-010: European Spanish is the model answer; Latin American
 * forms stay accepted and are named in the explanations. Neither the
 * pre-VAR-001 (Spain) nor the VAR-001 (Latin American) forms may be lost.
 */

/** Latin-American-only forms that must not be a model answer. */
const LATAM_ONLY = [
  /\bjugo\b/i,
  /\bpapas\b/i,
  /\bsuéter\b/i,
  /\bboleto\b/i,
  /\b(unos|los|estos|mis) tenis\b/i, // the shoes, not the sport
  /\bcarro\b/i,
  /\bcelular\b/i,
  /\bcomputadora\b/i,
  /\bde entrada\b/i,
  /\bplato principal\b/i,
  /¿me regala\b/i,
  /\bnos vemos (a las|en)\b/i,
  /¿dónde nos vemos\b/i,
  /\bsiga derecho\b/i,
];

/**
 * Items whose prompt asks for something different since a snapshot (new
 * place, new object), so old forms no longer answer the new prompt.
 */
const CHANGED_PROMPTS: Record<string, string> = {
  "u01-r3": "VAR-001: role-play moved from Sevilla to Panamá",
  "u02-r3": "VAR-001: orders an empanada instead of a croissant",
  "u03-r2": "VAR-001: asks for el parque central instead of la plaza",
  "u03-p2-d1": "VAR-001: asks for Parque Colón instead of Museo del Prado",
  "u06-r3": "VAR-001: shoes instead of las zapatillas",
  "u06-r4": "VAR-001: shoes instead of las zapatillas",
  "es-044": "VAR-001: ticket to Cusco instead of Barcelona",
};

function rejectedForms(snapshot: Record<string, string[]>, items: ReviewItem[]): string[] {
  const byId = new Map(items.map((item) => [item.id, item]));
  const rejected: string[] = [];
  for (const [id, forms] of Object.entries(snapshot)) {
    if (id in CHANGED_PROMPTS) continue;
    const item = byId.get(id);
    if (!item) {
      rejected.push(`${id}: item missing`);
      continue;
    }
    for (const form of forms) {
      if (evaluateTypedAnswer(item, form).status !== "correct") rejected.push(`${id}: ${form}`);
    }
  }
  return rejected;
}

describe("VAR-002 European model, Latin American accepted", () => {
  it("no unit model answer uses a Latin-American-only form", () => {
    const offending = units
      .flatMap((unit) => unitItems(unit))
      .filter((item) => LATAM_ONLY.some((pattern) => pattern.test(item.targetEs)))
      .map((item) => `${item.id}: ${item.targetEs}`);
    expect(offending).toEqual([]);
  });

  it("no stage model answer uses a Latin-American-only form", () => {
    const offending = allItems
      .filter((item) => LATAM_ONLY.some((pattern) => pattern.test(item.targetEs)))
      .map((item) => `${item.id}: ${item.targetEs}`);
    expect(offending).toEqual([]);
  });

  it("every form accepted before VAR-001 (Spain model) is still accepted", () => {
    expect(rejectedForms(formsBefore as Record<string, string[]>, allItems)).toEqual([]);
  });

  it("new units (CONT-001 to CONT-003) alternate their main scene between Spain and Latin America", () => {
    const spain = /\b(Sevilla|Valencia|Madrid|Bilbao|Málaga|Barcelona|Salamanca|Coruña|Cádiz|Zaragoza|Santander)\b/;
    const newUnits = units
      .filter((unit) => unit.kind !== "repaso" && Number(unit.id.slice(1)) >= 7)
      .sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
    const alternating = newUnits.map((_, index) => index % 2 === 0);
    expect(newUnits.map((unit) => spain.test(unit.scenarioDe))).toEqual(alternating);
    // and the role-play is set on the other side of the Atlantic
    expect(newUnits.map((unit) => spain.test(unit.rolePlay.introDe))).toEqual(alternating.map((spainFirst) => !spainFirst));
  });

  it("every form accepted after VAR-001 (Latin American model) is still accepted", () => {
    expect(rejectedForms(formsAfter as Record<string, string[]>, allItems)).toEqual([]);
  });
});
