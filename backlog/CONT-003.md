# TASK CONT-003 — Sechs weitere A2-Einheiten (Grammatik-Kern)

## Status
PASS (automated evidence) — human acceptance pending

## Goal
Spec: [specs/features/CONT-003.md](../specs/features/CONT-003.md). RES-002 E6: ser/estar, Imperativ, imperfecto, indefinido vs. imperfecto, por/para, me gustaría/Konditional — in content model v2 (ADR-012) with two repasos.

## What changed
- New units `u19-ciudad.ts` (Bilbao / Quito), `u20-cocina.ts` (Oaxaca / Zaragoza), `u21-pequeno.ts` (Cádiz / Bogotá), `u22-paso.ts` (Lima / Málaga), `u23-correos.ts` (Madrid / Cartagena de Indias), `u24-gustaria.ts` (Santiago de Chile / Santander); each with dialogue, 10 words, 3 patterns × 3 drills, verb forms (ser, venir, jugar Imperfekt, tener Indefinido, enviar, viajar Konditional), 4 role-play turns, free speaking, 7 review items.
- Repasos `r07-comida-familia.ts` (u19–u21) and `r08-de-vuelta.ts` (u22–u24).
- `index.ts`: registered after r06. `variety.test.ts`: scene alternation now ignores repasos and sorts by unit number; Spain regex + Cádiz, Zaragoza, Santander.
- `content.test.ts`: CONT-003 order test (last 8 = u19, u20, u21, r07, u22, u23, u24, r08; 24 regular units, 8 repasos).
- Collisions found by the uniqueness tests and fixed: u20-w05 → „el tazón“, u21-w08 → „vago“, u22-w03 without „el piso“ variant, u22-w07 → „la luz“, u22-w09 → „la sorpresa“, u24-w05 → „reservar“, u24-w09 → „la primavera“; u23-w10 → „la invitación“ (word must occur in the unit text).

## Acceptance criteria
- [x] AC1 — content, vocabulary, forms, free-speaking, repaso tests green (data + lib 150/150)
- [x] AC2 — variety test green for u07–u24
- [x] AC3 — E2E gallery lists all 32 entries incl. 8 „Repaso“ labels; browser check opens u19
- [x] AC4 — see BACKLOG row 8c

## Risks
- No native-speaker review; regional notes (chompa, palta, tazón/bol, coger) are from general knowledge.
- Learner lines in the dialogues are male („cansado“, „pequeño“); female forms are accepted in all drills but not shown in the dialogue.

## Handoff
- Next: human acceptance; native-speaker spot-check of u19–u24 recommended.
