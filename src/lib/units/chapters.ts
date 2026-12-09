/**
 * Chapters of the learning path (PATH-001): the run of units up to and
 * including the next repaso. Units after the last repaso form an open
 * trailing chapter.
 */

import type { LearningUnit } from "./types";

export interface ChapterTitle {
  titleEs: string;
  titleDe: string;
}

export interface Chapter extends ChapterTitle {
  /** 1-based chapter number. */
  number: number;
  /** Units of this chapter in path order. */
  units: LearningUnit[];
  /** Index of the chapter's first unit in the full unit list. */
  startIndex: number;
  /** Highest CEFR level among the chapter's units. */
  cefrLevel: LearningUnit["cefrLevel"];
}

/**
 * Group units into chapters. `titles` is keyed by the id of the repaso that
 * closes the chapter; a trailing chapter without a repaso uses `openTitle`.
 * Throws when a closed chapter has no title, so a new repaso cannot ship
 * without one.
 */
export function groupChapters(
  units: readonly LearningUnit[],
  titles: Readonly<Record<string, ChapterTitle>>,
  openTitle: ChapterTitle,
): Chapter[] {
  const chapters: Chapter[] = [];
  let current: LearningUnit[] = [];
  let startIndex = 0;

  const close = (title: ChapterTitle) => {
    chapters.push({
      ...title,
      number: chapters.length + 1,
      units: current,
      startIndex,
      cefrLevel: current.some((unit) => unit.cefrLevel === "A2") ? "A2" : "A1",
    });
    startIndex += current.length;
    current = [];
  };

  for (const unit of units) {
    current.push(unit);
    if (unit.kind === "repaso") {
      const title = titles[unit.id];
      if (title == null) throw new Error(`Missing chapter title for ${unit.id}`);
      close(title);
    }
  }
  if (current.length > 0) close(openTitle);
  return chapters;
}

/** Chapter that contains the unit with `unitId`, or null. */
export function chapterOf(chapters: readonly Chapter[], unitId: string): Chapter | null {
  return chapters.find((chapter) => chapter.units.some((unit) => unit.id === unitId)) ?? null;
}
