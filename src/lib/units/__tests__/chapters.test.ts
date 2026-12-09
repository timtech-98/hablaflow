import { describe, it, expect } from "vitest";
import { units } from "@/data/units";
import { chapters } from "@/data/units/chapters";
import { groupChapters, chapterOf } from "../chapters";
import type { LearningUnit } from "../types";

const unit = (id: string, kind: "unit" | "repaso" = "unit", cefrLevel: "A1" | "A2" = "A1") =>
  ({ id, kind, cefrLevel }) as LearningUnit;
const T = { titleEs: "T", titleDe: "T" };
const OPEN = { titleEs: "Open", titleDe: "Offen" };

describe("groupChapters (PATH-001)", () => {
  it("closes a chapter at each repaso and keeps order", () => {
    const list = [unit("a"), unit("b"), unit("r1", "repaso"), unit("c"), unit("r2", "repaso")];
    const result = groupChapters(list, { r1: T, r2: T }, OPEN);
    expect(result.map((c) => c.units.map((u) => u.id))).toEqual([["a", "b", "r1"], ["c", "r2"]]);
    expect(result.map((c) => c.number)).toEqual([1, 2]);
    expect(result.map((c) => c.startIndex)).toEqual([0, 3]);
  });

  it("puts units after the last repaso into an open chapter", () => {
    const result = groupChapters([unit("r1", "repaso"), unit("x")], { r1: T }, OPEN);
    expect(result[1]).toMatchObject({ titleEs: "Open", units: [{ id: "x" }] });
  });

  it("uses A2 when any unit in the chapter is A2", () => {
    const result = groupChapters([unit("a"), unit("b", "unit", "A2"), unit("r1", "repaso")], { r1: T }, OPEN);
    expect(result[0].cefrLevel).toBe("A2");
  });

  it("throws when a repaso has no chapter title", () => {
    expect(() => groupChapters([unit("r9", "repaso")], {}, OPEN)).toThrow(/r9/);
  });

  it("chapterOf finds the chapter of a unit", () => {
    const result = groupChapters([unit("a"), unit("r1", "repaso"), unit("b")], { r1: T }, OPEN);
    expect(chapterOf(result, "b")?.number).toBe(2);
    expect(chapterOf(result, "zz")).toBeNull();
  });
});

describe("real chapters", () => {
  it("cover every unit exactly once, in order, each closed by a repaso", () => {
    expect(chapters.flatMap((c) => c.units)).toEqual([...units]);
    for (const chapter of chapters) {
      expect(chapter.units.at(-1)?.kind, chapter.titleEs).toBe("repaso");
      expect(units.indexOf(chapter.units[0])).toBe(chapter.startIndex);
    }
    expect(chapters).toHaveLength(units.filter((u) => u.kind === "repaso").length);
  });

  it("have unique titles", () => {
    expect(new Set(chapters.map((c) => c.titleEs)).size).toBe(chapters.length);
  });
});
