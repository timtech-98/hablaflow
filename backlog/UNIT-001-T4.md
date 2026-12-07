# UNIT-001-T4 — Integration verification and independent review

## Status
PASS (automated evidence) — Human acceptance DEFERRED to final roadmap acceptance (human instruction 2026-12-07)

## Agent / model
Orchestrator + independent reviewer agent.

## Depends on
UNIT-001-T3 PASS.

## Scope
Full checks (tsc, Vitest, Playwright, build), AC trace for `specs/features/UNIT-001.md`, independent code review of the whole roadmap diff, browser walkthrough of one complete unit on mobile and desktop, fix in-contract defects, human acceptance script.

## Review fixes (independent review, in-contract defects)
Implemented by hablaflow-implementer; `src/data/units/` untouched.

1. Audio alert after cancelled TTS: run-id guard plus interrupted/canceled filter in `ShadowStep` and `RolePlayStep` (UnitSession tests: interrupted/canceled never alert, only latest listen request may alert, role-play replay).
2. Completion never wipes unreadable data: `isReviewDataWritable` (persistence.ts) and `isUnitProgressWritable` (progress.ts) are checked by `persistUnitCompletion`, which throws without writing (completion.test.ts, UnitSession "does not overwrite unreadable review data"). `loadReviewData` behaviour unchanged.
3. Mic vs. TTS: `SpeakControl` cancels speech synthesis before recognition; „Anhören“ disabled during active recording (SpeakControl + Step 5 tests).
4. Late speech result: typed submit bumps `abortSignal` to abort the active session; aborted sessions are ignored (SpeakControl abort test, two Step 3 tests).
5. Retry hint `id` included in input `aria-describedby` while retrying (Step 3 test).
6. Copy „kommen in 24 Stunden in deine Wiederholung“ (singular + N=0 unchanged); unit tests, e2e and spec updated.
7. `<UnitSession key={unit.id}>`; unit test (rerender u01 to u02 shows step 1) and e2e asserts „Schritt 1 von 6“ after „Nächste Einheit“.
8. Unknown id uses `notFound()` with `src/app/units/not-found.tsx` (still links to `/units`); `src/app/units/layout.tsx` adds title metadata.
9. Privacy note reworded (Chrome and Edge, browser vendor servers); SPK-001 sentence in `specs/features/UNIT-001.md` updated.
10. `recording.ts` attaches `onerror` at start to release the microphone (recording.test.ts).
11. Today: with all units done only one `/units` link remains (today.test.tsx).

Checks: `npx tsc --noEmit` clean; Vitest 28 files / 389 tests passed; Playwright 50 passed; `npm run build` succeeded (routes incl. `/units/[unitId]`).


## Orchestrator evidence (2026-12-07)

### Final checks (after review fixes and content fixes)
- `npx tsc --noEmit`: PASS
- `npx vitest run`: 28 files, 389/389 PASS
- `npx playwright test` (repo config, :3001): 50/50 PASS
- `npm run build`: PASS (routes `/`, `/learn`, `/listen`, `/review`, `/units`, `/units/[unitId]` dynamic, `/write`)

### Independent review
- Reviewer: separate `web-code-auditor` agent, read-only, did not write the code. Scope: whole uncommitted UNIT-001 tree + commit 47cba56 (VOC-008).
- Verdict: no critical/high findings; implementation faithful to UNIT-001 and ADR-007.
- Code findings 1–3, 7, 8, 9 (copy), 10, 11 → fixed by implementer with tests (see "Review fixes").
- Content findings 4–6 → fixed by orchestrator in `src/data/units/`: review prompts made unambiguous (u06-r2/r3/r4 name „die Turnschuhe“, u03-r2 names „la plaza“, u04-r4 gives context); missing correct variants added (u04-p2-d3 „No me gusta el tomate.“, u06-p3-d3/u06-r3 „¿Puedo probarla(s)?“ etc., u06-p2-d2 „Busco pantalones.“, u06-p1 esa/esos/ese, u06-p3 „Lo/La compro.“, u03 „… por aquí cerca?“, u05-p2-d2 „mi maleta“, u05-r3 „wi-fi“, u02-p3-d3/u04-p3-d1 „, por favor“, u01-p3-d1 „Hablo inglés y alemán.“); role-play transitions made natural (u06 partner line before r3, u05 partner line before r4). Content test extended: no unit review target may be accepted by any stage item or other unit review item.
- Finding 12 (`/write` shows only „Musterantwort“ for an exact index-0 match) → not changed: documented T3 label decision within VOC-008.
- Duplication of small UI pieces between `/write` and units → accepted, per ADR-004 (no shared abstraction yet).

### Browser walkthrough (in-app browser, 375px + desktop)
- Unit u02 „Im Café bestellen“ completed through all 6 steps by typing: comprehension feedback (Richtig / Nicht ganz), pattern highlighting, prompted retry with pattern frame, writing-attention feedback, reveal after second miss, role-play bubbles, shadowing rows with recording control, summary „11 von 13“ (matches two deliberate misses), 6 schedules at +24 h, 0 attempts, unit key written.
- Not verifiable here: real TTS playback and real speech recognition (the embedded browser has no Spanish voice; recognition not exercised). Covered by fakes in tests; human acceptance should try both in Chrome/Edge.
- Learner's own browser data was backed up before and restored after the walkthrough.

### Human acceptance script (for the final acceptance)
1. Start page: „Einheit starten“ is the amber primary when no reviews are due.
2. Open „Alle Lerneinheiten“: 6 units, first marked „Als Nächstes“.
3. Unit 1 in Chrome/Edge: „Dialog anhören“ plays; per-line audio + „Übersetzung“ work.
4. Answer both comprehension questions (one wrong on purpose).
5. Bemerken: patterns + highlighted examples readable on the phone.
6. Bilden: type one wrong answer → hint with pattern → correct it. Try „Sprechen“ once (allow microphone).
7. Anwenden: partner line is spoken; answer by typing and once by speaking.
8. Flüssig sprechen: listen, record yourself, play back.
9. Abschluss: summary numbers plausible; „Nächste Einheit“ opens unit 2 at „Schritt 1 von 6“.
10. Next day: unit sentences appear in „Heute lernen“ and „Schreibübung“.
