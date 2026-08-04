import { describe, it, expect } from "vitest";
import {
  createSession,
  isComplete,
  getCurrentItem,
  revealAnswer,
  rateItem,
} from "@/lib/review/session";
import type { ReviewItem } from "@/lib/types";

// --- Test fixtures ---

const item1: ReviewItem = {
  id: "test-01",
  promptDe: "Du möchtest höflich grüßen.",
  targetEs: "Hola, buenos días.",
  cefrLevel: "A1",
  tags: ["greeting"],
};

const item2: ReviewItem = {
  id: "test-02",
  promptDe: "Du möchtest nach dem Preis fragen.",
  targetEs: "¿Cuánto cuesta?",
  cefrLevel: "A1",
  tags: ["shopping"],
};

const item3: ReviewItem = {
  id: "test-03",
  promptDe: "Du möchtest nach der Rechnung fragen.",
  targetEs: "¿Me trae la cuenta, por favor?",
  cefrLevel: "A1",
  tags: ["restaurant"],
};

const NOW = 1_700_000_000_000; // fixed timestamp for determinism

// --- Session creation ---

describe("createSession", () => {
  it("starts on the first item", () => {
    const session = createSession([item1, item2]);
    expect(session.currentIndex).toBe(0);
    expect(getCurrentItem(session)).toEqual(item1);
  });

  it("answer is initially hidden", () => {
    const session = createSession([item1]);
    expect(session.revealed).toBe(false);
  });

  it("attempts are initially empty", () => {
    const session = createSession([item1, item2]);
    expect(session.attempts).toEqual([]);
  });

  it("session is not complete when items exist", () => {
    const session = createSession([item1]);
    expect(isComplete(session)).toBe(false);
  });

  it("creates a defensive copy of items", () => {
    const items = [item1];
    const session = createSession(items);
    items.push(item2);
    expect(session.items).toHaveLength(1);
  });
});

// --- Empty session ---

describe("empty session", () => {
  it("is immediately complete", () => {
    const session = createSession([]);
    expect(isComplete(session)).toBe(true);
  });

  it("has no current item", () => {
    const session = createSession([]);
    expect(getCurrentItem(session)).toBeNull();
  });

  it("throws on reveal", () => {
    const session = createSession([]);
    expect(() => revealAnswer(session)).toThrow("session is complete");
  });

  it("throws on rate", () => {
    const session = createSession([]);
    expect(() => rateItem(session, "correct", NOW)).toThrow(
      "session is complete",
    );
  });
});

// --- Reveal ---

describe("revealAnswer", () => {
  it("sets revealed to true", () => {
    const session = createSession([item1]);
    const revealed = revealAnswer(session);
    expect(revealed.revealed).toBe(true);
  });

  it("does not change other state", () => {
    const session = createSession([item1, item2]);
    const revealed = revealAnswer(session);
    expect(revealed.currentIndex).toBe(session.currentIndex);
    expect(revealed.items).toBe(session.items);
    expect(revealed.attempts).toBe(session.attempts);
  });

  it("does not create an attempt", () => {
    const session = createSession([item1]);
    const revealed = revealAnswer(session);
    expect(revealed.attempts).toHaveLength(0);
  });

  it("is idempotent — revealing twice returns the same reference", () => {
    const session = createSession([item1]);
    const first = revealAnswer(session);
    const second = revealAnswer(first);
    expect(second).toBe(first);
  });

  it("throws on complete session", () => {
    const session = createSession([item1]);
    const revealed = revealAnswer(session);
    const { session: after } = rateItem(revealed, "correct", NOW);
    expect(isComplete(after)).toBe(true);
    expect(() => revealAnswer(after)).toThrow("session is complete");
  });
});

// --- Rating guard ---

