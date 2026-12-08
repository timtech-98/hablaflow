# FEATURE + LEARNING SPEC — FLOW-001 Ein Lernweg

## Status
APPROVED — human „Ja, leg los“ (2026-12-08). Decision record: ADR-008.

## User outcome
The learner sees one way to learn: the next unit. Everything learned in units comes back in one place, „Wiederholen“, which says where the sentences come from and mixes listening, writing and speaking. There are no separate listening/writing/learning-path pages any more.

## Learning design (AGENTS.md §8)
| Question | Answer |
|---|---|
| Skill trained | Retention of unit sentences through retrieval: written production (Schreiben), oral production (Sprechen), listening discrimination + spelling (Hören/Diktat) |
| Active or passive | All active: production before reveal, or dictation before reveal |
| Difficulty | Mode rotates per item (review count + position); intervals grow 1 → 2 → 4 … days (ADR-001 heuristic) |
| Error reuse | Not known → interval resets to 1 day, item returns tomorrow, usually in a different mode |
| Repetition | Items enter on unit completion (due next day) and recur by the shared schedule |
| Success measure | Session summary: known / not yet known; schedule counts |

## Behaviour
### Navigation
Heute `/` · Einheiten `/units` · Wiederholen `/review`. `/listen`, `/write` → `/review`; `/learn` → `/units` (temporary redirects).

### Today `/`
- Hero poster: next unit (unchanged), plus a line naming what a unit trains: „Hören · Schreiben · Sprechen“.
- Panel „Wiederholen“ (visible heading):
  - **Due > 0:** big number, „Sätze fällig“, source line „aus <titleEs>, <titleEs>“ (stage items: „früheren Übungen“), estimate „ca. N Min.“ (≈ 30 s per sentence, min 1), button „Jetzt wiederholen“.
  - **Scheduled, none due:** „Alles frisch.“ + „Die nächste Wiederholung ist <label> fällig.“
  - **Nothing scheduled:** „Noch nichts zu wiederholen.“ + explanation that after each unit its key sentences come back after 1, 2, 4 days and longer.
  - Footer when scheduled > 0: „N Sätze in deiner Wiederholung“.
- No other links in the panel.
- Primary action rule: due > 0 → „Jetzt wiederholen“ primary, unit secondary; otherwise unit primary. All units done and nothing due → „Übersicht“ only.
- Poster wall unchanged.

### Wiederholen `/review`
- Queue: scheduled items with `nextReview <= now`, most overdue first, max 10. Never unscheduled items.
- Mode per item i at session position p: `["write","speak","listen"][(reviews + p) % 3]`, reviews = correct + incorrect count. Template items (`voc-001-06`, `es-038`) always `speak`. Without a Spanish TTS voice `listen` → `write`.
- **Schreiben:** German intent → text input → `evaluateTypedAnswer`. Correct / writing attention → „Weiter“ (rated correct). Not accepted → model answer + „Sinngleich gewusst“ / „Noch nicht gewusst“.
- **Sprechen:** German intent, „Sag es laut auf Spanisch.“ → „Lösung zeigen“ → Spanish + „Anhören“ (if voice) + explanation → „Gewusst“ / „Nicht gewusst“.
- **Hören:** „Hör zu und schreib mit.“ → „Anhören“ (repeatable) → input → evaluated against `targetEs` only. Feedback shows the Spanish and the German intent. Rating as Schreiben.
- Each card shows its mode label. Session header with progress and exit.
- Persistence: attempt + updated schedule per item; error → message + retry, the session does not advance silently.
- Completion: count, known / not yet, link „← Heute“.
- Empty states: nothing scheduled → explain + link to the next unit (or `/units`); nothing due → „Alles frisch.“ + next due label + link „← Heute“.

## Out of scope
Variety switch (VAR-001), new units, speech recognition in the review, new scheduler.

## Acceptance criteria
- AC1 Nav shows exactly Heute, Einheiten, Wiederholen; old routes redirect.
- AC2 Today never offers unscheduled phrases; panel states as above, with sources and estimate.
- AC3 Primary-action rule as above (`data-variant`).
- AC4 Review queue: due scheduled only, ordering, cap.
- AC5 Mode assignment deterministic per rule incl. template and no-voice fallbacks (unit tests).
- AC6 All three modes persist the shared schedule; persistence error is visible.
- AC7 Empty, nothing-due and completion states.
- AC8 Removed: `/learn`, `/listen`, `/write`, stage introduction; existing schedules for stage items still reviewed.
- AC9 Mobile 320 px, keyboard operable, tsc, Vitest, Playwright, build green; Impeccable check of Today + Wiederholen.
