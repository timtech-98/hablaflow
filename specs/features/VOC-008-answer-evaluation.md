# VOC-008 — Authoritative Typed Answer Evaluation Contract

## Status
ACCEPTED FOR IMPLEMENTATION — 2026-08-20

This document is normative. If an example, task file, or UI assumption conflicts with it, this contract wins. The implementation agent must not invent grading behavior.

## Purpose and boundary

The evaluator answers only:

> Does the submitted string match `targetEs` or one declared `acceptedVariant`, either after harmless structural normalization or after only the explicitly tolerated writing-form differences?

It does **not** answer:

- whether arbitrary Spanish is grammatical
- whether an unlisted answer is semantically equivalent
- whether a typo is “close enough”
- whether register, regional usage, or style is appropriate beyond the declared candidate set

## Inputs

```typescript
evaluateTypedAnswer(item: ReviewItem, submitted: string): TypedEvaluation
```

Candidate construction is fixed:

```typescript
const candidates = [item.targetEs, ...(item.acceptedVariants ?? [])];
```

The evaluator must never mutate the item, candidate strings, or submitted string.

## Output contract

```typescript
type TypedEvaluationStatus =
  | "correct"
  | "correct_with_writing_attention"
  | "not_accepted";

type WritingIssue = "diacritics" | "sentence_punctuation";

interface TypedEvaluation {
  status: TypedEvaluationStatus;
  submitted: string;
  canonicalAnswer: string;       // item.targetEs
  matchedAnswer: string | null;  // exact declared candidate or null
  matchedCandidateIndex: number | null; // 0 = targetEs
  issues: WritingIssue[];        // fixed order: diacritics, then punctuation
}
```

Rules:

- `correct`: `matchedAnswer` is non-null; `issues` is empty.
- `correct_with_writing_attention`: `matchedAnswer` is non-null; `issues` contains one or both allowed issue codes.
- `not_accepted`: `matchedAnswer` and index are null; `issues` is empty because the evaluator must not diagnose an unknown string.
- `submitted` preserves the original user string for in-memory display. It is not persisted.

## Layer 1 — Structural normalization

Define `normalizeStructure(value)` in this exact order:

1. `value.normalize("NFC")`
2. trim leading and trailing Unicode whitespace
3. replace each run of one or more Unicode whitespace characters with a single ASCII space (`U+0020`)
4. case-fold with Spanish locale (`toLocaleLowerCase("es")` or an equivalent deterministic Spanish-locale operation)

Layer 1 does **not** remove or change:

- any punctuation
- acute accents or diaeresis
- `ñ`
- letters or digits
- word order
- hyphens or apostrophes

If the normalized submission equals a structurally normalized candidate, return `correct` for the first matching candidate in declared order.

### Structural examples

| Candidate | Submitted | Result |
|---|---|---|
| `¿Dónde vives?` | `¿Dónde vives?` | `correct` |
| `¿Dónde vives?` | `¿dónde vives?` | `correct` — casing ignored |
| `¿Dónde vives?` | `  ¿Dónde vives?  ` | `correct` — edges trimmed |
| `Tengo una cita mañana a las diez.` | `Tengo   una cita mañana\ta las diez.` | `correct` — whitespace collapsed |
| `Tengo treinta años.` | `Tengo 30 años.` | `correct` only because that exact declared variant exists |

Capitalization and whitespace are not shown as writing warnings in v1.

## Layer 2 — Orthographic comparison

Run Layer 2 only when no Layer-1 match exists.

Define `foldWritingForm(value)` from the Layer-1 string:

1. map Spanish marked vowels exactly:
   - `á → a`
   - `é → e`
   - `í → i`
   - `ó → o`
   - `ú → u`
   - `ü → u`
2. preserve `ñ` unchanged
3. remove only these sentence-punctuation characters wherever they occur:
   - `¿`, `?`, `¡`, `!`, `.`, `,`, `;`, `:`, `…`
4. trim and collapse whitespace again as in Layer 1

No other mark or character may be removed. In particular, hyphens and apostrophes stay meaningful.

If the folded submission equals at least one folded candidate, return `correct_with_writing_attention` and the deterministic closest candidate below.

### `ñ` rule

`ñ` is a Spanish letter, not an optional accent. It is never folded to `n`.

| Candidate | Submitted | Result |
|---|---|---|
| `Tengo treinta años.` | `Tengo treinta anos.` | `not_accepted` |

## Issue classification

Issue codes are only emitted after a successful Layer-2 candidate match.

For the selected candidate:

- emit `diacritics` when, after removing allowed sentence punctuation from both Layer-1 strings, they differ, but folding the marked vowels makes them equal
- emit `sentence_punctuation` when, after folding marked vowels but preserving punctuation, the strings differ, but removing allowed sentence punctuation makes them equal
- emit both in the fixed order `diacritics`, `sentence_punctuation` when both conditions apply

Examples:

| Candidate | Submitted | Status | Issues |
|---|---|---|---|
| `¿Dónde vives?` | `¿Donde vives?` | writing attention | `diacritics` |
| `¿Dónde vives?` | `Dónde vives?` | writing attention | `sentence_punctuation` |
| `¿Dónde vives?` | `Donde vives` | writing attention | both |
| `¡Hasta luego!` | `Hasta luego` | writing attention | `sentence_punctuation` |
| `¿A qué hora abre?` | `A que hora abre` | writing attention | both |