describe("rating before reveal", () => {
  it("throws when attempting to rate an unrevealed item", () => {
    const session = createSession([item1]);
    expect(() => rateItem(session, "correct", NOW)).toThrow(
      "answer has not been revealed",
    );
  });

  it("throws for incorrect rating too", () => {
    const session = createSession([item1]);
    expect(() => rateItem(session, "incorrect", NOW)).toThrow(
      "answer has not been revealed",
    );
  });
});

// --- Correct rating ---

describe("correct rating", () => {
  it("creates a correct ReviewAttempt", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { attempt } = rateItem(session, "correct", NOW);

    expect(attempt).toEqual({
      itemId: "test-01",
      rating: "correct",
      timestamp: NOW,
    });
  });

  it("adds the attempt to session attempts", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(after.attempts).toHaveLength(1);
    expect(after.attempts[0].rating).toBe("correct");
  });
});

// --- Incorrect rating ---

describe("incorrect rating", () => {
  it("creates an incorrect ReviewAttempt", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { attempt } = rateItem(session, "incorrect", NOW);

    expect(attempt).toEqual({
      itemId: "test-01",
      rating: "incorrect",
      timestamp: NOW,
    });
  });

  it("produces a distinguishable attempt from correct", () => {
    let s1 = createSession([item1]);
    s1 = revealAnswer(s1);
    const { attempt: correctAttempt } = rateItem(s1, "correct", NOW);

    let s2 = createSession([item1]);
    s2 = revealAnswer(s2);
    const { attempt: incorrectAttempt } = rateItem(s2, "incorrect", NOW);

    expect(correctAttempt.rating).not.toBe(incorrectAttempt.rating);
  });
});

// --- Progression ---

describe("progression through items", () => {
  it("advances to the next item after rating", () => {
    let session = createSession([item1, item2]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(after.currentIndex).toBe(1);
    expect(getCurrentItem(after)).toEqual(item2);
  });

  it("next item starts unrevealed", () => {
    let session = createSession([item1, item2]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(after.revealed).toBe(false);
  });

  it("retains all previous attempts", () => {
    let session = createSession([item1, item2, item3]);

    // Rate item 1
    session = revealAnswer(session);
    ({ session } = rateItem(session, "correct", NOW));

    // Rate item 2
    session = revealAnswer(session);
    ({ session } = rateItem(session, "incorrect", NOW + 1000));

    expect(session.attempts).toHaveLength(2);
    expect(session.attempts[0].itemId).toBe("test-01");
    expect(session.attempts[0].rating).toBe("correct");
    expect(session.attempts[1].itemId).toBe("test-02");
    expect(session.attempts[1].rating).toBe("incorrect");
  });

  it("full session walkthrough: three items to completion", () => {
    let session = createSession([item1, item2, item3]);
    expect(isComplete(session)).toBe(false);

    // Item 1
    session = revealAnswer(session);
    ({ session } = rateItem(session, "correct", NOW));
    expect(isComplete(session)).toBe(false);

    // Item 2
    session = revealAnswer(session);
    ({ session } = rateItem(session, "incorrect", NOW + 1000));
    expect(isComplete(session)).toBe(false);

    // Item 3
    session = revealAnswer(session);
    ({ session } = rateItem(session, "correct", NOW + 2000));
    expect(isComplete(session)).toBe(true);

    expect(session.attempts).toHaveLength(3);
    expect(getCurrentItem(session)).toBeNull();
  });
});

// --- Completion ---

describe("completion", () => {
  it("session with one item is complete after rating it", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(isComplete(after)).toBe(true);
    expect(getCurrentItem(after)).toBeNull();
  });

  it("no current item is exposed after completion", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(getCurrentItem(after)).toBeNull();
  });

  it("rating after completion throws", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(() => rateItem(after, "correct", NOW)).toThrow(
      "session is complete",
    );
  });

  it("reveal after completion throws", () => {
    let session = createSession([item1]);
    session = revealAnswer(session);
    const { session: after } = rateItem(session, "correct", NOW);

    expect(() => revealAnswer(after)).toThrow("session is complete");
  });
});
