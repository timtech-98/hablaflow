import { describe, it, expect } from "vitest";
import {
  getListeningPool,
  buildListeningSession,
  MAX_LISTENING_SESSION,
  LISTENING_EXCLUDED_IDS,
} from "../session";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";

function makeItem(id: string): ReviewItem {
  return {
    id,
    promptDe: `Prompt for ${id}`,
    targetEs: `Target for ${id}`,
    cefrLevel: "A1",
    tags: ["test"],
  };
}

function makeSchedule(itemId: string): ReviewSchedule {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: Date.now() - 86_400_000,
    nextReview: Date.now() + 86_400_000,
    intervalDays: 2,
  };
}

const ITEMS = [
  makeItem("voc-001-01"),
  makeItem("voc-001-02"),
  makeItem("voc-001-03"),
  makeItem("voc-001-06"), // excluded
  makeItem("es-038"),     // excluded
  makeItem("es-011"),
  makeItem("es-012"),
];

describe("LISTENING_EXCLUDED_IDS", () => {
  it("contains voc-001-06 and es-038", () => {
    expect(LISTENING_EXCLUDED_IDS).toContain("voc-001-06");
    expect(LISTENING_EXCLUDED_IDS).toContain("es-038");
  });
});

describe("MAX_LISTENING_SESSION", () => {
  it("is 10", () => {
    expect(MAX_LISTENING_SESSION).toBe(10);
  });
});

describe("getListeningPool", () => {
  it("returns only items with schedules", () => {
    const schedules: Record<string, ReviewSchedule> = {
      "voc-001-01": makeSchedule("voc-001-01"),
      "voc-001-03": makeSchedule("voc-001-03"),
    };
    const pool = getListeningPool(ITEMS, schedules);
    const ids = pool.map((i) => i.id);
    expect(ids).toContain("voc-001-01");
    expect(ids).toContain("voc-001-03");
    expect(ids).not.toContain("voc-001-02");
  });

  it("returns empty array when no schedules exist", () => {
    const pool = getListeningPool(ITEMS, {});
    expect(pool).toHaveLength(0);
  });

  it("returns all non-excluded items when all have schedules", () => {
    const schedules: Record<string, ReviewSchedule> = {};
    ITEMS.forEach((item) => {
      schedules[item.id] = makeSchedule(item.id);
    });
    const pool = getListeningPool(ITEMS, schedules);
    const ids = pool.map((i) => i.id);
    expect(ids).toContain("voc-001-01");
    expect(ids).toContain("voc-001-02");
    expect(ids).toContain("voc-001-03");
    expect(ids).toContain("es-011");
    expect(ids).toContain("es-012");
    // Excluded items should not be in pool even with schedules
    expect(ids).not.toContain("voc-001-06");
    expect(ids).not.toContain("es-038");
  });

  it("excludes items without schedules", () => {
    const schedules: Record<string, ReviewSchedule> = {
      "voc-001-01": makeSchedule("voc-001-01"),
    };
    const pool = getListeningPool(ITEMS, schedules);
    expect(pool.map((i) => i.id)).toEqual(["voc-001-01"]);
  });

  it("excludes voc-001-06 even when it has a schedule", () => {
    const schedules: Record<string, ReviewSchedule> = {
      "voc-001-06": makeSchedule("voc-001-06"),
      "voc-001-01": makeSchedule("voc-001-01"),
    };
    const pool = getListeningPool(ITEMS, schedules);
    const ids = pool.map((i) => i.id);
    expect(ids).not.toContain("voc-001-06");
    expect(ids).toContain("voc-001-01");
  });

  it("excludes es-038 even when it has a schedule", () => {
    const schedules: Record<string, ReviewSchedule> = {
      "es-038": makeSchedule("es-038"),
      "es-011": makeSchedule("es-011"),
    };
    const pool = getListeningPool(ITEMS, schedules);
    const ids = pool.map((i) => i.id);
    expect(ids).not.toContain("es-038");
    expect(ids).toContain("es-011");
  });

  it("preserves original allItems order in result", () => {
    const schedules: Record<string, ReviewSchedule> = {
      "voc-001-01": makeSchedule("voc-001-01"),
      "voc-001-02": makeSchedule("voc-001-02"),
      "es-011": makeSchedule("es-011"),
    };
    const pool = getListeningPool(ITEMS, schedules);
    expect(pool.map((i) => i.id)).toEqual(["voc-001-01", "voc-001-02", "es-011"]);
  });
});

describe("buildListeningSession", () => {
  const bigPool = Array.from({ length: 15 }, (_, i) =>
    makeItem(`item-${String(i + 1).padStart(2, "0")}`),
  );

  it("caps at MAX_LISTENING_SESSION (10) when pool is larger", () => {
    const session = buildListeningSession(bigPool);
    expect(session).toHaveLength(MAX_LISTENING_SESSION);
  });

  it("returns all items when pool size < 10", () => {
    const smallPool = bigPool.slice(0, 5);
    const session = buildListeningSession(smallPool);
    expect(session).toHaveLength(5);
  });

  it("returns all items when pool size equals 10", () => {
    const tenPool = bigPool.slice(0, 10);
    const session = buildListeningSession(tenPool);
    expect(session).toHaveLength(10);
  });

  it("returns empty array when pool is empty", () => {
    const session = buildListeningSession([]);
    expect(session).toHaveLength(0);
  });

  it("shuffles items (statistical: not always same order as input)", () => {
    // Run 10 times; at least once the order should differ from input
    let differentOrderSeen = false;
    const inputIds = bigPool.map((i) => i.id);
    for (let run = 0; run < 10; run++) {
      const session = buildListeningSession(bigPool);
      const sessionIds = session.map((i) => i.id);
      if (JSON.stringify(sessionIds) !== JSON.stringify(inputIds.slice(0, 10))) {
        differentOrderSeen = true;
        break;
      }
    }
    expect(differentOrderSeen).toBe(true);
  });

  it("respects custom maxSize parameter", () => {
    const session = buildListeningSession(bigPool, 5);
    expect(session).toHaveLength(5);
  });

  it("all returned items come from the original pool", () => {
    const session = buildListeningSession(bigPool);
    const poolIds = new Set(bigPool.map((i) => i.id));
    session.forEach((item) => {
      expect(poolIds.has(item.id)).toBe(true);
    });
  });

  it("returns unique items (no duplicates in session)", () => {
    const session = buildListeningSession(bigPool);
    const ids = session.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
