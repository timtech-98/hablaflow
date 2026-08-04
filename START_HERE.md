# SprachApp / HablaFlow Development Harness v1.1 — START HERE

## Ziel
Dieses Repository-Gerüst verbindet deine langfristige Produktvision mit einem kleinen, prüfbaren Entwicklungsprozess:

**Product Vision → Spec → Atomic Task → Test/Eval → Implementation → Review → Human Check → Merge**

Die Datei `docs/PRODUCT_VISION.md` ist die langfristige Produktvision und enthält die vollständigen Anforderungen für HablaFlow. Sie ist **kein Auftrag, alles auf einmal zu implementieren**.

## Was du als Nächstes tust

### Schritt 1 — In dein bestehendes Projekt kopieren
Kopiere den Inhalt dieses Ordners in das Root-Verzeichnis deines App-Repositories.

Danach sollten u. a. diese Dateien direkt erreichbar sein:

- `AGENTS.md`
- `START_HERE.md`
- `DEFINITION_OF_DONE.md`
- `docs/PRODUCT_VISION.md`
- `specs/`
- `backlog/`
- `skills/`
- `evals/`

### Schritt 2 — Coding-Agenten im Projekt-Root starten
Öffne das Repository mit Claude Code oder Codex. Der Agent soll zuerst `AGENTS.md` und anschließend `docs/PRODUCT_VISION.md` lesen.

### Schritt 3 — Vision verstehen, aber NICHT komplett bauen
`docs/PRODUCT_VISION.md` beschreibt, wohin das Produkt langfristig soll. Der Agent darf daraus keine implizite Freigabe ableiten, sämtliche Epics oder MVP-Funktionen gleichzeitig zu implementieren.

Wir starten mit einem kleinen vertikalen Slice und verwenden die Produktvision nur, um sicherzustellen, dass dieser Slice in die richtige langfristige Richtung passt.

Der initiale Harness-Slice ist:

> **VOC-001 — Active-Recall-Lerneinheit mit gespeichertem Ergebnis**

Der Agent darf den Slice nach Repository-Analyse präzisieren, solange er klein bleibt und die Produktvision respektiert.

## Erster Prompt für Claude Code / Codex

```text
Read AGENTS.md, START_HERE.md, DEFINITION_OF_DONE.md and docs/PRODUCT_VISION.md.

Treat docs/PRODUCT_VISION.md as the long-term product vision and source of product requirements.
Do NOT attempt to implement the entire vision.

For now we are establishing the development process and preparing the first small vertical slice.
Your first task is planning only.

1. Inspect the complete existing repository.
2. Summarize the current technical state and architecture.
3. Compare the repository against only the parts of PRODUCT_VISION.md relevant to the first slice.
4. Do not rewrite the full product vision.
5. Identify only prerequisites required for the first slice.
6. Refine the first feature spec and learning spec.
7. Break the slice into atomic backlog tasks.
8. Define acceptance criteria and concrete test/evidence requirements for every task.
9. Flag architectural decisions that genuinely require human approval.
10. Do not implement application code yet.

Constraints:
- PRODUCT_VISION.md describes where the product should eventually go, not what should be built in one pass.
- Do not expand scope.
- Do not introduce speculative abstractions for future features.
- Do not add dependencies unless required by the current slice.
- Prefer simple implementations that can evolve later.
- Keep business and learning logic outside React components.
- Never mark functionality complete without evidence.
- No fake UI, fake metrics, placeholder functionality presented as complete, or static dashboards pretending to use real data.

At the end, return:
1. repository assessment,
2. proposed first slice,
3. affected specs,
4. atomic backlog,
5. unresolved decisions,
6. recommended next implementation task.

Stop there before application-code implementation.
```

### Schritt 4 — Erst danach implementieren
Nach Prüfung des Plans bekommt der Builder nur den nächsten freigegebenen FAIL-Task:

```text
Implement only the next approved FAIL task.
Follow AGENTS.md, the relevant feature/learning specs and relevant skills.
Write or update tests first where practical.
Run all required checks.
Do not mark the task PASS unless concrete evidence exists.
Do not expand scope.
Stop after this task and produce a concise handoff.
```

### Schritt 5 — Separater Review-Agent
Für relevante Änderungen einen frischen Agentenkontext verwenden:

```text
Act as a read-only reviewer.
Review the approved task against:
- PRODUCT_VISION.md where relevant,
- feature spec,
- learning spec,
- acceptance criteria,
- tests/evals,
- actual diff.

Look specifically for:
- scope creep,
- fake or shallow tests,
- unnecessary abstractions,
- broken learning logic,
- hidden state bugs,
- poor mobile UX,
- accessibility issues,
- inconsistent architecture.

Do not improve the code yourself.
Return findings ordered by severity and state PASS only if all required evidence exists.
```

## Wichtigste Regel
Wenn `PRODUCT_VISION.md` und ein aktueller Task unterschiedlich groß sind, gewinnt für die **aktuelle Implementierung** der kleine freigegebene Task. Die Produktvision bestimmt Richtung und Anforderungen, aber nicht automatisch den aktuellen Scope.
