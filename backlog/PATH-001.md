# TASK PATH-001 — Lernweg

## Status
PASS (automated + browser check) — awaiting human acceptance

## Goal
Spec: [specs/features/PATH-001.md](../specs/features/PATH-001.md). Human decision 2026-12-09: path with chapters, stations freely selectable, start with this step before stars and toucan.

## Scope
Chapter grouping (pure, tested), `/units` as path, Today's poster wall replaced by the current chapter. The implementer uses the project-local Impeccable skill (`.claude/skills/impeccable/`) for design and review (AGENTS.md §12).

## Explicitly out of scope
Stars/scores, toucan, locking, content or order changes.

## Acceptance criteria
- [x] AC1 `groupChapters` + `chapterOf` (`src/lib/units/chapters.ts`), titles in `src/data/units/chapters.ts` keyed by the closing repaso; 7 unit tests (order, open chapter, level, missing title throws, real chapters cover all 33 units, each closed by a repaso)
- [x] AC2 `/units`: 8 chapter h2, 33 links in path order, one „Als Nächstes“ with `aria-current="step"`, one „Repaso“ per repaso, „Erledigt“ per completed unit (UnitsPage.test, e2e units.spec)
- [x] AC3 segments: `data-segment="done"` solid, `"ahead"` dashed `7 7`, SVG `aria-hidden` (e2e units.spec)
- [x] AC4 Today: only the current chapter (5 stations for chapter 2), „Ganzer Lernweg →“; all done → last chapter, all stamped (today.test)
- [x] AC5 browser 2026-12-09: 320, 375, 768, 1280 px — no horizontal overflow, no link < 44 px, no label taller than its row (rows grow, line positions measured with ResizeObserver); e2e 320 px test green
- [x] AC6 links in path order; focus ring from base styles; scroll to the next station uses `behavior: "auto"` under reduced motion
- [x] AC7 Impeccable context loaded, craft floor applied; detector `[]` on ChapterPath, CurrentChapter, units/page, page (after snapping 6 font sizes to the DESIGN.md ramp)
- [x] AC8 tsc 0, ESLint 0 errors (151 pre-existing warnings), Vitest 316/316 (`--maxWorkers=3`), Playwright 16/16 (1 worker, dev server of another session on :3000, same folder), build PASS

## Files likely involved
- `src/data/units/chapters.ts` (new), `src/lib/units/chapters.ts` (new) + test
- `src/app/units/page.tsx`, `src/app/page.tsx`
- `src/components/path/*` (new), `src/components/poster/PosterWall.tsx` (removed), `Stamp.tsx`
- `e2e/units.spec.ts`, `DESIGN.md`

## Tests / checks
tsc, ESLint, Vitest, Playwright, build, Impeccable detector, browser check 320/375 px + desktop.

## Evidence required to mark PASS
Command results and browser check notes.

## Handoff
- Files changed: new `src/lib/units/chapters.ts` (+ test), `src/data/units/chapters.ts`, `src/components/path/ChapterPath.tsx`, `src/components/path/CurrentChapter.tsx`; `src/app/units/page.tsx` (path), `src/app/units/layout.tsx` (title), `src/app/page.tsx` (current chapter instead of poster wall, link „Ganzer Lernweg →“); `Stamp.tsx` (size `xs`, 46 px); removed `src/components/poster/PosterWall.tsx`; tests `UnitsPage.test.tsx`, `today.test.tsx`, `e2e/units.spec.ts`; `DESIGN.md` (Lernweg replaces Plakatwand); spec `specs/features/PATH-001.md`.
- Evidence: see AC list.
- Risks: chapter titles are authored Spanish (no native-speaker review); the line is drawn after the first layout pass (no line in SSR/without ResizeObserver, decorative only); auto-scroll only on client navigation — a hard reload keeps the browser's restored scroll position.
- Next recommended task: human acceptance of PATH-001; then STAR-001 (stars per unit, needs ADR: game layer is a product decision per PRODUCT.md) and TUK-001 (toucan companion with stepwise hints).
