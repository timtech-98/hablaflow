/**
 * How often each unit drill was asked (ADR-013). Lets a restarted unit pick
 * other sentences from its pools. Local only; ids and counts, no answers.
 */

import type { SeenCounts } from "./plan";

const STORAGE_KEY = "hablaflow:unit-seen:v1";

/** Load the counter. Missing, unreadable or malformed data → empty. */
export function loadSeen(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || parsed.version !== 1) return {};
    const counts: Record<string, number> = {};
    if (typeof parsed.counts !== "object" || parsed.counts === null || Array.isArray(parsed.counts)) return {};
    for (const [id, value] of Object.entries(parsed.counts)) {
      if (typeof value === "number" && Number.isFinite(value) && value > 0) counts[id] = value;
    }
    return counts;
  } catch {
    return {};
  }
}

/** Count one more run for an item. Storage errors are ignored (variety is a nicety). */
export function recordSeen(itemId: string): void {
  try {
    const counts: SeenCounts = loadSeen();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, counts: { ...counts, [itemId]: (counts[itemId] ?? 0) + 1 } }),
    );
  } catch {
    // Storage full or unavailable: the next run simply picks at random.
  }
}
