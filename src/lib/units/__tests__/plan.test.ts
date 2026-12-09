import { describe, expect, it } from "vitest";
import { formTag, pickFormDrills, pickVaried, planSession, verbClass } from "../plan";
import { units } from "@/data/units";
import type { ReviewItem } from "@/lib/types";

const u01 = units.find((u) => u.id === "u01")!;
const first = () => 0;

function item(id: string, tags: string[] = []): ReviewItem {
  return { id, promptDe: id, targetEs: id, cefrLevel: "A1", tags };
}

function form(id: string, verb: string, person: string): ReviewItem {
  return item(id, ["form", `verb:${verb}`, `person:${person}`]);
}

/** Deterministic pseudo-random sequence for the variety checks. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

describe("pickVaried", () => {
  const pool = ["a", "b", "c", "d", "e"].map((id) => item(id));

  it("returns the whole pool when it is not larger than k", () => {
    expect(pickVaried(pool.slice(0, 3), 3, {}, first).map((d) => d.id)).toEqual(["a", "b", "c"]);
  });

  it("prefers the least seen items and keeps authored order", () => {
    const seen = { a: 2, b: 1, c: 0, d: 3, e: 0 };
    expect(pickVaried(pool, 3, seen, first).map((d) => d.id)).toEqual(["b", "c", "e"]);
  });

  it("breaks ties with the random key", () => {
    const keys = [0.9, 0.1, 0.8, 0.2, 0.5];
    let call = 0;
    const random = () => keys[call++];
    expect(pickVaried(pool, 2, {}, random).map((d) => d.id)).toEqual(["b", "d"]);
  });
});

describe("form tags", () => {
  it("reads verb and person and the verb class", () => {
    const drill = form("x", "llamarse", "wir");
    expect(formTag(drill, "verb")).toBe("llamarse");
    expect(formTag(drill, "person")).toBe("wir");
    expect(formTag(item("y"), "verb")).toBeNull();
    expect(verbClass("llamarse")).toBe("ar");
    expect(verbClass("vivir")).toBe("ir");
  });
});

describe("pickFormDrills", () => {
  const pool = [
    form("f1", "hablar", "wir"),
    form("f2", "hablar", "ihr"),
    form("f3", "hablar", "sie (Mehrzahl)"),
    form("f4", "comer", "ihr"),
    form("f5", "vivir", "sie (Mehrzahl)"),
    form("f6", "leer", "ich"),
  ];

  it("covers wir, ihr and sie and spreads over verb classes", () => {
    const picked = pickFormDrills(pool, 4, {}, first);
    const persons = picked.map((d) => formTag(d, "person"));
    for (const person of ["wir", "ihr", "sie (Mehrzahl)"]) expect(persons).toContain(person);
    expect(new Set(picked.map((d) => verbClass(formTag(d, "verb"))))).toEqual(new Set(["ar", "er", "ir"]));
  });

  it("prefers drills not seen yet", () => {
    const seen = { f1: 1, f2: 1, f3: 1, f4: 1, f5: 1 };
    expect(pickFormDrills(pool, 4, seen, first).map((d) => d.id)).toContain("f6");
  });
});

describe("planSession", () => {
  it("asks every drill in authored order for units without drillsPerRun", () => {
    // Every unit now has pools (VAR-003 rollout); without drillsPerRun the old behaviour stays.
    const plain = { ...units.find((u) => u.id === "u07")!, drillsPerRun: undefined };
    const plan = planSession(plain, {}, Math.random);
    expect(plan.map((p) => p.drill.id)).toEqual([
      ...plain.patterns.flatMap((p) => p.drills.map((d) => d.id)),
      ...(plain.forms?.drills ?? []).map((d) => d.id),
    ]);
  });

  it("u01 asks 3 drills per pattern, then 4 form drills over wir/ihr/sie", () => {
    const plan = planSession(u01, {}, seeded(7));
    expect(plan).toHaveLength(3 * u01.patterns.length + 4);
    u01.patterns.forEach((pattern, index) => {
      const slice = plan.slice(index * 3, index * 3 + 3);
      expect(slice.every((entry) => entry.pattern === pattern)).toBe(true);
    });
    const formDrills = plan.slice(-4);
    expect(formDrills.every((entry) => entry.pattern === null)).toBe(true);
    const persons = formDrills.map((entry) => formTag(entry.drill, "person"));
    for (const person of ["wir", "ihr", "sie (Mehrzahl)"]) expect(persons).toContain(person);
  });

  it("a second run with the seen counts asks other sentences (VAR-003 AC)", () => {
    const firstRun = planSession(u01, {}, seeded(1));
    const seen = Object.fromEntries(firstRun.map((entry) => [entry.drill.id, 1]));
    const secondRun = planSession(u01, seen, seeded(2));
    const firstIds = new Set(firstRun.map((entry) => entry.drill.id));
    expect(secondRun.filter((entry) => firstIds.has(entry.drill.id))).toEqual([]);
  });

  it("different random sequences give different first runs", () => {
    const runs = new Set([1, 2, 3, 4, 5].map((seed) => planSession(u01, {}, seeded(seed)).map((e) => e.drill.id).join()));
    expect(runs.size).toBeGreaterThan(1);
  });
});
