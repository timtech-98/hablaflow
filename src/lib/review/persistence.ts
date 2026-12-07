/**
 * Temporary localStorage persistence for VOC-001 review data.
 *
 * Stores ReviewAttempt records and ReviewSchedule state per item.
 * This is NOT the final persistence architecture (see ADR-001).
 *
 * Pure TypeScript — no React, no DOM rendering, no browser globals
 * beyond localStorage itself.
 */

import type { ReviewAttempt, ReviewSchedule } from "@/lib/types";

const STORAGE_KEY = "hablaflow:voc-001:v1";

/** Shape of the persisted data. */
export interface PersistedReviewData {
  version: 1;
  attempts: ReviewAttempt[];
  schedules: Record<string, ReviewSchedule>;
}

function emptyData(): PersistedReviewData {
  return { version: 1, attempts: [], schedules: {} };
}

/**
 * Load persisted review data from localStorage.
 *
 * Returns empty data if nothing is stored, storage is unavailable,
 * or the stored value is malformed.
 */
export function loadReviewData(): PersistedReviewData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return emptyData();

    const parsed = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.attempts) ||
      typeof parsed.schedules !== "object" ||
      parsed.schedules === null
    ) {
      return emptyData();
    }
    return parsed as PersistedReviewData;
  } catch {
    return emptyData();
  }
}

/**
 * Strict readability check for writers that must not overwrite stored data:
 * true if nothing is stored or the stored value is valid; false if it is
 * malformed, has an invalid shape, or storage cannot be read.
 */
export function isReviewDataWritable(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return true;
    const parsed = JSON.parse(raw);
    return (
      typeof parsed === "object" &&
      parsed !== null &&
      parsed.version === 1 &&
      Array.isArray(parsed.attempts) &&
      typeof parsed.schedules === "object" &&
      parsed.schedules !== null
    );
  } catch {
    return false;
  }
}

/**
 * Save review data to localStorage.
 *
 * Throws if localStorage is unavailable or write fails (e.g. quota exceeded).
 */
export function saveReviewData(data: PersistedReviewData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * Add a review attempt and persist.
 *
 * Appends the attempt to the stored list.
 */
export function persistAttempt(attempt: ReviewAttempt): void {
  const data = loadReviewData();
  data.attempts.push(attempt);
  saveReviewData(data);
}

/**
 * Load the schedule for a specific item, or null if none exists.
 */
export function loadSchedule(itemId: string): ReviewSchedule | null {
  const data = loadReviewData();
  return data.schedules[itemId] ?? null;
}

/**
 * Save/update a schedule for an item and persist.
 */
export function persistSchedule(schedule: ReviewSchedule): void {
  const data = loadReviewData();
  data.schedules[schedule.itemId] = schedule;
  saveReviewData(data);
}

/**
 * Persist both an attempt and a schedule update atomically.
 *
 * This avoids two separate read-write cycles.
 */
export function persistAttemptAndSchedule(
  attempt: ReviewAttempt,
  schedule: ReviewSchedule,
): void {
  const data = loadReviewData();
  data.attempts.push(attempt);
  data.schedules[schedule.itemId] = schedule;
  saveReviewData(data);
}

/** Exported for testing — the storage key used. */
export const STORAGE_KEY_FOR_TEST = STORAGE_KEY;
