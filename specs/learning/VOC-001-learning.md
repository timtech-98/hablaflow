# LEARNING SPEC — VOC-001 Active Recall Vocabulary (Production)

## Learning objective
Train active production of Spanish vocabulary: given a communicative situation or meaning, the learner produces the Spanish chunk or sentence from memory.

## Target learner
A1 beginner. Items are tagged with CEFR level, but the recall mechanic itself is level-independent.

## Learning mechanism
Production-oriented retrieval practice: the learner must attempt to produce the Spanish expression before seeing the target answer. This trains the recall direction required for real communication (intent → Spanish output), not the reverse.

Scientific basis: Testing effect / retrieval practice (Roediger & Karpicke, 2006). Production practice builds stronger and more accessible memory traces than recognition or receptive recall.

## Recall mode
Active production. The learner produces Spanish from a meaning/situation prompt.

NOT recognition (multiple-choice). NOT receptive recall (Spanish → meaning).

## Presentation
Each item shows:
- A situational prompt in German describing a communicative intent.
- The target Spanish answer is hidden until the learner initiates reveal.

Example:
- Prompt: "Du möchtest im Restaurant höflich nach der Rechnung fragen."
- Learner attempts: (thinks or says) "¿Me trae la cuenta, por favor?"
- Reveal: "¿Me trae la cuenta, por favor?"
- Learner self-rates.

This aligns with the product vision (section 11): "Wörter sollen möglichst im Kontext gelernt werden" and (section 13, EX-002): "Deutsch / Kontext → Spanisch produzieren. Priorität hoch."

## Feedback
- Target Spanish answer is revealed only after the learner's self-initiated reveal action.
- Learner self-rates: correct ("Gewusst") or incorrect ("Nicht gewusst").
- No automated correctness checking in V1 (learner honesty assumed).
- No extended explanation or grammar notes in V1.

## Error reuse
- Incorrect attempts are stored with timestamp and item reference.
- Incorrectly rated items receive a shorter review interval (reset to 1 day).
- This data enables a future scheduler to prioritize failed items.

## Repetition
V1 persists per item:
- correctCount, incorrectCount
- lastReviewed (timestamp)
- nextReview (timestamp)
- intervalDays (current interval)

Temporary scheduling heuristic (VOC-001 only, NOT the final SRS — will be replaced by FSRS or similar):
- New item: intervalDays = 1
- Correct: interval doubles (1 → 2 → 4 → 8 → 16 days)
- Incorrect: interval resets to 1 day

Items where `nextReview <= now` appear in the review queue.

## Difficulty adaptation
- Correct answer: interval doubles.
- Incorrect answer: interval resets to 1 day.
- This is a deliberately simple temporary heuristic. The product vision specifies FSRS or comparable architecture for the full system.

## Anti-patterns
- Do not show the target Spanish before the learner attempts production.
- Do not replace production with receptive recall (Spanish → German) in this slice.
- Do not replace production with multiple-choice recognition.
- Do not reward random clicking or rapid-fire answering without recall.
- Do not add gamification (streaks, XP, animations) before the core production loop is reliable.
- Do not present vocabulary as bare word-translation pairs without situational context.
- Do not auto-advance without learner rating the attempt.

## Success signals
- Learner attempts to produce Spanish before seeing the target answer (enforced by UI flow).
- Attempts are consistently persisted across browser sessions.
- Items rated incorrect reappear sooner than items rated correct.
- Data structure supports future measurement of production accuracy and retention curves.
