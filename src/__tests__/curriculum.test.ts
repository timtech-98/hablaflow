import { describe, it, expect } from "vitest";
import { stages } from "@/data/curriculum";
import { allItems, stageItems } from "@/data/content";
import { getEligibleItems, getCurriculumProgress } from "@/lib/review/progression";
import type { ReviewSchedule } from "@/lib/types";

// --- helpers ---

function makeSchedule(itemId: string): ReviewSchedule {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: 1_000_000,
    nextReview: 2_000_000,
    intervalDays: 1,
  };
}

function schedulesFor(ids: string[]): Record<string, ReviewSchedule> {
  const result: Record<string, ReviewSchedule> = {};
  for (const id of ids) {
    result[id] = makeSchedule(id);
  }
  return result;
}

// --- curriculum config validity ---

describe("curriculum config validity", () => {
  const allItemIds = new Set(stageItems.map((i) => i.id));
  const stageItemIds = stages.flatMap((s) => s.itemIds);

  it("every ID in stages exists in stage items", () => {
    for (const id of stageItemIds) {
      expect(allItemIds.has(id), `ID "${id}" not found in stageItems`).toBe(true);
    }
  });

  it("every ID in stageItems appears in exactly one stage", () => {
    const stageCoverage = new Map<string, number>();
    for (const id of stageItemIds) {
      stageCoverage.set(id, (stageCoverage.get(id) ?? 0) + 1);
    }
    for (const item of stageItems) {
      const count = stageCoverage.get(item.id) ?? 0;
      expect(count, `Item "${item.id}" appears ${count} time(s) in stages — expected exactly 1`).toBe(1);
    }
  });

  it("no duplicate IDs within or across stages", () => {
    const seen = new Set<string>();
    for (const id of stageItemIds) {
      expect(seen.has(id), `Duplicate ID "${id}" in stages`).toBe(false);
      seen.add(id);
    }
  });

  it("total item count across stages equals stageItems.length", () => {
    expect(stageItemIds.length).toBe(stageItems.length);
  });

  it("every stage has at least one item", () => {
    for (const stage of stages) {
      expect(stage.itemIds.length, `Stage "${stage.id}" has no items`).toBeGreaterThan(0);
    }
  });

  it("every stage has a non-empty name and description", () => {
    for (const stage of stages) {
      expect(stage.name.trim(), `Stage "${stage.id}" has empty name`).not.toBe("");
      expect(stage.description.trim(), `Stage "${stage.id}" has empty description`).not.toBe("");
    }
  });
});

// --- getEligibleItems progression logic ---

describe("getEligibleItems", () => {
  const stage1Ids = stages[0].itemIds;
  const stage2Ids = stages[1].itemIds;
  const stage3Ids = stages[2].itemIds;

  it("fresh learner (empty schedules): only Stage 1 items returned", () => {
    const result = getEligibleItems(stageItems, stages, {});
    const resultIds = new Set(result.map((i) => i.id));

    // All Stage 1 items present
    for (const id of stage1Ids) {
      expect(resultIds.has(id), `Stage 1 item "${id}" missing`).toBe(true);
    }
    // No Stage 2 items
    for (const id of stage2Ids) {
      expect(resultIds.has(id), `Stage 2 item "${id}" should not be present`).toBe(false);
    }
    // No Stage 3 items
    for (const id of stage3Ids) {
      expect(resultIds.has(id), `Stage 3 item "${id}" should not be present`).toBe(false);
    }
  });

  it("all Stage 1 seen: Stage 1 + Stage 2 items returned, Stage 3 excluded", () => {
    const schedules = schedulesFor(stage1Ids);
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));

    // Stage 1 items present (they have schedules)
    for (const id of stage1Ids) {
      expect(resultIds.has(id)).toBe(true);
    }
    // Stage 2 items present (eligible as unseen)
    for (const id of stage2Ids) {
      expect(resultIds.has(id)).toBe(true);
    }
    // Stage 3 items absent
    for (const id of stage3Ids) {
      expect(resultIds.has(id)).toBe(false);
    }
  });

  it("all stages seen: all items returned", () => {
    const allIds = stages.flatMap((s) => s.itemIds);
    const schedules = schedulesFor(allIds);
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));

    for (const id of allIds) {
      expect(resultIds.has(id)).toBe(true);
    }
    expect(result.length).toBe(stageItems.length);
  });

  it("due item from Stage 1 included when only Stage 1 eligible", () => {
    // Stage 1 first item has a schedule → always included regardless
    const schedules = schedulesFor([stage1Ids[0]]);
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));
    expect(resultIds.has(stage1Ids[0])).toBe(true);
  });

  it("due item from Stage 2 included even when Stage 2 not eligible for new items", () => {
    // Stage 2 item has a schedule but Stage 1 is not fully seen
    // → due item is still in results (schedule exists)
    const schedules = schedulesFor([stage2Ids[0]]);
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));
    expect(resultIds.has(stage2Ids[0])).toBe(true);
    // But OTHER Stage 2 items (unseen) should NOT be present
    for (const id of stage2Ids.slice(1)) {
      expect(resultIds.has(id), `Unseen Stage 2 item "${id}" should not be eligible`).toBe(false);
    }
  });

  it("future item from any stage included (schedule exists)", () => {
    // Stage 3 item has a schedule (future) → always included
    const schedules = schedulesFor([stage3Ids[0]]);
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));
    expect(resultIds.has(stage3Ids[0])).toBe(true);
  });

  it("unseen ordering follows stage itemIds order", () => {
    // Fresh learner — unseen eligible items should appear in Stage 1 itemIds order
    const result = getEligibleItems(stageItems, stages, {});
    const unseenIds = result.map((i) => i.id);
    // They are appended after scheduled items; with empty schedules, all are unseen
    expect(unseenIds).toEqual(stage1Ids);
  });

  it("partially seen Stage 1: unseen Stage 1 returned, Stage 2 excluded", () => {
    // Only first 3 Stage 1 items seen
    const schedules = schedulesFor(stage1Ids.slice(0, 3));
    const result = getEligibleItems(stageItems, stages, schedules);
    const resultIds = new Set(result.map((i) => i.id));

    // Seen Stage 1 items present (have schedules)
    for (const id of stage1Ids.slice(0, 3)) {
      expect(resultIds.has(id)).toBe(true);
    }
    // Unseen Stage 1 items present (eligible as unseen)
    for (const id of stage1Ids.slice(3)) {
      expect(resultIds.has(id)).toBe(true);
    }
    // Stage 2 items absent
    for (const id of stage2Ids) {
      expect(resultIds.has(id)).toBe(false);
    }
  });
});

