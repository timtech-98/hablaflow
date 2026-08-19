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

## VOC-002 — Review Queue v1

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| VOC-002-T1 | Planning: specs, backlog, queue rules | PASS | — | Planning session | Feature spec, learning spec, backlog tasks created |
| VOC-002-T2 | Pure domain: queue selection logic + unit tests | PASS | T1 | [VOC-002-T2.md](VOC-002-T2.md) | tsc OK, 80/80 vitest pass (12 new queue tests) |
| VOC-002-T3 | Wire queue into review page + empty state | PASS | T2 | [VOC-002-T3.md](VOC-002-T3.md) | tsc OK, 80/80 vitest, 3/3 Playwright |
| VOC-002-T4 | Integration verification + human gate | PASS | T3 | [VOC-002-T4.md](VOC-002-T4.md) | tsc OK, 80/80 vitest, 6/6 Playwright, 14/14 AC, human ACCEPT (2026-08-06) |

## VOC-003 — Minimal Today Entry Point

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| VOC-003-T1 | Planning: specs, backlog, product decisions | PASS | — | Planning session | Feature spec, learning spec, backlog created; 3 human decisions identified |
| VOC-003-T2 | Today entry UI + routing integration | PASS | T1 + human decisions | [VOC-003-T2.md](VOC-003-T2.md) | tsc OK, 83/83 vitest, 6/6 Playwright |
| VOC-003-T3 | Verification + human gate | PASS | T2 | [VOC-003-T3.md](VOC-003-T3.md) | tsc OK, 83/83 vitest, 9/9 Playwright, 13/13 AC; human ACCEPT (2026-08-06) |

## VOC-004 — Content Foundation v1

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| VOC-004-T1 | Planning: content architecture decisions | PASS | VOC-003 | Planning session | Opus decisions A–F resolved, feature spec + learning spec + ADR-002 + task files created |
| VOC-004-T2 | Content foundation implementation | PASS | T1 | [VOC-004-T2.md](VOC-004-T2.md) | tsc OK, 90/90 vitest, 9/9 Playwright, 7 new content tests |
| VOC-004-T3 | Integration verification + human gate | PASS | T2 | [VOC-004-T3.md](VOC-004-T3.md) | tsc OK, 90/90 vitest, 10/10 Playwright, 15/15 AC, es-* loop E2E proven; human ACCEPT (2026-08-06) |

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-002: Content Foundation — TypeScript files by topic | Approved | [docs/decisions/ADR-002.md](../docs/decisions/ADR-002.md) |

## VOC-005 — Learning Path v1

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| VOC-005-T1 | Planning: curriculum + learning path decisions | PASS | VOC-004 | Planning session + amendment | Opus decisions A–N resolved, feature spec + learning spec + ADR-003 + task files created |
| VOC-005-T2 | Curriculum + learning path implementation | PASS | T1 | [VOC-005-T2.md](VOC-005-T2.md) | tsc OK, 110/110 vitest, 17/17 Playwright, 20 new unit tests, 7 new E2E tests |
| VOC-005-T3 | Integration verification + human gate | PASS | T2 | [VOC-005-T3.md](VOC-005-T3.md) | tsc OK, 110/110 vitest, 17/17 Playwright, 22/22 AC; human ACCEPT (2026-08-06) |

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-003: Curriculum Progression — Stage-based with derived state | Approved | [docs/decisions/ADR-003.md](../docs/decisions/ADR-003.md) |

## VOC-006 — A1 Core Content v1

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| VOC-006-T1 | A1 core content planning | PASS | OPUS | VOC-005 | Planning session | Decisions A–L resolved, feature spec + learning spec + content plan + task files created |
| VOC-006-T2 | Content Batch A: Stages 4–6 (21 items) | PASS | SONNET | T1 + HUMAN ACCEPT | [VOC-006-T2.md](VOC-006-T2.md) | tsc OK, 110/110 vitest, 17/17 Playwright, allItems=37, curriculum 6 stages |
| VOC-006-T3 | Content Batch B: Stages 7–10 (23 items) + validation | PASS | SONNET | T2 | [VOC-006-T3.md](VOC-006-T3.md) | tsc OK, 119/119 vitest, 17/17 Playwright, allItems=60, curriculum 10 stages |
| VOC-006-T4 | Integration verification + human gate | PASS | SONNET | T3 | [VOC-006-T4.md](VOC-006-T4.md) | tsc OK, 119/119 vitest, 17/17 Playwright, allItems=60, 10 stages; HUMAN ACCEPTED (2026-08-06) |

**VOC-006 Status: COMPLETE — HUMAN ACCEPTED (2026-08-06)**

## UI-001 — UI Hygiene: Accessibility & Usability

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| UI-001-T1 | Contrast, exit control, touch targets, ARIA | PASS | SONNET | VOC-006 | [UI-001-T1.md](UI-001-T1.md) | tsc OK, 119/119 vitest, 19/19 Playwright (+2 new), Impeccable 19/20 |

## VOC-007 — Listening Foundation v1

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| VOC-007-T1 | Listening Foundation planning | PASS | OPUS | VOC-006, UI-001 | Planning session | Decisions A–Q resolved, feature spec + learning spec + ADR-004 + task files created |
| VOC-007-T2 | TTS utility + Listening domain logic + tests | PASS | SONNET | T1 + HUMAN ACCEPT | [VOC-007-T2.md](VOC-007-T2.md) | tsc OK, 149/149 vitest (30 new), no UI code |
| VOC-007-T3 | Listening UI + route + Today integration + Impeccable | PASS | SONNET | T2 | [VOC-007-T3.md](VOC-007-T3.md) | tsc OK, 179/179 vitest, 28/28 Playwright, Impeccable 19/20 |
| VOC-007-T4 | Integration verification + human gate | PASS | SONNET | T3 | [VOC-007-T4.md](VOC-007-T4.md) | tsc OK, 179/179 vitest, 28/28 Playwright, all AC verified; human ACCEPT (2026-08-20) |

**VOC-007 Status: COMPLETE — HUMAN ACCEPTED (2026-08-20)**

Human-gate follow-up: Shared content correction for `voc-001-10`; 53/53 focused content and renderer tests pass.

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-004: Modality Architecture — Route-per-modality, no shared abstraction | Approved | [docs/decisions/ADR-004.md](../docs/decisions/ADR-004.md) |

## Rules
- Only one implementation task should normally be active per builder agent.
- All tasks start FAIL. Only mark PASS when required evidence exists.
- Do not skip tasks or mark them done without evidence.
