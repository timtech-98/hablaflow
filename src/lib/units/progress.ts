/**
 * Learning-unit progress storage (ADR-007 §2).
 *
 * Separate key from the review data. Steps inside a unit are not persisted.
 */

import type { LearningUnit } from "./types";

const STORAGE_KEY = "hablaflow:units:v1";

export interface UnitProgress {
  version: 1;
  completed: Record<string, { completedAt: number }>;
}

export function emptyUnitProgress(): UnitProgress {
  return { version: 1, completed: {} };
}

/** Load unit progress. Missing, unreadable or malformed data → empty progress. */
export function loadUnitProgress(): UnitProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return emptyUnitProgress();
    const parsed = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      parsed.version !== 1 ||
      typeof parsed.completed !== "object" ||
      parsed.completed === null ||
      Array.isArray(parsed.completed)
    ) {
      return emptyUnitProgress();
    }
    const completed: UnitProgress["completed"] = {};
    for (const [id, entry] of Object.entries(parsed.completed)) {
      const at = (entry as { completedAt?: unknown } | null)?.completedAt;
      if (typeof at === "number" && Number.isFinite(at)) {
        completed[id] = { completedAt: at };
      }
    }
    return { version: 1, completed };
  } catch {
    return emptyUnitProgress();
  }
}

/**
 * Strict readability check for writers that must not overwrite stored data:
 * true if nothing is stored or the stored value is valid; false otherwise.
 */
export function isUnitProgressWritable(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return true;
    const parsed = JSON.parse(raw);
    return (
      typeof parsed === "object" &&
      parsed !== null &&
      parsed.version === 1 &&
      typeof parsed.completed === "object" &&
      parsed.completed !== null &&
      !Array.isArray(parsed.completed)
    );
  } catch {
    return false;
  }
}

/** Save unit progress. Throws if storage is unavailable or full. */
export function saveUnitProgress(progress: UnitProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function isCompleted(progress: UnitProgress, unitId: string): boolean {
  return progress.completed[unitId] != null;
}

/** First unit (in registry order) that is not completed, or null if all are. */
export function getNextUnit(
  units: readonly LearningUnit[],
  progress: UnitProgress,
): LearningUnit | null {
  return units.find((unit) => !isCompleted(progress, unit.id)) ?? null;
}

/** Exported for testing — the storage key used. */
export const UNIT_STORAGE_KEY_FOR_TEST = STORAGE_KEY;
