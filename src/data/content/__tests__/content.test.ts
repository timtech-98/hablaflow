import { describe, it, expect } from "vitest";
import { allItems } from "@/data/content";

const ORIGINAL_SEED_IDS = [
  "voc-001-01",
  "voc-001-02",
  "voc-001-03",
  "voc-001-04",
  "voc-001-05",
  "voc-001-06",
  "voc-001-07",
  "voc-001-08",
  "voc-001-09",
  "voc-001-10",
];

const NEW_IDS = ["es-011", "es-012", "es-013", "es-014", "es-015", "es-016"];

describe("content registry", () => {
  it("contains exactly 16 items", () => {
    expect(allItems).toHaveLength(16);
  });

  it("all IDs are unique", () => {
    const ids = allItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all 10 original IDs are present", () => {
    const ids = allItems.map((item) => item.id);
    for (const id of ORIGINAL_SEED_IDS) {
      expect(ids).toContain(id);
    }
  });

  it("all 6 new IDs are present", () => {
    const ids = allItems.map((item) => item.id);
    for (const id of NEW_IDS) {
      expect(ids).toContain(id);
    }
  });

  it("original 10 items appear in their original relative order", () => {
    const ids = allItems.map((item) => item.id);
    const originalPositions = ORIGINAL_SEED_IDS.map((id) => ids.indexOf(id));
    for (let i = 1; i < originalPositions.length; i++) {
      expect(originalPositions[i]).toBeGreaterThan(originalPositions[i - 1]);
    }
  });

  it("all items have cefrLevel A1", () => {
    for (const item of allItems) {
      expect(item.cefrLevel).toBe("A1");
    }
  });

  it("no ID is empty or contains whitespace", () => {
    for (const item of allItems) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(item.id).toBe(item.id.trim());
      expect(item.id).not.toMatch(/\s/);
    }
  });
});
