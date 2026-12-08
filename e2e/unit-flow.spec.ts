import { test, expect } from "@playwright/test";
import { units, unitItems } from "../src/data/units";


const unit = units[0];

test.describe("UNIT-001-T2: unit flow steps 1-3", () => {
  test("375px: open a unit from /units and complete steps 1-3 by typing", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/units");
    await page.getByRole("link", { name: new RegExp(unit.titleDe) }).click();
    await expect(page).toHaveURL(/\/units\/u01$/);
    await expect(page.getByRole("heading", { level: 1, name: unit.titleDe })).toBeVisible();
    await expect(page.getByText("Schritt 1 von 6 · Verstehen")).toBeVisible();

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

    // Step 2
    await expect(page.getByText("Schritt 2 von 6 · Bemerken")).toBeVisible();
    await expect(page.getByRole("heading", { name: unit.patterns[0].frame })).toBeVisible();
    await expect(page.locator("mark").first()).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 3: all drills, first one with one wrong attempt
    await expect(page.getByText("Schritt 3 von 6 · Bilden")).toBeVisible();
    const drills = unit.patterns.flatMap((p) => p.drills);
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
    await expect(page.getByText("Schritt 4 von 6 · Anwenden")).toBeVisible();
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

test.describe("UNIT-001-T3: unit flow steps 4-6", () => {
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
    // Step 2
    await page.getByRole("button", { name: "Weiter" }).click();
    // Step 3
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    for (const drill of unit.patterns.flatMap((p) => p.drills)) {
      await input.fill(drill.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
    }

    // Step 4: role-play, first turn with one wrong attempt
    await expect(page.getByText("Schritt 4 von 6 · Anwenden")).toBeVisible();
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
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 5
    await expect(page.getByText("Schritt 5 von 6 · Flüssig sprechen")).toBeVisible();
    for (const turn of turns) {
      await expect(page.getByText(turn.learner.targetEs, { exact: true })).toBeVisible();
    }
    await noOverflow();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Step 6
    await expect(page.getByRole("heading", { name: "Einheit geschafft" })).toBeVisible();
    const total = unit.patterns.reduce((n, p) => n + p.drills.length, 0) + turns.length;
    await expect(page.getByText(`${total - 1} von ${total}`)).toBeVisible();
    await expect(
      page.getByText(`${unit.reviewItemIds.length} Sätze kommen in 24 Stunden in deine Wiederholung.`),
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
    expect(Object.keys(stored.review.schedules).sort()).toEqual([...unit.reviewItemIds].sort());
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
    await expect(page.getByText("Einheit 2: Im Café bestellen")).toBeVisible();
  });

  test("final screen: Nächste Einheit navigates to the next unit; ← Heute goes home", async ({ page }) => {
    await page.goto("/units/u01");
    // jump straight to step 6 is not possible (no persistence of steps) - use the full path quickly
    for (const q of unit.comprehension) {
      await page.getByRole("button", { name: q.optionsDe[q.correctIndex], exact: true }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    const input = page.getByLabel("Deine Antwort auf Spanisch");
    const all = [
      ...unit.patterns.flatMap((p) => p.drills),
      ...unit.rolePlay.turns.map((t) => t.learner),
    ];
    for (const item of all) {
      await input.fill(item.targetEs);
      await input.press("Enter");
      await page.getByRole("button", { name: "Weiter" }).click();
    }
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();
    await page.getByRole("link", { name: "Nächste Einheit" }).click();
    await expect(page).toHaveURL(/\/units\/u02$/);
    await expect(page.getByText(/Schritt 1 von 6/)).toBeVisible();
  });
});
