import { describe, it, expect } from "vitest";
import {
  createInitialSchedule,
  updateSchedule,
} from "@/lib/review/scheduling";

const MS_PER_DAY = 86_400_000;
const NOW = 1_700_000_000_000; // fixed timestamp for determinism

// --- Initial schedule ---

describe("createInitialSchedule", () => {
  it("sets intervalDays to 1", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    expect(schedule.intervalDays).toBe(1);
  });

  it("sets nextReview to the provided timestamp (immediately due)", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    expect(schedule.nextReview).toBe(NOW);
  });

  it("starts with zero correct and incorrect counts", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    expect(schedule.correctCount).toBe(0);
    expect(schedule.incorrectCount).toBe(0);
  });

  it("has lastReviewed as null", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    expect(schedule.lastReviewed).toBeNull();
  });

  it("stores the item ID", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    expect(schedule.itemId).toBe("item-01");
  });
});

// --- Correct rating: interval progression ---

describe("correct rating", () => {
  it("first correct: nextReview = reviewedAt + 1 day", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const updated = updateSchedule(schedule, "correct", NOW);

    expect(updated.nextReview).toBe(NOW + 1 * MS_PER_DAY);
  });

  it("first correct: intervalDays doubles to 2", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const updated = updateSchedule(schedule, "correct", NOW);

    expect(updated.intervalDays).toBe(2);
  });

  it("sequence of correct reviews produces 1 → 2 → 4 → 8 → 16 day gaps", () => {
    let schedule = createInitialSchedule("item-01", NOW);
    let reviewTime = NOW;

    // After each correct review, check the gap and the new intervalDays.
    const expectedGaps = [1, 2, 4, 8, 16];
    const expectedNewIntervals = [2, 4, 8, 16, 32];

    for (let i = 0; i < expectedGaps.length; i++) {
      schedule = updateSchedule(schedule, "correct", reviewTime);

      expect(schedule.nextReview).toBe(
        reviewTime + expectedGaps[i] * MS_PER_DAY,
      );
      expect(schedule.intervalDays).toBe(expectedNewIntervals[i]);

      // Advance time to the next review point.
      reviewTime = schedule.nextReview;
    }
  });

  it("increments correctCount", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const updated = updateSchedule(schedule, "correct", NOW);

    expect(updated.correctCount).toBe(1);
  });

  it("does not change incorrectCount", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const updated = updateSchedule(schedule, "correct", NOW);

    expect(updated.incorrectCount).toBe(0);
  });

  it("sets lastReviewed to the provided timestamp", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const reviewTime = NOW + 5000;
    const updated = updateSchedule(schedule, "correct", reviewTime);

    expect(updated.lastReviewed).toBe(reviewTime);
  });

  it("calculates nextReview from the supplied timestamp, not from nextReview", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    // Review happens later than originally scheduled.
    const lateReviewTime = NOW + 10 * MS_PER_DAY;
    const updated = updateSchedule(schedule, "correct", lateReviewTime);

    // nextReview is based on when the review actually happened.
    expect(updated.nextReview).toBe(lateReviewTime + 1 * MS_PER_DAY);
  });
});

// --- Incorrect rating ---

describe("incorrect rating", () => {
  it("resets intervalDays to 1", () => {
    let schedule = createInitialSchedule("item-01", NOW);
    // Build up interval through correct reviews.
    schedule = updateSchedule(schedule, "correct", NOW);
    schedule = updateSchedule(schedule, "correct", schedule.nextReview);
    expect(schedule.intervalDays).toBe(4);

    // Now an incorrect answer.
    const updated = updateSchedule(schedule, "incorrect", schedule.nextReview);
    expect(updated.intervalDays).toBe(1);
  });

  it("sets nextReview to reviewedAt + 1 day", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const reviewTime = NOW + 5000;
    const updated = updateSchedule(schedule, "incorrect", reviewTime);

    expect(updated.nextReview).toBe(reviewTime + 1 * MS_PER_DAY);
  });

  it("increments incorrectCount", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const updated = updateSchedule(schedule, "incorrect", NOW);

    expect(updated.incorrectCount).toBe(1);
  });

  it("does not change correctCount", () => {
    let schedule = createInitialSchedule("item-01", NOW);
    schedule = updateSchedule(schedule, "correct", NOW);
    expect(schedule.correctCount).toBe(1);

    const updated = updateSchedule(schedule, "incorrect", schedule.nextReview);
    expect(updated.correctCount).toBe(1);
  });

  it("sets lastReviewed to the provided timestamp", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const reviewTime = NOW + 3000;
    const updated = updateSchedule(schedule, "incorrect", reviewTime);

    expect(updated.lastReviewed).toBe(reviewTime);
  });
});

// --- Mixed correct/incorrect sequences ---

describe("mixed sequences", () => {
  it("incorrect after multiple corrects resets interval, then correct rebuilds", () => {
    let schedule = createInitialSchedule("item-01", NOW);
    let t = NOW;

    // 3 correct: interval 1→2→4→8
    schedule = updateSchedule(schedule, "correct", t);
    t = schedule.nextReview;
    schedule = updateSchedule(schedule, "correct", t);
    t = schedule.nextReview;
    schedule = updateSchedule(schedule, "correct", t);
    t = schedule.nextReview;

    expect(schedule.intervalDays).toBe(8);
    expect(schedule.correctCount).toBe(3);

    // 1 incorrect: resets to 1
    schedule = updateSchedule(schedule, "incorrect", t);
    t = schedule.nextReview;

    expect(schedule.intervalDays).toBe(1);
    expect(schedule.incorrectCount).toBe(1);
    expect(schedule.correctCount).toBe(3); // preserved

    // Correct again: starts rebuilding from 1
    schedule = updateSchedule(schedule, "correct", t);

    expect(schedule.nextReview).toBe(t + 1 * MS_PER_DAY);
    expect(schedule.intervalDays).toBe(2);
    expect(schedule.correctCount).toBe(4);
  });
});

// --- Immutability ---

describe("immutability", () => {
  it("updateSchedule does not mutate the input schedule", () => {
    const schedule = createInitialSchedule("item-01", NOW);
    const original = { ...schedule };
    updateSchedule(schedule, "correct", NOW);

    expect(schedule).toEqual(original);
  });
});
