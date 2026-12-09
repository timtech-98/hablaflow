import { test, expect } from "@playwright/test";
import { units, unitItems } from "../src/data/units";
import { planSession } from "../src/lib/units/plan";

const unit = units[0];
/** Drills of „Bilden“ for a fresh learner with Math.random fixed to 0 (ADR-013). */
const plannedDrills = planSession(unit, {}, () => 0).map((entry) => entry.drill);

const SEEN_KEY = "hablaflow:unit-seen:v1";

/**
 * Seen counts that leave exactly `drills` unseen, so the browser's random
 * selection must ask them (ADR-013). Overriding Math.random would freeze Next.
 */
function seenForcing(drills: { id: string }[]): Record<string, number> {
  const wanted = new Set(drills.map((drill) => drill.id));
  const pool = [...unit.patterns.flatMap((p) => p.drills), ...(unit.forms?.drills ?? [])];
  return Object.fromEntries(pool.filter((drill) => !wanted.has(drill.id)).map((drill) => [drill.id, 1]));
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ({ key, counts }) => {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, JSON.stringify({ version: 1, counts }));
    },
    { key: SEEN_KEY, counts: seenForcing(plannedDrills) },
  );
});

test.describe("UNIT-001-T2: unit flow steps 1-4", () => {
  test("375px: open a unit from /units and complete steps 1-3 by typing", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/units");
    await page.getByRole("link", { name: new RegExp(unit.titleDe) }).click();
    await expect(page).toHaveURL(/\/units\/u01$/);
    await expect(page.getByRole("heading", { level: 1, name: unit.titleDe })).toBeVisible();
    await expect(page.getByText("Schritt 1 von 8 · Verstehen")).toBeVisible();

    // Step 1: one wrong, one right answer; Weiter only after both
    const next = page.getByRole("button", { name: "Weiter" });
    await expect(next).toBeDisabled();
    const q0 = unit.comprehension[0];
    const q1 = unit.comprehension[1];
    const wrong = q0.optionsDe.findIndex((_, i) => i !== q0.correctIndex);
    await page.getByRole("button", { name: q0.optionsDe[wrong], exact: true }).click();
    await expect(page.getByText("Nicht ganz")).toBeVisible();
    await expect(next).toBeDisabled();
    await page.getByRole("button", { name: q1.optionsDe[q1.correctIndex], exact: true }).click();
    await expect(page.getByText("Richtig", { exact: true })).toBeVisible();
    await expect(next).toBeEnabled();
    await next.click();

    // Step 2: words (VOC-009) – recall all, the first one „Noch nicht“ comes back once
    await expect(page.getByText("Schritt 2 von 8 · Wörter")).toBeVisible();
    for (const word of unit.vocabulary) await expect(page.getByText(word.targetEs, { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Abfragen" }).click();
    for (let i = 0; i < unit.vocabulary.length; i++) {
      await expect(page.getByText(`Wort ${i + 1} von ${unit.vocabulary.length}`)).toBeVisible();
      await page.getByRole("button", { name: "Aufdecken" }).click();
      await page.getByRole("button", { name: i === 0 ? "Noch nicht" : "Gewusst" }).click();
    }
    await expect(page.getByText("Noch einmal · 1 von 1")).toBeVisible();
    await page.getByRole("button", { name: "Aufdecken" }).click();
    await page.getByRole("button", { name: "Gewusst" }).click();
    await expect(page.getByText(new RegExp(`von ${unit.vocabulary.length} gewusst\\.`))).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 3: patterns and the verb forms table (FORM-001)
    await expect(page.getByText("Schritt 3 von 8 · Bemerken")).toBeVisible();
    await expect(page.getByRole("heading", { name: unit.patterns[0].frame })).toBeVisible();
    await expect(page.locator("mark").first()).toBeVisible();
    await expect(page.getByRole("table", { name: `Formen von hablar, comer, vivir, ${unit.forms!.tenseDe}` })).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 4: all drills incl. form drills, first one with one wrong attempt
    await expect(page.getByText("Schritt 4 von 8 · Bilden")).toBeVisible();
    const drills = plannedDrills;
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    for (let i = 0; i < drills.length; i++) {
      await expect(page.getByText(drills[i].promptDe)).toBeVisible();
      if (i === 0) {
        await input.fill("Hola");
        await page.getByRole("button", { name: "Antwort prüfen" }).click();
        await expect(page.getByRole("status").filter({ hasText: "Noch nicht ganz. Nutze das Muster:" })).toBeVisible();
        await expect(input).toHaveValue("Hola");
      }
      await input.fill(drills[i].targetEs);
      await input.press("Enter");
      await expect(page.getByRole("heading", { name: "Richtig." })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      await page.getByRole("button", { name: "Weiter" }).click();
    }

    // LOOP-001: the drill missed on the first try comes back once
    await expect(page.getByText("Noch einmal · 1 von 1")).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "Dieser Satz saß beim ersten Mal nicht." })).toBeVisible();
    await expect(page.getByText(drills[0].promptDe)).toBeVisible();
    await expect(input).toBeFocused();
    await input.fill(drills[0].targetEs);
    await input.press("Enter");
    await expect(page.getByRole("heading", { name: "Richtig." })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.getByText("Schritt 5 von 8 · Anwenden")).toBeVisible();
  });

  test("exit leaves the unit; unknown unit shows a not-found state", async ({ page }) => {
    await page.goto("/units/u01");
    await page.getByRole("link", { name: "Einheit verlassen" }).click();
    await expect(page).toHaveURL(/\/units$/);

    await page.goto("/units/does-not-exist");
    await expect(page.getByRole("heading", { name: "Diese Einheit gibt es nicht." })).toBeVisible();
    await page.getByRole("link", { name: "Zu den Lerneinheiten" }).click();
    await expect(page).toHaveURL(/\/units$/);
  });

  test("VAR-003: a restarted unit asks other sentences; answered drills are counted", async ({ page }) => {
    const seen = Object.fromEntries(plannedDrills.map((drill) => [drill.id, 1]));
    const secondRun = planSession(unit, seen, () => 0).map((entry) => entry.drill);
    expect(secondRun.some((drill) => plannedDrills.includes(drill))).toBe(false);
    // Runs before the beforeEach script, so this counter wins.
    await page.addInitScript(
      ({ key, counts }) => localStorage.setItem(key, JSON.stringify({ version: 1, counts })),
      { key: SEEN_KEY, counts: { ...seenForcing(secondRun), ...seen } },
    );
    await page.goto("/units/u01");
    for (const q of unit.comprehension) {
      await page.getByRole("button", { name: q.optionsDe[q.correctIndex], exact: true }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Abfrage überspringen" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.getByText(`Übung 1 von ${secondRun.length}`)).toBeVisible();
    await expect(page.getByText(secondRun[0].promptDe)).toBeVisible();
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    await input.fill(secondRun[0].targetEs);
    await input.press("Enter");
    await expect(page.getByRole("heading", { name: "Richtig." })).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.getByText(`Übung 2 von ${secondRun.length}`)).toBeVisible();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("hablaflow:unit-seen:v1")!));
    expect(stored.counts[secondRun[0].id]).toBe(1);
  });

  test("320px: step 1 has no horizontal overflow and 44px targets", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/units/u01");
    await expect(page.getByRole("heading", { name: "Verstehen" })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    // Scoped to the app so the Next.js dev-tools button never enters the measurement.
    const buttons = page.locator("main").getByRole("button");
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const box = await buttons.nth(i).boundingBox();
      expect(box?.height ?? 0, `button ${i}`).toBeGreaterThanOrEqual(43.5);
    }
  });
});

