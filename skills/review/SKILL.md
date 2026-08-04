# Skill: Fresh Review

Reviewer should be a fresh context when possible.

## Inputs
- feature spec
- learning spec
- task acceptance criteria
- diff
- test/eval evidence

## Review order
1. Spec compliance.
2. Learning correctness.
3. Functional correctness.
4. Test quality.
5. Architecture consistency.
6. Simplicity/maintainability.
7. UX/accessibility.
8. Security/privacy if relevant.

## Look specifically for
- scope creep,
- unnecessary abstractions,
- premature generalization,
- duplicated logic,
- shallow/fake tests,
- silent error handling,
- hidden state bugs,
- accidental behavior changes.

Do not mark PASS when evidence is missing.
