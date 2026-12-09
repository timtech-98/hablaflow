import { describe, it, expect } from "vitest";
import { units, unitItems, unitPracticeItems, unitReviewItems } from "./index";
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

const regular = units.filter((u) => u.kind !== "repaso");

const PERSON_INDEX: Record<string, number> = { ich: 0, du: 1, "er/sie": 2, Sie: 2, wir: 3, ihr: 4, "sie (Mehrzahl)": 5 };
const ENDINGS: Record<string, string[]> = {
  ar: ["o", "as", "a", "amos", "áis", "an"],
  er: ["o", "es", "e", "emos", "éis", "en"],
  ir: ["o", "es", "e", "imos", "ís", "en"],
};

/** Regular present-tense form, e.g. ("vivir", "wir") → "vivimos". */
function regularForm(verb: string, person: string): string {
  return verb.slice(0, -2) + ENDINGS[verb.slice(-2)][PERSON_INDEX[person]];
}
const repasos = units.filter((u) => u.kind === "repaso");

describe("unit content integrity", () => {
  it("has unique unit ids", () => {
    expect(new Set(units.map((u) => u.id)).size).toBe(units.length);
    expect(regular.length).toBeGreaterThanOrEqual(18);
  });

  it("puts a repaso right after the three units it recycles, with frames from them (REP-001)", () => {
    expect(repasos.length).toBeGreaterThanOrEqual(6);
    for (const repaso of repasos) {
      const index = units.indexOf(repaso);
      expect(units.slice(index - 3, index).map((u) => u.id), repaso.id).toEqual(repaso.recycles);
      expect(repaso.vocabulary).toEqual([]);
      expect(repaso.forms).toBeUndefined();
      const sources = units.filter((u) => repaso.recycles!.includes(u.id));
      for (const pattern of repaso.patterns) {
        const source = sources.find((u) => u.id === pattern.sourceUnitId);
        expect(source, pattern.id).toBeDefined();
        expect(source!.patterns.map((p) => p.frame), pattern.id).toContain(pattern.frame);
        expect(source!.cefrLevel).toBe(repaso.cefrLevel);
      }
    }
  });

  it("follows the recommended order (ORD-001)", () => {
    expect(regular.slice(0, 8).map((u) => u.id)).toEqual([
      "u01", "u07", "u02", "u25", "u03", "u04", "u08", "u05",
    ]);
  });

  it("ends with the A2 grammar core and its two repasos (CONT-003)", () => {
    expect(units.slice(-8).map((u) => u.id)).toEqual(["u19", "u20", "u21", "r07", "u22", "u23", "u24", "r08"]);
    expect(regular).toHaveLength(25);
    expect(repasos).toHaveLength(8);
  });

  it("orders A1 before A2 and gives every item its unit's level", () => {
    const levels = units.map((u) => u.cefrLevel);
    const firstA2 = levels.indexOf("A2");
    expect(levels.slice(0, firstA2).every((level) => level === "A1")).toBe(true);
    expect(levels.slice(firstA2).every((level) => level === "A2")).toBe(true);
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
    // Normalize once: the pairwise check grows quadratically with the units.
    const formsById = new Map(
      unitReviewItems.map((item) => [item.id, new Set([item.targetEs, ...(item.acceptedVariants ?? [])].map(normalize))]),
    );
    const clashes: string[] = [];
    for (const item of unitReviewItems) {
      const target = normalize(item.targetEs);
      if (existingForms.has(target)) clashes.push(`${item.id} ~ an existing stage item`);
      for (const [otherId, otherForms] of formsById) {
        if (otherId !== item.id && otherForms.has(target)) clashes.push(`${item.id} ~ unit review item ${otherId}`);
      }
    }
    expect(clashes).toEqual([]);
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

  it("allItems ends with every unit item: review items, then the others (ADR-011)", () => {
    const tail = allItems.slice(stageItems.length);
    expect(tail).toEqual([...unitReviewItems, ...unitPracticeItems]);
    const every = units.flatMap((unit) => [
      ...unitItems(unit).map((item) => item.id),
      ...unit.vocabulary.map((item) => item.id),
    ]);
    expect(new Set(tail.map((item) => item.id))).toEqual(new Set(every));
    expect(tail).toHaveLength(every.length);
  });

  it("every unit has a free-speaking task with a 3-6 sentence model (SPK-003)", () => {
    for (const unit of units) {
      const task = unit.freeSpeaking;
      expect(task.promptDe.trim().length, unit.id).toBeGreaterThan(20);
      const sentences = task.modelEs.split(/(?<=[.!?])\s+/).filter((s) => s.trim() !== "");
      expect(sentences.length, `${unit.id}: ${task.modelEs}`).toBeGreaterThanOrEqual(3);
      expect(sentences.length, `${unit.id}: ${task.modelEs}`).toBeLessThanOrEqual(6);
      expect(task.modelDe.trim().length, unit.id).toBeGreaterThan(20);
    }
  });

  it("every unit has 10 vocabulary items from its own text (VOC-009)", () => {
    const article = /^(el|la|los|las|un|una) /;
    const ids = new Set<string>();
    for (const unit of regular) {
      expect(unit.vocabulary, unit.id).toHaveLength(10);
      const text = normalize(
        [
          ...unit.dialogue.map((line) => line.es),
          ...unitItems(unit).map((item) => item.targetEs),
          ...unit.rolePlay.turns.map((turn) => turn.partnerEs),
          unit.freeSpeaking.modelEs,
        ].join(" "),
      );
      unit.vocabulary.forEach((word, index) => {
        expect(word.id).toBe(`${unit.id}-w${String(index + 1).padStart(2, "0")}`);
        expect(ids.has(word.id)).toBe(false);
        ids.add(word.id);
        expect(word.cefrLevel).toBe(unit.cefrLevel);
        expect(word.tags).toEqual(["unit", unit.id, "word"]);
        const core = normalize(word.targetEs).replace(article, "");
        expect(text.includes(core), `${word.id}: „${core}“ not in ${unit.id}`).toBe(true);
        for (const candidate of [word.targetEs, ...(word.acceptedVariants ?? [])]) {
          expect(evaluateTypedAnswer(word, candidate).status, `${word.id}: ${candidate}`).toBe("correct");
        }
      });
    }
  });

  it("every unit has a verb in six forms with gap drills over wir/ihr/sie (FORM-001, VAR-003)", () => {
    const seen = new Set<string>();
    for (const unit of regular) {
      const forms = unit.forms;
      expect(forms, unit.id).toBeDefined();
      if (!forms) continue;
      const key = `${forms.verb} ${forms.tenseDe}`;
      expect(seen.has(key), `${unit.id}: ${key} already trained`).toBe(false);
      seen.add(key);
      expect(forms.forms).toHaveLength(6);
      for (const form of forms.forms) expect(form.trim().length).toBeGreaterThan(0);
      const tables = new Map([[forms.verb, forms.forms], ...(forms.paradigms ?? []).map((p) => [p.verb, p.forms] as const)]);
      for (const paradigm of forms.paradigms ?? []) {
        expect(paradigm.forms, paradigm.verb).toHaveLength(6);
        expect(paradigm.verb, `${unit.id}: paradigm repeats the unit verb`).not.toBe(forms.verb);
      }
      if (unit.drillsPerRun) expect(forms.drills.length, unit.id).toBeGreaterThan(unit.drillsPerRun.forms);
      else expect(forms.drills).toHaveLength(4);
      const persons = forms.drills.map((drill) => drill.promptDe.split(" – ")[1].split(":")[0]);
      for (const person of ["wir", "ihr", "sie (Mehrzahl)"]) expect(persons, unit.id).toContain(person);
      forms.drills.forEach((drill, index) => {
        expect(drill.id).toBe(`${unit.id}-f-d${index + 1}`);
        const verb = drill.tags.find((tag) => tag.startsWith("verb:"))!.slice(5);
        const person = drill.tags.find((tag) => tag.startsWith("person:"))!.slice(7);
        expect(drill.promptDe).toContain(verb);
        expect(drill.promptDe).toContain("___");
        const target = normalize(drill.targetEs);
        // Verbs in the table: the table form for the person; other verbs must be regular.
        const table = tables.get(verb);
        const expected = table
          ? [normalize(table[PERSON_INDEX[person]])]
          : [normalize(regularForm(verb, person))];
        expect(
          expected.some((form) => target.includes(form)),
          `${drill.id}: ${drill.targetEs}`,
        ).toBe(true);
      });
    }
  });

  it("every regular unit has drill pools and a verb table with further verbs (VAR-003 rollout)", () => {
    for (const unit of regular) {
      expect(unit.drillsPerRun, unit.id).toEqual({ pattern: 3, forms: 4 });
      for (const pattern of unit.patterns) {
        // A second run can ask at least two new drills per pattern.
        expect(pattern.drills.length, pattern.id).toBeGreaterThanOrEqual(8);
      }
      expect(unit.forms!.drills.length, unit.id).toBeGreaterThanOrEqual(12);
      expect(unit.forms!.paradigms?.length ?? 0, unit.id).toBeGreaterThanOrEqual(1);
      const verbs = new Set(unit.forms!.drills.map((drill) => drill.tags.find((tag) => tag.startsWith("verb:"))));
      // u19 deliberately contrasts only ser and estar.
      expect(verbs.size, `${unit.id}: form drills use several verbs`).toBeGreaterThanOrEqual(2);
    }
  });

});
