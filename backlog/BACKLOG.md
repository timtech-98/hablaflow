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

## UI-002 — Schreibübung auffindbar (resolves VOC-008 D1)

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| UI-002-T1 | Always-visible Today link with due count; explanatory `/write` empty states with next due time | PASS (automated) | OPUS | VOC-008, UNIT-001 | [UI-002-T1.md](UI-002-T1.md) | tsc PASS, Vitest PASS (+7 tests), Playwright 50/50, Impeccable detector 1 false positive |

## UI-003 — Redesign „Cartel de la Movida“

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| UI-003 | Full visual redesign: poster world, global navigation, Today poster + poster wall, units gallery, unit scene band, stamp moment, practice bands | PASS (automated + finish review) — awaiting user look-and-feel acceptance | OPUS | UI-002 | [UI-003.md](UI-003.md) | 397/397 Vitest, 50/50 Playwright, build OK, detector 0, finish review fixes applied, DESIGN.md |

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

## VOC-008 — Typed Production v1

| ID | Task | Status | Agent / Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| VOC-008-T1 | Typed Production planning | PASS | OPUS | VOC-007, UI-001 | [VOC-008-T1.md](VOC-008-T1.md) | Decisions A–V resolved; feature, evaluation, learning, audit, ADR and task contracts created; tsc PASS; 180/180 Vitest |
| VOC-008-T2 | Typed evaluation, content fairness, and session domain | PASS | CODEX (HUMAN OVERRIDE) | T1 + HUMAN ACCEPT | [VOC-008-T2.md](VOC-008-T2.md) | tsc PASS; focused 67/67; full Vitest 230/230; 60 items / 58 suitable / 172 forms; no UI or schema change |
| VOC-008-T3 | `/write` UI, shared schedule, Today integration, Impeccable | PASS | `hablaflow-implementer` / SONNET | T2 | [VOC-008-T3.md](VOC-008-T3.md) | tsc PASS; Vitest 261/261 (+31); Playwright 39/39 (+11); Impeccable audit 19/20, detector 1 verified false positive; no schema/persistence/content change |
| VOC-008-T4 | Final integration, fresh review, Human Gate | PASS (automated); Human Gate DEFERRED | `hablaflow-implementer` / SONNET | T3 | [VOC-008-T4.md](VOC-008-T4.md) | tsc PASS; Vitest 261/261; Playwright 40/40 (+1 cross-route); build PASS; structured self-review, no in-contract defects; Human Gate DEFERRED to final roadmap acceptance (human instruction 2026-12-07) |

**VOC-008 Status: IMPLEMENTATION COMPLETE (T1–T4 PASS, automated evidence) — NOT HUMAN ACCEPTED. Human Gate DEFERRED to final roadmap acceptance (human instruction 2026-12-07).**

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-005: Typed Production — separate route, shared productive schedule | Approved — 2026-08-20 | [docs/decisions/ADR-005.md](../docs/decisions/ADR-005.md) |

## UNIT-001 — Lerneinheiten v1

**Process (human instruction 2026-12-07):** the human asked to work through the whole ADR-006 roadmap autonomously and to present the finished app once. Per-slice Human Gates are therefore deferred to one final acceptance. Orchestrator decisions taken under this mandate: Spanish variety = Spain (es-ES), see ADR-007 and unit content; SPK-002 (AI conversation) not started — needs an API key decision by the human.

| ID | Task | Status | Agent / Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| UNIT-001-T0 | Planning: spec, ADR-007, 6 units of content | PASS | OPUS | ADR-006 | [spec](../specs/features/UNIT-001.md) | tsc PASS; content check: unique ids, all targets self-evaluate correct, all dialogue examples found, 38 review items without duplicate targets |
| UNIT-001-T1 | Domain, content integration, `/units`, Today section | PASS (automated) | `hablaflow-implementer` / SONNET | T0 | [UNIT-001-T1.md](UNIT-001-T1.md) | tsc PASS; Vitest 310/310 (+49); Playwright 45/45 (+5, run on :3002 because a foreign stale server held :3001); Impeccable detector clean; build deferred to T4 |
| UNIT-001-T2 | Steps 1–3 + speak control | PASS (automated) | `hablaflow-implementer` / SONNET | T1 | [UNIT-001-T2.md](UNIT-001-T2.md) | tsc PASS; Vitest 351/351 (+41); Playwright 48/48 (+3); Impeccable detector reviewed; temporary steps 4-6 pass-through left for T3; build deferred to T4 |
| UNIT-001-T3 | Steps 4–6 + persistence + E2E | PASS (automated) | `hablaflow-implementer` / SONNET | T2 | [UNIT-001-T3.md](UNIT-001-T3.md) | tsc PASS; Vitest 372/372 (+21); Playwright 50/50 (+2); `npm run build` PASS; Impeccable detector clean |
| UNIT-001-T4 | Integration verification + independent review | PASS (automated) | OPUS + reviewer | T3 | [UNIT-001-T4.md](UNIT-001-T4.md) | tsc PASS; Vitest 389/389; Playwright 50/50; build PASS; independent review: 0 critical/high, 11 code + content findings fixed; browser walkthrough of u02 |

