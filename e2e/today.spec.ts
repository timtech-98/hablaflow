import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

test.describe("VOC-003: Today entry point", () => {
  test("fresh learner: Today shows 3 new, CTA navigates to /review with 3-item session", async ({
    page,
  }) => {
    await page.goto("/");

    // Today shows learning available
    await expect(page.getByText("3", { exact: true })).toBeVisible();
    await expect(page.getByText("Ausdrücke bereit")).toBeVisible();
    await expect(page.getByText("3 neu")).toBeVisible();

    // CTA exists and navigates to /review
    const cta = page.getByRole("link", { name: "Heute lernen" });
    await expect(cta).toBeVisible();
    await cta.click();

    // /review shows a 3-item session — consistent with Today
    await expect(page.getByText("1 von 3")).toBeVisible();
  });

  test("mixed state: Today count matches /review session size", async ({
    page,
  }) => {
    const now = Date.now();
    const schedules: Record<string, unknown> = {
      // Due item
      "voc-001-01": {
        itemId: "voc-001-01",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now - 1000,
        intervalDays: 2,
      },
      // Future items (excluded)
      "voc-001-02": {
        itemId: "voc-001-02",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 86_400_000,
        nextReview: now + 86_400_000,
        intervalDays: 2,
      },
      "voc-001-03": {
        itemId: "voc-001-03",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 86_400_000,
        nextReview: now + 86_400_000,
        intervalDays: 2,
      },
    };

    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules },
      },
    );

    // Today: 1 due (01) + 3 unseen (04, 05, 06) = 4 items. Items 02, 03 are future.
    await page.goto("/");

    await expect(page.getByText("4")).toBeVisible();
    await expect(page.getByText("Ausdrücke bereit")).toBeVisible();
    await expect(
      page.getByText("1 Wiederholung · 3 neu"),
    ).toBeVisible();

    // Navigate to /review
    await page.getByRole("link", { name: "Heute lernen" }).click();

    // /review should show 4-item session — consistent with Today
    await expect(page.getByText("1 von 4")).toBeVisible();

    // First item is the due item (voc-001-01), not an unseen one
    await expect(
      page.getByText("Du verstehst nicht, was jemand gesagt hat"),
    ).toBeVisible();
  });

  test("nothing available: shows finished message, no CTA", async ({
    page,
  }) => {
    const futureTime = Date.now() + 86_400_000;
    const schedules: Record<string, unknown> = {};
    // Schedule all 60 items (10 original voc-001-XX + 50 new es-011..es-060) as future-due.
    for (let i = 1; i <= 10; i++) {
      const id = `voc-001-${String(i).padStart(2, "0")}`;
      schedules[id] = {
        itemId: id,
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: Date.now(),
        nextReview: futureTime,
        intervalDays: 2,
      };
    }
    for (let i = 11; i <= 60; i++) {
      const id = `es-0${i}`;
      schedules[id] = {
        itemId: id,
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: Date.now(),
        nextReview: futureTime,
        intervalDays: 2,
      };
    }

    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules },
      },
    );

    await page.goto("/");

    await expect(
      page.getByText("Für jetzt bist du fertig."),
    ).toBeVisible();

    // No CTA should exist
    await expect(
      page.getByRole("link", { name: "Heute lernen" }),
    ).not.toBeVisible();
  });
});
