import { test, expect } from "@playwright/test";
import { units } from "../src/data/units";
import { chapters } from "../src/data/units/chapters";

const REVIEW_KEY = "hablaflow:voc-001:v1";
const UNIT_KEY = "hablaflow:units:v1";

test.describe("UNIT-001-T1: /units list and Today unit section", () => {
  test("fresh learner: Today leads with the unit, /units lists every unit and repaso", async ({ page }) => {
    await page.goto("/");
    const start = page.getByRole("link", { name: "Einheit starten", exact: true });
    await expect(start).toBeVisible();
    await expect(start).toHaveAttribute("href", "/units/u01");
    await expect(page.getByText("Einheit 1: Sich vorstellen")).toBeVisible();
    await expect(page.getByText("Noch nichts zu wiederholen.")).toBeVisible();

    await expect(page.getByRole("heading", { level: 2, name: chapters[0].titleEs })).toBeVisible();
    await page.getByRole("link", { name: "Ganzer Lernweg →" }).click();
    await expect(page).toHaveURL(/\/units$/);
    await expect(page.getByRole("heading", { level: 1, name: "Dein Lernweg" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(chapters.length);
    await expect(page.getByRole("listitem")).toHaveCount(units.length);
    await expect(page.getByText("Repaso", { exact: true })).toHaveCount(units.filter((u) => u.kind === "repaso").length);
    await expect(page.getByText("Als Nächstes")).toHaveCount(1);

    await page.getByRole("link", { name: "← Heute" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("completed unit: badge on /units, next unit on Today", async ({ page }) => {
    await page.addInitScript(
      (d) => localStorage.setItem(d.key, JSON.stringify(d.value)),
      { key: UNIT_KEY, value: { version: 1, completed: { u01: { completedAt: 1 } } } },
    );
    await page.goto("/units");
    await expect(page.getByText(/Erledigt/)).toHaveCount(1);
    // Line after the done station is solid ink, the rest of the chapter dashed (PATH-001).
    const lines = page.locator("section").first().locator("[data-segment]");
    await expect(lines).toHaveCount(chapters[0].units.length - 1);
    await expect(lines.first()).toHaveAttribute("data-segment", "done");
    await expect(lines.nth(1)).toHaveAttribute("data-segment", "ahead");
    await expect(lines.nth(1)).toHaveAttribute("stroke-dasharray", "7 7");
    await page.goto("/");
    await expect(page.getByText("Einheit 2: Über die Familie sprechen")).toBeVisible();
  });

  test("due review items make 'Jetzt wiederholen' the primary action", async ({ page }) => {
    await page.addInitScript(
      (d) => localStorage.setItem(d.key, JSON.stringify(d.value)),
      {
        key: REVIEW_KEY,
        value: {
          version: 1,
          attempts: [],
          schedules: {
            "voc-001-01": {
              itemId: "voc-001-01",
              correctCount: 1,
              incorrectCount: 0,
              lastReviewed: 0,
              nextReview: 1,
              intervalDays: 2,
            },
          },
        },
      },
    );
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Jetzt wiederholen" })).toHaveAttribute("data-variant", "primary");
    await expect(page.getByRole("link", { name: "Einheit starten →" })).toBeVisible();
  });

  test("nothing scheduled: /review explains the path and links the next unit", async ({ page }) => {
    await page.goto("/review");
    await expect(page.getByRole("heading", { name: "Noch nichts zu wiederholen." })).toBeVisible();
    await expect(page.getByRole("link", { name: /starten$/ })).toHaveAttribute("href", "/units/u01");
  });

  test("320px: no horizontal overflow, 44px targets on Today and /units", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const path of ["/", "/units"]) {
      await page.goto(path);
      await expect(page.getByRole("link").first()).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
      const links = page.getByRole("link");
      const count = await links.count();
      for (let i = 0; i < count; i++) {
        const box = await links.nth(i).boundingBox();
        expect(box?.height ?? 0, `${path} link ${i}`).toBeGreaterThanOrEqual(43.5);
      }
    }
  });
});
