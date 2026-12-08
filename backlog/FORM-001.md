# TASK FORM-001 — Verbformen pro Einheit

## Status
PASS (automated evidence + browser check) — human acceptance pending

## Goal
Spec: [specs/features/FORM-001.md](../specs/features/FORM-001.md); [ADR-012](../docs/decisions/ADR-012.md). RES-002 E3: one verb per unit in all six persons (incl. wir / ihr / sie), shown in „Bemerken“ and drilled in „Bilden“.

## What changed
- `src/lib/units/types.ts`: `PERSONS`, `VerbForms`; `helpers.ts`: `formDrill` / `formDrillA2` (gap prompt „Setz „verb“ ein – person: „…___…““, bare form accepted).
- 24 regular units with a unique verb + tense (hablar … hacer; u19 ser, u20 venir, u21 jugar Imperfekt, u22 tener Indefinido, u23 enviar, u24 viajar Konditional); 4 drills each, always wir, ihr (ustedes accepted with note), sie.
- `NoticeStep.tsx`: forms table (caption „Formen von X, Tempus“, six rows, note, ustedes hint).
- `BuildStep.tsx`: form drills after the pattern drills with chip „verb · Tempus“ and own hint; part of the repeat round and the summary.
- `src/lib/units/items.ts`: `unitItems` = pattern drills + form drills + turns; form drills enter the review only when missed (ADR-011).

## Acceptance criteria
- [x] AC1 — content test „every unit has a verb in six forms with 4 gap drills“
- [x] AC2 — UnitSession „Forms (FORM-001)“ table test
- [x] AC3 — BuildStep form drill tests (chip, hint, repeat round, summary total)
- [x] AC4 — `completion.test.ts` missed form drill scheduled
- [x] AC5 — E2E full unit includes the form drills
- [x] AC6 — browser check, table fits 375 px
- [x] AC7 — see BACKLOG row 8c

## Risks
- Gap sentences are checked for correctness only by self-evaluation tests; no native-speaker review yet.

## Handoff
- Next: human acceptance.
