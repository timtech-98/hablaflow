# UNIT-001-T2 — Unit flow steps 1–3 (Verstehen, Bemerken, Bilden) + SPK-001 speak control

## Status
PASS (automated evidence; Human Gate deferred to final roadmap acceptance)

## Agent / model
`hablaflow-implementer` (Sonnet). Impeccable mandatory.

## Depends on
UNIT-001-T1 PASS.

## Scope
- Route `/units/[unitId]` (read Next.js docs for dynamic routes in `node_modules/next/dist/docs/` first), unit session component with header/step indicator/exit, not-found state.
- Steps 1–3 exactly per spec, including retry-with-pattern-hint behaviour and first-try counting.
- SPK-001 speak control (reusable for step 4) per spec and ADR-007 §3, with a small browser-API wrapper that is mockable in tests.
- Steps 4–6 may render a temporary "Weiter" pass-through ONLY if needed to keep the flow navigable; T3 replaces it. Record this explicitly.
- Component tests for steps 1–3 and the speak control (mocked SpeechRecognition: success, best-of-alternatives, no-speech, not-allowed, unsupported).

## Acceptance
Spec ACs for steps 1–3 and SPK-001; tsc, full Vitest, full Playwright green; Impeccable evidence; task file + BACKLOG updated.

## Evidence (implementer, 2026-12-07)

- `npx tsc --noEmit`: PASS.
- Vitest: 27 files, 351/351 passed (was 310; +41: 40 in the new T2 files — UnitSession steps 1-3 + page 27, SpeakControl 9, recognition wrapper 4 — plus 1 unattributed delta vs the T1 count).
- Playwright (repo config, :3001): 48/48 passed (was 45; +3 in `e2e/unit-flow.spec.ts`: 375px steps 1-3 by typing incl. one retry and overflow check, exit/not-found, 320px step 1 overflow + 44px targets). One earlier full run right after a Turbopack cache reset showed failures across unrelated specs (dev server cold start/internal-error notice); two consecutive reruns were 48/48 green.
- `npm run build` not run (T4).
- ESLint on changed code: only the pre-existing `react-hooks/set-state-in-effect` error in `ListeningSession.tsx`; new effects carry the same justified disable comments used elsewhere.
- Impeccable: PRODUCT.md context, craft-floor applied, existing Mediterranean Modern language reused (stone neutrals, white rounded cards, amber primary). Detector: 2 findings, both judged false positives (disabled-button style copied from `/write`: `disabled:text-stone-600` on stone-200; the `<mark>` text colour was changed to amber-950 anyway). Hierarchy h1 unit title, h2 step name (focus target after Weiter), h3 cards/feedback. Status shown with icon + text, 44px targets verified at 320px, 16px inputs, `lang="es"` on Spanish text, mic control hidden when unsupported, aria-live status for listening/errors. No new fonts, motion or dependencies.

### Acceptance
- [x] `/units/[unitId]` with header (exit x, aria-label "Einheit verlassen", step indicator "Schritt N von 6 - <Name>"), not-found state with link to `/units` (Next 16 async `params` in a server page, per `dynamic-routes.md`).
- [x] Step 1: audio play-all/Stopp, transcript toggle, per-line audio + translation, TTS-unavailable fallback, both questions with feedback, Weiter gated.
- [x] Step 2: patterns, notes, `<mark>`-highlighted dialogue examples.
- [x] Step 3: evaluator reuse, frame chip, one prompted retry (value kept and selected), reveal with variants disclosure, writing-attention counts as correct, no self-rating; first-try correctness reported via `onDrillResult` and kept in `UnitSession` state for step 6.
- [x] SPK-001: speak control only when supported, `aria-pressed`, "Ich hoere zu ..." live status, privacy note once per page session, speech evaluation via `evaluateSpoken` (best-of-alternatives, no writing notices), "Gehoert" in feedback, error messages, errors never consume the retry, typing always available.
- [x] Component tests with faked `SpeechRecognition`: success, best-of-alternatives, no-speech, not-allowed, other, unsupported.

### Files
Created: `src/app/units/[unitId]/page.tsx`, `src/components/UnitSession.tsx`, `src/components/units/{ui,SpeakControl,PromptExercise,UnderstandStep,NoticeStep,BuildStep}.tsx`, `src/lib/units/speech-recognition.ts`, `src/lib/units/__tests__/speech-recognition.test.ts`, `src/__tests__/{UnitSession,SpeakControl}.test.tsx`, `src/__tests__/helpers/fake-recognition.ts`, `e2e/unit-flow.spec.ts`.
Changed: none of the existing source (TypedProductionSession untouched; shared pieces were duplicated, not extracted).

### Hand-off to T3
- `PromptExercise` (`src/components/units/PromptExercise.tsx`) is the reusable typed/spoken exercise: props `item`, optional `frameHint`, `retryMessage` (step 4: "Noch nicht ganz. Versuch es noch einmal - denk an die Muster dieser Einheit."), `onComplete({firstTry, line})` where `line` = matched accepted form or `targetEs` after reveal (for the "Du" bubble). Its feedback heading is an h3; the "Weiter" button is part of the exercise.
- `UnitSession` keeps `firstTry` map (`itemId -> boolean`) via `recordResult`, currently write-only (`const [, setFirstTry]`); T3 should read it for the summary.
- **Temporary pass-through to replace in T3:** in `UnitSession.tsx` the `step >= 3` block (marked `TEMPORARY pass-through (UNIT-001-T2)`) renders heading + "Weiter" for steps 4-5 and a "Zur Uebersicht" link for step 6. Its test block "Steps 4-6 temporary pass-through" in `src/__tests__/UnitSession.test.tsx` must be replaced too.
- Speech privacy note state (`speechNoteSeen`) lives in `UnitSession`; pass `showPrivacyNote`/`onPrivacyNoteShown` to step 4 exercises as in `BuildStep`.

### Deferred findings / risks
- First-try counts are not visible until T3 (no UI consumer yet); covered by `BuildStep` test only.
- Real Web Speech / TTS behaviour is only exercised through fakes; headless Chromium has no Spanish voice so E2E runs the TTS-unavailable fallback path.
- No content defects found.
