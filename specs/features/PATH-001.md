# FEATURE — PATH-001 Lernweg

## Status
APPROVED — human, 2026-12-09 („Ja, loslegen“ on the proposal: path with chapters, stations freely selectable)

## User outcome
The learner sees the units as one path through chapters: where they are, what comes next, what is done. They can start any station, but the path shows the recommended order.

## Problem
`/units` shows 33 full-size posters in a 3-column grid, and the Today page repeats them as a 6-column poster wall. Human feedback 2026-12-09: „überall bunte Kästchen hintereinander … erschlagend … nichts strukturiert“. Wanted: a path from station to station with lines between them, like level maps in casual games.

## In scope
- Chapters derived from the unit order: a chapter is the run of units up to and including the next repaso (8 chapters today). Each chapter has an authored Spanish title and German subtitle; level (A1/A2) and progress („2 von 4“) derived from data.
- `/units` becomes the path: chapter headers, stations as small poster tiles that wind through a lane, connected by a line. Line segment after a completed station: solid ink. Ahead: dashed (DESIGN.md: dashed = not yet printed).
- Station states: geschafft (printed in scene color, stamp), als Nächstes (printed, larger, with goal and a start label), später (white, dashed edge, color strip). Repasos are visibly the chapter's finale.
- Every station stays a link (free choice, human decision 2026-12-09).
- On load the page scrolls so the next station is in view when it is not in the first screen.
- Today page: the 33-poster wall is replaced by the current chapter only (its stations as a short path) and a link to the full path.

## Out of scope
- Stars, scores or any new persistence (STAR-001, needs its own spec and ADR).
- The toucan companion (TUK-001).
- Locking stations.
- Changes to unit order or content.

## User flow
1. Learner opens Heute → sees the next unit poster and „Dein Kapitel“ with the chapter's stations.
2. „Ganzer Lernweg →“ opens `/units`, scrolled to the next station.
3. Learner taps any station → unit starts (`/units/[id]`), as today.

## Acceptance criteria
- [ ] AC1 Pure function groups `units` into chapters: every unit in exactly one chapter, order kept, each chapter ends with a repaso (except a possible trailing chapter without one), chapter titles exist for every chapter. Unit tests.
- [ ] AC2 `/units` renders one heading per chapter and one link per unit (33), exactly one „Als Nächstes“, one „Repaso“ label per repaso; completed units are announced „Erledigt“.
- [ ] AC3 Line segments: solid after completed stations, dashed otherwise; decorative only (`aria-hidden`).
- [ ] AC4 Today shows only the current chapter's stations (not all 33) and a link to `/units`; after the last chapter is completed it shows the last chapter.
- [ ] AC5 320 px, 375 px and desktop: no horizontal overflow, link targets ≥ 44 px, titles do not overlap the line or each other.
- [ ] AC6 Keyboard: stations reachable in path order with visible focus; screen-reader order = path order; `prefers-reduced-motion` disables the scroll animation.
- [ ] AC7 Impeccable used for design and review; detector 0 findings on changed files.
- [ ] AC8 tsc, ESLint 0 errors, Vitest, Playwright, build green.

## Edge cases
- No progress: chapter 1, station 1 is next; no scroll needed.
- All done: no „Als Nächstes“; every station stamped; Today shows the last chapter as complete.
- Progress out of order (later unit done, earlier not): each station shows its own state; „Als Nächstes“ = first not completed (existing `getNextUnit`).
- Unreadable storage: empty progress (existing loader).

## Data / persistence
None new. Reads `hablaflow:units:v1` as before. Chapter titles live next to the unit registry in `src/data/units/chapters.ts`.

## UX states
- Loading: plain ground, as before (no false content).
- Empty: fresh learner — path with station 1 as next.
- Error: storage unreadable → treated as empty progress.
- Success: completed stations stamped; chapter header „4 von 4 geschafft“.

## Accessibility
- Chapters are `section`s with `h2`; stations an ordered list per chapter; link name = Spanish title, German title, state.
- No color-only state: stamp + „Erledigt“ text for screen readers; dashed/solid lines are decorative.
- Touch targets ≥ 44 px.

## Learning-product note (AGENTS.md §8)
Navigation only; no learning mechanic changes. It supports the recommended order (A1 before A2, repaso after three units) without forcing it.

## Test evidence required
- Unit: chapter grouping.
- E2E: `/units` path structure and states, Today chapter strip, 320 px overflow/targets.
- Manual: browser at 320, 375 px and desktop.

## Follow-ups (each needs its own spec and human acceptance)
- STAR-001 Sterne pro Einheit (1–3, from first-try accuracy in „Bilden“/„Anwenden“; best result kept) — needs ADR (game layer is a product decision, PRODUCT.md).
- TUK-001 Tukan-Begleiter with stepwise hints that never reveal the answer.
