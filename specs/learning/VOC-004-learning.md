# LEARNING SPEC — VOC-004 Content Foundation v1

## Learning objective
Establish a durable content foundation so that the project can grow from 10 items toward hundreds without changing learning logic. This slice does not introduce a new learning mechanism — it strengthens the infrastructure beneath the existing proven mechanism.

## Why structure is needed before content volume
Adding 100 items to a single flat array does not create a better learning product. It creates a maintenance problem. Without topical organization, content authors cannot find, edit, or extend specific communicative domains. Without a content registry, every new source file requires manual wiring into the application. Without an ID convention, identity collisions and inconsistencies accumulate silently.

Structure first, volume second. The content foundation should make "add another high-quality item" a routine content operation rather than a code-change exercise.

## Why communicative chunks matter
HablaFlow teaches Spanish through communicative chunks — contextual phrases and sentences tied to real situations — not through isolated word-translation pairs. This is a deliberate learning design decision grounded in the product vision (section 11: "Wörter sollen möglichst im Kontext gelernt werden").

Every new item must represent a useful communicative function: asking a price, stating the time, introducing oneself, requesting help. The content foundation must preserve this principle. Topic-based organization reinforces it: items in `restaurant.ts` serve restaurant communication, items in `time.ts` serve temporal communication.

## Why quantity alone is not product progress
Generating 200 items from a template would inflate the item count without improving learning quality. Each item must:
- Represent a genuinely useful communicative situation for an A1 learner.
- Have correct, natural Spanish (not machine-generated filler).
- Be distinguishable from other items (not a minor variant of an existing prompt).
- Fit the active-production recall pattern (German situational prompt → Spanish production).

VOC-004 adds exactly 6 new items (Opus-specified, not Sonnet-generated) — enough to validate the content system, not enough to mistake quantity for quality. New content decisions are made at the Opus planning level, not delegated to the implementation agent.

## How the approach supports future progression
The content foundation creates a path toward richer learning experiences:

1. **More topics**: New topic files can be added without touching existing code or content.
2. **Level expansion**: When A2 content is created, it goes in its own topic files with `cefrLevel: "A2"`. The queue already respects `cefrLevel` — it's stored on every item.
3. **Topic-aware scheduling**: Future slices could interleave items by topic for better learning (varied practice). The topic organization makes this possible without schema changes.
4. **Multiple modalities**: When listening or writing exercises arrive, they can reference the same communicative intent. The topic organization groups related content naturally.

None of these futures are built in VOC-004. The foundation simply avoids blocking them.

## What remains deliberately postponed
- Curriculum engine or lesson sequencing
- CEFR progression tracking beyond the `cefrLevel` field
- Skill graph or prerequisite dependencies
- Difficulty estimation or adaptive item selection
- Grammar-concept tagging
- Regional variant marking
- Large-scale content generation
- Content quality review workflow
- AI-assisted content creation

These belong in future slices when their specific need is immediate.

## Target learner
A1 beginner, unchanged. All new items are A1-level communicative Spanish.

## Learning mechanism
Active production recall, unchanged from VOC-001. The content foundation does not introduce a new learning mechanism. It provides more high-quality material for the existing mechanism.

## Recall mode
Active production, unchanged. German situational prompt → Spanish output.

## Feedback
Unchanged. Reveal target Spanish, self-rate "Gewusst" / "Nicht gewusst".

## Error reuse
Unchanged. Incorrect items reset to 1-day interval via existing scheduling heuristic.

## Repetition
Unchanged. Spaced repetition via existing doubling heuristic. New items enter the queue as "unseen" and are introduced at MAX_NEW_ITEMS (3) per session.

## Difficulty adaptation
Unchanged. Interval growth on correct, reset on incorrect.

## Why registry ordering is a learning concern
Unseen items are introduced to the learner in `allItems` array order (VOC-002 queue semantics). Content reorganization into topic files must not accidentally change the learner's initial encounter sequence for the existing 10 items. The original seed order is preserved as a v1 deterministic content order. This is explicitly NOT a curriculum or progression system — it is a compatibility constraint.

## Anti-patterns
- Do not add items that are minor variants of existing items (e.g., "Un café, por favor" when "Un café con leche, por favor" already exists).
- Do not generate items from templates without reviewing each for communicative usefulness.
- Do not add metadata fields to ReviewItem "because they might help later."
- Do not create a content-authoring UI or admin panel.
- Do not treat content organization as an excuse to redesign the learning system.
- Do not modify the queue, scheduling, or persistence logic.
- Do not delegate learning-content creation decisions to the implementation agent.

## Success signals
- A developer can add a new A1 item by creating a typed object in a topic file and re-exporting it. No other file needs to change.
- The content registry collects all items automatically from topic files.
- Existing learner data (localStorage) remains valid after the content reorganization.
- The queue produces sessions from the extended content set without code changes.
- Build-time checks catch duplicate IDs before they reach the learner.
