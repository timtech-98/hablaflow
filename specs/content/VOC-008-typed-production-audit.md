# VOC-008 — Typed Production Content Suitability Audit

## Status
ACCEPTED FOR IMPLEMENTATION — 2026-08-20

## Audit basis

Repository source inspected:

- `src/data/content/*.ts`
- `src/data/content/index.ts`
- `src/data/curriculum.ts`
- `src/lib/types.ts`
- VOC-004/VOC-006 content rules

Verified current facts:

- 60 unique ReviewItems across 10 stages
- every item is A1
- every item currently has at least one `acceptedVariant`
- 167 total candidate forms before VOC-008 additions (`targetEs` plus variants)
- two items contain open `...` templates

## Classification decision

**B — most suitable with explicit exclusions.**

58 items are suitable for constrained typed comparison after five exact variant additions. Two are excluded. No new metadata field is needed.

## Exact exclusions

| ID | Canonical target | Reason | Action |
|---|---|---|---|
| `voc-001-06` | `Hola, mucho gusto. Me llamo...` | Open learner-specific name template; the canonical answer is intentionally incomplete and the existing gendered closing variant is also open | Exclude from Typed Production; keep content unchanged |
| `es-038` | `Tengo una reserva a nombre de...` | Open learner-specific name template; comparison cannot know the missing name | Exclude from Typed Production; keep content unchanged |

Binding constant:

```typescript
export const TYPED_PRODUCTION_EXCLUDED_IDS = ["voc-001-06", "es-038"] as const;
```

## Exact required variant additions

These are the only authorized content edits in VOC-008. Each is a legitimate formal/informal equivalent already implied by the prompt or existing explanation. No existing string is removed or rewritten.

| ID | Add exactly | Issue type | Why needed for fair typed evaluation |
|---|---|---|---|
| `voc-001-01` | `No entiendo. ¿Puedes repetir, por favor?` | Register variation | The German prompt does not require formal address; current target/variant only cover `usted` |
| `voc-001-08` | `¿Puedes hablar más despacio, por favor?` | Register variation | The German prompt says “jemand,” not specifically formal `usted` |
| `voc-001-10` | `¿Me puedes ayudar, por favor?` | Register variation | The German prompt does not require formal address; informal `tú` is equally natural |
| `es-054` | `¿Dónde vive?` | Pro-drop/formal variation | Existing explanation explicitly teaches `¿Dónde vive (usted)?`; omitting `usted` is normal Spanish |
| `es-055` | `¿En qué trabaja?` | Register variation | Existing `¿En qué trabajas?` covers informal address; the prompt does not constrain register |

After these additions, the corpus has 172 declared candidate forms. Existing VOC-006 maximum of three `acceptedVariants` per item remains respected.

## Per-stage suitability evidence

Every ID is accounted for exactly once below.

| Stage | Suitable IDs | Excluded IDs | Audit note |
|---|---|---|---|
| 1 — Erste Worte | `voc-001-01`, `es-016`, `voc-001-08`, `es-015`, `voc-001-10` | `voc-001-06` | Three register additions required; name template excluded |
| 2 — Im Alltag | `voc-001-03`, `voc-001-07`, `voc-001-02`, `voc-001-04`, `voc-001-05` | — | Existing transactional targets/variants are complete |
| 3 — Unterwegs | `voc-001-09`, `es-011`, `es-012`, `es-013`, `es-014` | — | Existing word-order and regional variants are explicit |
| 4 — Höflichkeit & Umgang | `es-017`, `es-018`, `es-019`, `es-020`, `es-021`, `es-022`, `es-023` | — | Formal/informal and common social alternatives already represented |
| 5 — Essen bestellen | `es-024`, `es-025`, `es-026`, `es-027`, `es-028`, `es-029`, `es-030` | — | Gender and declared restaurant/regional alternatives represented |
| 6 — Einkaufen | `es-031`, `es-032`, `es-033`, `es-034`, `es-035`, `es-036`, `es-037` | — | Complete constrained answers; broader plausible wording uses manual fallback |
| 7 — Hotel & Unterkunft | `es-039`, `es-040`, `es-041`, `es-042`, `es-043` | `es-038` | Reservation-name template excluded; remaining items complete |
| 8 — Unterwegs & Transport | `es-044`, `es-045`, `es-046`, `es-047`, `es-048`, `es-049` | — | Spain/Latin America ticket terms already represented where intended |
| 9 — Über sich & andere | `es-050`, `es-051`, `es-052`, `es-053`, `es-054`, `es-055` | — | Gender variants present; two pro-drop/register additions required |
| 10 — Pläne & Verabredungen | `es-056`, `es-057`, `es-058`, `es-059`, `es-060` | — | Multiple common response/word-order alternatives already declared |

Count check: 58 suitable + 2 excluded = 60.

## Items intentionally not expanded

Natural language always permits more valid answers. The audit does not attempt exhaustive paraphrase coverage. In particular:

- regional alternatives not already intentionally taught are not generated
- stylistic permutations and optional politeness words are not exhaustively listed
- explanations do not automatically become accepted variants
- semantically close but meaning-shifted expressions are not added

Example: `es-057` explains `¡Me parece bien!`, but the item already has the VOC-006 maximum of three variants. VOC-008 does not replace an accepted form merely to enumerate a fourth. A learner using it receives the honest `not_accepted` comparison fallback and may self-confirm equivalence.

## Spanish quality classification

- No grammatical-error correction required.
- No unnatural target requires rewriting.
- Five gaps are register/pro-drop variation, not target errors.
- Two exclusions are interaction suitability issues, not bad Spanish.
- Existing regional variants remain accepted where VOC-006 intentionally provided them.

## Implementation lock

The implementation agent shall transcribe the five additions exactly. If any other item appears unfair under the evaluator, stop and present the ID, prompt, target, existing variants, submitted example, and proposed decision to Opus. Do not broaden the content set silently.
