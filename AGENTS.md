<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — SprachApp

## 1. Mission
Build HablaFlow / SprachApp as a high-quality Spanish learning application that prioritizes measurable real-world language competence over feature volume.

`docs/PRODUCT_VISION.md` is the long-term product vision and product-requirements source. Read it before planning meaningful product work. It defines direction and constraints, but it is not permission to implement the whole roadmap at once.

The application must help users actively retrieve, produce, understand and retain Spanish. Beautiful UI is important, but learning effectiveness and reliability come first.

## 2. Core engineering rule
Never optimize for the amount of generated code. Optimize for small, understandable, verifiable changes.

## 3. Required workflow
For non-trivial changes:
1. Read the relevant feature and learning specs.
2. Confirm acceptance criteria.
3. Work on one atomic task at a time.
4. Prefer tests/evals before or alongside implementation.
5. Run deterministic checks.
6. Record evidence.
7. Request fresh review for meaningful changes.

## 4. Definition of "done"
A feature is NOT done because:
- the UI renders,
- the agent says it works,
- a happy-path manual test passed,
- code was generated successfully.

A feature is done only when its acceptance criteria and Definition of Done are satisfied with evidence.

## 5. Default status
All new tasks start as `FAIL`.
Only change to `PASS` when required evidence exists.

## 6. Scope discipline
- `docs/PRODUCT_VISION.md` defines long-term scope; the currently approved feature/task defines current implementation scope.
- Do not implement future vision items merely because they appear in PRODUCT_VISION.md.
- Do not add unrelated features.
- Do not redesign adjacent areas without a spec.
- Do not introduce abstractions for hypothetical future needs.
- Do not add a dependency when a small local implementation is sufficient.
- Do not change architecture casually.

## 7. Architecture changes
Any meaningful architecture, database-model, auth, security, framework or dependency decision requires an ADR in `docs/decisions/`.

## 8. Learning-product rules
Every learning feature must state:
- what skill it trains,
- whether recall is active or passive,
- how difficulty changes,
- how errors are reused,
- when repetition occurs,
- how success is measured.

## 9. AI features
Any non-deterministic AI feature must have eval cases before being treated as production-ready.

AI output must never be evaluated only by "looks good" review.

## 10. Spanish content quality
Distinguish between:
- grammatical errors,
- unnatural phrasing,
- regional variation,
- stylistic preference.

Do not overcorrect learners. Explanations must fit the learner's level.

## 11. Testing priorities
Use the smallest useful testing layer:
- unit tests for pure logic,
- integration tests for persistence and boundaries,
- E2E tests for critical user flows,
- evals for AI behavior.

Avoid tests that merely reproduce implementation details.

## 12. UI quality
All user-facing work must consider:
- mobile layout,
- loading states,
- empty states,
- error states,
- keyboard interaction where relevant,
- accessibility,
- clear primary action.

Any implementation unit that creates or materially changes user-facing UI/UX must use the project-local Impeccable skill (`.claude/skills/impeccable/`) as part of the implementation and review process. This applies to new or substantially changed screens, routes, components, layout/responsive work, visual hierarchy, interaction design, accessibility-relevant UI changes, and major styling changes. The task contract must state that the `hablaflow-implementer` shall use Impeccable. Impeccable findings that exceed the accepted task contract are subject to the existing escalation rule (§6, §13). Units that only affect content, curriculum, scheduler/queue logic, persistence, domain logic, tests, documentation, or internal refactoring without visible UI impact are exempt.

## 13. Agent handoff
After completing a task, leave a concise handoff containing:
- task ID,
- files changed,
- tests/checks run,
- evidence,
- unresolved risks,
- recommended next task.

## 14. Repository knowledge
Persistent project knowledge belongs in:
- `docs/PRODUCT_VISION.md` for long-term product vision and requirements,
- `AGENTS.md` for durable working rules,
- `/specs` for intended behavior,
- `/docs/decisions` for architecture decisions,
- `/skills` for repeatable working methods,
- `/backlog` for execution status,
- `/evals` for AI quality cases.

Do not rely on chat history as the source of truth.

## 15. Context reset / fresh session protocol

Chat context is temporary and disposable. The repository must contain enough durable state that a fresh session can continue work safely after `/clear`, context exhaustion, or a new terminal.

### Starting in a fresh context

Before modifying code:
1. Read `AGENTS.md`.
2. Read `docs/PRODUCT_VISION.md` for long-term direction.
3. Read `backlog/BACKLOG.md` for current project status.
4. Identify the current/next task and read its task file in `backlog/`.
5. Read the relevant feature spec and learning spec in `specs/`.
6. Read only the `skills/*.md` files relevant to the current work.
7. Inspect the implementation related to the task.
8. Run `git status` and review recent commits when useful.
9. Trust repository state and committed evidence over assumptions from previous conversations.

Do not redo PASS tasks unless evidence is missing, repository state contradicts the status, or the user explicitly asks.
If documentation and implementation disagree, stop and report the discrepancy.

### During work

Work only on the currently approved task. Do not infer permission to continue into the next task.
Keep important decisions in durable repository files, not chat context.
If a decision changes architecture or product behavior, record it in the appropriate spec, task file, or ADR.

### Before ending a task

1. Run required checks.
2. Update the task file with concrete evidence.
3. Update `backlog/BACKLOG.md`.
4. Ensure important decisions are persisted in the repository.
5. Verify `git status` is understood.
6. Provide a concise handoff: task ID, status, files changed, checks/evidence, risks, recommended next task.

The next session must be able to reconstruct project state from the repository without the previous conversation.

### After `/clear`

Recover context from the repository using the protocol above. Do not ask the user to reconstruct previous chat if the repository already contains the information. Only ask when a genuinely unresolved decision is not documented anywhere.

### What to persist

Persist only durable engineering/product state: decisions, specs, task status, acceptance criteria, evidence, risks, architecture, rationale.
Do not dump chat summaries or conversation transcripts into the repository.
