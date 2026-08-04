import { describe, it, expect, beforeEach } from "vitest";
import {
  loadReviewData,
  persistAttemptAndSchedule,
  loadSchedule,
  STORAGE_KEY_FOR_TEST,
  type PersistedReviewData,
} from "@/lib/review/persistence";
import type { ReviewAttempt, ReviewSchedule } from "@/lib/types";

beforeEach(() => {
  localStorage.clear();
});

describe("persistence roundtrip", () => {
  it("persists attempts and schedules, then loads them back correctly", () => {
    const attempt: ReviewAttempt = {
      itemId: "voc-001-01",
      rating: "correct",
      timestamp: 1000,
    };
    const schedule: ReviewSchedule = {
      itemId: "voc-001-01",
      correctCount: 1,
      incorrectCount: 0,
      lastReviewed: 1000,
      nextReview: 1000 + 86_400_000,
      intervalDays: 2,
    };

    persistAttemptAndSchedule(attempt, schedule);

    const loaded = loadReviewData();
    expect(loaded.version).toBe(1);
    expect(loaded.attempts).toHaveLength(1);
    expect(loaded.attempts[0]).toEqual(attempt);
    expect(loaded.schedules["voc-001-01"]).toEqual(schedule);
  });

  it("updates an existing schedule without duplicating it", () => {
    const first: ReviewSchedule = {
      itemId: "voc-001-02",
      correctCount: 1,
      incorrectCount: 0,
      lastReviewed: 1000,
      nextReview: 1000 + 86_400_000,
      intervalDays: 2,
    };
    persistAttemptAndSchedule(
      { itemId: "voc-001-02", rating: "correct", timestamp: 1000 },
      first,
    );

    const updated: ReviewSchedule = {
      itemId: "voc-001-02",
      correctCount: 2,
      incorrectCount: 0,
      lastReviewed: 2000,
      nextReview: 2000 + 2 * 86_400_000,
      intervalDays: 4,
    };
    persistAttemptAndSchedule(
      { itemId: "voc-001-02", rating: "correct", timestamp: 2000 },
      updated,
    );

    const loaded = loadReviewData();
    expect(loaded.attempts).toHaveLength(2);
    // Schedule is updated, not duplicated
    expect(loaded.schedules["voc-001-02"]).toEqual(updated);
  });

  it("keeps schedules for different items separate", () => {
    persistAttemptAndSchedule(
      { itemId: "voc-001-01", rating: "correct", timestamp: 1000 },
      {
        itemId: "voc-001-01",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: 1000,
        nextReview: 1000 + 86_400_000,
        intervalDays: 2,
      },
    );
    persistAttemptAndSchedule(
      { itemId: "voc-001-02", rating: "incorrect", timestamp: 1000 },
      {
        itemId: "voc-001-02",
        correctCount: 0,
        incorrectCount: 1,
        lastReviewed: 1000,
        nextReview: 1000 + 86_400_000,
        intervalDays: 1,
      },
    );

    expect(loadSchedule("voc-001-01")?.correctCount).toBe(1);
    expect(loadSchedule("voc-001-02")?.incorrectCount).toBe(1);
  });
});

describe("missing/invalid storage fallback", () => {
  it("returns empty data when nothing is stored", () => {
    const data = loadReviewData();
    expect(data).toEqual({ version: 1, attempts: [], schedules: {} });
  });

  it("returns empty data for malformed JSON", () => {
    localStorage.setItem(STORAGE_KEY_FOR_TEST, "not json{{{");
    const data = loadReviewData();
    expect(data).toEqual({ version: 1, attempts: [], schedules: {} });
  });

  it("returns empty data for wrong version", () => {
    const bad: PersistedReviewData = {
      version: 1,
      attempts: [],
      schedules: {},
    };
    localStorage.setItem(
      STORAGE_KEY_FOR_TEST,
      JSON.stringify({ ...bad, version: 99 }),
    );
    const data = loadReviewData();
    expect(data).toEqual({ version: 1, attempts: [], schedules: {} });
  });

  it("loadSchedule returns null for non-existent item", () => {
    expect(loadSchedule("nonexistent")).toBeNull();
  });
});
