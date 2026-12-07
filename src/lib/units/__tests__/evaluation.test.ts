import { describe, it, expect } from "vitest";
import type { ReviewItem } from "@/lib/types";
import { evaluateSpoken, resolveAttempt, isFirstTryCorrect } from "../evaluation";

const item: ReviewItem = {
  id: "t",
  promptDe: "Frage nach dem Namen",
  targetEs: "¿Cómo te llamas?",
  acceptedVariants: ["¿Cómo se llama?"],
  cefrLevel: "A1",
  tags: [],
};

describe("evaluateSpoken", () => {
  it("empty alternatives → not accepted", () => {
    expect(evaluateSpoken(item, [])).toEqual({
      status: "not_accepted",
      transcript: "",
      matchedAnswer: null,
    });
  });

  it("exact match is correct", () => {
    expect(evaluateSpoken(item, ["¿Cómo te llamas?"])).toMatchObject({
      status: "correct",
      matchedAnswer: "¿Cómo te llamas?",
    });
  });

  it("writing attention (no accents, no punctuation) counts as correct", () => {
    const result = evaluateSpoken(item, ["como te llamas"]);
    expect(result.status).toBe("correct");
    expect(result.transcript).toBe("como te llamas");
    expect(result.matchedAnswer).toBe("¿Cómo te llamas?");
  });

  it("best alternative wins regardless of position", () => {
    const result = evaluateSpoken(item, ["como te llamo", "cómo se llama", "como te llamas"]);
    expect(result.status).toBe("correct");
    expect(result.transcript).toBe("cómo se llama");
  });

  it("prefers an exact alternative over a writing-attention one", () => {
    const result = evaluateSpoken(item, ["como te llamas", "¿Cómo te llamas?"]);
    expect(result.transcript).toBe("¿Cómo te llamas?");
  });

  it("nothing matching → not accepted, first alternative as transcript", () => {
    expect(evaluateSpoken(item, ["hola", "adiós"])).toEqual({
      status: "not_accepted",
      transcript: "hola",
      matchedAnswer: null,
    });
  });
});

describe("attempt helpers", () => {
  it("accepted always accepted", () => {
    expect(resolveAttempt(true, 1)).toBe("accepted");
    expect(resolveAttempt(true, 2)).toBe("accepted");
  });
  it("first miss retries, second miss reveals", () => {
    expect(resolveAttempt(false, 1)).toBe("retry");
    expect(resolveAttempt(false, 2)).toBe("reveal");
  });
  it("first-try counting", () => {
    expect(isFirstTryCorrect(true, 1)).toBe(true);
    expect(isFirstTryCorrect(true, 2)).toBe(false);
    expect(isFirstTryCorrect(false, 1)).toBe(false);
  });
});
