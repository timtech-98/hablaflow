import { test, expect, type Page } from "@playwright/test";
import { units, unitItems } from "../src/data/units";

const REVIEW_KEY = "hablaflow:voc-001:v1";
const unit = units[0];
const reviewItems = unit.reviewItemIds.map((id) => unitItems(unit).find((item) => item.id === id)!);

async function seedDue(page: Page, count: number) {
  const schedules = Object.fromEntries(
    reviewItems.slice(0, count).map((item) => [
      item.id,
      { itemId: item.id, correctCount: 0, incorrectCount: 0, lastReviewed: 0, nextReview: 1, intervalDays: 1 },
    ]),
  );
  await page.addInitScript(
    (d) => {
      if (localStorage.getItem(d.key) === null) localStorage.setItem(d.key, JSON.stringify(d.value));
    },
    { key: REVIEW_KEY, value: { version: 1, attempts: [], schedules } },
  );
}

test.describe("FLOW-001: one learning path", () => {
  test("navigation has exactly Heute, Einheiten, Wiederholen; retired routes redirect", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Hauptnavigation" });
    await expect(nav.getByRole("link")).toHaveText(["Heute", "Einheiten", "Wiederholen"]);

    await page.goto("/write");
    await expect(page).toHaveURL(/\/review$/);
    await page.goto("/listen");
    await expect(page).toHaveURL(/\/review$/);
    await page.goto("/learn");
    await expect(page).toHaveURL(/\/units$/);
  });

  test("Today → Wiederholen: sources on Today, mixed session, progress persists", async ({ page }) => {
    await seedDue(page, 3);
    await page.goto("/");
    await expect(page.getByText(`aus ${unit.titleEs} · ca. 2 Min.`)).toBeVisible();
    const cta = page.getByRole("link", { name: "Jetzt wiederholen" });
    await expect(cta).toHaveAttribute("data-variant", "primary");
    await cta.click();
    await expect(page).toHaveURL(/\/review$/);

    // Card 1 — position 0, no reviews yet → Schreiben
    await expect(page.getByText("Schreiben · 1 von 3")).toBeVisible();
    await expect(page.getByText(reviewItems[0].promptDe, { exact: true })).toBeVisible();
    await page.getByLabel("Deine Antwort auf Spanisch").fill(reviewItems[0].targetEs);
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await expect(page.getByRole("heading", { name: "Richtig." })).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // Card 2 → Sprechen
    await expect(page.getByText("Sprechen · 2 von 3")).toBeVisible();
    await page.getByRole("button", { name: "Lösung zeigen" }).click();
    await expect(page.getByText(reviewItems[1].targetEs, { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Nicht gewusst" }).click();

    // Card 3 → Hören, or Schreiben when the browser has no Spanish voice
    await expect(page.getByText(/(Hören|Schreiben) · 3 von 3/)).toBeVisible();
    await page.getByRole("textbox").fill(reviewItems[2].targetEs);
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await page.getByRole("button", { name: "Weiter" }).click();

    await expect(page.getByRole("heading", { name: "Geschafft" })).toBeVisible();
    await expect(page.getByText("3 Sätze wiederholt")).toBeVisible();

    const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), REVIEW_KEY);
    expect(stored.attempts).toHaveLength(3);
    expect(stored.schedules[reviewItems[0].id].correctCount).toBe(1);
    expect(stored.schedules[reviewItems[1].id].incorrectCount).toBe(1);
    for (const item of reviewItems.slice(0, 3)) {
      expect(stored.schedules[item.id].nextReview).toBeGreaterThan(Date.now());
    }

    // Back on Today nothing is due any more
    await page.getByRole("link", { name: "Zurück zu Heute" }).click();
    await expect(page.getByText("Alles frisch.")).toBeVisible();
    await page.goto("/review");
    await expect(page.getByRole("heading", { name: "Alles frisch." })).toBeVisible();
  });

  test("320px: review card has no horizontal overflow and 44px controls", async ({ page }) => {
    await seedDue(page, 2);
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/review");
    await expect(page.getByText("Schreiben · 1 von 2")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    for (const control of [
      page.getByRole("link", { name: "Übung beenden" }),
      page.getByLabel("Deine Antwort auf Spanisch"),
      page.getByRole("button", { name: "Antwort prüfen" }),
    ]) {
      const box = await control.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(43.5);
    }
  });
});
