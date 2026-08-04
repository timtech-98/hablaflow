import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

test("rated item persists in localStorage and survives reload", async ({ page }) => {
  await page.goto("/review");

  // Rate the first item as correct
  await page.getByRole("button", { name: "Antwort anzeigen" }).click();
  await page.getByRole("button", { name: "Gewusst", exact: true }).click();

  // Verify localStorage was written
  const dataBeforeReload = await page.evaluate((key) => {
    return localStorage.getItem(key);
  }, STORAGE_KEY);

  expect(dataBeforeReload).not.toBeNull();
  const parsed = JSON.parse(dataBeforeReload!);
  expect(parsed.version).toBe(1);
  expect(parsed.attempts).toHaveLength(1);
  expect(parsed.attempts[0].rating).toBe("correct");
  expect(Object.keys(parsed.schedules)).toHaveLength(1);

  // Reload the page
  await page.reload();

  // Verify data survived the reload
  const dataAfterReload = await page.evaluate((key) => {
    return localStorage.getItem(key);
  }, STORAGE_KEY);

  expect(dataAfterReload).not.toBeNull();
  const parsedAfter = JSON.parse(dataAfterReload!);
  expect(parsedAfter.attempts).toHaveLength(1);
  expect(parsedAfter.attempts[0].rating).toBe("correct");
  expect(Object.keys(parsedAfter.schedules)).toHaveLength(1);
});
