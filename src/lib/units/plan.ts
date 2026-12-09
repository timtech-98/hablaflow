/**
 * Session plan for „Bilden“ (ADR-013, VAR-003): which drills one run of a
 * unit asks. Pure — randomness and the seen counter are passed in.
 */

import type { ReviewItem } from "@/lib/types";
import type { LearningUnit, UnitPattern } from "./types";

export type SeenCounts = Readonly<Record<string, number>>;

export interface PlannedDrill {
  drill: ReviewItem;
  /** The pattern of a pattern drill; null for a form drill. */
  pattern: UnitPattern | null;
}

/** Persons every run's form drills cover (FORM-001: wir, ihr, sie). */
const REQUIRED_PERSONS = ["wir", "ihr", "sie (Mehrzahl)"] as const;

interface Ranked {
  item: ReviewItem;
  index: number;
  seen: number;
  key: number;
}

function rankPool(pool: readonly ReviewItem[], seen: SeenCounts, random: () => number): Ranked[] {
  return pool
    .map((item, index) => ({ item, index, seen: seen[item.id] ?? 0, key: random() }))
    .sort((a, b) => a.seen - b.seen || a.key - b.key || a.index - b.index);
}

function inAuthoredOrder(chosen: Ranked[]): ReviewItem[] {
  return [...chosen].sort((a, b) => a.index - b.index).map((entry) => entry.item);
}

/** `k` items of the pool: least seen first, ties by `random`, returned in authored order. */
export function pickVaried(
  pool: readonly ReviewItem[],
  k: number,
  seen: SeenCounts,
  random: () => number,
): ReviewItem[] {
  if (pool.length <= k) return [...pool];
  return inAuthoredOrder(rankPool(pool, seen, random).slice(0, k));
}

/** Tag value of a form drill, e.g. `verb` → "comer". */
export function formTag(item: ReviewItem, name: "verb" | "person"): string | null {
  const tag = item.tags.find((candidate) => candidate.startsWith(`${name}:`));
  return tag == null ? null : tag.slice(name.length + 1);
}

/** Verb class by ending: "ar", "er", "ir" (reflexive „-se“ ignored). */
export function verbClass(verb: string | null): string {
  return (verb ?? "").replace(/se$/, "").slice(-2);
}

/**
 * `k` form drills: one each for wir, ihr, sie (if the pool has them), then the
 * rest; among equally seen drills a verb class not yet chosen wins.
 */
export function pickFormDrills(
  pool: readonly ReviewItem[],
  k: number,
  seen: SeenCounts,
  random: () => number,
): ReviewItem[] {
  if (pool.length <= k) return [...pool];
  const ranked = rankPool(pool, seen, random);
  const chosen: Ranked[] = [];
  const classes = new Set<string>();

  function take(candidates: Ranked[]) {
    const open = candidates.filter((entry) => !chosen.includes(entry));
    if (open.length === 0) return;
    const leastSeen = open[0].seen;
    const pick =
      open.find((entry) => entry.seen === leastSeen && !classes.has(verbClass(formTag(entry.item, "verb")))) ??
      open[0];
    chosen.push(pick);
    classes.add(verbClass(formTag(pick.item, "verb")));
  }

  for (const person of REQUIRED_PERSONS) {
    if (chosen.length >= k) break;
    take(ranked.filter((entry) => formTag(entry.item, "person") === person));
  }
  while (chosen.length < k) take(ranked);
  return inAuthoredOrder(chosen);
}

/**
 * The drills of one run: pattern drills (pattern by pattern, or interleaved
 * for a repaso — REP-001), then form drills. Units without `drillsPerRun`
 * ask every drill in authored order.
 */
export function planSession(
  unit: LearningUnit,
  seen: SeenCounts = {},
  random: () => number = Math.random,
): PlannedDrill[] {
  const perRun = unit.drillsPerRun;
  const perPattern = unit.patterns.map((pattern) =>
    (perRun ? pickVaried(pattern.drills, perRun.pattern, seen, random) : pattern.drills).map((drill) => ({
      drill,
      pattern,
    })),
  );
  const patternDrills =
    unit.kind === "repaso"
      ? Array.from({ length: Math.max(0, ...perPattern.map((list) => list.length)) }, (_, round) =>
          perPattern.flatMap((list) => (round < list.length ? [list[round]] : [])),
        ).flat()
      : perPattern.flat();
  const formPool = unit.forms?.drills ?? [];
  const formDrills = perRun ? pickFormDrills(formPool, perRun.forms, seen, random) : formPool;
  return [...patternDrills, ...formDrills.map((drill) => ({ drill, pattern: null }))];
}
