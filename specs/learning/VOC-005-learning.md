# LEARNING SPEC — VOC-005 Learning Path v1

## Learning objective
Ensure that new Spanish content is introduced to the learner in a deliberate pedagogical sequence rather than by accidental data-structure order. This is the foundation of curriculum-guided progression.

## Why new material should be controlled
A flat pool of unseen content introduces items in whatever order they happen to appear in the source code. This is acceptable for 10 items but becomes actively harmful as content grows:

- A learner might encounter "Tengo una cita mañana a las diez" (appointment scheduling) before learning "No entiendo" (I don't understand). The first requires compositional grammar knowledge; the second is a survival phrase.
- Without sequencing, the learner has no sense of building blocks. Each new item feels random rather than progressive.
- Research on scaffolded instruction (Vygotsky's Zone of Proximal Development, operationalized by e.g., Gibbons 2002) shows that learning is most effective when new material builds on recently established knowledge.

Curriculum control does not mean a rigid course. It means: "We introduce survival communication before restaurant transactions, and restaurant transactions before time expressions." This is a minimal sequencing decision, not a lesson plan.

## Why due reviews remain globally eligible
Spaced repetition and curriculum progression serve different functions:

- **Spaced repetition** prevents forgetting by scheduling reviews at expanding intervals. A due item represents a memory at risk of fading. Blocking it because "you're past that stage" would cause the learner to forget previously learned material.
- **Curriculum progression** controls the introduction of NEW material. It answers "what should you learn next?" not "what should you review?"

Mixing these concerns would produce a system where completing Stage 3 items means Stage 1 items can never be reviewed — obviously wrong. The two systems must cooperate without interfering.

## Why "seen once" is the v1 unlock rule
The chosen progression rule is: "Stage N+1 unlocks when all items in Stage N have been seen (have schedules)."

**Why this is appropriate for v1:**
- It uses real observed data (the schedule exists because the learner actually rated the item).
- It is deterministic and trivially testable.
- It prevents the learner from skipping stages entirely.
- It does NOT claim the learner has "mastered" the stage — only that they have been exposed to every phrase in it.

**Why NOT a mastery threshold:**
- The current scheduler uses a simple doubling heuristic, not FSRS. Computing "80% mastery" from this data would be pseudoscientific.
- A mastery gate could block a struggling learner indefinitely on a single stage, which is demotivating.
- "Seen once" ensures forward progression while the spaced-repetition loop handles consolidation in the background.

**What this means practically:**
- A learner who rates everything "Nicht gewusst" in Stage 1 still unlocks Stage 2 after seeing all Stage 1 items.
- Those poorly-rated items reset to 1-day intervals and return as due items — they are NOT lost.
- The learner now has Stage 1 items cycling through spaced repetition AND new Stage 2 items being introduced. This interleaving of review and new material is the intended learning dynamic.

## Why early progression should be simple
HablaFlow currently has 16 items and 3 stages. A complex progression system (prerequisite graphs, skill dependencies, adaptive difficulty) for this scale would be:
- Over-engineered relative to the content.
- Untestable because the data is too sparse to validate sophisticated rules.
- A premature commitment to a progression architecture that may not survive contact with real learners.

The simple stage model is cheap to build, easy to understand, easy to test, and easy to replace later if needed.

## Why vocabulary/content sequencing matters for A1
At A1 level, the learner has zero existing Spanish knowledge to fall back on. Every new phrase is genuinely new. The order of introduction matters because:

1. **Survival phrases first**: "I don't understand" and "Can you help me?" are useful in every situation. They give the learner agency even when lost.
2. **Social interaction next**: "My name is..." and "What's your name?" create human connection and motivation.
3. **Transactional phrases after**: Ordering food and asking prices require some confidence in basic interaction.
4. **Temporal and contextual phrases last**: Time expressions and appointments require more compositional understanding.

This ordering is not arbitrary — it follows a well-known principle in communicative language teaching: teach high-frequency, high-utility phrases first; build toward phrases that require more situational or grammatical knowledge.

## What is deliberately NOT optimized yet
- **Adaptive difficulty**: All items within a stage are treated equally. No item-level difficulty scoring.
- **Interleaving**: Items from different stages are not intentionally mixed for variety. Spaced repetition naturally creates interleaving as due items from earlier stages appear alongside new items.
- **Pacing**: The rate of new-item introduction (MAX_NEW_ITEMS=3) is fixed, not adjusted based on learner performance.
- **Optimal staging**: The 3-stage grouping is a hand-crafted v1 based on A1 communicative teaching principles. It is not data-driven or optimized.
- **Prerequisite relationships**: There are no item-level prerequisites (e.g., "learn 'dónde está' before 'dónde está la estación'"). Stages are the only sequencing mechanism.
- **Content volume**: 16 items in 3 stages proves the system. Real curriculum quality requires more content, which is a future slice.

## Target learner
A1 beginner, unchanged.

## Learning mechanism
Active production recall, unchanged from VOC-001. Curriculum progression does not change HOW the learner practices — only WHICH items are eligible for introduction.

## Recall mode
Active production, unchanged.

## Feedback
Unchanged. Reveal target Spanish, self-rate.

## Error reuse
Unchanged. Incorrect items reset to 1-day interval.

## Repetition
Unchanged. Spaced repetition via doubling heuristic. Curriculum adds a filter on which unseen items enter the loop.

## Difficulty adaptation
Unchanged. Interval growth on correct, reset on incorrect.

## Why a visible learning path matters for learning
Research on learner motivation (Dörnyei 2001, self-determination theory) consistently shows that perceived progress is a key motivator for sustained learning. A flat review queue provides no sense of "where am I?" — each session feels identical regardless of whether the learner has reviewed 3 items or 30.

The Learning Path makes the curriculum visible without fabricating metrics:
- The learner sees they are in "Erste Worte" and have been introduced to 4 of 6 phrases. This is real data.
- They can see "Im Alltag" exists and will become available. This creates forward motivation.
- The wording "kennengelernt" (been introduced to) is deliberately honest — it does not claim mastery.

The Learning Path does NOT exist to gamify progression. It exists to answer: "Am I making real progress?" — with truthful data.

## Why the Learning Path must not claim mastery
"6 von 6 kennengelernt" is NOT "Stage 1 completed" or "Basics mastered." It means: "You have been exposed to all 6 phrases in this stage and they are now in your review rotation."

The current system uses a simple doubling-interval scheduler. Computing "mastery" from this data would require:
- A retrievability model (not implemented)
- A statistical confidence threshold (not defined)
- Enough review repetitions to distinguish "remembered" from "guessed" (not guaranteed)

Displaying "mastered" without this infrastructure would be dishonest. The product earns the right to show mastery data when the learning system can actually measure it.

## Anti-patterns
- Do not call "seen once" a mastery system. It is an exposure gate.
- Do not create mastery percentages, confidence scores, or retention estimates.
- Do not block due reviews based on curriculum stage.
- Do not auto-unlock stages to avoid an empty screen.
- Do not add complexity to the progression rule without evidence that it's needed.
- Do not create multiple hierarchy levels (lessons within stages, etc.).
- Do not modify the queue algorithm to embed curriculum logic.
- Do not display mastery percentages, retention scores, or CEFR completion on the Learning Path.
- Do not use the Learning Path as an excuse to build a dashboard.

## Success signals
- A fresh learner's first session contains survival/introduction phrases, not arbitrary content.
- A learner who has completed Stage 1 receives Stage 2 content, not Stage 3.
- Due items from any stage appear regardless of current progression.
- Adding a new item to an existing stage requires specifying its stage membership — one line change.
- A new stage can be added by appending one entry to the stages array.
- The progression state is always derivable from the learner's review history — no separate curriculum state to corrupt or migrate.
- A learner opening `/learn` immediately understands their position in the course without needing to interpret abstract numbers.
- The Learning Path never claims more than the underlying data supports.
