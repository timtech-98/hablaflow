# LEARNING SPEC — VOC-006 A1 Core Content v1

## Learning objective
Provide enough high-quality A1 Spanish content that HablaFlow's existing learning mechanisms — active production recall, spaced repetition, and curriculum-guided progression — become genuinely useful for sustained daily practice.

## Why content depth is now the bottleneck

VOC-001–VOC-005 established:
- Active production recall (German intent → Spanish output).
- Spaced repetition (doubling heuristic with reset on incorrect).
- Queue construction (due-first, max 3 new, max 10 session).
- Curriculum progression (stage-based, derived state, "seen once" unlock).
- Persistence (localStorage).
- Visible learning path.

All of these systems work correctly but operate on only 16 items. At 3 new items per session, a learner exhausts all content in ~6 sessions. Spaced repetition barely has time to create meaningful interval spread across 16 items. The Learning Path has 3 stages that unlock within the first few sessions.

The infrastructure is proven. The learning product is empty.

## Why 60 items is the right target for v1

**Too few (20–30)**: Would still feel like a demo. A learner finishes in ~1 week. Not enough material to develop a review habit.

**Just right (50–70)**: Approximately 3–4 weeks of new content introduction at 1 session/day. Spaced repetition creates a meaningful review backlog. The Learning Path shows visible progression across 10 stages. Enough variety for communicative coverage of core A1 situations.

**Too many (100+)**: Would require more Opus planning time than the quality improvement justifies. Risk of filler content. Better to reach this scale in a second content slice after learning from VOC-006.

60 items is the smallest corpus that makes all existing systems meaningfully useful.

## Communicative coverage rationale

The 10 stages follow a deliberate communicative progression rooted in the product vision (WORLD-01 Sobrevivir: Pre-A1 → A1):

**Immediate survival (Stages 1–3, existing)**: The learner can say they don't understand, introduce themselves, ask for help, order food, find places, ask about time, and state where they're from.

