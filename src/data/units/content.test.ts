import { describe, it, expect } from "vitest";
import { units, unitItems, unitReviewItems } from "./index";
import { allItems, stageItems } from "@/data/content";
import { evaluateTypedAnswer } from "@/lib/typed-production/evaluation";

function normalize(value: string): string {
  return value
    .normalize("NFC")
    .toLocaleLowerCase("es")
    .replace(/[¿?¡!.,;:…]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

describe("unit content integrity", () => {
  it("has 18 units with unique ids", () => {
    expect(units).toHaveLength(18);
    expect(new Set(units.map((u) => u.id)).size).toBe(18);
  });

  it("orders A1 before A2 and gives every item its unit's level", () => {
    const levels = units.map((u) => u.cefrLevel);
    expect(levels).toEqual([...Array(12).fill("A1"), ...Array(6).fill("A2")]);
    for (const unit of units) {
      for (const item of unitItems(unit)) expect(item.cefrLevel, item.id).toBe(unit.cefrLevel);
    }
  });

  it("item ids are unique across all units and the existing content", () => {
    const ids = units.flatMap((u) => unitItems(u).map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    const stageIds = new Set(stageItems.map((i) => i.id));
    for (const id of ids) expect(stageIds.has(id), id).toBe(false);
  });

  it("every drill and role-play target evaluates as correct against itself", () => {
    for (const unit of units) {
      for (const item of unitItems(unit)) {
        for (const candidate of [item.targetEs, ...(item.acceptedVariants ?? [])]) {
          expect(
            evaluateTypedAnswer(item, candidate).status,
            `${item.id}: ${candidate}`,
          ).toBe("correct");
        }
      }
    }
  });

  it("every dialogueExamples substring occurs in a dialogue line", () => {
    for (const unit of units) {
      for (const pattern of unit.patterns) {
        expect(pattern.dialogueExamples.length, pattern.id).toBeGreaterThan(0);
        for (const example of pattern.dialogueExamples) {
          expect(
            unit.dialogue.some((line) => line.es.includes(example)),
            `${pattern.id}: ${example}`,
          ).toBe(true);
        }
      }
    }
  });

  it("every reviewItemIds id exists in its unit", () => {
    for (const unit of units) {
      const ids = new Set(unitItems(unit).map((i) => i.id));
      expect(unit.reviewItemIds.length, unit.id).toBeGreaterThan(0);
      expect(new Set(unit.reviewItemIds).size).toBe(unit.reviewItemIds.length);
      for (const id of unit.reviewItemIds) expect(ids.has(id), `${unit.id}: ${id}`).toBe(true);
    }
  });

  it("no unit review target equals an existing item target or another unit review target", () => {
    const existing = new Set(stageItems.map((i) => normalize(i.targetEs)));
    const seen = new Set<string>();
    for (const item of unitReviewItems) {
      const target = normalize(item.targetEs);
      expect(existing.has(target), `${item.id} duplicates an existing item`).toBe(false);
      expect(seen.has(target), `${item.id} duplicates another unit review item`).toBe(false);
      seen.add(target);
    }
  });

  it("no unit review target is an accepted form (target or variant) of an existing stage item", () => {
    const existingForms = new Set(
      stageItems.flatMap((i) =>
        [i.targetEs, ...(i.acceptedVariants ?? [])].map(normalize),
      ),
    );
    for (const item of unitReviewItems) {
      expect(
        existingForms.has(normalize(item.targetEs)),
        `${item.id} asks for a sentence an existing stage item already accepts`,
      ).toBe(false);
      for (const other of unitReviewItems) {
        if (other.id === item.id) continue;
        const otherForms = [other.targetEs, ...(other.acceptedVariants ?? [])].map(normalize);
        expect(
          otherForms.includes(normalize(item.targetEs)),
          `${item.id} asks for a sentence unit review item ${other.id} already accepts`,
        ).toBe(false);
      }
    }
  });

  it("each unit has 2 comprehension questions with 3 options and a valid correctIndex", () => {
    for (const unit of units) {
      expect(unit.comprehension, unit.id).toHaveLength(2);
      for (const q of unit.comprehension) {
        expect(q.optionsDe).toHaveLength(3);
        expect(Number.isInteger(q.correctIndex)).toBe(true);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.optionsDe.length);
        expect(q.explanationDe.length).toBeGreaterThan(0);
      }
    }
  });

  it("each unit has 2-3 patterns with at least 3 drills each and at least 4 role-play turns", () => {
    for (const unit of units) {
      expect(unit.patterns.length, unit.id).toBeGreaterThanOrEqual(2);
      expect(unit.patterns.length, unit.id).toBeLessThanOrEqual(3);
      for (const p of unit.patterns) expect(p.drills.length, p.id).toBeGreaterThanOrEqual(3);
      expect(unit.rolePlay.turns.length, unit.id).toBeGreaterThanOrEqual(4);
    }
  });

  it("allItems ends with the unit review items in unit order", () => {
    expect(allItems.slice(-unitReviewItems.length)).toEqual([...unitReviewItems]);
  });
});
