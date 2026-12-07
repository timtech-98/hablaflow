# LEARNING SPEC — VOC-008 Typed Production v1

## Status
ACCEPTED FOR IMPLEMENTATION — 2026-08-20

## Learning objective

Train controlled active written production: from a German communicative intent, an A1 learner retrieves and types a previously introduced Spanish chunk or sentence before seeing any accepted answer.

## Why this is the next learner-value step

HablaFlow currently trains:

- productive retrieval through mental/spoken recall and self-rating
- receptive comprehension through audio-first Listening
- spaced revisiting and curriculum-guided introduction

The missing evidence is produced language. Typed Production requires an external response that can be compared deterministically. It therefore strengthens the existing high-priority active-recall direction without the microphone, speech-recognition, pronunciation, and non-deterministic evaluation dependencies of Speaking.

This follows the repository’s established principles:

- retrieval before reveal (VOC-001; Roediger & Karpicke rationale)
- spaced revisiting instead of one-time completion (VOC-002)
- communicative chunks rather than isolated word pairs (VOC-004/VOC-006)
- separate receptive and productive evidence (VOC-007)
- short, level-appropriate feedback rather than a grammar lecture (PRODUCT_VISION §70)

No additional broad research artifact exists in the repository for orthographic correction. The v1 policy is therefore deliberately conservative: accept only declared content, separate writing-form attention from unrecognized content, and make no semantic claim outside the accepted set.

## Target learner

German-speaking A1 beginner who has already encountered the item in Review. Typed Production is not a first exposure to vocabulary or grammar.

## Skill trained

Primary:

- retrieval of communicative Spanish from intent
- controlled word and sentence production

Secondary:

- spelling of known words
- Spanish vowel diacritics
- Spanish sentence punctuation
- attention to accepted formal, informal, gender, and regional forms already represented in content

Not trained or measured:

- free writing quality
- arbitrary grammaticality or semantic equivalence
- pronunciation or fluency
- open-ended sentence generation

## Recall mode

Active, overt production.

```text
German communicative intent
→ learner retrieves Spanish
→ learner types a complete attempt
→ deterministic comparison
→ reveal/feedback
→ productive schedule disposition
```

The target is hidden until the learner has submitted non-blank Spanish. Recognition aids, word banks, first-letter hints, autocomplete, and visible targets would reduce retrieval effort and are excluded.

## Feedback timing and function

Feedback appears immediately after submit, never before the attempt.

The three-state taxonomy focuses cognitive load:

1. **Richtig** — the accepted content and writing form match after harmless case/whitespace normalization.
2. **Inhaltlich richtig — Schreibweise beachten** — every lexical character and word order matches an accepted form after only specified vowel-diacritic/sentence-punctuation folding.
3. **Nicht automatisch erkannt** — HablaFlow lacks deterministic evidence; the learner compares and self-disposes the productive review.

This distinction avoids two harmful extremes:

- treating a missing opening `¿` like a failed communicative retrieval
- pretending a close-looking or plausible unlisted sentence is correct

The explanation remains short and item-specific. No new grammar lecture is generated.

## Error reuse

Content/retrieval failures are reused through the existing production schedule:

- `incorrect` returns to a one-day interval under the current heuristic
- `correct` follows the existing expanding interval

Orthographic-attention outcomes map to `correct` because the binary productive schedule represents whether the accepted communicative content was retrieved. VOC-008 does not persist or schedule orthographic weakness separately. The feedback is immediate, but targeted spelling repair is deferred until there is evidence that a separate state model creates learner value.

An unrecognized answer receives explicit post-comparison self-rating. This preserves fairness for valid but unlisted Spanish while still requiring actual typed production before the fallback.

## Repetition

Typed Production uses only due items from the existing productive schedule. It does not show future items early and does not introduce unseen items.

Whichever productive route completes an item first determines its next due date:

- mental/spoken Review
- Typed Production

