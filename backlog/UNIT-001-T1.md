# UNIT-001-T1 — Unit domain, content integration, `/units` list, Today unit section

## Status
PASS (automated evidence; Human Gate deferred to final roadmap acceptance)

## Agent / model
`hablaflow-implementer` (Sonnet). Impeccable mandatory for the UI parts.

## Depends on
VOC-008-T4 PASS; content in `src/data/units/` (authored by orchestrator); ADR-006, ADR-007; spec `specs/features/UNIT-001.md`.

## Scope
1. Domain in `src/lib/units/`: `progress.ts`, `completion.ts`, `evaluation.ts` exactly as in spec section "Domain logic", with unit tests (pure, `now` injected).
2. Append `unitReviewItems` to `allItems`; update existing content/curriculum tests so they distinguish stage items from unit items without weakening them.
3. New content tests listed in the spec section "Content tests".
4. `/units` list page per spec.
5. Today unit section and primary-action rule per spec (Today tests updated/added).

## Not in scope
Unit flow `/units/[unitId]` (T2/T3) — the list may link to it; a minimal placeholder route is NOT allowed (404 is acceptable until T2).

## Acceptance
- Domain + content tests pass; tsc PASS; full Vitest and Playwright green; `/units` and Today verified at 320px and desktop; Impeccable evidence recorded; task file + BACKLOG updated.

## Evidence (implementer, 2026-12-07)

- `npx tsc --noEmit`: PASS.
- Vitest: 24 files, 310/310 passed (was 261; +49: domain progress/completion/evaluation, unit content tests, content/curriculum/eligibility partition tests, `/units` page tests, Today unit-section tests).
- Playwright: 45/45 passed (was 40; +5 in `e2e/units.spec.ts`, incl. 320px overflow/44px-target check). Run with a temporary config on port 3002 (scratchpad, not in repo) because a foreign `next start -p 3001` process (PID 16124, started 20:30 before this task, stale production build) occupied :3001 and was not killed. With the repo config, `reuseExistingServer` hit that stale server and the new tests failed there; the stale server must be stopped by the owner before running the repo config. 41 pre-existing tests passed on it too.
- `npm run build` not run (it would overwrite `.next` used by the foreign `next start` process); belongs to T4.
- Impeccable: PRODUCT.md context loaded, craft-floor applied, existing Mediterranean Modern language preserved (stone neutrals, white rounded cards, amber primary). Detector (`detect.mjs`) on `src/app/units/page.tsx` and `src/app/page.tsx`: no findings. Status badges use text (plus a check glyph marked aria-hidden for Erledigt), not color only. Targets >= 44px verified at 320px. No kicker, no nested cards, no new fonts/motion. ESLint: only the pre-existing `react-hooks/set-state-in-effect` pattern in `src/app/page.tsx` (same as `/review`); `/units` carries the same disable comment `/write` uses.

### Acceptance
- [x] Domain (`progress.ts`, `completion.ts`, `evaluation.ts`) pure with injected `now`, tested.
- [x] `unitReviewItems` appended to `allItems`; new export `stageItems` (the 60 stage items); stage/curriculum/eligibility/structural tests use `stageItems` where they assert stage membership or the 60/58/172 counts, plus new tests prove unit items never enter the stage queue and are included once scheduled.
- [x] Content tests per spec (`src/data/units/content.test.ts`).
- [x] `/units` list; Today unit section and primary-action rule.
- [x] 320px and desktop layout checked (E2E at 320px; desktop default viewport).

### Files
Created: `src/lib/units/progress.ts`, `completion.ts`, `evaluation.ts`, `src/lib/units/__tests__/{progress,completion,evaluation}.test.ts`, `src/data/units/content.test.ts`, `src/app/units/page.tsx`, `src/__tests__/UnitsPage.test.tsx`, `e2e/units.spec.ts`.
Changed: `src/data/content/index.ts`, `src/data/content/__tests__/content.test.ts`, `src/__tests__/curriculum.test.ts`, `src/lib/typed-production/__tests__/{eligibility,evaluation-structural}.test.ts`, `src/app/page.tsx`, `src/__tests__/today.test.tsx`.

### Decisions within spec gaps (no product decision)
- Today: when all units are completed and no reviews are due, "Heute lernen" stays amber primary (no unit to lead).
- Today "nothing available" state also shows the unit section (unit link primary).
- Re-completing a unit keeps the first `completedAt`; review data is written before unit progress so a partial failure is safely retryable.

### Deferred findings / risks
- Content note (not changed): `u01-p1-d2` target "¿Cómo te llamas?" equals an accepted variant of stage item `es-016`. The spec's content test only compares targets (passes); orchestrator may want to decide if variant overlap matters.
- Foreign stale server on :3001 (see above).
- `/units/[unitId]` returns 404 until T2 (as specified).
