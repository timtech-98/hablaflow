# LEARNING SPEC — VOC-002 Review Queue v1

## Learning objective
Ensure that the review session reflects the learner's actual retention state: items are revisited when memory is likely to fade, and new material is introduced at a manageable pace. This is the foundation of spaced retrieval practice.

## Target learner
A1 beginner, same as VOC-001. The queue selection mechanism itself is level-independent.

## Learning mechanism
Spaced retrieval practice. The core principle: reviewing information at increasing intervals strengthens long-term retention more effectively than massed practice or random review (Ebbinghaus, 1885; Cepeda et al., 2006).

### Why due reviews have priority
Due items represent material where the learner's memory is at risk of fading. Reviewing at the scheduled moment maximizes the "desirable difficulty" — the item is hard enough to require effort but not so forgotten that it must be relearned from scratch. This is the optimal retrieval moment.

### Why future-scheduled items should not be shown early
Reviewing an item before its scheduled time wastes a practice opportunity. The interval was calculated based on the learner's demonstrated retention. Showing the item early means:
- The review is too easy (the memory is still fresh), producing weak retrieval effort.
- The next scheduled interval will be based on an artificially easy review.
- The learner's time is better spent on genuinely due items or new material.

### Why correct items must return later
An item rated "correct" does not mean the learner knows it permanently. Memory decays over time. The doubling interval (1 → 2 → 4 → 8 → 16 days) ensures that correctly recalled items return at expanding intervals. Removing them after one correct answer would produce a false sense of mastery.

This is the critical loop:
learn → review → schedule → time passes → item becomes due → review again → longer interval → eventual long-term retention.

### Why unseen content should be introduced gradually
Flooding the learner with many new items produces shallow encoding. Research on working memory capacity (Cowan, 2001) suggests that 3–5 novel items is near the upper bound of what can be meaningfully encoded in a short session. Introducing 3 new items per session:
- Prevents cognitive overload.
- Ensures the learner can dedicate genuine recall effort to each new item.
- Provides forward progression even when few reviews are due.
- Balances novelty with consolidation of previously learned material.

### Why the queue is bounded (max 10 items)
A bounded session:
- Creates a clear start and end, which supports motivation.
- Prevents overwhelm — a long, unbounded review list discourages engagement.
- Keeps sessions short (estimated 3–8 minutes for 10 items), supporting daily habit formation.
- Forces the system to prioritize the most valuable items rather than showing everything.

## Recall mode
Active production, unchanged from VOC-001. The queue selection determines *which* items appear, not *how* they are practiced.

## Feedback
Unchanged from VOC-001: reveal target Spanish, then self-rate "Gewusst" / "Nicht gewusst".

## Error reuse
Items rated incorrect receive a shorter review interval (reset to 1 day) via the existing VOC-001 scheduling heuristic. This means incorrectly rated items return in the next session as due items — they naturally receive priority through the queue selection logic.

No additional error memory or error weighting is added in VOC-002.

## Repetition
The existing VOC-001 scheduling heuristic determines when each item is next due:
- Correct: interval doubles (1 → 2 → 4 → 8 → 16 days).
- Incorrect: interval resets to 1 day.

VOC-002 adds the *application* of this schedule: items where `nextReview <= now` appear in the review queue. Previously, this data was stored but not used for queue construction.

## Difficulty adaptation
No change from VOC-001. Difficulty adaptation happens through the scheduling heuristic (interval growth). VOC-002 does not add difficulty scoring, priority weighting, or adaptive item selection beyond due/unseen classification.

## What VOC-002 does NOT yet attempt to optimize
- Item difficulty estimation (all items treated equally within their category).
- Optimal review timing (the simple doubling heuristic is not FSRS).
- Interleaving by topic, tag, or skill.
- Adjusting new-item count based on learner performance.
- Session-duration estimation.
- Error pattern analysis for targeted review.

These are intentional omissions. The temporary VOC-001 scheduler is NOT the final SRS. VOC-002 proves that queue selection based on schedule data works correctly. Future slices will refine the scheduling algorithm.

## Anti-patterns
- Do not show future-scheduled items early to fill the session.
- Do not remove correctly rated items from the review system permanently.
- Do not introduce more than MAX_NEW_ITEMS unseen items per session.
- Do not create an unlimited review session.
- Do not fabricate review items when nothing is due and no unseen items remain.
- Do not add randomization to the queue order (deterministic = testable).
- Do not weaken the existing VOC-001 production-recall interaction.

## Success signals
- Due items appear in sessions at or after their scheduled review time.
- Future items are consistently excluded.
- Unseen items are introduced gradually (max 3 per session).
- After multiple sessions, the learner's queue changes: items move from unseen → due → future → due again.
- The system can produce an empty queue ("nothing to review"), which is an honest, correct state.
- Session sizes vary naturally (not always 10 items).
