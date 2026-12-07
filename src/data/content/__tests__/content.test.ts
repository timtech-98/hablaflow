import { describe, it, expect } from "vitest";
import { allItems, stageItems } from "@/data/content";
import { unitReviewItems } from "@/data/units";
import { stages } from "@/data/curriculum";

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

const TYPED_VARIANT_SETS: Record<string, string[]> = {
  "voc-001-01": [
    "No he entendido. ¿Puede repetir?",
    "No entiendo. ¿Puedes repetir, por favor?",
  ],
  "voc-001-08": [
    "Más despacio, por favor.",
    "¿Puedes hablar más despacio, por favor?",
  ],
  "voc-001-10": [
    "Necesito ayuda, por favor.",
    "¿Me puedes ayudar, por favor?",
  ],
  "es-054": [
    "¿Dónde vive usted?",
    "¿Dónde vive?",
  ],
  "es-055": [
    "¿A qué se dedica?",
    "¿En qué trabajas?",
    "¿En qué trabaja?",
  ],
};

describe("content registry", () => {
  it("contains exactly 60 stage items", () => {
    expect(stageItems).toHaveLength(60);
  });

  it("allItems = 60 stage items followed by the unit review items (UNIT-001)", () => {
    expect(unitReviewItems.length).toBeGreaterThan(0);
    expect(allItems).toHaveLength(stageItems.length + unitReviewItems.length);
    expect(allItems.slice(0, stageItems.length)).toEqual(stageItems);
    expect(allItems.slice(stageItems.length)).toEqual([...unitReviewItems]);
  });

  it("allItems ids are unique", () => {
    const ids = allItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("no unit review item is part of a curriculum stage", () => {
    const stageIds = new Set(stages.flatMap((stage) => stage.itemIds));
    for (const item of unitReviewItems) {
      expect(stageIds.has(item.id), item.id).toBe(false);
    }
  });

  it("all IDs are unique", () => {
    const ids = stageItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all 10 original IDs are present", () => {
    const ids = stageItems.map((item) => item.id);
    for (const id of ORIGINAL_SEED_IDS) {
      expect(ids).toContain(id);
    }
  });

  it("all 6 new IDs are present", () => {
    const ids = stageItems.map((item) => item.id);
    for (const id of NEW_IDS) {
      expect(ids).toContain(id);
    }
  });

  it("original 10 items appear in their original relative order", () => {
    const ids = stageItems.map((item) => item.id);
    const originalPositions = ORIGINAL_SEED_IDS.map((id) => ids.indexOf(id));
    for (let i = 1; i < originalPositions.length; i++) {
      expect(originalPositions[i]).toBeGreaterThan(originalPositions[i - 1]);
    }
  });

  it("all items have cefrLevel A1", () => {
    for (const item of stageItems) {
      expect(item.cefrLevel).toBe("A1");
    }
  });

  it("no ID is empty or contains whitespace", () => {
    for (const item of stageItems) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(item.id).toBe(item.id.trim());
      expect(item.id).not.toMatch(/\s/);
    }
  });

  it("all new IDs (es-017 through es-060) match es-{nnn} pattern", () => {
    const esPattern = /^es-\d{3}$/;
    const newEsIds = stageItems
      .map((item) => item.id)
      .filter((id) => id.startsWith("es-"));
    for (const id of newEsIds) {
      expect(id).toMatch(esPattern);
    }
  });

  it("every item has non-empty promptDe, targetEs, and tags", () => {
    for (const item of stageItems) {
      expect(item.promptDe.trim().length).toBeGreaterThan(0);
      expect(item.targetEs.trim().length).toBeGreaterThan(0);
      expect(item.tags.length).toBeGreaterThan(0);
    }
  });

  it("has exactly 172 non-empty declared candidate forms", () => {
    const candidates = stageItems.flatMap((item) => [
      item.targetEs,
      ...(item.acceptedVariants ?? []),
    ]);

    expect(candidates).toHaveLength(172);
    expect(candidates.every((candidate) => candidate.trim().length > 0)).toBe(true);
  });

  it("contains exactly the accepted variant sets for the five VOC-008 additions", () => {
    for (const [id, expectedVariants] of Object.entries(TYPED_VARIANT_SETS)) {
      const item = stageItems.find((candidate) => candidate.id === id);
      expect(item?.acceptedVariants, id).toEqual(expectedVariants);
    }
  });

  it("explains the target phrase for voc-001-10 without unrelated vocabulary", () => {
    const item = stageItems.find(({ id }) => id === "voc-001-10");

    expect(item?.targetEs).toBe("¿Me puede ayudar, por favor?");
    expect(item?.explanation).toBe(
      "'Ayudar' = helfen. '¿Me puede ...?' = höfliche Form von 'Können Sie mir ...?'. 'Por favor' = bitte.",
    );
    expect(item?.explanation?.toLowerCase()).not.toContain("necesitar");
  });
});

describe("curriculum structural validation", () => {
  it("has exactly 10 stages", () => {
    expect(stages).toHaveLength(10);
  });

  it("stage IDs are stage-1 through stage-10 in order", () => {
    for (let i = 0; i < stages.length; i++) {
      expect(stages[i].id).toBe(`stage-${i + 1}`);
    }
  });

  it("every item in stageItems belongs to exactly one stage", () => {
    const allItemIds = stageItems.map((item) => item.id);
    const stageItemIds = stages.flatMap((stage) => stage.itemIds);
    for (const id of allItemIds) {
      const count = stageItemIds.filter((sid) => sid === id).length;
      expect(count).toBe(1);
    }
  });

  it("every ID in every stage exists in stageItems", () => {
    const allItemIds = new Set(stageItems.map((item) => item.id));
    for (const stage of stages) {
      for (const id of stage.itemIds) {
        expect(allItemIds.has(id)).toBe(true);
      }
    }
  });

  it("no item ID appears in more than one stage (no cross-stage duplicates)", () => {
    const seen = new Map<string, string>();
    for (const stage of stages) {
      for (const id of stage.itemIds) {
        if (seen.has(id)) {
          throw new Error(
            `ID "${id}" appears in both "${seen.get(id)}" and "${stage.id}"`
          );
        }
        seen.set(id, stage.id);
      }
    }
  });

  it("no orphan items (every item in stageItems appears in some stage)", () => {
    const stageItemIds = new Set(stages.flatMap((stage) => stage.itemIds));
    for (const item of stageItems) {
      expect(stageItemIds.has(item.id)).toBe(true);
    }
  });

  it("total item IDs across all stages equals 60", () => {
    const total = stages.reduce((sum, stage) => sum + stage.itemIds.length, 0);
    expect(total).toBe(60);
  });
});
