# FEATURE + LEARNING SPEC — UNIT-001 Lerneinheiten v1 (inkl. SPK-001 Sprechen v1)

## Status
APPROVED for implementation — 2026-12-07 (human instruction: work through the ADR-006 roadmap autonomously; one final human acceptance at the end). Related: ADR-006, ADR-007, RES-001.

This slice merges roadmap items PAT-001 (patterns), INP-001 (dialogue input), UNIT-001 (unit flow) and SPK-001 (speaking v1). Building them as separate pages would create throw-away routes; ADR-006 makes the unit the container for all of them.

## User outcome
The learner opens a learning unit for a real scenario (e.g. ordering in a café), understands a short dialogue by listening and reading, notices 2–3 reusable patterns with a short German grammar note, builds new sentences with these patterns (typed or spoken), uses them in a guided role-play, practises fluency by shadowing, and finishes with selected sentences entering the daily review.

## Content (already authored, source of truth)
- Types: `src/lib/units/types.ts`. Content: `src/data/units/u01…u06`. Registry: `src/data/units/index.ts` (`units`, `unitItems`, `unitReviewItems`).
- 6 units, Spain variety (es-ES), A1: Sich vorstellen, Im Café bestellen, Nach dem Weg fragen, Im Restaurant, Im Hotel, Einkaufen.
- The implementer must not change Spanish/German content. Content defects are reported, not fixed silently.

## Learning design (AGENTS.md §8)
| Question | Answer |
|---|---|
| Skill trained | Listening/reading comprehension (step 1), explicit form knowledge (2), generative sentence production with patterns (3), communicative production in context (4), fluency/pronunciation (5), retention (6) |
| Active or passive | Step 1 receptive with comprehension check; steps 3–4 active production before reveal; step 5 active oral imitation |
| Difficulty | Drills move from model in dialogue → new content with the same pattern → contrasts (e.g. hay/está, lo/la); role-play removes the pattern display and only gives a German intent |
| Error reuse | Not-accepted answers get one prompted retry with the pattern frame as hint (self-correction, RES-001 B4); selected items enter the shared review schedule (ADR-007) |
| Repetition | `reviewItemIds` items are due 1 day after unit completion and follow the existing schedule in `/review` and `/write` |
| Success measure | Per unit: share of drills/turns accepted on first try, shown at the end; review results afterwards |

## Routes
- `/units` — list of all 6 units.
- `/units/[unitId]` — the unit flow. Unknown id → not-found state with link to `/units`.
- Existing `/`, `/review`, `/write`, `/listen`, `/learn` keep their behaviour except the Today additions below.
- Follow ADR-004 structure: page + session component + pure domain logic in `src/lib/units/`.

## `/units` list
- Heading „Lerneinheiten“, one card per unit in registry order: number („Einheit 1“), `titleDe`, `goalDe` (may be truncated to 2 lines on mobile), status badge: „Erledigt“ (completed) or „Als Nächstes“ (first not completed unit). All units are open (no locking).
- Each card links to `/units/[id]`. Back link „← Heute“.
- Loading: empty background (no false content), like other routes.

## Unit flow `/units/[unitId]`
Header: exit control (×, 44px target, aria-label „Einheit verlassen“, links to `/units`), unit title, step indicator „Schritt N von 6 · <Schrittname>“. Step names: Verstehen, Bemerken, Bilden, Anwenden, Flüssig sprechen, Abschluss. Steps are sequential; „Weiter“ moves on. No persistence of intermediate steps.

### Step 1 — Verstehen
1. Intro card: `scenarioDe`, `goalDe`.
2. Audio: button „Dialog anhören“ plays all lines in order via `speakSpanish` (one line after the other; button becomes „Stopp“ while playing). Below: „Text anzeigen“ reveals the transcript. If TTS is unavailable, show the transcript directly with note „Audio ist in diesem Browser nicht verfügbar – lies den Dialog.“
3. Transcript: each line shows a speaker label (`partnerRoleDe` or „Du“ for learner lines), the Spanish line (`lang="es"`), a per-line play button (aria-label „Zeile anhören“) and a per-line toggle „Übersetzung“ that shows `de`.
4. Comprehension: the 2 questions, each with 3 option buttons. After choosing: mark chosen option, show „Richtig“ / „Nicht ganz“ with icon + text (not color only), show `explanationDe`, options disabled. „Weiter“ enabled only after both questions are answered. Wrong answers do not block.

