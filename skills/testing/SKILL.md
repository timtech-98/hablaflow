# Skill: Testing

## Testing hierarchy
- Unit tests: pure logic and state transitions.
- Integration tests: persistence, APIs and boundaries.
- E2E tests: critical learner flows.
- AI evals: non-deterministic model behavior.

## Anti-slop rules
- Do not write tests that only assert mocked implementation details.
- A test must be capable of failing when user-visible behavior is wrong.
- Prefer a small number of meaningful tests over large low-value snapshots.
- When fixing a bug, add a regression test when practical.
