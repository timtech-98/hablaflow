import { test, expect } from "@playwright/test";

test("app starts and root page renders without fatal error", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("h1")).toBeVisible();
});
