# LEARNING SPEC — VOC-003 Minimal Today Entry Point

## Learning objective
Give the learner a single honest entry point that answers: "What should I learn right now?" This supports daily learning continuity by making the next action immediately obvious.

## Why the learner benefits from one obvious entry point
A learner who opens the app and sees a clear, truthful summary of what is available is more likely to start a session. Ambiguity ("Is there something to do?"), confusion ("What does this number mean?"), or friction ("Where do I click?") reduce engagement. A minimal Today screen removes all of these barriers.

The entry point serves the same function as opening a textbook to a bookmarked page — it tells the learner exactly where they left off and what comes next.

## Why only actionable real learning state should be shown
Displaying data the learner cannot act on (future-scheduled items, theoretical mastery scores, estimated retention) creates noise without value. The learner can act on exactly one thing: starting the review queue. The Today screen should show only the information needed to make that decision — specifically, how many items are ready and what kind they are (review vs new).

Fake or aspirational metrics (streaks, XP, mastery bars) create the illusion of progress without substance. At this stage, the product has 10 seed items and a simple doubling scheduler. Showing "B1 progress: 12%" would be dishonest. The product earns the right to show rich progress data by first building the learning system that produces it.

## Why fake progress metrics are intentionally excluded
- **Streaks**: Not tracked. Showing "0 days" on first load punishes the learner before they start.
- **XP**: No point system exists. Manufacturing one would optimize for collection, not learning.
- **Mastery percentages**: The current scheduler uses a simple doubling heuristic. Claiming "73% mastered" from this data would be misleading.
- **CEFR progress**: No assessment system exists. Displaying level indicators without real measurement is fraudulent.
- **Retention scores**: No retrievability model is implemented. The number would be fabricated.

These features belong in the product eventually — but only when backed by real data from real learning systems.

## Why the screen should remain minimal
The Today screen is an entry point, not a destination. The learner should spend seconds here, not minutes. Every element added competes for attention with the primary action: starting the review. A single card with counts and one button is the right density.

This is explicitly NOT the beginning of a dashboard buildout. The project should not invest in polishing a home screen while the learning system has 10 items and a placeholder scheduler.

## How the entry point supports continuity into active recall
The Today → `/review` flow creates a natural daily loop:

1. Open app → see what's ready.
2. Tap "Heute lernen" → enter active recall session.
3. Complete session → return to Today (or close app).
4. Next day → repeat.

The key principle: Today is the door, not the room. The learning happens in `/review`. Today's job is to make walking through the door effortless.

## Why this slice is not the beginning of a dashboard buildout
After VOC-003, the project should NOT build:
- statistics panels
- activity graphs
- learning history views
- additional navigation sections
- settings/profile screens

The next major value comes from deepening the learning system:
- Content architecture for scaling beyond 10 items.
- Curriculum/progression logic.
- Scheduling sophistication (replacing the doubling heuristic).
- Additional learning modalities.

The Today screen should remain minimal until there is genuinely more real state to expose.

## What this slice deliberately does not optimize
- **Session composition communication**: Today shows counts but does not preview which items will appear.
- **Time estimation**: No "estimated 5 minutes" — this requires data the system doesn't have.
- **Motivation**: No encouragement messages, streak nudges, or social proof.
- **Return timing**: No "come back at 3pm when items are due" — this requires timer infrastructure.
- **Multi-session planning**: No "morning review + evening new items" — this requires session-type architecture.

## Recall mode
Not applicable — VOC-003 does not introduce a new learning interaction. It is a navigation/state-display slice. Active production recall remains unchanged in `/review`.

## Feedback
Not applicable — no learning interaction occurs on the Today screen.

## Error reuse
Not applicable — no errors are produced or consumed on the Today screen.

## Repetition
Not applicable — repetition behavior is unchanged, owned by VOC-001 scheduling and VOC-002 queue logic.

## Difficulty adaptation
Not applicable.

## Anti-patterns
- Do not display metrics the system cannot honestly calculate.
- Do not create a second queue implementation for Today.
- Do not add placeholder cards for nonexistent features.
- Do not start building navigation infrastructure.
- Do not add motivational/gamification elements.
- Do not treat Today as a destination screen worth extended polish.
- Do not optimize the entry point before deepening the learning system.

## Success signals
- Learner opens the app and immediately understands whether learning is available.
- Learner starts a session within seconds of opening the app.
- Today and `/review` never structurally disagree about what is available.
- Nothing-available state feels honest, not punishing.
- Fresh learner can start learning without confusion.
