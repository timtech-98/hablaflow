# CONTENT SPEC — CONT-004 Einheit „Zahlen und Uhrzeit“ (u25)

## Status
APPROVED — human, 2026-12-09: „Ja, bauen“ on the proposal „Zahlen & Uhrzeit als eigene Einheit, früh, etwa nach Einheit 2 oder 3“. Content model v2 (ADR-012) with pools (ADR-013), variety per ADR-010. No model change.

## Problem
The VAR-003 rollout check (2026-12-09) found: numbers appear only in passing (ages in u07, prices in u02/u06/u16), the time is asked („¿A qué hora …?“ in u05, „a las siete“ in u08) but never told („¿Qué hora es? – Son las …“), and no unit builds the number rules (16–19, 21–29 in one word, „y“ from 31, cien/ciento). The old stage content with „¿Qué hora es?“ is no longer taught since /learn was retired.

## Learning design (AGENTS.md §8)
- **Skill:** telling and asking the time (Son las … / Es la una, y cuarto, y media, menos cuarto, en punto), saying when something starts, ends or is open (a las …, de … a …), saying phone numbers and prices (0–100, cien/ciento …).
- **Recall:** active — drills, form drills, role-play turns and word recall are produced from a German cue; free speaking is open production; comprehension is recognition.
- **Difficulty:** A1, placed right after r01 (u01 · u07 · u02), so u03, u04, u08 and u05 can lean on it. Uses only what comes before it (ser chunks, tener/venir, „¿Cuánto es?“); the German trap „halb fünf = las cuatro y media“ is drilled explicitly.
- **Error reuse and repetition:** as every unit — 7 review sentences + 10 words scheduled on completion, missed drills scheduled too (ADR-011); pools with a seen counter make a second run ask new drills (ADR-013).
- **Success:** unit completed; review items correct over growing intervals.

## Unit
| Unit | Scene (dialogue) | Role-play | Patterns | Forms |
|---|---|---|---|---|
| u25 ¿Qué hora es? | Salamanca, language school office | Ciudad de México, dance school on the phone | Son las ___. / Es la una. · Mi número es el ___. / Son ___ euros. · Empieza a las ___. / Está abierto de ___ a ___. | empezar · Präsens, with cerrar and terminar |

## Variety focus (ADR-010)
- European model; Latin American forms accepted and explained: „Son cuarto para las ocho“ / „Faltan diez para las nueve“, „a las siete quince“, ustedes for vosotros, pesos in the role-play.

## Rules
1. Same content model and checks as every regular unit: 10 words from the unit's own text, 2–3 patterns with ≥8 drills, ≥12 form drills over several verbs, `drillsPerRun { pattern: 3, forms: 4 }`, free-speaking model of 3–6 sentences.
2. Order: `u01 · u07 · u02 · r01 · u25 · u03 · u04 · u08 · r02 …`. Ids of all other units stay; r02 still recycles the three units right before it (u03, u04, u08).

## Out of scope
A repaso that recycles u25 (the repaso blocks stay as they are; u25's items come back through the review schedule); an animals unit (asked later, separate decision); numbers above 1000, dates.

## Acceptance criteria
- AC1 `src/data/units/u25-hora.ts` passes the content integrity suite (incl. the VAR-003 rollout check).
- AC2 Order test pins u25 after r01; A1 before A2 still holds; 25 regular units.
- AC3 Unit runs end to end in the browser (mobile 320 px, desktop), forms table with three verbs fits.
- AC4 tsc, ESLint, Vitest, Playwright, build green.
