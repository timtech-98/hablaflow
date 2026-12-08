# FEATURE SPEC — LOOP-001 Fehlerschleife in der Einheit

## Status
APPROVED — human, 2026-12-08: „Ja, E1 starten“ (recommendation E1 from [RES-002](../../docs/research/RES-002-einheiten-qualitaetscheck.md) §3). Persistence change: [ADR-011](../../docs/decisions/ADR-011.md).

## Problem
After a failed attempt the unit reveals the answer and moves on. The sentence does not come back in the unit, and it enters the review only if it happens to be one of the 6–7 fixed `reviewItemIds` (RES-002 §2.2). The sentences the learner could not produce are the ones that disappear.

## Learning design (AGENTS.md §8)
- **Skill:** productive recall of the unit's sentences (drills in „Bilden“, role-play turns in „Anwenden“).
- **Recall:** active — the learner produces the sentence again from the German cue (typed or spoken), not by choosing.
- **Difficulty:** unchanged prompt; the second encounter comes after the other items of the step, so the answer is no longer in working memory. The frame hint stays available in „Bilden“.
- **Error reuse:** every item missed on the first try (first attempt not accepted) is asked once more at the end of its step, and is scheduled in the shared review for the next day.
- **Repetition:** (1) end of the same step, once; (2) shared review after 1 day, then the existing doubling schedule.
- **Success:** first-try rate in the unit summary (unchanged, counts only the first round); review correctness of formerly missed items over growing intervals.

## Behavior
1. **Missed item:** a drill or role-play item whose first attempt was not accepted (`firstTry === false`; writing attention counts as accepted, as today).
2. **„Bilden“ repeat round:** after the last drill, if at least one drill was missed, the step continues with a repeat round instead of moving on. It contains each missed drill once, in original order, with its pattern frame as before. The header reads „Noch einmal · n von M“, and a short line explains: these sentences did not work the first time; one more try, then the unit continues. If nothing was missed, the step ends as today.
3. **„Anwenden“ repeat round:** after the last turn, if at least one turn was missed, the conversation stays visible and a section „Noch einmal“ follows. It asks each missed turn once, in original order, showing the partner's line (with audio replay) above the prompt. „Weiter“ appears only after the repeat round.
4. **One round only:** items in the repeat round get the normal retry and reveal; a miss in the repeat round does not add another round.
5. **Summary unchanged:** repeat answers never change the first-try result or the „Beim ersten Versuch richtig“ count.
6. **Scheduling on completion** (ADR-011):
   - `reviewItemIds` without a schedule: as today (due in 1 day, interval 1).
   - Missed items without a schedule: the same new schedule, so they come back tomorrow even if they are not among `reviewItemIds`.
   - Missed items with a schedule: interval reset to 1 day; `nextReview` becomes the earlier of the existing date and now + 1 day. Counts are unchanged; no attempt is written.
   - Applying completion twice gives the same result (safe retry).
7. **Finish screen:** the sentence names how many sentences come back in 24 hours, and how many of them did not work today, e.g. „9 Sätze kommen in 24 Stunden in deine Wiederholung, darunter 3, die heute noch nicht saßen.“
8. **Review resolves every unit item:** `allItems` contains every drill and role-play item of every unit (review items first, in unit order, then the remaining unit items), so a missed non-review item can be shown on Today and in `/review`.

## Out of scope
More than one repeat round; repeating comprehension questions or shadowing; changing the scheduler; persisting progress inside a unit; any new UI elsewhere.

## Acceptance criteria
- AC1 `completeUnit` schedules missed items (new and existing) per Behavior 6; idempotent; unit tests.
- AC2 „Bilden“: a missed drill comes back once after the last drill with „Noch einmal“; no repeat round when nothing was missed; first-try summary unchanged; component tests.
- AC3 „Anwenden“: a missed turn comes back once after the conversation with its partner line; „Weiter“ only afterwards; component tests.
- AC4 Finish sentence names missed sentences; component test.
- AC5 Every unit item is in `allItems` with a unique id and passes the content and variety checks.
- AC6 E2E: a unit run with a wrong first answer shows the repeat round and ends with the missed sentence scheduled.
- AC7 Impeccable check of the changed steps at 375 px and desktop (no overflow, focus moves to the input, 44 px targets).
- AC8 tsc, ESLint, Vitest, Playwright, build green.
