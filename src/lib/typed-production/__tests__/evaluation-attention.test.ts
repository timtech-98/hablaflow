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

  it.each([
    ["Dónde vives?", "¿Dónde vives?"],
    ["¿Dónde vives", "¿Dónde vives?"],
    ["¡Hasta luego!", "Hasta luego"],
    ["Hola amigo", "Hola, amigo."],
  ] as const)(
    "reports only sentence punctuation for %s against %s",
    (submitted, target) => {
      expect(evaluateTypedAnswer(makeItem(target), submitted)).toMatchObject({
        status: "correct_with_writing_attention",
        matchedAnswer: target,
        issues: ["sentence_punctuation"],
      });
    },
  );

  it.each(["¿", "?", "¡", "!", ".", ",", ";", ":", "…"])(
    "folds the allowed sentence punctuation character %s only with attention",
    (punctuation) => {
      expect(
        evaluateTypedAnswer(makeItem(`Hola${punctuation}`), "Hola"),
      ).toMatchObject({
        status: "correct_with_writing_attention",
        issues: ["sentence_punctuation"],
      });
    },
  );

  it("reports combined issues in the fixed order", () => {
    expect(
      evaluateTypedAnswer(makeItem("¿A qué hora abre?"), "A que hora abre"),
    ).toMatchObject({
      status: "correct_with_writing_attention",
      issues: ["diacritics", "sentence_punctuation"],
    });
  });

  it("chooses the folded candidate with the fewest issue categories", () => {
    const item = makeItem("¿Dónde vive?", ["Donde vive?"]);

    expect(evaluateTypedAnswer(item, "Donde vive")).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: "Donde vive?",
      matchedCandidateIndex: 1,
      issues: ["sentence_punctuation"],
    });
  });

  it("uses declared order to break a folded-match tie", () => {
    const item = makeItem("¿Dónde vive?", ["¡Dónde vive!"]);

    expect(evaluateTypedAnswer(item, "Donde vive")).toMatchObject({
      status: "correct_with_writing_attention",
      matchedAnswer: "¿Dónde vive?",
      matchedCandidateIndex: 0,
      issues: ["diacritics", "sentence_punctuation"],
    });
  });
});