Missing and extra allowed sentence punctuation are treated the same category. The UI says “prüfen,” not “fehlt,” because the evaluator does not implement positional linguistic explanation.

## Deterministic candidate selection

Candidate matching occurs in two passes:

1. Layer-1 exact structural matches: return the first candidate in declared order.
2. Layer-2 matches:
   - compute issue codes for every folded match
   - select the match with the fewest issue categories
   - if tied, select the lowest declared candidate index

This ensures deterministic feedback and usually compares with the closest declared accepted form without edit distance.

## Blank input

The UI must disable submission when `normalizeStructure(submitted)` is empty. The domain evaluator must still behave deterministically if called directly: an empty normalized submission returns `not_accepted` unless an invalid empty candidate exists. Content validation must forbid empty candidates.

## Exact status behavior

### `correct`

Condition: Layer-1 match.

UI:

- heading: **„Richtig.“**
- show „Deine Antwort“
- if candidate index is 0, show canonical target once as „Musterantwort“
- if candidate index is greater than 0, show matched candidate as „Akzeptierte Form“, text **„Diese Variante ist akzeptiert.“**, and canonical target as „Musterantwort“
- show `explanation` when present
- primary action: „Weiter“

Schedule: existing `correct` rating after the learner activates „Weiter“ and persistence succeeds.

### `correct_with_writing_attention`

Condition: no Layer-1 match and at least one Layer-2 match.

UI:

- heading: **„Inhaltlich richtig — achte auf die Schreibweise.“**
- show learner answer and selected matched accepted form
- show `Akzentzeichen prüfen` for `diacritics`
- show `Spanische Satzzeichen prüfen` for `sentence_punctuation`
- show canonical target separately if the matched form is a variant
- show `explanation` when present
- primary action: „Weiter“

Schedule: existing `correct` rating after persistence. This does not claim orthographic mastery.

### `not_accepted`

Condition: neither layer matches any candidate.

UI:

- heading: **„Nicht automatisch erkannt.“**
- copy: **„HablaFlow kann hier nur hinterlegte Antworten sicher prüfen. Vergleiche deine Form mit der Musterantwort.“**
- show learner answer and canonical target
- show `explanation` when present
- if variants exist, collapsed disclosure: **„Weitere akzeptierte Antworten“**
- do not show issue flags or similarity language
- actions:
  - „Sinngleich gewusst“ → schedule `correct`
  - „Noch nicht gewusst“ → schedule `incorrect`

The learner may use the manual positive disposition for a genuinely valid but unlisted expression. Deterministic code does not endorse it.

## Fuzzy matching prohibition

The implementation must not import or implement edit-distance, spellchecking, stemming, token sorting, phonetic matching, language models, translation services, or grammar APIs.

Required negative examples:

| Candidate | Submitted | Result |
|---|---|---|
| `¿Dónde vives?` | `¿Donde vivse?` | `not_accepted` |
| `¿Dónde vives?` | `¿Dónde vive?` | accepted only if that exact form is a declared candidate for the item |
| `No me gusta el café.` | `Me gusta el café.` | `not_accepted` |
| `¿A qué hora abre?` | `¿Qué hora abre?` | `not_accepted` |
| `La ducha no funciona.` | `No funciona el wifi.` | `not_accepted` |

## Scheduler disposition contract

The evaluator itself has no side effects and never updates storage.

The UI/session layer maps a completed feedback action:

```text
correct + Weiter                              → correct
correct_with_writing_attention + Weiter       → correct
not_accepted + Sinngleich gewusst             → correct
not_accepted + Noch nicht gewusst             → incorrect
```

The mapped rating goes through the existing `updateSchedule` and `persistAttemptAndSchedule`. No new scheduling rule is allowed.

## Persistence failure contract

- Evaluate once and retain the immutable evaluation result in memory.
- Disable all disposition controls while a persistence attempt is running.
- Advance only after the atomic existing persistence call returns successfully.
- On failure, retain the selected rating in memory, show `role="alert"`, and change the relevant primary action to „Erneut versuchen“.
- A retry repeats persistence for the same one pending attempt; it must not append twice after a successful first write.

## Required unit-test matrix

At minimum:

1. canonical Layer-1 match
2. each declared variant can match (data-driven over all eligible content)
3. casing ignored
4. leading/trailing/internal whitespace ignored
5. NFC-equivalent Unicode accepted
6. punctuation-only attention
7. diacritic-only attention
8. combined attention with fixed issue order
9. `ñ` preserved
10. diaeresis handling
11. typo/transposition rejected
12. missing/extra word rejected
13. word order rejected unless a declared variant covers it
14. deterministic candidate choice
15. empty input deterministic
16. no candidate mutation
17. mapping to the existing binary schedule ratings

## Escalation

If implementation reveals an unanswered linguistic case, collision among accepted forms, browser-normalization problem, or fairness issue that would require changing this contract or content, stop and report the exact input, candidate set, current result, and desired decision to the Opus orchestrator. Do not add a heuristic.
