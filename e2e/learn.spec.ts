import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

// Stage 1 item IDs (must match curriculum.ts)
const STAGE_1_IDS = [
  "voc-001-01",
  "voc-001-06",
  "es-016",
  "voc-001-08",
  "es-015",
  "voc-001-10",
];

function makeSchedule(itemId: string, futureTime: number) {
  return {
    itemId,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: Date.now() - 86_400_000,
    nextReview: futureTime,
    intervalDays: 2,
  };
}

test.describe("VOC-005: Learning Path", () => {
  test("fresh learner: /learn shows Stage 1 current, Stages 2-3 locked", async ({
    page,
  }) => {
    // No localStorage → fresh learner
    await page.goto("/learn");

    // Stage 1 shows as current
    await expect(page.getByText("Erste Worte")).toBeVisible();
    await expect(page.getByText("Aktuell")).toBeVisible();
    await expect(page.getByText("0 von 6 kennengelernt")).toBeVisible();

    // Stage 2 is locked
    await expect(page.getByText("Im Alltag")).toBeVisible();
    // "Noch nicht freigeschaltet" appears for all locked stages (stages 2-10)
    const lockedTexts = page.getByText("Noch nicht freigeschaltet");
    await expect(lockedTexts).toHaveCount(9);

    // Stage 3 is locked
    await expect(page.getByText("Unterwegs", { exact: true })).toBeVisible();

    // CTA: "Weiterlernen" (unseen Stage 1 items available)
    await expect(
      page.getByRole("link", { name: "Weiterlernen" }),
    ).toBeVisible();
  });

  test("fresh learner: Today has Lernpfad link that navigates to /learn", async ({
    page,
  }) => {
    await page.goto("/");

    // Link exists and navigates to /learn
    const link = page.getByRole("link", { name: /Lernpfad ansehen/ });
    await expect(link).toBeVisible();
    await link.click();

    await expect(page).toHaveURL("/learn");
    await expect(page.getByRole("heading", { name: "Dein Lernpfad" })).toBeVisible();
  });

  test("/learn has back link to Today", async ({ page }) => {
    await page.goto("/learn");

    const backLink = page.getByRole("link", { name: /← Heute/ });
    await expect(backLink).toBeVisible();
    await backLink.click();

    await expect(page).toHaveURL("/");
  });

  test("fresh learner: review session items are from Stage 1", async ({
    page,
  }) => {
    await page.goto("/review");

    // Fresh learner: Stage 1 first 3 items: voc-001-01, voc-001-06, es-016
    await expect(page.getByText("1 von 3")).toBeVisible();

    // First item is voc-001-01 — "Du verstehst nicht, was jemand gesagt hat"
    await expect(
      page.getByText("Du verstehst nicht, was jemand gesagt hat", { exact: false }),
    ).toBeVisible();

    // Stage 2 item (voc-001-02: "Du möchtest im Restaurant höflich nach der Rechnung fragen.")
    // should NOT appear as first item
    await expect(
      page.getByText("Du möchtest im Restaurant höflich nach der Rechnung fragen."),
    ).not.toBeVisible();
  });

  test("after Stage 1 complete: /learn shows Stage 2 current", async ({
    page,
  }) => {
    const futureTime = Date.now() + 86_400_000;
    const schedules: Record<string, unknown> = {};
    for (const id of STAGE_1_IDS) {
      schedules[id] = makeSchedule(id, futureTime);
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

    await page.goto("/learn");

    // Stage 1 is completed
    await expect(page.getByText("Erste Worte")).toBeVisible();
    await expect(page.getByText("6 von 6 kennengelernt")).toBeVisible();

    // Stage 2 is now current
    await expect(page.getByText("Im Alltag")).toBeVisible();
    await expect(page.getByText("Aktuell")).toBeVisible();
    await expect(page.getByText("0 von 5 kennengelernt")).toBeVisible();

    // Stages 3-10 are still locked
    await expect(page.getByText("Unterwegs", { exact: true })).toBeVisible();
    await expect(page.getByText("Noch nicht freigeschaltet")).toHaveCount(8);

    // CTA: "Weiterlernen"
    await expect(
      page.getByRole("link", { name: "Weiterlernen" }),
    ).toBeVisible();
  });

  test("all content seen and nothing due: shows all-seen message, no CTA", async ({
    page,
  }) => {
    const futureTime = Date.now() + 86_400_000;
    const schedules: Record<string, unknown> = {};
    // All 60 items seen and future-scheduled (10 original voc-001-XX + 50 new es-011..es-060)
    for (let i = 1; i <= 10; i++) {
      const id = `voc-001-${String(i).padStart(2, "0")}`;
      schedules[id] = makeSchedule(id, futureTime);
    }
    for (let i = 11; i <= 60; i++) {
      const id = `es-0${i}`;
      schedules[id] = makeSchedule(id, futureTime);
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

    await page.goto("/learn");

    await expect(
      page.getByText("Alle verfügbaren Ausdrücke kennengelernt."),
    ).toBeVisible();
    await expect(
      page.getByText("Wiederhole regelmäßig, um sie zu festigen."),
    ).toBeVisible();

    // No CTA button
    await expect(
      page.getByRole("link", { name: "Weiterlernen" }),
    ).not.toBeVisible();
    await expect(
      page.getByRole("link", { name: "Wiederholen" }),
    ).not.toBeVisible();
  });

  test("progress bars have role=progressbar with correct aria attributes", async ({
    page,
  }) => {
    await page.goto("/learn");

    // Stage 1 is current (fresh learner), so its progress bar is rendered
    const progressBars = page.locator('[role="progressbar"]');
    await expect(progressBars.first()).toBeVisible();

    // Every visible progressbar must have required ARIA attributes
    const count = await progressBars.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const bar = progressBars.nth(i);
      await expect(bar).toHaveAttribute("aria-valuemin", "0");
      await expect(bar).toHaveAttribute("aria-valuemax");
      await expect(bar).toHaveAttribute("aria-valuenow");
      await expect(bar).toHaveAttribute("aria-label");
    }
  });

  test("all content seen with due items: shows Wiederholen CTA", async ({
    page,
  }) => {
    const now = Date.now();
    const schedules: Record<string, unknown> = {};
    // All 60 items seen; first item is due, rest are future
    for (let i = 1; i <= 10; i++) {
      const id = `voc-001-${String(i).padStart(2, "0")}`;
      schedules[id] = makeSchedule(id, i === 1 ? now - 1000 : now + 86_400_000);
    }
    for (let i = 11; i <= 60; i++) {
      const id = `es-0${i}`;
      schedules[id] = makeSchedule(id, now + 86_400_000);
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

    await page.goto("/learn");

    // All stages completed (multiple stages with 6 items; use first match)
    await expect(page.getByText("6 von 6 kennengelernt").first()).toBeVisible();

    // CTA: "Wiederholen" (items due)
    await expect(
      page.getByRole("link", { name: "Wiederholen" }),
    ).toBeVisible();
  });
});
