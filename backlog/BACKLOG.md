# HablaFlow Backlog

Statuses: `FAIL` | `PASS` | `BLOCKED`

## VOC-001 — Active Recall Vocabulary Review (First Vertical Slice)

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| VOC-001-T1 | Repository inspection + planning | PASS | — | Planning session | Repo fully inspected, assessment produced, slice defined, all harness files reviewed |
| VOC-001-T2 | Finalize VOC-001 feature + learning specs | PASS | T1 | Planning session | Specs refined for active production (DE intent → ES output), ADR-001 created + approved, 8 task files with AC |
| VOC-001-T3 | Initialize project repository (Next.js + TS + Tailwind + tests) | PASS | T1, T2 | [VOC-001-T3.md](VOC-001-T3.md) | tsc OK, vitest 1/1 pass, dev server starts, harness at root |
| VOC-001-T4 | Data model types + seed vocabulary data (10 A1 items) | PASS | T3 | [VOC-001-T4.md](VOC-001-T4.md) | tsc OK, 8/8 tests pass (unique IDs, count, A1, fields, no prompt leaks) |
| VOC-001-T5 | Review state logic + scheduling + unit tests (pure TS) | PASS | T4 | [VOC-001-T5.md](VOC-001-T5.md) | tsc OK, 55/55 tests pass (session + scheduling + seed) |
| VOC-001-T6 | Minimal vocabulary review UI (React component) | PASS | T5 | [VOC-001-T6.md](VOC-001-T6.md) | tsc OK, 59/59 vitest pass, 2/2 Playwright pass, 4 UI tests + 1 E2E |
| VOC-001-T7 | localStorage persistence for attempts + schedule | PASS | T5, T6 | [VOC-001-T7.md](VOC-001-T7.md) | tsc OK, 66/66 vitest pass, lint clean, 3/3 Playwright pass, 7 unit + 1 E2E persistence tests |
| VOC-001-T8 | Integration + E2E test coverage (Playwright) | PASS | T7 | [VOC-001-T8.md](VOC-001-T8.md) | Existing evidence satisfies all implementable criteria; 0 new tests needed; due-item filtering deferred |
| VOC-001-T9 | Mobile layout, accessibility, error/empty/loading states | PASS | T6, T7 | [VOC-001-T9.md](VOC-001-T9.md) | tsc OK, 68/68 vitest, lint clean, 3/3 Playwright, viewport verified 320-1024px, keyboard walkthrough, contrast AA, 2 new tests |
| VOC-001-T10 | Fresh-agent review + human smoke test + close slice | PASS | T8, T9 | [VOC-001-T10.md](VOC-001-T10.md) | Automated review PASS, human ACCEPT (2026-08-05) |

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-001: localStorage for VOC-001 persistence | Approved | [docs/decisions/ADR-001.md](../docs/decisions/ADR-001.md) |

## Rules
- Only one implementation task should normally be active per builder agent.
- All tasks start FAIL. Only mark PASS when required evidence exists.
- Do not skip tasks or mark them done without evidence.
