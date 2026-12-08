# CONTENT SPEC — CONT-003 Sechs weitere A2-Einheiten (Grammatik-Kern)

## Status
APPROVED — human, 2026-12-08: RES-002 Option E6 („Weitere A2-Einheiten: imperfecto, indefinido/imperfecto, ser/estar, por/para, Imperativ“), Reihenfolge E7 → E5 → E2 → E3 → E4 → E6. Content model v2 (ADR-012), variety per ADR-010.

## Learning design (AGENTS.md §8)
- **Skill:** the A2 grammar core that RES-002 found missing (S3, S4): describing people and states (ser/estar), giving instructions (tú-Imperativ), telling how things used to be (imperfecto), telling a story with background and events (indefinido vs. imperfecto), purpose/recipient/price/reason (por/para), wishes and advice (me gustaría, Konditional).
- **Recall:** active — every drill, form drill, role-play turn and the word recall is produced from a German cue; free speaking is open production; comprehension is recognition.
- **Difficulty:** each unit adds one grammar contrast on top of u13–u18 (perfecto, indefinido, ir a). Order: ser/estar → Imperativ → imperfecto → indefinido/imperfecto → por/para → Konditional; the story unit (u22) comes after both past tenses are known.
- **Error reuse and repetition:** as ADR-011/ADR-012 — 7 review sentences + 10 words per unit scheduled on completion, missed drills (incl. form drills) scheduled too; a repaso after every three units (r07, r08).
- **Success:** unit completed; review items correct over growing intervals.

## Variety focus (ADR-010)
- Main scenes keep alternating Spain / Latin America (u19 Spain … u24 Latin America), role-play on the other side.
- European model; Latin American forms accepted and explained: ustedes for vosotros, indefinido for perfecto with „hoy“, „¿me pasas …?“ and Mexican „ahorita“ only in partner lines, „boleto“/„celular“ never as model answer.

## Units
| Unit | Scene (dialogue) | Role-play | Patterns | Forms |
|---|---|---|---|---|
| u19 ¿Cómo es tu ciudad? | Bilbao, friend on a video call | Quito, host family | Es ___ (ser) · Estoy ___ (estar, Zustand) · ___ está en ___ (estar, Ort) | ser · Präsens |
| u20 Clase de cocina | Oaxaca, cooking class | Zaragoza, flatmate | Corta / Añade ___ · Pon / Haz ___ · ¿Me pasas ___? / Pásame ___ | venir · Präsens |
| u21 Cuando era pequeño | Cádiz, neighbour | Bogotá, host grandmother | Cuando era pequeño/a, ___ · Antes ___ · Había ___ | jugar · Imperfekt |
| u22 ¿Qué te pasó? | Lima, friend | Málaga, pharmacy | Estaba ___ cuando ___ · Como ___, ___ · De repente ___ | tener · Indefinido |
| u23 En Correos | Madrid, post office | Cartagena de Indias, shop | Es para ___ · para + Infinitiv · por ___ | enviar · Präsens |
| u24 Me gustaría… | Santiago de Chile, travel agency | Santander, friend | Me gustaría ___ · ¿Te gustaría ___? · Yo que tú, ___ía | viajar · Konditional |
| r07 Repaso | Bilbao, Sunday lunch | Oaxaca | frames from u19 / u20 / u21 | — |
| r08 Repaso | Lima → Madrid | Santiago | frames from u22 / u23 / u24 | — |

## Rules
1. Same content model and checks as CONT-002 plus ADR-012 (vocabulary, forms, freeSpeaking); `cefrLevel: "A2"` on units and items.
2. European model answers; Latin American forms accepted and explained where they differ.
3. Review targets unique across all units, never an accepted form of a stage item or another review item.
4. Verb + tense pairs in „Formen“ not used by another unit.
5. Repasos follow REP-001 (after their three units, frames from them, no new words or forms).

## Acceptance criteria
- AC1 24 regular units + 8 repasos registered (A1 before A2); content integrity, vocabulary, forms, free-speaking and repaso tests green.
- AC2 Variety tests green incl. scene alternation for u07–u24.
- AC3 `/units` shows the new posters; a new A2 unit opens.
- AC4 tsc, Vitest, ESLint, Playwright, build green.
