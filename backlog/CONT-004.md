# TASK CONT-004 — Einheit „Zahlen und Uhrzeit“ (u25)

## Status
PASS (automated evidence + browser check) — human feedback on the new sentences pending

## Goal
Spec: [specs/features/CONT-004.md](../specs/features/CONT-004.md). Human decision 2026-12-09: „Ja, bauen“ (numbers and time as an own unit, early in the path).

## What changed
- New `src/data/units/u25-hora.ts`: Salamanca language-school office (dialogue), Ciudad de México dance school on the phone (role-play); patterns „Son las ___. / Es la una.“, „Mi número es el ___. / Son ___ euros.“, „Empieza a las ___. / Está abierto de ___ a ___.“ (9–10 drills each); forms empezar with cerrar and terminar (14 form drills); 10 words; free speaking about the day by the clock.
- `src/data/units/index.ts`: u25 right after r01 (Szene 05), before u03, u04, u08, u05 which use times.
- `content.test.ts`: order test pins u25 after r01; 25 regular units.
- Found during the browser check (bug from the VAR-003 rollout, not only u25): at 320–375 px long single-word forms (compartimos u09, encontramos u17, jugábamos u21, viajaríamos u24, empezamos u15/u25) filled their column and touched the next form. `NoticeStep.tsx`: a soft hyphen before the coloured ending (compart-imos), or after the part shared with the infinitive for forms without coloured endings (viajar-íamos, jug-ábamos); `hyphens-auto` and `overflow-wrap:anywhere` as fallback. New UnitSession test for u24; the VAR-003 cell test expects the soft hyphen.

## Acceptance criteria
- [x] AC1 content integrity suite green for u25 (two words swapped: „el cuarto“ clashed with u05's accepted „el cuarto“ = Zimmer, „el curso“ with u15-w02)
- [x] AC2 order test pins u25 after r01; A1 before A2 holds
- [x] AC3 browser 2026-12-09: u25 steps 1–3 at 320, 375 px and desktop, no overflow, no form wider than its column; u09, u15, u17, u21, u24 tables measured at 320 px (u09, u17 also 375 px), all fit, breaks at the intended point
- [x] AC4 tsc 0, ESLint 0 errors (151 pre-existing warnings), Vitest 308/308 (`--maxWorkers=3`), build PASS, Playwright 16/16

## Evidence
See AC list. Playwright ran with 1 worker against the dev server of another session on :3000 (same folder, so the same code), because Next refuses a second dev server in the folder.

## Risks
- Sentences checked only by the self-evaluation tests, no native-speaker review.
- u25 is not part of a repaso block (r01 recycles u01/u07/u02, r02 u03/u04/u08); its items come back only through the review schedule.
- Only steps 1–3 of u25 were viewed in the browser; steps 4–8 use the same components as every unit and are covered by the generic E2E flow.

## Handoff
- Next: human feedback on u25; decision on an animals unit (proposed later and smaller).
