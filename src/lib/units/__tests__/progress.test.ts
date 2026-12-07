import { describe, it, expect, beforeEach } from "vitest";
import { units } from "@/data/units";
import {
  loadUnitProgress,
  saveUnitProgress,
  getNextUnit,
  isCompleted,
  UNIT_STORAGE_KEY_FOR_TEST,
} from "../progress";

beforeEach(() => localStorage.clear());

describe("unit progress storage", () => {
  it("uses the dedicated key and returns empty progress when nothing is stored", () => {
    expect(UNIT_STORAGE_KEY_FOR_TEST).toBe("hablaflow:units:v1");
    expect(loadUnitProgress()).toEqual({ version: 1, completed: {} });
  });

  it("round-trips saved progress", () => {
    saveUnitProgress({ version: 1, completed: { u01: { completedAt: 5 } } });
    expect(loadUnitProgress()).toEqual({
      version: 1,
      completed: { u01: { completedAt: 5 } },
    });
  });

  it.each([
    ["invalid json", "{nope"],
    ["wrong version", JSON.stringify({ version: 2, completed: {} })],
    ["missing completed", JSON.stringify({ version: 1 })],
    ["completed is array", JSON.stringify({ version: 1, completed: [] })],
    ["null", "null"],
  ])("malformed (%s) → empty", (_name, raw) => {
    localStorage.setItem(UNIT_STORAGE_KEY_FOR_TEST, raw);
    expect(loadUnitProgress()).toEqual({ version: 1, completed: {} });
  });

  it("drops entries without a numeric completedAt", () => {
    localStorage.setItem(
      UNIT_STORAGE_KEY_FOR_TEST,
      JSON.stringify({
        version: 1,
        completed: { u01: { completedAt: 1 }, u02: {}, u03: null, u04: { completedAt: "x" } },
      }),
    );
    expect(loadUnitProgress().completed).toEqual({ u01: { completedAt: 1 } });
  });
});

describe("getNextUnit / isCompleted", () => {
  it("returns the first unit when nothing is completed", () => {
    expect(getNextUnit(units, { version: 1, completed: {} })?.id).toBe(units[0].id);
  });

  it("skips completed units in registry order, not completion order", () => {
    const progress = {
      version: 1 as const,
      completed: { [units[1].id]: { completedAt: 1 } },
    };
    expect(getNextUnit(units, progress)?.id).toBe(units[0].id);
    progress.completed[units[0].id] = { completedAt: 2 };
    expect(getNextUnit(units, progress)?.id).toBe(units[2].id);
  });

  it("returns null when all are completed", () => {
    const completed = Object.fromEntries(units.map((u) => [u.id, { completedAt: 1 }]));
    expect(getNextUnit(units, { version: 1, completed })).toBeNull();
    expect(isCompleted({ version: 1, completed }, units[0].id)).toBe(true);
    expect(isCompleted({ version: 1, completed: {} }, units[0].id)).toBe(false);
  });
});