**UNIT-001 Status: IMPLEMENTATION COMPLETE (automated evidence) — NOT HUMAN ACCEPTED. Final human acceptance pending (script in UNIT-001-T4.md).**

| Decision | Status | File |
|---|---|---|
| ADR-007: Units content model, progress storage, speech input | Approved — 2026-12-07 | [docs/decisions/ADR-007.md](../docs/decisions/ADR-007.md) |

## RES-001 — Lernforschung & Konzept-Check

| ID | Task | Status | Depends on | Detail | Evidence |
|---|---|---|---|---|---|
| RES-001 | Research-based review of learning concept vs. vision and implementation | PASS | VOC-007 | [RES-001](../docs/research/RES-001-lernforschung-und-konzept-check.md) | ~25 sources (meta-analyses, standard works, Instituto Cervantes, FSI); findings B1–B11, S1–S5, principles P1–P8, gap table, proposal §6 |
| RES-002 | Quality check of units u01–u18: length, repetition, vocabulary recycling, order, vocabulary/conjugation | PASS | CONT-002 | [RES-002](../docs/research/RES-002-einheiten-qualitaetscheck.md) | Measured all 18 units (241 tasks, 715 word forms, 70 % in one unit only, 3 we-forms); recommendations E1–E7; E1 → LOOP-001; E2–E7 → row 8c |

**Realignment accepted (2026-12-07):** learning unit becomes the central building block — see [ADR-006](../docs/decisions/ADR-006.md). Still open (RES-001 §7): Spanish variety (decide before PAT-001), AI API key (decide before SPK-002), process slimming.

## FLOW-001 — Ein Lernweg

| ID | Task | Status | Model | Depends on | Detail | Evidence |
|---|---|---|---|---|---|---|
| FLOW-001 | One path: Today/nav rebuilt, mixed review, retired routes redirect | PASS (automated) — awaiting human acceptance | OPUS | UI-003 | [FLOW-001.md](FLOW-001.md) | tsc PASS; Vitest 243/243; Playwright 14/14; lint 0 errors; build PASS; Impeccable detector 0; browser check 1280 + 375 px |

## Roadmap after realignment (ADR-006)

Planned order only. Each slice needs its own spec and human acceptance before implementation.

