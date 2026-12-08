# CONTENT SPEC — CONT-001 Sechs neue A1-Einheiten

## Status
APPROVED — human, 2026-12-08 (step 3 of the plan: Familie, Tagesablauf, Wohnen, Freizeit, Unterwegs, Arzt). Variety per ADR-010 / VAR-002.

## Learning design (AGENTS.md §8)
- **Skill:** spoken and written A1 production in everyday scenes; listening comprehension of a model dialogue.
- **Recall:** active — every drill and role-play turn is typed or spoken from a German cue; comprehension is recognition.
- **Difficulty:** each unit adds one new grammar point on top of earlier units (tener + family / possessives / age with tener; reflexive verbs and time; hay vs. estar + location prepositions, incluido agreement; gustar + infinitive, jugar/tocar, querer + infinitive; ir a + al, tener que, se puede; doler like gustar, tener + symptom, desde/desde hace).
- **Error reuse and repetition:** 6–7 review items per unit enter the shared schedule on completion (tomorrow), then follow the mixed review (FLOW-001).
- **Success:** unit completed; review items answered correctly over growing intervals.

## Units
| Unit | Scene (dialogue) | Role-play | Patterns |
|---|---|---|---|
| u07 Mi familia | Sevilla, host mother | Ciudad de Panamá, colleague | Tengo ___ · Mi ___ se llama ___ · Tiene ___ años |
| u08 Un día normal | Managua, colleague (voseo) | Madrid, language tandem | Me levanto a las ___ · Por la mañana ___ · Primero ___, luego ___ |
| u09 Se alquila habitación | Valencia, flat share | San Juan del Sur (NI), landlord | Hay ___ · Está al lado de ___ · ¿Está incluido ___? |
| u10 Tiempo libre | Bocas del Toro (PA), hostel | Bilbao, colleague | Me gusta + infinitive · Juego al ___ / Toco ___ · ¿Quieres ___? |
| u11 En la parada | Madrid, bus stop | San José (CR), taxi | ¿Este autobús va a ___? · Tengo que ___ · ¿Se puede ___? |
| u12 En la farmacia | Liberia (CR), pharmacy | Málaga, doctor | Me duele(n) ___ · Tengo ___ desde ___ · ¿Tiene algo para ___? |

## Rules
1. Same content model and checks as UNIT-001 (2 comprehension questions × 3 options, 2–3 patterns × ≥3 drills, ≥4 role-play turns, dialogue examples are exact substrings).
2. European model answers; Latin American forms accepted and explained (ADR-010). Where a Latin American scene makes a Spain-only word misleading (u11 *coger*), the model uses a form correct in both (*tomar*).
3. Main scenes alternate Spain / Latin America; the role-play is on the other side.
4. Review targets are unique across all units and never an accepted form of a stage item.

## Acceptance criteria
- AC1 12 units registered; content integrity tests green (self-evaluation, dialogue examples, review uniqueness).
- AC2 Variety tests green incl. alternation of scenes.
- AC3 `/units` lists 12 posters without overflow (desktop, 375 px); a new unit opens.
- AC4 tsc, Vitest, ESLint, Playwright, build green.
