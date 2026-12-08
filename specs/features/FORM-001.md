# FEATURE SPEC — FORM-001 Formen-Training pro Einheit

## Status
APPROVED — human, 2026-12-08 (RES-002 E3). Model change: [ADR-012](../../docs/decisions/ADR-012.md) §1, §3.

## Problem
Only 3 of 241 model answers use a we-form, almost none use ihr/sie-plural (RES-002 §1, §2.6). Learners meet yo/tú/usted and never retrieve the other persons. Isolated conjugation tables transfer poorly; retrieval of the form inside a sentence does.

## Learning design (AGENTS.md §8)
- **Skill:** producing the right verb form for all six persons, inside a sentence.
- **Recall:** active — German person cue + Spanish sentence with a gap; the learner types or says the sentence (or just the form).
- **Difficulty:** one verb per unit, chosen from the unit's own patterns, rising from regular verbs (hablar, vivir) via stem changes (querer, poder, pedir, jugar, dormir) and reflexives to Perfekt/Indefinido forms in A2. The table is shown in „Bemerken“; drills come at the end of „Bilden“ without the table.
- **Error reuse:** missed form drills join the „Bilden“ repeat round (LOOP-001) and are scheduled for the next day (ADR-011).
- **Repetition:** in the unit (table, drills, repeat round); missed drills in the review.
- **Success:** form drills count in „Beim ersten Versuch richtig“; review correctness of missed drills.

## Behavior
1. `forms` per regular unit: verb, German meaning, tense label, six forms (yo … ellos/ellas/ustedes), optional note, 4 drills (ids `uNN-f-dN`) covering at least nosotros, vosotros and the plural third person.
2. „Bemerken“ ends with a section „Formen: <verb>“ — a two-column table person → form (Spanish), the note, and the fixed hint that Latin America uses „ustedes“ (with the third-person plural form) instead of „vosotros“.
3. „Bilden“ appends the form drills after the pattern drills. The chip shows „<verb> · <tense>“; the retry hint says „Schau auf die Formen von <verb>“.
4. Drill prompt: „Setz „<verb>“ ein – <person>: <gap sentence>“. Accepted: the full sentence, the sentence with the subject pronoun, and the bare form; vosotros drills also accept the ustedes sentence (ADR-010) with an explanation.

## Out of scope
Separate conjugation trainer; all tenses at once; scheduling all form drills.

## Acceptance criteria
- AC1 Content tests: every regular unit has six non-empty forms and 4 drills; targets self-evaluate correct; each drill's target contains one of the six forms; ids unique.
- AC2 „Bemerken“ shows the table with six rows and the ustedes hint; component test.
- AC3 „Bilden“ includes the form drills after the pattern drills with the verb chip; missed form drills enter the repeat round and count in the summary; component tests.
- AC4 Completion schedules a missed form drill (ADR-011); unit test.
- AC5 E2E full unit run includes the form drills.
- AC6 Impeccable check at 375 px and desktop (table fits 320 px).
- AC7 tsc, ESLint, Vitest, Playwright, build green.