| Order | Slice | Status | Purpose |
|---|---|---|---|
| 1 | VOC-008-T3/T4 — typed production UI | T3, T4 PASS (automated); Human Gate deferred to final roadmap acceptance | Answer evaluation for the unit's "build" step |
| 2–5 | **UNIT-001 — Lerneinheiten v1** (merges PAT-001, INP-001, UNIT-001, SPK-001; see [spec](../specs/features/UNIT-001.md), [ADR-007](../docs/decisions/ADR-007.md)) | PASS (automated) — awaiting final human acceptance | 6 A1 units: dialogue input, patterns + grammar, drills, role-play, shadowing, speech input, review hand-off |
| 6 | **FLOW-001 — Ein Lernweg** ([spec](../specs/features/FLOW-001.md), [ADR-008](../docs/decisions/ADR-008.md)) | PASS (automated) — awaiting human acceptance | Units are the only path; one mixed review (Hören/Schreiben/Sprechen); nav Heute · Einheiten · Wiederholen |
| 7 | VAR-001 — Latin American variety for all content + TTS/ASR voice ([ADR-009](../docs/decisions/ADR-009.md), [task](VAR-001.md)) | PASS (automated) — awaiting human acceptance | Spain forms accepted with contrast notes; scenes across Latin America, focus Costa Rica, Panamá, Caribbean, Nicaragua |
| 7b | VAR-002 — European Spanish as model, Latin American forms accepted and explained ([ADR-010](../docs/decisions/ADR-010.md), [task](VAR-002.md)) | PASS (automated) — awaiting human acceptance | Spain model answers; Latin American scenes stay; TTS/ASR es-ES first |
| 8 | CONT-001 — six new A1 units u07–u12 ([spec](../specs/features/CONT-001.md), [task](CONT-001.md)); A2 batch [CONT-002](CONT-002.md) u13–u18 | CONT-001 and CONT-002 PASS (automated) — awaiting human acceptance | Familie, Tagesablauf, Wohnen, Freizeit, Unterwegs, Arzt; A2: Reise erzählen, Beruf, Pläne, Probleme lösen, Markt, Smalltalk |
| 8b | LOOP-001 — error loop in units: missed items repeat once at the end of „Bilden“/„Anwenden“ and enter the review the next day ([spec](../specs/features/LOOP-001.md), [task](LOOP-001.md), [ADR-011](../docs/decisions/ADR-011.md)) | PASS (automated) — awaiting human acceptance | RES-002 E1; tsc, ESLint 0, Vitest 260/260, Playwright 14/14, build PASS, Impeccable detector 0, browser check 375 px + desktop |
| 8c | RES-002 E7, E5, E2, E3, E4, E6 — unit content model v2 ([ADR-012](../docs/decisions/ADR-012.md)): [SPK-003](SPK-003.md) Frei sprechen · [ORD-001](ORD-001.md) order · [VOC-009](VOC-009.md) Wörter · [FORM-001](FORM-001.md) Verbformen · [REP-001](REP-001.md) Repaso r01–r08 · [CONT-003](CONT-003.md) A2 units u19–u24 | PASS (automated + browser check) — awaiting human acceptance | 8 steps per unit (~20 min); 24 units + 8 repasos; tsc, ESLint 0, Vitest 282/282, Playwright 15/15, build PASS, Impeccable detector 0, browser check 375 px + desktop (2026-12-08) |
| 8d | [INP-001](INP-001.md) Tippen mit deutscher Tastatur (Satzzeichen nicht bewertet, ñ wie Akzente, Tasten á é í ó ú ñ ¿ ¡) · [VAR-003](VAR-003.md) mehr Abwechslung — u01 (Pilot, human feedback 2026-12-09: ok) + u02–u24: Satz- und Verbpools, Zufallsauswahl mit Merkzähler, Formentabelle mit weiteren Verben ([ADR-013](../docs/decisions/ADR-013.md)); in u07–u24 Zahlen, Uhrzeiten und Tiere in die Pools eingewebt | PASS (automated + browser check) — human feedback on u07–u24 pending; open question: eigene Einheiten für Zahlen/Uhrzeit und Tiere | tsc, ESLint 0 errors, Vitest 307/307 (`--maxWorkers=3`), Playwright 16/16 (1 worker), build PASS, browser check 320 px u13 (2026-12-09) |
| 8e | [CONT-004](CONT-004.md) Einheit „Zahlen und Uhrzeit“ (u25, ¿Qué hora es?) nach r01; dabei Formentabelle repariert: lange Formen brechen bei 320–375 px mit Trennstrich vor der Endung um (VAR-003-Fehler in u09, u15, u17, u21, u24) | PASS (automated + browser check) — human feedback pending; Tiere-Einheit noch offen | tsc, ESLint 0 errors, Vitest 308/308 (`--maxWorkers=3`), Playwright 16/16 (1 worker), build PASS, browser check 320/375 px + desktop (2026-12-09) |
| 8f | [PATH-001](PATH-001.md) Lernweg ([spec](../specs/features/PATH-001.md)): `/units` as a winding path through 8 chapters (scenes up to the repaso), solid line behind, dashed ahead, all stations open; Today shows only the current chapter instead of the 33-poster wall | PASS (automated + browser check) — awaiting human acceptance | tsc 0, ESLint 0 errors, Vitest 316/316, Playwright 16/16, build PASS, Impeccable detector 0, browser check 320/375/768/1280 px (2026-12-09) |
| 8g | STAR-001 Sterne pro Einheit · TUK-001 Tukan-Begleiter (human idea 2026-12-09) | FAIL — not planned; each needs spec, STAR-001 an ADR (game layer) | Keep gamification simple: 1–3 stars from first-try accuracy; toucan gives stepwise hints, never the answer |
| 9 | SPK-002 — AI conversation partner (with evals) | FAIL — not planned | Role-play; needs API, evals, privacy ADR |

## Decisions

| Decision | Status | File |
|---|---|---|
| ADR-006: Learning unit as central building block (amends ADR-004) | Approved — direction, 2026-12-07 | [docs/decisions/ADR-006.md](../docs/decisions/ADR-006.md) |
| ADR-008: One learning path — units + mixed review; retires `/learn`, `/listen`, `/write` and stage introduction | Approved — human, 2026-12-08 | [docs/decisions/ADR-008.md](../docs/decisions/ADR-008.md) |
| ADR-009: Neutral Latin American Spanish, Spain forms accepted | Superseded in part by ADR-010 | [docs/decisions/ADR-009.md](../docs/decisions/ADR-009.md) |
| ADR-010: European Spanish as model, Latin American forms accepted and explained | Approved — human, 2026-12-08 | [docs/decisions/ADR-010.md](../docs/decisions/ADR-010.md) |
| ADR-011: Missed unit items enter the review schedule; all unit items schedulable (amends ADR-007) | Approved — human, 2026-12-08 | [docs/decisions/ADR-011.md](../docs/decisions/ADR-011.md) |
| ADR-013: Drill pools, verb paradigms and a local seen counter (amends ADR-012) | Approved — human, 2026-12-08 | [docs/decisions/ADR-013.md](../docs/decisions/ADR-013.md) |
| ADR-012: Unit content model v2 — free speaking, vocabulary, verb forms, repaso units (amends ADR-007 §1) | Approved — human, 2026-12-08 | [docs/decisions/ADR-012.md](../docs/decisions/ADR-012.md) |

## Rules
- Only one implementation task should normally be active per builder agent.
- All tasks start FAIL. Only mark PASS when required evidence exists.
- Do not skip tasks or mark them done without evidence.
