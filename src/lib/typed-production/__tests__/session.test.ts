import { describe, expect, it } from "vitest";
import { buildReviewQueue, MAX_SESSION_SIZE } from "@/lib/review/queue";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";
import {
  buildTypedProductionSession,
  getTypedProductionPool,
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

describe("Typed Production session construction", () => {
  it("returns due items only from the introduced pool", () => {
    const items = [
      makeItem("unseen"),
      makeItem("future"),
      makeItem("due"),
      makeItem("voc-001-06"),
    ];
    const schedules = {
      future: makeSchedule("future", NOW + 1),
      due: makeSchedule("due", NOW),
      "voc-001-06": makeSchedule("voc-001-06", NOW - 1_000),
    };
    const pool = getTypedProductionPool(items, schedules);

    expect(
      buildTypedProductionSession(pool, schedules, NOW).map((item) => item.id),
    ).toEqual(["due"]);
  });

  it("uses the existing review-queue ordering and cap", () => {
    const items = Array.from({ length: 12 }, (_, index) =>
      makeItem(`item-${index}`),
    );
    const schedules = Object.fromEntries(
      items.map((item, index) => [
        item.id,
        makeSchedule(item.id, NOW - index * 100),
      ]),
    );
    const pool = getTypedProductionPool(items, schedules);

    const typedSession = buildTypedProductionSession(pool, schedules, NOW);

    expect(typedSession).toEqual(buildReviewQueue(pool, schedules, NOW));
    expect(typedSession).toHaveLength(MAX_SESSION_SIZE);
    expect(typedSession.map((item) => item.id)).toEqual([
      "item-11",
      "item-10",
      "item-9",
      "item-8",
      "item-7",
      "item-6",
      "item-5",
      "item-4",
      "item-3",
      "item-2",
    ]);
  });

  it("preserves content order when due timestamps tie", () => {
    const items = [makeItem("first"), makeItem("second"), makeItem("third")];
    const schedules = Object.fromEntries(
      items.map((item) => [item.id, makeSchedule(item.id, NOW - 100)]),
    );
    const pool = getTypedProductionPool(items, schedules);

    expect(
      buildTypedProductionSession(pool, schedules, NOW).map((item) => item.id),
    ).toEqual(["first", "second", "third"]);
  });

  it("uses the explicit now boundary without a hidden clock", () => {
    const items = [makeItem("a")];
    const schedules = {
      a: makeSchedule("a", 500),
    };
    const pool = getTypedProductionPool(items, schedules);

    expect(buildTypedProductionSession(pool, schedules, 499)).toEqual([]);
    expect(
      buildTypedProductionSession(pool, schedules, 500).map((item) => item.id),
    ).toEqual(["a"]);
  });

  it("returns an empty session for an empty pool", () => {
    expect(buildTypedProductionSession([], {}, NOW)).toEqual([]);
  });

  it("does not mutate pool or schedule inputs", () => {
    const pool = [makeItem("a"), makeItem("b")];
    const schedules = {
      a: makeSchedule("a", NOW),
      b: makeSchedule("b", NOW - 100),
    };
    const poolBefore = structuredClone(pool);
    const schedulesBefore = structuredClone(schedules);

    buildTypedProductionSession(pool, schedules, NOW);

    expect(pool).toEqual(poolBefore);
    expect(schedules).toEqual(schedulesBefore);
  });
});
