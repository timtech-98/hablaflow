# TASK LOOP-001 — Fehlerschleife in der Einheit

## Status
PASS (automated evidence + browser check) — human acceptance pending

## Goal
Spec: [specs/features/LOOP-001.md](../specs/features/LOOP-001.md); decision: [ADR-011](../docs/decisions/ADR-011.md). Human (2026-12-08): „Ja, E1 starten“ (RES-002 E1). Items missed on the first try come back once at the end of „Bilden“ and „Anwenden“, and are scheduled for the next day. The Impeccable skill was used for the UI part (craft floor, detector, browser check).

## What changed
- `src/lib/units/completion.ts`: `completeUnit(…, missedItemIds)` schedules missed items (new: 1-day schedule; existing: interval 1, `nextReview` = earlier of existing and tomorrow); ignores ids outside the unit; idempotent; returns `missedCount`.
- `src/data/units/index.ts`: `unitPracticeItems` (unit items outside `reviewItemIds`); `src/data/content/index.ts`: `allItems` = stage items, then unit review items, then the other unit items.
- `src/components/units/BuildStep.tsx`: repeat round after the last drill („Noch einmal · n von M“), with no result reported again.
- `src/components/units/RolePlayStep.tsx`: section „Noch einmal“ after the conversation, one missed turn at a time with the partner line and replay; „Weiter“ only afterwards.
- `src/components/units/ui.tsx`: `RepeatIntro` (status line „Diese N Sätze saßen beim ersten Mal nicht. Noch ein Versuch, dann geht es weiter.“).
- `src/components/units/FinishStep.tsx`: passes missed ids; sentence e.g. „9 Sätze kommen in 24 Stunden in deine Wiederholung, darunter 3, die heute noch nicht saßen.“
- Empty-state copy on Today and `/review` now mentions that what did not work also comes back.
- Tests: `completion.test.ts` (+6), `UnitSession.test.tsx` (+4, existing flows adjusted to the repeat round), content tests for the new `allItems` order, `e2e/unit-flow.spec.ts` (repeat rounds, missed turn scheduled and due on Today).

## Acceptance criteria
- [x] AC1 — `completion.test.ts`: missed non-review item scheduled; missed review item counted once; existing later review moved to tomorrow with interval 1; earlier due date kept; foreign ids ignored; idempotent with a later time
- [x] AC2 — `BuildStep repeat round` tests: drills 2 and 4 missed → „Noch einmal · 1 von 2“, status line, focus in input, a repeat miss adds no round, `onDrillResult` called once per drill; no round when nothing missed
- [x] AC3 — `Step 4 — Anwenden repeat round`: missed turn returns in region „Noch einmal“ with partner line; no „Weiter“ until answered; then „Weiter“ focused, conversation keeps 4 lines
- [x] AC4 — `reviewSentence` test (all variants) and summary test in the full flow
- [x] AC5 — content tests: `allItems` tail = every unit item, ids unique; variety and evaluation checks run over all unit items
- [x] AC6 — E2E full unit: repeat rounds in „Bilden“ and „Anwenden“, missed role-play turn stored, Today shows 7 due after two days (6 review items + missed turn)
- [x] AC7 — browser check (375 px and desktop, `/units/u01`): repeat rounds render, no horizontal overflow, focus moves to the input, then to „Weiter“; Impeccable detector 0 findings on changed UI files; learner storage unchanged (check stopped before step 6)
- [x] AC8 — see evidence

## Evidence (2026-12-08)
- `npx tsc --noEmit` — clean
- `npx eslint src e2e` — 0 errors, 0 warnings
- `npx vitest run` — 23 files, 260/260
- `npx playwright test` — 14/14 (20.2 s, after clearing `.next` and stopping the preview server, which blocks a second dev server)
- `npm run build` — PASS
- `node .claude/skills/impeccable/scripts/detect.mjs` on BuildStep, RolePlayStep, FinishStep, ui.tsx — no findings

## Risks
- When the last drill is missed, it comes back immediately (its answer was just shown). Acceptable for one round; a later slice could shuffle the repeat order.
- Drill prompts now can appear in the review without their pattern frame (ADR-011 consequences); not reviewed prompt by prompt.
- A missed item that is already due keeps its earlier date and is not counted in the finish sentence.
- E2E: the app preview server on port 3000 must be stopped before `npx playwright test` (Next refuses a second dev server in the same folder).

## Handoff
- Next: human acceptance (try one unit with a deliberate mistake). Further RES-002 slices on request: E5 order (small), E7 free speaking (small), E2/E3 vocabulary and forms (medium).