### Step 2 — Bemerken
For each pattern: card with `frame` (large, `lang="es"`), `meaningDe`, `noteDe`, and the dialogue lines that contain `dialogueExamples`, with the example substring highlighted (`<mark>`). Then „Weiter“.

### Step 3 — Bilden (pattern drills)
- All drills of all patterns, in content order. Each shows: current pattern `frame` as a small hint chip above the prompt, the German `promptDe`, the answer input („Deine Antwort auf Spanisch“, same input rules as `/write`: single line, 16px, spellcheck/autocorrect off, Enter submits, blank cannot submit), and the speak control (see SPK-001).
- Evaluation: `evaluateTypedAnswer(drill, answer)`.
  - `correct` → „Richtig.“ + matched form if different from typed.
  - `correct_with_writing_attention` (typed) → „Inhaltlich richtig — achte auf die Schreibweise.“ + accepted form + issue notices (same labels as `/write`). Counts as correct.
  - `not_accepted`, first attempt → „Noch nicht ganz. Nutze das Muster: <frame>“ and the input stays (value kept, selected) for one retry. No answer shown.
  - `not_accepted`, second attempt → „Nicht automatisch erkannt.“ + „Deine Antwort“ + „Musterantwort“ (`targetEs`) + `explanation` if present + disclosure „Weitere akzeptierte Antworten“ (if variants). No self-rating buttons in drills (practice only).
- After feedback: „Weiter“. No scheduling, no attempts stored.
- First-try correctness (correct or writing attention on the first submit) is counted for the summary.

### Step 4 — Anwenden (role-play)
- `rolePlay.introDe` first, then turns. Each turn: partner bubble with `partnerEs` (`lang="es"`), auto-played once via TTS when the turn appears if TTS is available (plus replay button), toggle „Übersetzung“ for `partnerDe`; then the learner cue `learner.promptDe` and the same input/speak/evaluation/retry behaviour as step 3, but the retry hint is „Noch nicht ganz. Versuch es noch einmal – denk an die Muster dieser Einheit.“ (no frame shown).
- After each turn the learner's accepted or model line is added to the conversation as a „Du“ bubble (show `matchedAnswer` if accepted, else `targetEs`) so the conversation reads naturally.
- After the last turn: „Weiter“.

### Step 5 — Flüssig sprechen (shadowing, SPK-001)
- Instruction: „Hör dir jede deiner Zeilen an und sprich sie sofort laut nach – zweimal. Achte auf Rhythmus und Melodie, nicht auf Perfektion.“
- List of the learner lines of the role-play (accepted model `targetEs` of each turn). Each row: Spanish text, „Anhören“ (TTS), and if `MediaRecorder` + microphone are available: „Aufnehmen“ → „Stopp“ → „Meine Aufnahme“ (plays own recording). Recordings stay in memory only.
- If no microphone/MediaRecorder: hide record controls; show „Sprich laut nach – Aufnehmen ist hier nicht verfügbar.“
- Then „Weiter“ (no grading).

### Step 6 — Abschluss
- „Einheit geschafft“, `goalDe`, summary: „Beim ersten Versuch richtig: X von Y“ (drills + role-play turns), „N Sätze kommen in 24 Stunden in deine Wiederholung.“ (N = `reviewItemIds` that had no schedule before).
- Persist per ADR-007 when this step is reached (once; guard double execution). On storage failure: `role="alert"` message „Dein Fortschritt konnte nicht gespeichert werden.“ + „Erneut versuchen“.
- Actions: primary „Nächste Einheit“ (to next unit in order, if any) or „Zur Übersicht“ (last unit); secondary „← Heute“.

## SPK-001 — speak control (steps 3 and 4)
- Shown only when Web Speech recognition exists. Button with mic icon, label „Sprechen“, aria-pressed while listening („Ich höre zu …“ status in `aria-live="polite"`).
- First use per page session shows note: „Die Spracherkennung läuft über deinen Browser (in Chrome und Edge über die Server des Browser-Herstellers). HablaFlow speichert keine Aufnahmen.“
- Result: transcript (best alternative) is put into the input and submitted automatically in speech mode (ADR-007 §3). The feedback shows „Gehört: <transcript>“ instead of „Deine Antwort“.
- Errors: no speech → „Nichts verstanden. Versuch es noch einmal oder tippe.“; not-allowed → „Kein Mikrofonzugriff. Du kannst die Antwort tippen.“; other → „Spracherkennung nicht verfügbar. Du kannst die Antwort tippen.“ Errors never consume the retry.
- Typing always remains available.

