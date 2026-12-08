import { describe, it, expect, beforeEach } from "vitest";
import { units } from "@/data/units";
import { completeUnit, persistUnitCompletion } from "../completion";
import { loadUnitProgress } from "../progress";
import { loadReviewData, saveReviewData } from "@/lib/review/persistence";
import type { PersistedReviewData } from "@/lib/review/persistence";

const NOW = 1_800_000_000_000;
const DAY = 86_400_000;
/** Sentence-only view of the first unit; vocabulary scheduling is tested separately (VOC-009). */
const unit = { ...units[0], vocabulary: [] };
const unitWithWords = units[0];
const empty: PersistedReviewData = { version: 1, attempts: [], schedules: {} };

beforeEach(() => localStorage.clear());

describe("completeUnit repaso (REP-001)", () => {
  it("schedules only the repaso's review items – recycled words are not rescheduled", () => {
    const repaso = units.find((u) => u.kind === "repaso")!;
    const result = completeUnit(repaso, empty, { version: 1, completed: {} }, NOW);
    expect(Object.keys(result.reviewData.schedules).sort()).toEqual([...repaso.reviewItemIds].sort());
    expect(result.wordCount).toBe(0);
  });
});

describe("completeUnit form drills (FORM-001)", () => {
  it("schedules a missed form drill for tomorrow; unmissed form drills stay unscheduled", () => {
    const [missed, other] = unit.forms!.drills;
    const result = completeUnit(unit, empty, { version: 1, completed: {} }, NOW, [missed.id]);
    expect(result.reviewData.schedules[missed.id].nextReview).toBe(NOW + DAY);
    expect(result.reviewData.schedules[other.id]).toBeUndefined();
    expect(result.missedCount).toBe(1);
  });
});

describe("completeUnit vocabulary (VOC-009)", () => {
  it("schedules the unit's words for tomorrow and counts them separately", () => {
    const result = completeUnit(unitWithWords, empty, { version: 1, completed: {} }, NOW);
    const wordIds = unitWithWords.vocabulary.map((word) => word.id);
    expect(Object.keys(result.reviewData.schedules).sort()).toEqual(
      [...unitWithWords.reviewItemIds, ...wordIds].sort(),
    );
    for (const id of wordIds) {
      expect(result.reviewData.schedules[id].nextReview).toBe(NOW + DAY);
    }
    expect(result.wordCount).toBe(wordIds.length);
    expect(result.scheduledCount).toBe(unitWithWords.reviewItemIds.length + wordIds.length);
  });

  it("keeps an existing word schedule and is idempotent", () => {
    const wordId = unitWithWords.vocabulary[0].id;
    const existing = { itemId: wordId, correctCount: 2, incorrectCount: 0, lastReviewed: 10, nextReview: 20, intervalDays: 4 };
    const data: PersistedReviewData = { version: 1, attempts: [], schedules: { [wordId]: existing } };
    const first = completeUnit(unitWithWords, data, { version: 1, completed: {} }, NOW);
    expect(first.reviewData.schedules[wordId]).toEqual(existing);
    expect(first.wordCount).toBe(unitWithWords.vocabulary.length - 1);
    const again = completeUnit(unitWithWords, first.reviewData, first.progress, NOW + 5);
    expect(again.reviewData).toEqual(first.reviewData);
    expect(again.scheduledCount).toBe(0);
  });
});

