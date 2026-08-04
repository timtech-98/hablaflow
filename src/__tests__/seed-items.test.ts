import { describe, it, expect } from "vitest";
import { seedItems } from "@/data/seed-items";

describe("seed items", () => {
  it("contains exactly 10 items", () => {
    expect(seedItems).toHaveLength(10);
  });

  it("has unique IDs", () => {
    const ids = seedItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all items are CEFR A1", () => {
    for (const item of seedItems) {
      expect(item.cefrLevel).toBe("A1");
    }
  });

  it("every item has a non-empty Spanish production target", () => {
    for (const item of seedItems) {
      expect(item.targetEs.trim().length).toBeGreaterThan(0);
    }
  });

  it("every item has a non-empty German prompt", () => {
    for (const item of seedItems) {
      expect(item.promptDe.trim().length).toBeGreaterThan(0);
    }
  });

  it("every item has at least one tag", () => {
    for (const item of seedItems) {
      expect(item.tags.length).toBeGreaterThan(0);
    }
  });

  it("German prompts do not contain the target Spanish answer", () => {
    for (const item of seedItems) {
      // The prompt should not reveal the exact target answer.
      // We check that the full targetEs string is not a substring of promptDe.
      expect(item.promptDe).not.toContain(item.targetEs);
    }
  });
});
