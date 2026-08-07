import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

test("review exit: rate one item then click × navigates home, rated item persists", async ({
  page,
}) => {
  await page.goto("/review");

  // Reveal and rate the first item
  await page.getByRole("button", { name: "Antwort anzeigen" }).click();
  await page.getByRole("button", { name: "Gewusst", exact: true }).click();

  // Now on second item — exit via × link
  await expect(page.getByText("2 von 3")).toBeVisible();
  await page.getByRole("link", { name: "Übung beenden" }).click();

  // Should navigate to home
  await expect(page).toHaveURL("/");

  // The rated item's schedule must still be in localStorage
  const stored = await page.evaluate((key) => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  }, STORAGE_KEY);

  expect(stored).not.toBeNull();
  const scheduleKeys = Object.keys(stored.schedules ?? {});
  expect(scheduleKeys.length).toBeGreaterThan(0);
});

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
