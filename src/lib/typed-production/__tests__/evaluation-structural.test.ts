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

describe("evaluateTypedAnswer structural matching", () => {
  it("accepts the canonical answer and preserves the submitted string", () => {
    const submitted = "¿Dónde vives?";

    expect(evaluateTypedAnswer(makeItem("¿Dónde vives?"), submitted)).toEqual({
      status: "correct",
      submitted,
      canonicalAnswer: "¿Dónde vives?",
      matchedAnswer: "¿Dónde vives?",
      matchedCandidateIndex: 0,
      issues: [],
    });
  });

  it("accepts a declared variant with its declared candidate index", () => {
    const item = makeItem("¿Dónde vives?", [
      "¿Dónde vive usted?",
      "¿Dónde vive?",
    ]);

    expect(evaluateTypedAnswer(item, "¿Dónde vive?")).toEqual({
      status: "correct",
      submitted: "¿Dónde vive?",
      canonicalAnswer: "¿Dónde vives?",
      matchedAnswer: "¿Dónde vive?",
      matchedCandidateIndex: 2,
      issues: [],
    });
  });

  it("silently accepts casing and leading, trailing, and Unicode whitespace", () => {
    const submitted = "\u00a0¿DÓNDE\u2003\tVIVES?\n";

    expect(evaluateTypedAnswer(makeItem("¿Dónde vives?"), submitted)).toMatchObject({
      status: "correct",
      submitted,
      matchedCandidateIndex: 0,
      issues: [],
    });
  });

  it("accepts NFC-equivalent decomposed Unicode as structurally correct", () => {
    const submitted = "¿Do\u0301nde vives?";

    expect(evaluateTypedAnswer(makeItem("¿Dónde vives?"), submitted)).toMatchObject({
      status: "correct",
      matchedAnswer: "¿Dónde vives?",
      issues: [],
    });
  });

  it("accepts every declared candidate for every eligible item", async () => {
    const { allItems } = await import("@/data/content");
    const { TYPED_PRODUCTION_EXCLUDED_IDS } = await import("../session");
    const excluded = new Set<string>(TYPED_PRODUCTION_EXCLUDED_IDS);
    const eligible = allItems.filter((item) => !excluded.has(item.id));

    expect(eligible).toHaveLength(allItems.length - excluded.size);

    for (const item of eligible) {
      const candidates = [item.targetEs, ...(item.acceptedVariants ?? [])];
      candidates.forEach((candidate, index) => {
        expect(
          evaluateTypedAnswer(item, candidate),
          `${item.id} candidate ${index} should be accepted exactly`,
        ).toMatchObject({
          status: "correct",
          matchedAnswer: candidate,
          matchedCandidateIndex: index,
          issues: [],
        });
      });
    }
  });
});
