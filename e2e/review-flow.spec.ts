import { test, expect } from "@playwright/test";

test("review flow: prompt → reveal → rate → next item", async ({ page }) => {
  await page.goto("/review");

  // First prompt visible, Spanish hidden
  // Fresh learner: queue contains MAX_NEW_ITEMS (3) unseen items
  await expect(page.getByText("1 von 3")).toBeVisible();
  await expect(page.getByRole("button", { name: "Antwort anzeigen" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Gewusst", exact: true })).not.toBeVisible();

  // Reveal answer
  await page.getByRole("button", { name: "Antwort anzeigen" }).click();

  // Rating buttons appear
  await expect(page.getByRole("button", { name: "Gewusst", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Nicht gewusst" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Antwort anzeigen" })).not.toBeVisible();

  // Rate and advance
  await page.getByRole("button", { name: "Gewusst", exact: true }).click();

  // Now on second item
  await expect(page.getByText("2 von 3")).toBeVisible();
  await expect(page.getByRole("button", { name: "Antwort anzeigen" })).toBeVisible();
});