const REVIEW_KEY = "hablaflow:voc-001:v1";
const UNIT_KEY = "hablaflow:units:v1";
const DAY_MS = 86_400_000;

test.describe("UNIT-001-T3: unit flow steps 5-8", () => {
  test("375px: full unit on the typed path completes, schedules for tomorrow, updates /units and Today", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/units/u01");

    const noOverflow = async () => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    };

    // Step 1
    for (const q of unit.comprehension) {
      await page.getByRole("button", { name: q.optionsDe[q.correctIndex], exact: true }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    // Step 2: words, quiz skipped
    await page.getByRole("button", { name: "Abfrage überspringen" }).click();
    // Step 3
    await page.getByRole("button", { name: "Weiter" }).click();
    // Step 4
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    for (const drill of plannedDrills) {
      await input.fill(drill.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
    }

    // Step 5: role-play, first turn with one wrong attempt
    await expect(page.getByText("Schritt 5 von 8 · Anwenden")).toBeVisible();
    await expect(page.getByText(unit.rolePlay.introDe)).toBeVisible();
    const turns = unit.rolePlay.turns;
    for (let i = 0; i < turns.length; i++) {
      await expect(page.getByText(turns[i].partnerEs, { exact: true }).last()).toBeVisible();
      await expect(page.getByText(turns[i].learner.promptDe)).toBeVisible();
      if (i === 0) {
        await input.fill("Hola");
        await page.getByRole("button", { name: "Antwort prüfen" }).click();
        await expect(
          page.getByRole("status").filter({ hasText: "denk an die Muster dieser Einheit" }),
        ).toBeVisible();
      }
      await input.fill(turns[i].learner.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
      await noOverflow();
    }
    await expect(page.getByRole("list", { name: "Gespräch" }).getByText("Du")).toHaveCount(turns.length);

    // LOOP-001: the turn missed on the first try comes back once, with its partner line
    const repeat = page.getByRole("region", { name: "Noch einmal" });
    await expect(repeat.getByText(turns[0].partnerEs, { exact: true })).toBeVisible();
    await expect(repeat.getByText(turns[0].learner.promptDe)).toBeVisible();
    await expect(page.getByRole("button", { name: "Weiter" })).toHaveCount(0);
    await input.fill(turns[0].learner.targetEs);
    await input.press("Enter");
    await noOverflow();
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(repeat).toHaveCount(0);
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 6
    await expect(page.getByText("Schritt 6 von 8 · Flüssig sprechen")).toBeVisible();
    for (const turn of turns) {
      await expect(page.getByText(turn.learner.targetEs, { exact: true })).toBeVisible();
    }
    await noOverflow();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 7: free speaking (SPK-003) – task, then the model answer on demand
    await expect(page.getByText("Schritt 7 von 8 · Frei sprechen")).toBeVisible();
    await expect(page.getByText(unit.freeSpeaking.promptDe)).toBeVisible();
    await expect(page.getByText(unit.freeSpeaking.modelEs)).toHaveCount(0);
    await page.getByRole("button", { name: "Beispielantwort zeigen" }).click();
    await expect(page.getByText(unit.freeSpeaking.modelEs)).toBeVisible();
    await noOverflow();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 8
    await expect(page.getByRole("heading", { name: "Einheit geschafft" })).toBeVisible();
    const total = plannedDrills.length + turns.length;
    await expect(page.getByText(`${total - 1} von ${total}`)).toBeVisible();
    const missedTurn = turns[0].learner;
    expect(unit.reviewItemIds).not.toContain(missedTurn.id);
    await expect(
      page.getByText(
        `${unit.reviewItemIds.length + 1} Sätze und ${unit.vocabulary.length} Wörter kommen in 24 Stunden in deine Wiederholung, darunter ein Satz, der heute noch nicht saß.`,
      ),
    ).toBeVisible();
    await noOverflow();

    const stored = await page.evaluate(
      ([reviewKey, unitKey]) => ({
        review: JSON.parse(localStorage.getItem(reviewKey) ?? "null"),
        units: JSON.parse(localStorage.getItem(unitKey) ?? "null"),
      }),
      [REVIEW_KEY, UNIT_KEY],
    );
    expect(stored.units.completed.u01.completedAt).toBeGreaterThan(0);
    expect(stored.review.attempts).toEqual([]);
    expect(Object.keys(stored.review.schedules).sort()).toEqual(
      [...unit.reviewItemIds, missedTurn.id, ...unit.vocabulary.map((word) => word.id)].sort(),
    );
    const now = Date.now();
    for (const schedule of Object.values(stored.review.schedules) as {
      nextReview: number;
      lastReviewed: number;
    }[]) {
      expect(schedule.nextReview - schedule.lastReviewed).toBe(DAY_MS);
      expect(schedule.nextReview).toBeGreaterThan(now);
    }

    // Not due today: the first unit review item is not in /review
    const firstReview = unitItems(unit).find((item) => item.id === unit.reviewItemIds[0])!;
    await page.goto("/review");
    await expect(page.getByRole("heading", { name: "Alles frisch." })).toBeVisible();
    await expect(page.getByText(firstReview.promptDe, { exact: true })).toHaveCount(0);

    // Two days later it is due
    await page.clock.setFixedTime(now + 2 * DAY_MS);
    await page.goto("/review");
    await expect(page.getByText(firstReview.promptDe, { exact: true })).toBeVisible();

    // /units and Today
    await page.goto("/units");
    await expect(page.getByText("Erledigt", { exact: true })).toHaveCount(1);
    await page.goto("/");
    await expect(page.getByText("Einheit 2: Über die Familie sprechen")).toBeVisible();
    // Due on Today: the review items, the missed role-play turn (ADR-011) and the words (VOC-009)
    await expect(page.getByText("Sätze fällig")).toBeVisible();
    await expect(
      page.getByLabel("Wiederholen").getByText(String(unit.reviewItemIds.length + 1 + unit.vocabulary.length), { exact: true }),
    ).toBeVisible();
  });

  test("final screen: Nächste Einheit navigates to the next unit; ← Heute goes home", async ({ page }) => {
    await page.goto("/units/u01");
    // jump straight to step 8 is not possible (no persistence of steps) - use the full path quickly
    for (const q of unit.comprehension) {
      await page.getByRole("button", { name: q.optionsDe[q.correctIndex], exact: true }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Abfrage überspringen" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    const all = [
      ...plannedDrills,
      ...unit.rolePlay.turns.map((t) => t.learner),
    ];
    for (const item of all) {
      await input.fill(item.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("link", { name: "Nächste Einheit" }).click();
    await expect(page).toHaveURL(/\/units\/u07$/);
    await expect(page.getByText(/Schritt 1 von 8/)).toBeVisible();
  });
});

test.describe("REP-001: repaso unit", () => {
  test("375px: a repaso runs through all 8 steps with recycled words and interleaved drills", async ({ page }) => {
    const repaso = units.find((u) => u.kind === "repaso")!;
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto(`/units/${repaso.id}`);
    await expect(page.getByText(/· Repaso/)).toBeVisible();

    for (const q of repaso.comprehension) {
      await page.getByRole("button", { name: q.optionsDe[q.correctIndex], exact: true }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();

    await expect(page.getByText(`Schritt 2 von 8 · Wörter`)).toBeVisible();
    await expect(page.getByText(/Wörter aus den letzten Einheiten/)).toBeVisible();
    await page.getByRole("button", { name: "Abfrage überspringen" }).click();

    await expect(page.getByText("Schritt 3 von 8 · Bemerken")).toBeVisible();
    await expect(page.getByRole("table")).toHaveCount(0);
    await page.getByRole("button", { name: "Weiter" }).click();

    // Interleaved: first drill of each pattern, then the second of each, …
    const rounds = Math.max(...repaso.patterns.map((p) => p.drills.length));
    const drills = Array.from({ length: rounds }, (_, round) =>
      repaso.patterns.flatMap((p) => (round < p.drills.length ? [p.drills[round]] : [])),
    ).flat();
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    for (const item of [...drills, ...repaso.rolePlay.turns.map((t) => t.learner)]) {
      await expect(page.getByText(item.promptDe)).toBeVisible();
      await input.fill(item.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.getByText("Schritt 6 von 8 · Flüssig sprechen")).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.getByText("Schritt 7 von 8 · Frei sprechen")).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    await expect(page.getByRole("heading", { name: "Einheit geschafft" })).toBeVisible();
    await expect(
      page.getByText(`${repaso.reviewItemIds.length} Sätze kommen in 24 Stunden in deine Wiederholung.`),
    ).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
