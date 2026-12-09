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

describe("evaluateTypedAnswer rejection boundary", () => {
  it("keeps ñ visible: n for ñ is only accepted with a writing hint (INP-001)", () => {
    expect(
      evaluateTypedAnswer(makeItem("Tengo treinta años."), "Tengo treinta anos."),
    ).toEqual({
      status: "correct_with_writing_attention",
      submitted: "Tengo treinta anos.",
      canonicalAnswer: "Tengo treinta años.",
      matchedAnswer: "Tengo treinta años.",
      matchedCandidateIndex: 0,
      issues: ["diacritics"],
    });
  });

  it.each([
    ["¿Donde vivse?", "¿Dónde vives?"],
    ["¿Dónde vive?", "¿Dónde vives?"],
    ["¿Qué hora abre?", "¿A qué hora abre?"],
    ["Me gusta el café.", "No me gusta el café."],
    ["Vives ¿dónde?", "¿Dónde vives?"],
    ["No-funciona.", "No funciona."],
    ["D'onde vives?", "¿Dónde vives?"],
  ] as const)(
    "does not fuzzy-accept %s against %s",
    (submitted, target) => {
      expect(evaluateTypedAnswer(makeItem(target), submitted)).toMatchObject({
        status: "not_accepted",
        matchedAnswer: null,
        matchedCandidateIndex: null,
        issues: [],
      });
    },
  );

  it("returns not accepted for structurally blank input", () => {
    expect(evaluateTypedAnswer(makeItem("Hola."), "\u00a0\t\n")).toEqual({
      status: "not_accepted",
      submitted: "\u00a0\t\n",
      canonicalAnswer: "Hola.",
      matchedAnswer: null,
      matchedCandidateIndex: null,
      issues: [],
    });
  });

  it("does not mutate the item, variants, or submitted value", () => {
    const variants = ["¿Dónde vive usted?"];
    const item = makeItem("¿Dónde vives?", variants);
    const before = structuredClone(item);
    const submitted = "Donde vives";

    evaluateTypedAnswer(item, submitted);

    expect(item).toEqual(before);
    expect(variants).toEqual(["¿Dónde vive usted?"]);
    expect(submitted).toBe("Donde vives");
  });
});
