import { describe, it, expect } from "vitest";
import {
  buildReviewQueue,
  MAX_SESSION_SIZE,
  MAX_NEW_ITEMS,
} from "@/lib/review/queue";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";

// --- helpers ---

/** Create a minimal ReviewItem with the given id. */
function item(id: string): ReviewItem {
  return {
    id,
    promptDe: `Prompt ${id}`,
    targetEs: `Target ${id}`,
    cefrLevel: "A1",
    tags: [],
  };
}

/** Create a ReviewSchedule that is due (nextReview <= now). */
function dueSchedule(
  itemId: string,
  nextReview: number,
): ReviewSchedule {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: nextReview - 86_400_000,
    nextReview,
    intervalDays: 2,
  };
}

/** Create a ReviewSchedule that is in the future (nextReview > now). */
function futureSchedule(
  itemId: string,
  nextReview: number,
): ReviewSchedule {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: nextReview - 86_400_000,
    nextReview,
    intervalDays: 2,
  };
}

const NOW = 1_000_000;

// --- tests ---

describe("buildReviewQueue", () => {
  it("selects due items (nextReview <= now)", () => {
    const items = [item("a"), item("b")];
    const schedules: Record<string, ReviewSchedule> = {
      a: dueSchedule("a", NOW - 100),
      b: dueSchedule("b", NOW), // exactly now = due
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue.map((i) => i.id)).toEqual(["a", "b"]);
  });

  it("excludes future items (nextReview > now)", () => {
    const items = [item("a"), item("b")];
    const schedules: Record<string, ReviewSchedule> = {
      a: dueSchedule("a", NOW),
      b: futureSchedule("b", NOW + 1),
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue.map((i) => i.id)).toEqual(["a"]);
  });

  it("includes unseen items (no schedule) up to MAX_NEW_ITEMS", () => {
    const items = [item("a"), item("b"), item("c"), item("d"), item("e")];
    // No schedules at all — all unseen
    const queue = buildReviewQueue(items, {}, NOW);

    expect(queue).toHaveLength(MAX_NEW_ITEMS);
    expect(queue.map((i) => i.id)).toEqual(["a", "b", "c"]);
  });

  it("places due items before unseen items", () => {
    const items = [item("unseen1"), item("due1"), item("unseen2")];
    const schedules: Record<string, ReviewSchedule> = {
      due1: dueSchedule("due1", NOW - 50),
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue.map((i) => i.id)).toEqual(["due1", "unseen1", "unseen2"]);
  });

  it("orders due items most-overdue first (lowest nextReview)", () => {
    const items = [item("a"), item("b"), item("c")];
    const schedules: Record<string, ReviewSchedule> = {
      a: dueSchedule("a", NOW - 10),  // least overdue
      b: dueSchedule("b", NOW - 100), // most overdue
      c: dueSchedule("c", NOW - 50),  // middle
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue.map((i) => i.id)).toEqual(["b", "c", "a"]);
  });

  it("caps total queue at MAX_SESSION_SIZE", () => {
    // 12 due items
    const items = Array.from({ length: 12 }, (_, i) => item(`d${i}`));
    const schedules: Record<string, ReviewSchedule> = {};
    for (const it of items) {
      schedules[it.id] = dueSchedule(it.id, NOW - 100);
    }

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue).toHaveLength(MAX_SESSION_SIZE);
  });

  it("adds no unseen items when due items fill the session", () => {
    const dueItems = Array.from({ length: 10 }, (_, i) => item(`d${i}`));
    const unseenItems = [item("new1"), item("new2")];
    const allItems = [...dueItems, ...unseenItems];
    const schedules: Record<string, ReviewSchedule> = {};
    for (const it of dueItems) {
      schedules[it.id] = dueSchedule(it.id, NOW - 100);
    }

    const queue = buildReviewQueue(allItems, schedules, NOW);

    expect(queue).toHaveLength(MAX_SESSION_SIZE);
    expect(queue.every((i) => i.id.startsWith("d"))).toBe(true);
  });

  it("returns empty queue for empty input", () => {
    expect(buildReviewQueue([], {}, NOW)).toEqual([]);
  });

  it("returns empty queue when all items are future-scheduled", () => {
    const items = [item("a"), item("b")];
    const schedules: Record<string, ReviewSchedule> = {
      a: futureSchedule("a", NOW + 1000),
      b: futureSchedule("b", NOW + 2000),
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue).toEqual([]);
  });

  it("produces no duplicate items", () => {
    const items = [item("a"), item("b"), item("c")];
    const schedules: Record<string, ReviewSchedule> = {
      a: dueSchedule("a", NOW - 10),
    };

    const queue = buildReviewQueue(items, schedules, NOW);
    const ids = queue.map((i) => i.id);

    expect(ids).toEqual([...new Set(ids)]);
  });

  it("uses explicit now to determine due status", () => {
    const items = [item("a")];
    const schedules: Record<string, ReviewSchedule> = {
      a: dueSchedule("a", 500),
    };

    // At time 499: not due yet
    expect(buildReviewQueue(items, schedules, 499)).toEqual([]);
    // At time 500: exactly due
    expect(buildReviewQueue(items, schedules, 500).map((i) => i.id)).toEqual(["a"]);
    // At time 501: overdue
    expect(buildReviewQueue(items, schedules, 501).map((i) => i.id)).toEqual(["a"]);
  });

  it("limits unseen items even when remaining capacity allows more", () => {
    // 1 due item + 6 unseen items, remaining capacity = 9
    // but MAX_NEW_ITEMS = 3, so only 3 unseen added
    const items = [
      item("due1"),
      item("u1"), item("u2"), item("u3"), item("u4"), item("u5"), item("u6"),
    ];
    const schedules: Record<string, ReviewSchedule> = {
      due1: dueSchedule("due1", NOW - 10),
    };

    const queue = buildReviewQueue(items, schedules, NOW);

    expect(queue).toHaveLength(4); // 1 due + 3 new
    expect(queue.map((i) => i.id)).toEqual(["due1", "u1", "u2", "u3"]);
  });
});