Listening remains schedule-independent because receptive comprehension is a different capability.

## Difficulty

V1 difficulty changes only through established systems:

- curriculum determines which language has been introduced
- the productive scheduler determines when it is due
- no hints lower retrieval difficulty
- accepted variants prevent unnecessary strictness across declared legitimate forms

There is no within-session adaptivity, fuzzy typo tolerance, hint ladder, or item difficulty score.

## Why only introduced and due items

Introduced-only keeps the challenge focused on retrieval and writing instead of simultaneous first-time learning. Due-only preserves desirable retrieval effort and the integrity of the current schedule. Allowing future-scheduled items as optional drill would create artificially easy reviews and could push intervals forward without evidence at the intended time.

## Why the existing productive schedule is reused

Mental Review and Typed Production both begin with the same communicative intent and require Spanish production. Typed input is stronger observable evidence but not a separate language ability that warrants a duplicate scheduler at this scale.

The schedule deliberately does not claim writing mastery. It tracks recall of the communicative item. A later modality-evidence model may distinguish mental, written, and spoken performance, but VOC-008 has no learner-facing use for that stored complexity.

## Content suitability

58 of 60 items can support constrained typed production. Two open templates are excluded because no complete answer can be fairly compared without learner-specific content:

- `voc-001-06`
- `es-038`

Five exact accepted variants are added to cover clear formal/informal equivalents already implied by the German prompts or explanations. All other plausible unlisted Spanish remains in the honest manual fallback rather than expanding variants speculatively.

## Measurable success signals

V1 can honestly observe within a session:

- a non-blank Spanish attempt existed before reveal
- how many attempts matched declared accepted content directly
- how many matched only after specified orthographic folding
- how many required manual equivalence/failure disposition
- how the existing productive schedule changed

The UI must not turn those session counts into mastery, CEFR, or long-term writing-accuracy claims.

## What would make the mechanic educationally ineffective

- target or variant visible before submit
- accepting blank text or revealing through a skip control
- browser suggestions/autocomplete exposing the answer
- multiple choice or word banks replacing retrieval
- fuzzy matching that rewards a changed word or conjugation
- marking all punctuation/diacritic variation fully correct without feedback
- treating every unlisted valid sentence as objectively wrong
- drilling future items repeatedly and corrupting spacing
- auto-advancing before the learner can compare forms
- long grammatical feedback that distracts from one A1 contrast

## Vocabulary relationship

Typed Production will expose whether learners retrieve individual words but miss a whole accepted chunk. That may later justify focused contextual vocabulary or reusable-pattern practice. VOC-008 does not build an isolated vocabulary trainer and does not add content solely to increase typed acceptance coverage.

## Future Mixed Practice boundary

The learning policy stays independent of UI orchestration:

- pure Typed eligibility/session construction
- pure answer evaluation
- existing pure Review queue/scheduling
- existing pure Listening pool/session construction

A future mixed session can decide which modality is appropriate and then reuse these policies. VOC-008 does not create the decision engine, cross-modality mastery, or mixed queue.

## Human validation questions

The gate must establish:

- Does forced typing materially increase retrieval effort compared with Review?
- Is the punctuation/diacritic state firm enough to teach writing but fair enough for A1?
- Does `not_accepted` feel honest rather than accusatory?
- Can a learner understand why an accepted variant is valid?
- Does shared scheduling feel coherent when choosing Review versus Schreibübung?
- Is the input/focus flow comfortable on a real phone keyboard?

## Anti-patterns

- Do not infer semantic correctness from string similarity.
- Do not overcorrect regional variation or stylistic preference.
- Do not add runtime AI grading.
- Do not persist raw answers without an immediate product reason.
- Do not create orthographic mastery or a duplicate scheduler.
- Do not merge Review, Listening, and Typed UI into a generic engine.
- Do not let implementation agents expand accepted Spanish content.