**Social interaction (Stage 4)**: Politeness formulas (thank you, goodbye, how are you, sorry, you're welcome) are high-frequency building blocks that improve every other interaction. These are deliberately placed before expanded transactional scenarios because they make the learner more comfortable and natural.

**Expanded transactions (Stages 5–8)**: Restaurant communication deepens beyond basic ordering (recommendations, dietary needs, compliments). Shopping covers a complete buying scenario. Hotel and transport cover two essential travel domains.

**Personal exchange (Stage 9)**: Moving beyond survival transactions to personal conversation — age, profession, preferences, and asking others about their life (where they live, what they do). This is where the learner begins to have opinions, express themselves as a person, and initiate social exchange — not just respond to or transact with others.

**Social initiative (Stage 10)**: Suggesting activities, making plans, agreeing, declining, arranging meetings. This is the beginning of spontaneous social interaction — the learner starts INITIATING conversation, not just responding.

This progression follows Gibbons' scaffolding principle (2002): each stage builds on capabilities established in previous stages.

## Why "seen once" remains appropriate

Assessment: With 5–7 items per stage, the unlock cadence is 2–3 sessions per stage.

At 60 items across 10 stages, total unlock time is approximately 20–30 sessions. With daily use, that's 3–5 weeks.

Potential concern: A struggling learner who rates everything "Nicht gewusst" still advances. But:
- Those items enter the review queue at 1-day intervals, so the learner re-encounters them immediately.
- The interleaving of new and review items is the intended learning dynamic.
- Blocking a struggling learner on a stage for weeks is demotivating and does not improve recall.
- The simple scheduler does not provide enough data for a reliable mastery assessment anyway.

**Decision: Retain "seen once." No change.**

## Review load analysis

With 60 items and a doubling scheduler:

| After sessions | Items seen | Active reviews (approx.) | New items/session |
|---|---|---|---|
| 3 | 9 | 3–6 due | 3 |
| 10 | ~25 | 5–8 due | 2–3 |
| 20 | ~45 | 6–10 due | 1–3 |
| 30 | 60 | 5–8 due | 0 |

At ~10 sessions, the 10-item session cap begins to be the limiting factor. Due items may consume 5–8 slots, leaving 2–5 for new items (capped at MAX_NEW_ITEMS=3).

This is working as designed:
- The queue naturally slows new-item introduction as the review backlog grows.
- This prevents cognitive overload.
- The learner maintains existing knowledge while gradually adding new material.

**No redesign needed.** The existing MAX_NEW=3 / MAX_SESSION=10 parameters work well with 60 items.

## Content quality principles applied

Every item in the VOC-006 content plan satisfies:

1. **Communicative usefulness**: Each item represents something a beginner would realistically need to say in a Spanish-speaking environment.
2. **Natural Spanish**: All targets are standard contemporary Spanish. Regional alternatives (billete/boleto, reserva/reservación) are included as accepted variants, not as primary targets.
3. **Active production**: The German prompt describes a communicative INTENT, not a translation task. The learner retrieves Spanish from context, not from word-matching.
4. **Distinguishable items**: No item is a minor variant of another. Each serves a distinct communicative purpose.
5. **Reusable patterns**: Items teach structures (gustar, tener + años, quedar, ir a + infinitivo) that the learner can generalize beyond the specific item.
6. **Level-appropriate**: All items use vocabulary, grammar, and pragmatic complexity appropriate for A1. No subjunctive, no complex past tenses, no subordinate clauses.

## What is deliberately NOT included

- **Grammar instruction**: Items naturally expose structures (gustar, estar vs. ser) but do not explain grammar systematically. Explanations are minimal aids, not lessons.
- **Pronunciation**: No audio, no phonetic guidance. This is a future modality.
- **Listening comprehension**: All items are production-focused. Receptive skills are a future slice.
- **Writing exercises**: The learner types Spanish but there is no writing-specific feedback or assessment.
- **Contextual variation**: Each item has one context. Future slices may introduce the same phrase in multiple scenarios.
- **Vocabulary drill**: Items are communicative chunks, not isolated word translations.

## Why phrasebook avoidance matters

A phrasebook would be: 50 disconnected sentences to memorize.

The VOC-006 content is structured as a communicative progression:
- Stages build on each other (politeness before transactions, transactions before personal expression).
- Items within stages share a thematic context.
- Sentence patterns recur across items (¿Dónde está...?, ¿Cuánto...?, ¿Puedo...?).
- The learner encounters the same grammatical structures in different communicative contexts.

This interleaving — not as a designed feature but as a natural consequence of stage progression — supports the retrieval practice research (Roediger & Butler, 2011) showing that varied practice contexts improve long-term retention.

## Target learner
A1 beginner, unchanged. German-speaking, learning Spanish for practical communication.

## Learning mechanism
Active production recall, unchanged from VOC-001.

## Recall mode
Active production, unchanged. German situational prompt → Spanish output.

## Feedback
Unchanged. Reveal target Spanish, self-rate "Gewusst" / "Nicht gewusst".

## Error reuse
Unchanged. Incorrect items reset to 1-day interval.

## Repetition
Unchanged. Spaced repetition via doubling heuristic. Curriculum controls which unseen items enter the review loop.

## Difficulty adaptation
Unchanged. Interval growth on correct, reset on incorrect.

## Anti-patterns
- Do not generate Spanish content at implementation time.
- Do not add items that are minor variations of existing items.
- Do not add grammar-focused items that don't serve a communicative purpose.
- Do not add items requiring A2+ knowledge (subjunctive, complex past tenses, relative clauses).
- Do not redesign the queue, scheduler, or persistence to accommodate more content.
- Do not add mastery scoring, retention estimates, or difficulty ratings.
- Do not change the unlock rule without evidence of a specific problem.
- Do not treat 60 items as "complete A1." This is a first substantial core, not a finished course.

## Success signals
- A learner using HablaFlow daily encounters new content for approximately 3–4 weeks.
- The Learning Path shows meaningful progression through 10 stages.
- Spaced repetition creates a persistent review habit beyond the initial content introduction.
- The content covers communicative situations a beginner would actually encounter.
- A human reviewer can read the content plan and confirm: "Yes, this is useful Spanish for beginners."
