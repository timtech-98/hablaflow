import { describe, expect, it } from "vitest";
import type { ReviewItem } from "@/lib/types";
import { evaluateTypedAnswer } from "../evaluation";

function makeItem(
  targetEs: string,
  acceptedVariants?: string[],
): ReviewItem {
  return {
    id: "test-item",
    promptDe: "Test prompt",
    targetEs,
    acceptedVariants,
    cefrLevel: "A1",
    tags: ["test"],
  };
}

describe("evaluateTypedAnswer writing attention", () => {
  it.each([
    ["arbol", "árbol"],
    ["cafe", "café"],
    ["si", "sí"],
    ["donde", "dónde"],
    ["tu", "tú"],
    ["pinguino", "pingüino"],
  ] as const)("reports only diacritics for %s", (submitted, target) => {
    expect(evaluateTypedAnswer(makeItem(target), submitted)).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: target,
      matchedCandidateIndex: 0,
      issues: ["diacritics"],
    });
  });

  it("classifies misplaced vowel marks as diacritic attention", () => {
    expect(
      evaluateTypedAnswer(makeItem("¿Dónde vives?"), "¿Dondé vives?"),
    ).toMatchObject({
      status: "correct_with_writing_attention",
      issues: ["diacritics"],
    });
  });

  it("treats n for ñ like a missing accent (INP-001)", () => {
    expect(evaluateTypedAnswer(makeItem("Soy de España."), "Soy de Espana")).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: "Soy de España.",
      issues: ["diacritics"],
    });
  });

  it.each([
    ["Dónde vives?", "¿Dónde vives?"],
    ["¿Dónde vives", "¿Dónde vives?"],
    ["¡Hasta luego!", "Hasta luego"],
    ["Hola amigo", "Hola, amigo."],
  ] as const)(
    "does not grade sentence punctuation: %s against %s is correct (INP-001)",
    (submitted, target) => {
      expect(evaluateTypedAnswer(makeItem(target), submitted)).toMatchObject({
        status: "correct",
        matchedAnswer: target,
        issues: [],
      });
    },
  );

  it.each(["¿", "?", "¡", "!", ".", ",", ";", ":", "…"])(
    "ignores the sentence punctuation character %s",
    (punctuation) => {
      expect(
        evaluateTypedAnswer(makeItem(`Hola${punctuation}`), "Hola"),
      ).toMatchObject({ status: "correct", issues: [] });
    },
  );

  it("reports only diacritics when accents and punctuation are missing", () => {
    expect(
      evaluateTypedAnswer(makeItem("¿A qué hora abre?"), "A que hora abre"),
    ).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: "¿A qué hora abre?",
      issues: ["diacritics"],
    });
  });

  it("prefers a candidate that matches without folding", () => {
    const item = makeItem("¿Dónde vive?", ["Donde vive?"]);

    expect(evaluateTypedAnswer(item, "Donde vive")).toMatchObject({
      status: "correct",
      matchedAnswer: "Donde vive?",
      matchedCandidateIndex: 1,
      issues: [],
    });
  });

  it("uses declared order to break a folded-match tie", () => {
    const item = makeItem("¿Dónde vive?", ["¡Dónde vive!"]);

    expect(evaluateTypedAnswer(item, "Donde vive")).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: "¿Dónde vive?",
      matchedCandidateIndex: 0,
      issues: ["diacritics"],
    });
  });
});