// --- getCurriculumProgress ---

describe("getCurriculumProgress", () => {
  const stage1Ids = stages[0].itemIds;
  const stage2Ids = stages[1].itemIds;

  it("fresh learner: Stage 1 is current (seen=0), others locked", () => {
    const progress = getCurriculumProgress(stages, {});
    expect(progress[0].status).toBe("current");
    expect(progress[0].seen).toBe(0);
    expect(progress[0].total).toBe(stage1Ids.length);
    expect(progress[1].status).toBe("locked");
    expect(progress[2].status).toBe("locked");
  });

  it("3 of 6 Stage 1 items seen: Stage 1 is current (seen=3), others locked", () => {
    const schedules = schedulesFor(stage1Ids.slice(0, 3));
    const progress = getCurriculumProgress(stages, schedules);
    expect(progress[0].status).toBe("current");
    expect(progress[0].seen).toBe(3);
    expect(progress[1].status).toBe("locked");
    expect(progress[2].status).toBe("locked");
  });

  it("all Stage 1 seen: Stage 1 completed, Stage 2 current, Stage 3 locked", () => {
    const schedules = schedulesFor(stage1Ids);
    const progress = getCurriculumProgress(stages, schedules);
    expect(progress[0].status).toBe("completed");
    expect(progress[0].seen).toBe(stage1Ids.length);
    expect(progress[1].status).toBe("current");
    expect(progress[1].seen).toBe(0);
    expect(progress[2].status).toBe("locked");
  });

  it("all seen: all completed", () => {
    const allIds = stages.flatMap((s) => s.itemIds);
    const schedules = schedulesFor(allIds);
    const progress = getCurriculumProgress(stages, schedules);
    for (const p of progress) {
      expect(p.status).toBe("completed");
      expect(p.seen).toBe(p.total);
    }
  });

  it("at most one stage has status current at any time", () => {
    const schedules = schedulesFor(stage1Ids.slice(0, 2));
    const progress = getCurriculumProgress(stages, schedules);
    const currentCount = progress.filter((p) => p.status === "current").length;
    expect(currentCount).toBeLessThanOrEqual(1);
  });

  it("all Stage 1+2 seen, Stage 3 partially seen: Stage 3 is current", () => {
    const stage3Ids = stages[2].itemIds;
    const schedules = schedulesFor([...stage1Ids, ...stage2Ids, stage3Ids[0]]);
    const progress = getCurriculumProgress(stages, schedules);
    expect(progress[0].status).toBe("completed");
    expect(progress[1].status).toBe("completed");
    expect(progress[2].status).toBe("current");
    expect(progress[2].seen).toBe(1);
  });
});

describe("unit review items and stage progression (UNIT-001)", () => {
  it("unscheduled unit items are never introduced by the stage queue", () => {
    const stageIds = new Set(stageItems.map((i) => i.id));
    const none = getEligibleItems(allItems, stages, {});
    expect(none.every((i) => stageIds.has(i.id))).toBe(true);

    const everyStageSeen = schedulesFor(stages.flatMap((s) => s.itemIds));
    const all = getEligibleItems(allItems, stages, everyStageSeen);
    expect(all.every((i) => stageIds.has(i.id))).toBe(true);
    expect(all).toHaveLength(stageItems.length);
  });

  it("a scheduled unit item is included regardless of stage", () => {
    const unitItem = allItems[stageItems.length];
    const result = getEligibleItems(allItems, stages, schedulesFor([unitItem.id]));
    expect(result.map((i) => i.id)).toContain(unitItem.id);
  });
});
