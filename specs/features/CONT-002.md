# CONTENT SPEC — CONT-002 Sechs A2-Einheiten

## Status
APPROVED — human, 2026-12-08: „mach weiter mit den A2-Einheiten“ (topics from the roadmap: Beruf, Reise erzählen, Pläne, Markt, Probleme lösen, Smalltalk). Variety per ADR-010 / VAR-002.

## Learning design (AGENTS.md §8)
- **Skill:** talking about the past, plans and opinions (PRODUCT_VISION WORLD-02 „Vivir“, A1 → A2: einfache Vergangenheit, Zukunft, Bedürfnisse erklären).
- **Recall:** active — every drill and role-play turn is produced from a German cue; comprehension is recognition.
- **Difficulty:** one new verb system per unit, built on A1: perfecto → indefinido → ir a + infinitive / object pronouns → comparatives and usted commands → perfecto for recent events + describing things + ¿podría…? → weather, opinions, estar + gerund, llevar + time.
- **Error reuse and repetition:** 7 review items per unit enter the shared schedule on completion, then the mixed review (FLOW-001).
- **Success:** unit completed; review items correct over growing intervals.

## Variety focus (ADR-010)
The past is where Spain and Latin America differ most: Spain uses the perfecto for today/this week („Hoy he trabajado mucho“), most of Latin America the indefinido („Hoy trabajé mucho“). Model answers use the Spain form; the Latin American form is always accepted and explained. With a closed past time (ayer, el sábado) both varieties use the indefinido, which is the model in u14.

## Units
| Unit | Scene (dialogue) | Role-play | Patterns |
|---|---|---|---|
| u13 En la oficina | Barcelona, colleague | Punta Cana (DR), job interview | He ___ · ¿Ya has ___? / Todavía no · Nunca he ___ |
| u14 ¿Qué tal el viaje? | Ciudad de Panamá, friend | Sevilla, host mother | visité / comimos · Fui / Fue · Me gustó / gustaron |
| u15 ¿Qué vas a hacer? | Salamanca, teacher | La Habana, acquaintance | Voy a ___ · Pienso / quiero ___ · Te voy a ___ |
| u16 En el mercado | Masaya (NI), market | Valencia, market | ¿A cuánto están ___? · más ___ que · Me llevo / Póngame ___ |
| u17 Mi maleta no ha llegado | Madrid-Barajas, lost luggage | San Juan (PR), restaurant on the phone | He perdido ___ · Es ___ y ___ · ¿Podría ___? |
| u18 ¡Qué calor! | Ferry to Ometepe (NI) | A Coruña, party | Hace calor / Está lloviendo · Me parece ___ · Estoy ___ndo / Llevo ___ |

## Rules
1. Same content model and checks as UNIT-001/CONT-001; `cefrLevel: "A2"` on the unit and all its items.
2. European model answers; Latin American forms accepted and explained. Where a scene makes a Spain-only form odd, use a form correct in both (u15: „¿Cuándo volvemos?“ instead of vosotros/ustedes).
3. Main scenes alternate Spain / Latin America, role-play on the other side.
4. Review targets unique across all units, never an accepted form of a stage item.
5. German support stays as in A1 for now (vision: „reduziert“ at A2) — no UI change in this slice.

## Acceptance criteria
- AC1 18 units registered (A1 before A2); content integrity tests green; item level = unit level.
- AC2 Variety tests green incl. scene alternation for u07–u18.
- AC3 `/units` shows 18 posters without overflow; an A2 unit opens and shows „A2“.
- AC4 tsc, Vitest, ESLint, Playwright, build green.
