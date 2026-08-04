# Claude Code — initial session prompt

```text
Read AGENTS.md, START_HERE.md, DEFINITION_OF_DONE.md and docs/PRODUCT_VISION.md first. Then inspect the current feature/learning specs, backlog and relevant skills.

Treat docs/PRODUCT_VISION.md as the long-term HablaFlow product vision. It describes the target product, not a single implementation task.

Do not implement application code yet.

Your job for this session is planning only:
1. inspect the entire existing repository,
2. summarize the current architecture and technical state,
3. identify the smallest sensible first vertical slice aligned with PRODUCT_VISION.md,
4. refine the relevant feature and learning specs,
5. break the slice into atomic tasks,
6. define acceptance criteria and exact test/evidence requirements,
7. flag only decisions that truly need human approval.

Constraints:
- no scope expansion,
- no speculative architecture for future features,
- no new dependencies unless strictly required by the current slice,
- no broad refactor,
- preserve current working behavior,
- no fake UI, fake metrics or placeholder features represented as finished,
- never mark work PASS without evidence.

Return:
1. repository assessment,
2. proposed first slice,
3. affected specs,
4. atomic task plan,
5. unresolved decisions,
6. recommended next implementation task.

Stop before application-code implementation.
```
