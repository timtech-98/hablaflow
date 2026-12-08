import { describe, expect, it } from "vitest";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";
import {
  MAX_PRACTICE_SESSION,
  buildPracticeSession,
  countScheduled,
  describeSources,
  estimateMinutes,
  getDueItems,
  getNextDue,
  pickMode,
} from "../practice";

const NOW = 1_000_000_000;
const DAY = 86_400_000;

function item(id: string, unit = true): ReviewItem {
  return {
    id,
    promptDe: `Prompt ${id}`,
    targetEs: `Target ${id}`,
    cefrLevel: "A1",
    tags: unit ? ["unit", id.split("-")[0]] : ["basics"],
  };
}

function schedule(itemId: string, nextReview: number, reviews = 0): ReviewSchedule {
  return {
    itemId,
    correctCount: reviews,
    incorrectCount: 0,
    lastReviewed: null,
    nextReview,
    intervalDays: 1,
  };
}

describe("getDueItems", () => {
  it("returns only scheduled, due items, most overdue first", () => {
    const items = [item("u01-a"), item("u01-b"), item("u01-c"), item("u01-d")];
    const schedules = {
      "u01-a": schedule("u01-a", NOW - DAY),
      "u01-b": schedule("u01-b", NOW + DAY), // future
      "u01-d": schedule("u01-d", NOW - 3 * DAY),
      // u01-c unscheduled → never offered
    };
    expect(getDueItems(items, schedules, NOW).map((i) => i.id)).toEqual(["u01-d", "u01-a"]);
  });

  it("keeps input order for equal due times and treats due == now as due", () => {
    const items = [item("u01-a"), item("u01-b")];
    const schedules = { "u01-a": schedule("u01-a", NOW), "u01-b": schedule("u01-b", NOW) };
    expect(getDueItems(items, schedules, NOW).map((i) => i.id)).toEqual(["u01-a", "u01-b"]);
  });
});

describe("pickMode", () => {
  const it0 = item("u01-a");

  it("rotates write → speak → listen by position", () => {
    expect([0, 1, 2, 3].map((p) => pickMode(it0, schedule("u01-a", NOW), p, true))).toEqual([
      "write",
      "speak",
      "listen",
      "write",
    ]);
  });

  it("shifts the rotation with the item's review count", () => {
    expect(pickMode(it0, schedule("u01-a", NOW, 1), 0, true)).toBe("speak");
    expect(pickMode(it0, schedule("u01-a", NOW, 2), 0, true)).toBe("listen");
  });

  it("falls back from listen to write without a Spanish voice", () => {
    expect(pickMode(it0, schedule("u01-a", NOW, 2), 0, false)).toBe("write");
  });

  it("always uses speak for template items", () => {
    const template = item("voc-001-06", false);
    expect([0, 1, 2].map((p) => pickMode(template, undefined, p, true))).toEqual([
      "speak",
      "speak",
      "speak",
    ]);
  });
});

describe("buildPracticeSession", () => {
  it("caps the session and assigns mixed modes", () => {
    const items = Array.from({ length: 14 }, (_, i) => item(`u01-${i}`));
    const schedules = Object.fromEntries(items.map((it) => [it.id, schedule(it.id, NOW - DAY)]));
    const cards = buildPracticeSession(items, schedules, NOW, true);
    expect(cards).toHaveLength(MAX_PRACTICE_SESSION);
    expect(new Set(cards.slice(0, 3).map((c) => c.mode))).toEqual(new Set(["write", "speak", "listen"]));
  });

  it("is empty when nothing is due", () => {
    const items = [item("u01-a")];
    expect(buildPracticeSession(items, { "u01-a": schedule("u01-a", NOW + DAY) }, NOW, true)).toEqual([]);
    expect(buildPracticeSession(items, {}, NOW, true)).toEqual([]);
  });
});

describe("getNextDue / countScheduled", () => {
  it("finds the earliest future due time", () => {
    const items = [item("u01-a"), item("u01-b"), item("u01-c")];
    const schedules = {
      "u01-a": schedule("u01-a", NOW - DAY),
      "u01-b": schedule("u01-b", NOW + 2 * DAY),
      "u01-c": schedule("u01-c", NOW + DAY),
    };
    expect(getNextDue(items, schedules, NOW)).toBe(NOW + DAY);
    expect(getNextDue(items, {}, NOW)).toBeNull();
    expect(countScheduled(items, schedules)).toBe(3);
  });
});

describe("estimateMinutes", () => {
  it("uses about 30 seconds per sentence, at least one minute", () => {
    expect(estimateMinutes(1)).toBe(1);
    expect(estimateMinutes(5)).toBe(3);
    expect(estimateMinutes(10)).toBe(5);
  });
});

describe("describeSources", () => {
  it("names units in first-seen order and puts other items last", () => {
    const titles = new Map([
      ["u01", "Presentarse"],
      ["u02", "En el café"],
    ]);
    const items = [item("es-001", false), item("u02-a"), item("u01-a"), item("u02-b")];
    expect(describeSources(items, titles, "früheren Übungen")).toEqual([
      "En el café",
      "Presentarse",
      "früheren Übungen",
    ]);
  });
});