describe("completeUnit (pure)", () => {
  it("schedules every reviewItemId for tomorrow with the ADR-007 shape", () => {
    const result = completeUnit(unit, empty, { version: 1, completed: {} }, NOW);
    expect(Object.keys(result.reviewData.schedules).sort()).toEqual(
      [...unit.reviewItemIds].sort(),
    );
    for (const id of unit.reviewItemIds) {
      expect(result.reviewData.schedules[id]).toEqual({
        itemId: id,
        correctCount: 0,
        incorrectCount: 0,
        lastReviewed: NOW,
        nextReview: NOW + DAY,
        intervalDays: 1,
      });
    }
    expect(result.scheduledCount).toBe(unit.reviewItemIds.length);
    expect(result.progress.completed[unit.id]).toEqual({ completedAt: NOW });
    expect(result.reviewData.attempts).toEqual([]);
  });

  it("never overwrites an existing schedule and counts only new ones", () => {
    const existingId = unit.reviewItemIds[0];
    const existing = {
      itemId: existingId,
      correctCount: 3,
      incorrectCount: 1,
      lastReviewed: 10,
      nextReview: 20,
      intervalDays: 8,
    };
    const data: PersistedReviewData = {
      version: 1,
      attempts: [{ itemId: "x", rating: "correct", timestamp: 1 }],
      schedules: { [existingId]: existing },
    };
    const result = completeUnit(unit, data, { version: 1, completed: {} }, NOW);
    expect(result.reviewData.schedules[existingId]).toEqual(existing);
    expect(result.scheduledCount).toBe(unit.reviewItemIds.length - 1);
    expect(result.reviewData.attempts).toEqual(data.attempts);
  });

  it("does not mutate inputs and keeps other schedules and earlier completion", () => {
    const data: PersistedReviewData = {
      version: 1,
      attempts: [],
      schedules: {
        other: { itemId: "other", correctCount: 1, incorrectCount: 0, lastReviewed: 1, nextReview: 2, intervalDays: 2 },
      },
    };
    const progress = { version: 1 as const, completed: { [unit.id]: { completedAt: 7 } } };
    const dataBefore = structuredClone(data);
    const progressBefore = structuredClone(progress);
    const result = completeUnit(unit, data, progress, NOW);
    expect(data).toEqual(dataBefore);
    expect(progress).toEqual(progressBefore);
    expect(result.reviewData.schedules.other).toEqual(data.schedules.other);
    expect(result.progress.completed[unit.id]).toEqual({ completedAt: 7 });
  });
});

describe("completeUnit with missed items (ADR-011)", () => {
  const progress = { version: 1 as const, completed: {} };
  const drillIds = unit.patterns.flatMap((pattern) => pattern.drills.map((drill) => drill.id));
  const practiceId = drillIds.find((id) => !unit.reviewItemIds.includes(id))!;
  const reviewId = unit.reviewItemIds[0];

  it("schedules a missed non-review item for tomorrow and counts it", () => {
    expect(practiceId).toBeDefined();
    const result = completeUnit(unit, empty, progress, NOW, [practiceId]);
    expect(result.reviewData.schedules[practiceId]).toEqual({
      itemId: practiceId,
      correctCount: 0,
      incorrectCount: 0,
      lastReviewed: NOW,
      nextReview: NOW + DAY,
      intervalDays: 1,
    });
    expect(result.scheduledCount).toBe(unit.reviewItemIds.length + 1);
    expect(result.missedCount).toBe(1);
  });

  it("counts a missed review item once, as new and as missed", () => {
    const result = completeUnit(unit, empty, progress, NOW, [reviewId]);
    expect(result.scheduledCount).toBe(unit.reviewItemIds.length);
    expect(result.missedCount).toBe(1);
  });

  it("moves an existing later review of a missed item to tomorrow and resets its interval", () => {
    const existing = {
      itemId: reviewId,
      correctCount: 4,
      incorrectCount: 1,
      lastReviewed: NOW - 5 * DAY,
      nextReview: NOW + 10 * DAY,
      intervalDays: 16,
    };
    const data: PersistedReviewData = { ...empty, schedules: { [reviewId]: existing } };
    const result = completeUnit(unit, data, progress, NOW, [reviewId]);
    expect(result.reviewData.schedules[reviewId]).toEqual({
      ...existing,
      nextReview: NOW + DAY,
      intervalDays: 1,
    });
    expect(result.missedCount).toBe(1);
    expect(result.scheduledCount).toBe(unit.reviewItemIds.length);
    expect(result.reviewData.attempts).toEqual([]);
  });

  it("keeps an earlier due date of a missed item and does not count it", () => {
    const existing = {
      itemId: reviewId,
      correctCount: 1,
      incorrectCount: 0,
      lastReviewed: NOW - DAY,
      nextReview: NOW - 1000,
      intervalDays: 2,
    };
    const data: PersistedReviewData = { ...empty, schedules: { [reviewId]: existing } };
    const result = completeUnit(unit, data, progress, NOW, [reviewId]);
    expect(result.reviewData.schedules[reviewId].nextReview).toBe(NOW - 1000);
    expect(result.reviewData.schedules[reviewId].intervalDays).toBe(1);
    expect(result.missedCount).toBe(0);
  });

  it("ignores ids that are not items of this unit", () => {
    const result = completeUnit(unit, empty, progress, NOW, ["voc-001-01", units[1].reviewItemIds[0]]);
    expect(Object.keys(result.reviewData.schedules).sort()).toEqual([...unit.reviewItemIds].sort());
    expect(result.missedCount).toBe(0);
  });

  it("is idempotent: a second application changes nothing, also with a later time", () => {
    const first = completeUnit(unit, empty, progress, NOW, [practiceId, reviewId]);
    const second = completeUnit(unit, first.reviewData, first.progress, NOW + 5000, [practiceId, reviewId]);
    expect(second.reviewData).toEqual(first.reviewData);
    expect(second.progress).toEqual(first.progress);
    expect(second.scheduledCount).toBe(0);
    expect(second.missedCount).toBe(0);
  });
});

