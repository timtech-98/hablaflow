# UNIT-001-T3 — Unit flow steps 4–6 (Anwenden, Flüssig sprechen, Abschluss)

## Status
PASS (automated evidence; Human Gate deferred to final roadmap acceptance)

## Agent / model
`hablaflow-implementer` (Sonnet). Impeccable mandatory.

## Depends on
UNIT-001-T2 PASS.

## Scope
- Step 4 role-play, step 5 shadowing with local recording, step 6 summary + persistence (ADR-007) + failure/retry + next-unit navigation, exactly per spec.
- Component tests for steps 4–6 (mock MediaRecorder/getUserMedia/TTS); E2E: one full unit on the typed path at 375px, completion writes unit key + schedules due tomorrow, item appears in `/review` after time shift (seeded clock or seeded storage), `/units` shows „Erledigt“, Today shows the next unit.

## Acceptance
All remaining spec ACs; tsc, full Vitest, full Playwright, `npm run build` green; Impeccable evidence; task file + BACKLOG updated.

## Evidence (implementer, 2026-12-07)

- `npx tsc --noEmit`: PASS.
- Vitest: 28 files, 372/372 passed (was 351; +21 net: UnitSession tests now include steps 4-6, replacing the 1 pass-through test, plus 4 in `src/lib/units/__tests__/recording.test.ts`).
- Playwright (repo config, :3001): 50/50 passed (was 48; +2 in `e2e/unit-flow.spec.ts`). One earlier run of that file showed a single 44px-target failure in the T2 320px test (a 32px button, most likely the Next dev indicator); the immediate rerun and the full run were green.
- `npm run build`: PASS (routes `/`, `/learn`, `/listen`, `/review`, `/units` static, `/units/[unitId]` dynamic).
- ESLint on changed files: clean.
- Impeccable: existing Mediterranean Modern language reused (white rounded cards, stone neutrals, amber primary; partner bubbles white left, "Du" bubbles amber-50 right with explicit speaker label so meaning is never colour-only), `lang="es"` on Spanish text, 44px targets, focus moves to the step heading / the next input / Weiter after the last turn, `aria-live` for recording status, no new motion/fonts/dependencies. Detector run on the three new step components: no findings.

### Acceptance
- [x] Step 4: intro, partner bubbles (one TTS autoplay per turn when available, replay, "Übersetzung" toggle), learner turns via `PromptExercise` with the spec retry message and no frame hint, "Du" bubbles (matched form or `targetEs`), "Weiter" after the last turn.
- [x] Step 5: spec instruction, learner lines = role-play `targetEs`, "Anhören", local "Aufnehmen" / "Stopp" / "Meine Aufnahme" via a mockable wrapper (`src/lib/units/recording.ts`), fallback text when unsupported or the microphone fails, object URLs revoked and active recording cancelled (tracks stopped) on leave/unmount.
- [x] Step 6: "Einheit geschafft", `goalDe`, "Beim ersten Versuch richtig: X von Y" (drills + turns), N sentences from `persistUnitCompletion` rules (N = items without prior schedule), single execution (StrictMode-tested: each storage key written once), `role="alert"` failure with "Erneut versuchen" (retry keeps the count), "Nächste Einheit" / "Zur Übersicht", "← Heute".
- [x] E2E: full unit at 375px by typing -> unit key written, 6 schedules due tomorrow (exactly +1 day, not due today), no attempts; item absent from `/review` now and present after `page.clock.setFixedTime(now + 2 days)`; `/units` shows "Erledigt"; Today shows next unit; Nächste Einheit navigates to `/units/u02`.

### Files
Created: `src/components/units/{RolePlayStep,ShadowStep,FinishStep,useTtsAvailable}.tsx|ts`, `src/lib/units/recording.ts`, `src/lib/units/__tests__/recording.test.ts`.
Changed: `src/components/UnitSession.tsx` (pass-through replaced; first-try map now read), `src/__tests__/UnitSession.test.tsx` (pass-through test replaced by steps 4-6 tests; `submit` helper now pastes for speed; mocks for the recording wrapper), `e2e/unit-flow.spec.ts`, `backlog/BACKLOG.md`.

### Small decisions within the spec (for review)
- Summary sentence: N = 1 uses "1 Satz kommt ..."; N = 0 (already scheduled earlier) shows "Alle Sätze dieser Einheit sind schon in deiner Wiederholung." instead of "0 Sätze ...".
- Navigation actions are shown only after a successful save (on failure only the alert + retry, the header exit remains).
- Recording controls are shown when MediaRecorder + getUserMedia exist; if microphone access then fails they are replaced by the spec fallback text. "Aufnahme läuft ..." status text added for the aria-live region.
- In step 5, "Anhören" is hidden when no Spanish TTS voice exists (no extra note).

### Risks / open items
- Real MediaRecorder/mic/TTS behaviour is only covered by fakes (headless Chromium has no mic/Spanish voice).
- UnitSession component test file runs about 70 s (long typed flows through jsdom); consider trimming in T4.
