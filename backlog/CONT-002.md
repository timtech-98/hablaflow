# TASK CONT-002 — Sechs A2-Einheiten

## Status
PASS (automated evidence + content self-review + browser check) — human acceptance pending

## Goal
Spec: [specs/features/CONT-002.md](../specs/features/CONT-002.md). Human (2026-12-08): „mach weiter mit den A2-Einheiten“. European Spanish model, Latin American forms accepted (ADR-010); the past tense (perfecto in Spain vs. indefinido in Latin America) is the main variety point.

## What changed
- `src/data/units/u13-oficina.ts` … `u18-charla.ts`: Beruf (perfecto), Reise erzählen (indefinido), Pläne (ir a, pensar, pronouns), Markt (prices, comparatives, póngame/deme), Problem lösen (perfecto, describing, ¿podría?), Smalltalk (weather, parecer, estar + gerund, llevar).
- `LearningUnit.cefrLevel` allows "A2"; `unitItemA2` helper sets the item level.
- Tests: 18 units, A1 before A2, item level = unit level; scene alternation now covers u07–u18; E2E list count 18.
- E2E fix: `unit-flow.spec.ts` checks the „Erledigt“ badge with `exact: true` (the u13 goal text „ob etwas schon erledigt ist“ matched the substring search).

## Acceptance criteria
- [x] AC1 — `content.test.ts` (18 units, levels, self-evaluation, examples, 121 review items unique)
- [x] AC2 — `variety.test.ts`
- [x] AC3 — browser: `/units` 18 posters, no overflow; `/units/u16` at 375 px shows „Szene 16 · A2“, no overflow
- [x] AC4 — see evidence

## Evidence (2026-12-08)
- `npx tsc --noEmit` — clean
- `npx eslint src e2e` — 0 errors, 0 warnings
- `npx vitest run` — 23 files, 250/250
- `npx playwright test` — 14/14 (20.5 s, after clearing `.next`; see risks)
- `npm run build` — PASS

## Risks
- Spanish content self-reviewed by the agent; no native-speaker review.
- Vision says German support should shrink at A2; prompts and translations work as in A1 (no UI change in this slice).
- `/units` does not separate A1 and A2 visually (level shows on Today and in the unit header only).
- E2E environment: after `npm run build`, the Playwright dev server was slow enough that 3–4 navigation tests timed out in parallel (also with the A2 units removed, so not caused by content). `rm -rf .next` before `npx playwright test` fixed it; serial run (`--workers=1`) also passed 14/14.

## Handoff
- Files: `src/data/units/u13…u18`, `helpers.ts`, `index.ts`, `content.test.ts`, `variety.test.ts`; `src/lib/units/types.ts`; `e2e/units.spec.ts`, `e2e/unit-flow.spec.ts`; spec, backlog.
- Next: human acceptance; possibly an A1/A2 divider on `/units` (UI slice with Impeccable) and less German support at A2.