describe("persistUnitCompletion", () => {
  it("writes both keys and is idempotent", () => {
    persistUnitCompletion(unit, NOW);
    expect(Object.keys(loadReviewData().schedules)).toHaveLength(unit.reviewItemIds.length);
    expect(loadUnitProgress().completed[unit.id]).toEqual({ completedAt: NOW });

    const second = persistUnitCompletion(unit, NOW + 1000);
    expect(second.scheduledCount).toBe(0);
    expect(loadReviewData().schedules[unit.reviewItemIds[0]].lastReviewed).toBe(NOW);
    expect(loadUnitProgress().completed[unit.id]).toEqual({ completedAt: NOW });
  });

  it("preserves existing review data written by other routes", () => {
    saveReviewData({
      version: 1,
      attempts: [{ itemId: "voc-001-01", rating: "correct", timestamp: 1 }],
      schedules: {},
    });
    persistUnitCompletion(unit, NOW);
    expect(loadReviewData().attempts).toHaveLength(1);
  });

  it("does not write when stored review data is unreadable", () => {
    for (const bad of ["{not json", JSON.stringify({ version: 2 }), "null", JSON.stringify({ version: 1, attempts: [] })]) {
      localStorage.clear();
      localStorage.setItem("hablaflow:voc-001:v1", bad);
      expect(() => persistUnitCompletion(unit, NOW)).toThrow();
      expect(localStorage.getItem("hablaflow:voc-001:v1")).toBe(bad);
      expect(localStorage.getItem("hablaflow:units:v1")).toBeNull();
    }
  });

  it("does not overwrite invalid unit progress", () => {
    for (const bad of ["{x", JSON.stringify({ version: 9, completed: {} }), JSON.stringify({ version: 1, completed: [] })]) {
      localStorage.clear();
      localStorage.setItem("hablaflow:units:v1", bad);
      expect(() => persistUnitCompletion(unit, NOW)).toThrow();
      expect(localStorage.getItem("hablaflow:units:v1")).toBe(bad);
      expect(localStorage.getItem("hablaflow:voc-001:v1")).toBeNull();
    }
  });

  it("treats missing keys as empty data", () => {
    localStorage.clear();
    expect(() => persistUnitCompletion(unit, NOW)).not.toThrow();
  });

  it("throws when storage fails", () => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new Error("quota");
    };
    try {
      expect(() => persistUnitCompletion(unit, NOW)).toThrow();
    } finally {
      Storage.prototype.setItem = original;
    }
  });
});
