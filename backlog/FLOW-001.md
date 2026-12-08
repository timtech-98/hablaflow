# TASK FLOW-001 — Ein Lernweg

## Status
PASS (automated evidence + browser check) — human acceptance pending

## Goal
One way to learn: units teach, „Wiederholen“ keeps it. Spec: [specs/features/FLOW-001.md](../specs/features/FLOW-001.md). Decision: [ADR-008](../docs/decisions/ADR-008.md). UI work followed DESIGN.md / Impeccable (Poster Owns The Color: the review band switches color per mode).

## Human input (2026-12-08)
Today felt inconsistent (unclear where „3 Ausdrücke bereit“ came from, why learn there when units are the learning, listening/writing as separate tabs). Approved proposal: units as the only path, one mixed review, nav Heute · Einheiten · Wiederholen. Variety decision recorded separately (ADR-009, implemented in VAR-001).

## Acceptance criteria
- [x] AC1 Nav exactly Heute, Einheiten, Wiederholen; `/listen`, `/write` → `/review`, `/learn` → `/units` — `e2e/review.spec.ts` „navigation …“
- [x] AC2 Today offers no unscheduled phrases; panel states due / all fresh / nothing yet, with sources and estimate — `today.test.tsx` (6 tests)
- [x] AC3 Primary rule: due → „Jetzt wiederholen“ primary, else unit; on narrow screens the primary review panel comes first — `today.test.tsx`, `units.spec.ts`, browser 375 px
- [x] AC4 Queue: due scheduled only, most overdue first, max 10 — `practice.test.ts`
- [x] AC5 Mode rotation incl. template and no-voice fallbacks — `practice.test.ts`
- [x] AC6 All modes persist the shared schedule; save error visible, card stays — `PracticeSession.test.tsx` (6 tests), `review.spec.ts`
- [x] AC7 Empty, nothing-due, completion states — `units.spec.ts`, `unit-flow.spec.ts`, `review.spec.ts`
- [x] AC8 Removed `/learn`, `/listen`, `/write`, stage curriculum + progression, old session components; stage items with existing schedules still reviewed (`allItems` unchanged; label „früheren Übungen“)
- [x] AC9 320 px review card without overflow, 44 px controls — `review.spec.ts`; checks green

## Evidence
- `npx tsc --noEmit` — clean
- `npx vitest run` — 22 files, 243/243 (fewer than before because tests of removed modules were deleted)
- `npx playwright test` — 14/14
- `npx eslint src e2e` — 0 errors, 0 warnings (the 4 earlier set-state-in-effect errors were in removed files)
- `npm run build` — PASS, routes `/`, `/review`, `/units`, `/units/[unitId]`
- Impeccable detector on changed UI files — 0 findings
- Browser (1280 × 800 and 375 px, seeded data, user data backed up and restored): Today panel with sources, Escribe (verde) → Habla (fucsia) band switch, feedback states, mobile order

## Risks
- Listening ratings now move the production schedule (dictation is graded on the Spanish text).
- Without a Spanish browser voice, Hören falls back to Schreiben; real TTS not verifiable in the embedded browser.
- The 60 stage phrases are no longer offered to new learners until VAR-001/CONT slices fold them into units.

## Handoff
- Files: `src/lib/review/practice.ts` (+ tests), `src/lib/review/next-due.ts` (moved), `src/components/PracticeSession.tsx`, `src/app/review/page.tsx`, `src/app/page.tsx`, `src/components/shell/{AppHeader,SessionHeader}.tsx`, `next.config.ts`, `src/lib/listening/tts.ts` (`waitForSpanishVoice`); removed learn/listen/write routes, ReviewSession, ListeningSession, TypedProductionSession, ModalityBand, curriculum, progression, queue, review/session and their tests; E2E rewritten (`review.spec.ts`), docs ADR-008/009, spec, backlog.
- Next: VAR-001 (Latin American variety).
