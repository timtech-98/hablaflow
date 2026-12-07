import { describe, expect, it } from "vitest";
import { allItems, stageItems } from "@/data/content";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";
import {
  getTypedProductionPool,
  TYPED_PRODUCTION_EXCLUDED_IDS,
} from "../session";

const NOW = 1_000_000;

function makeItem(id: string): ReviewItem {
  return {
    id,
    promptDe: `Prompt ${id}`,
    targetEs: `Target ${id}`,
    cefrLevel: "A1",
    tags: ["test"],
  };
}

function makeSchedule(itemId: string, nextReview: number): ReviewSchedule {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: nextReview - 86_400_000,
    nextReview,
    intervalDays: 2,
  };
}

describe("Typed Production eligibility", () => {
  it("locks the exact two open-template exclusions", () => {
    expect(TYPED_PRODUCTION_EXCLUDED_IDS).toEqual([
      "voc-001-06",
      "es-038",
    ]);
  });

  it("includes introduced items only, excludes locked IDs, and preserves order", () => {
    const items = [
      makeItem("due"),
      makeItem("voc-001-06"),
      makeItem("unseen"),
      makeItem("future"),
      makeItem("es-038"),
    ];
    const schedules = {
      due: makeSchedule("due", NOW - 100),
      "voc-001-06": makeSchedule("voc-001-06", NOW - 100),
      future: makeSchedule("future", NOW + 100),
      "es-038": makeSchedule("es-038", NOW - 100),
    };

    expect(getTypedProductionPool(items, schedules).map((item) => item.id)).toEqual([
      "due",
      "future",
    ]);
  });

  it("returns exactly 58 suitable items for the fully introduced stage corpus", () => {
    const schedules = Object.fromEntries(
      stageItems.map((item) => [
        item.id,
        makeSchedule(item.id, NOW),
      ]),
    );

    const pool = getTypedProductionPool(stageItems, schedules);

    expect(stageItems).toHaveLength(60);
    expect(pool).toHaveLength(58);
    expect(pool.map((item) => item.id)).not.toContain("voc-001-06");
    expect(pool.map((item) => item.id)).not.toContain("es-038");
  });

  it("includes scheduled unit review items and never unscheduled ones", () => {
    const unitItem = allItems[stageItems.length];
    const unscheduled = getTypedProductionPool(allItems, {});
    expect(unscheduled).toHaveLength(0);

    const pool = getTypedProductionPool(allItems, {
      [unitItem.id]: makeSchedule(unitItem.id, NOW),
    });
    expect(pool.map((item) => item.id)).toEqual([unitItem.id]);
  });

  it("does not mutate item or schedule inputs", () => {
    const items = [makeItem("a"), makeItem("b")];
    const schedules = {
      a: makeSchedule("a", NOW),
    };
    const itemsBefore = structuredClone(items);
    const schedulesBefore = structuredClone(schedules);

    getTypedProductionPool(items, schedules);

    expect(items).toEqual(itemsBefore);
    expect(schedules).toEqual(schedulesBefore);
  });
});
