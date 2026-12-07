import { describe, it, expect, beforeEach } from "vitest";
import { units } from "@/data/units";
import { completeUnit, persistUnitCompletion } from "../completion";
import { loadUnitProgress } from "../progress";
import { loadReviewData, saveReviewData } from "@/lib/review/persistence";
import type { PersistedReviewData } from "@/lib/review/persistence";

const NOW = 1_800_000_000_000;
const DAY = 86_400_000;
const unit = units[0];
const empty: PersistedReviewData = { version: 1, attempts: [], schedules: {} };

beforeEach(() => localStorage.clear());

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
