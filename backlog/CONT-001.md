# TASK CONT-001 — Sechs neue A1-Einheiten

## Status
PASS (automated evidence + content self-review + browser check) — human acceptance pending

## Goal
Spec: [specs/features/CONT-001.md](../specs/features/CONT-001.md). Human (2026-12-08): more units — Familie, Tagesablauf, Wohnen, Freizeit, Unterwegs, Arzt; European Spanish as model with Latin American hints (ADR-010).

## Acceptance criteria
- [x] AC1 — `src/data/units/content.test.ts` (12 units; all targets/variants self-evaluate; examples found; 79 review items unique)
- [x] AC2 — `src/data/units/variety.test.ts` (Latin-American-only ban list, both snapshots, scene alternation)
- [x] AC3 — browser: `/units` 12 posters, no horizontal overflow; `/units/u11` at 375 px renders, no overflow
- [x] AC4 — see evidence

## Evidence (2026-12-08, together with VAR-002)
- `npx tsc --noEmit` — clean
- `npx eslint src e2e` — 0 errors, 0 warnings
- `npx vitest run` — 23 files, 249/249
- `npx playwright test` — 14/14 (`units.spec.ts` now expects 12 units)
- `npm run build` — PASS
- Browser (dev server, user data untouched): `/units` intro text (Spain + Latin America), 12 posters with cycling colors; `/units/u11` desktop + 375 px

## Risks
- Spanish content written and self-reviewed by the agent; no native-speaker review. Regional notes kept to well-known items (voseo, chévere, la maría, coger vs tomar, almorzar, renta/arriendo, bloqueador).
- Poster colors repeat after six units (unit 7 = unit 1 color); acceptable, revisit if the wall grows further.
- No UI code changed apart from the `/units` intro text (content-only slice; Impeccable not required).

## Handoff
- Files: `src/data/units/u07-familia.ts`, `u08-dia.ts`, `u09-piso.ts`, `u10-tiempo-libre.ts`, `u11-transporte.ts`, `u12-farmacia.ts`, `index.ts`, `content.test.ts`, `variety.test.ts`; `e2e/units.spec.ts`; spec, backlog.
- Next: human acceptance of FLOW-001, VAR-002, CONT-001; then commit; later CONT-002 (A2 batch).
