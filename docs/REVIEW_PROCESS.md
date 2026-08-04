# Review Process

## Builder
Implements one atomic task and supplies evidence.

## Reviewer
Uses fresh context where practical and does not edit the implementation during the review.

## Human
Makes final calls on:
- product behavior,
- architecture,
- data model,
- security/privacy,
- new major dependencies,
- meaningful UX tradeoffs.

## Severity
- BLOCKER: violates spec, data/security risk, core behavior broken.
- MAJOR: important correctness, learning, testing or architecture issue.
- MINOR: local maintainability or polish issue.

PASS requires no unresolved BLOCKER or MAJOR findings unless explicitly accepted by the human owner.