## Today (`/`) changes
- Add a section „Lerneinheit“ below the review card: card with „Einheit N: <titleDe>“ of the next not-completed unit and a link „Einheit starten →“ to it; if all completed: „Alle Einheiten erledigt“ + link „Übersicht →“ to `/units`. Always add link „Alle Lerneinheiten →“.
- Primary action rule: if the review queue contains **due** (scheduled) items, „Heute lernen“ (to `/review`) stays the amber primary button and the unit link is secondary. If there are no due items, the unit link becomes the amber primary button labelled „Einheit starten“ and „Heute lernen“ stays visible as before (secondary style if it only has new items). Existing Learning Path, Listening and Schreibübung links stay.

## Domain logic (pure, tested) — `src/lib/units/`
- `progress.ts`: load/save `hablaflow:units:v1` (malformed → empty), `getNextUnit(units, progress)`, `isCompleted`.
- `completion.ts`: `completeUnit(unit, reviewData, progress, now)` → new review data + new progress (pure), applying ADR-007 rules (no overwrite of existing schedules); a thin persistence wrapper writes both keys.
- `evaluation.ts`: `evaluateSpoken(item, alternatives[])` (best status, writing attention → correct, empty alternatives → not accepted), and helper for attempt/retry state.
- Content: append `unitReviewItems` to `allItems` in `src/data/content/index.ts` (after existing items). Existing content tests that assume exactly 60 items or that every item is in a stage must be updated to distinguish stage items from unit items, not weakened.

## Content tests (new)
- Unique ids across units and content; each drill/turn target evaluates as `correct` against itself; every `dialogueExamples` substring occurs in a dialogue line; every `reviewItemIds` id exists in that unit; no `unitReviewItems` target equals (normalized) any existing item target or another unit review target; 2 comprehension questions with valid `correctIndex`; 2–3 patterns with ≥3 drills; ≥4 role-play turns.

## UI quality
- Mediterranean Modern (stone neutrals, white rounded cards, amber primary), consistent with `/write`. Mobile 320px+, 44px targets, 16px inputs, focus management (after „Weiter“ focus the next step heading or input; after submit focus the feedback heading), `lang="es"` on Spanish text, no color-only status, loading/empty/error states.
- Impeccable is mandatory for UI tasks (AGENTS.md §12), bounded to this spec.

## Acceptance criteria
- [ ] `/units` lists 6 units with correct status; links work.
- [ ] Each unit runs through all 6 steps on mobile and desktop; exit works from every step.
- [ ] Step 1: audio play/stop, transcript toggle, per-line audio and translation, TTS-unavailable fallback, both questions with feedback.
- [ ] Step 2: patterns with notes and highlighted dialogue examples.
- [ ] Steps 3/4: answer hidden before submit; evaluator used without UI grading logic; one prompted retry before reveal; writing-attention handling; role-play conversation bubbles.
- [ ] SPK-001: speak control only when supported; speech-mode evaluation per ADR-007; privacy note; error messages; typing always available.
- [ ] Step 5: TTS per line; local recording/playback when available; graceful fallback.
- [ ] Step 6: summary numbers correct; persistence per ADR-007 (no overwrite, no attempts, unit key written); failure + retry; next-unit navigation.
- [ ] Unit review items appear in `/review` and `/write` the day after completion and never before; old routes unchanged otherwise.
- [ ] Today shows the unit section and applies the primary-action rule.
- [ ] Content tests and domain unit tests pass; component tests for steps; E2E for one full unit (typed path) and Today/units navigation; existing suites stay green.
- [ ] `npx tsc --noEmit`, full Vitest, full Playwright, `npm run build` pass. No new dependency.

## Not in scope
AI conversation/grading (SPK-002), fluency timers/4-3-2 retelling, per-pattern scheduler, unit step persistence, locking, dark mode, changes to `/review`, `/write`, `/listen`, `/learn` beyond the documented integration.
