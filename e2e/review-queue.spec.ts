import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

test.describe("VOC-002: review queue reflects learning history", () => {
  test("session-to-session: completed items become future-scheduled, next session shows new unseen items", async ({
    page,
  }) => {
    await page.goto("/review");

    // Fresh learner (curriculum active): first 3 Stage 1 items
    // Stage 1: voc-001-01, voc-001-06, es-016, voc-001-08, es-015, voc-001-10
    // First session: voc-001-01, voc-001-06, es-016 (MAX_NEW_ITEMS=3)
    await expect(page.getByText("1 von 3")).toBeVisible();

    // Complete the entire 3-item session
    for (let i = 0; i < 3; i++) {
      await page.getByRole("button", { name: "Antwort anzeigen" }).click();
      await page
        .getByRole("button", { name: "Gewusst", exact: true })
        .click();
    }

    // Session complete
    await expect(page.getByText("Geschafft")).toBeVisible();
    await expect(page.getByText("3 Ausdrücke")).toBeVisible();

    // Reload to start a genuinely new session with updated schedules
    await page.reload();

    // The first 3 Stage 1 items now have future schedules.
    // Stage 1 still has 3 unseen items: voc-001-08, es-015, voc-001-10.
    // Stage 2 remains locked until all 6 Stage 1 items are seen.
    await expect(page.getByText("1 von 3")).toBeVisible();

    // Verify the prompt is from item voc-001-08 (next unseen Stage 1 item)
    // voc-001-08: "Jemand spricht zu schnell. Du möchtest höflich bitten, langsamer zu sprechen."
    await expect(
      page.getByText("Jemand spricht zu schnell. Du möchtest höflich bitten, langsamer zu sprechen."),
    ).toBeVisible();
  });

  test("empty state when all items are future-scheduled and none unseen", async ({
    page,
  }) => {
    // Pre-populate: all 60 items have future schedules (10 original voc-001-XX + 50 new es-011..es-060)
    const futureTime = Date.now() + 86_400_000;
    const schedules: Record<string, unknown> = {};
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

    await page.goto("/review");
    await expect(
      page.getByText("Gerade gibt es nichts zu wiederholen."),
    ).toBeVisible();
  });

  test("es-* items flow through real Today → Review → persist → reschedule loop", async ({
    page,
  }) => {
    // Step 1: Pre-populate schedules so all voc-001-01..10 are future-scheduled.
    // es-011..016 have NO schedule → classified as unseen by buildReviewQueue.
    // However, curriculum (Stage 1) includes es-016 and es-015 as unseen Stage 1 items.
    // Stage 2 and 3 are locked because Stage 1 is not fully seen.
    // Eligible unseen items = Stage 1 unseen: es-016, es-015 (only 2).
    // We inject via page.evaluate (not addInitScript) so that renavigation during the
    // test does NOT reset the localStorage that the app writes during the session.
    await page.goto("/");

    const now = Date.now();
    const futureTime = now + 86_400_000;
    const schedules: Record<string, unknown> = {};
    for (let i = 1; i <= 10; i++) {
      const id = `voc-001-${String(i).padStart(2, "0")}`;
      schedules[id] = {
        itemId: id,
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 86_400_000,
        nextReview: futureTime,
        intervalDays: 2,
      };
    }
    await page.evaluate(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      { key: STORAGE_KEY, value: { version: 1, attempts: [], schedules } },
    );

    // Step 2: Open Today entry point (with the pre-populated state now in localStorage).
    await page.goto("/");

    // Step 3: Today reports 2 new items available.
    // voc-001-01..10 are future-scheduled. Curriculum Stage 1 has es-016 and es-015
    // as unseen items (the 3rd and 5th in Stage 1 order). MAX_NEW_ITEMS=3 but only 2
    // unseen eligible items exist → queue = 2.
    await expect(page.getByText("2", { exact: true })).toBeVisible();
    await expect(page.getByText("Ausdrücke bereit")).toBeVisible();
    await expect(page.getByText("2 neu")).toBeVisible();

    // Step 4: Click "Heute lernen".
    await page.getByRole("link", { name: "Heute lernen" }).click();

    // Step 5: /review starts a 2-item session; first item is es-016 (Stage 1, position 3).
    await expect(page.getByText("1 von 2")).toBeVisible();
    // es-016 prompt: "Du möchtest jemanden höflich nach seinem Namen fragen."
    await expect(
      page.getByText("Du möchtest jemanden höflich nach seinem Namen fragen."),
    ).toBeVisible();

    // Step 6: Complete/rate es-016 through the real ReviewSession interaction.
    await page.getByRole("button", { name: "Antwort anzeigen" }).click();
    // Answer for es-016 is visible
    await expect(page.getByText("¿Cómo se llama?")).toBeVisible();
    await page.getByRole("button", { name: "Gewusst", exact: true }).click();

    // Step 7: Verify learner state is persisted under the stable ID "es-016".
    const stored = await page.evaluate((key) => {
      return localStorage.getItem(key);
    }, STORAGE_KEY);
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed.schedules["es-016"]).toBeDefined();
    expect(parsed.schedules["es-016"].itemId).toBe("es-016");
    expect(parsed.schedules["es-016"].nextReview).toBeGreaterThan(Date.now());

    // Step 8: Reinitialize — navigate fresh to /review to start a new session.
    // Because no addInitScript is registered in this test, the localStorage the app
    // wrote (es-016 schedule) is preserved in the browser context across navigations.
    await page.goto("/review");

    // Step 9: es-016 now has a future schedule. Remaining unseen Stage 1 item: es-015.
    // New session: 1 item (es-015). es-016 does NOT appear — it has been rescheduled.
    await expect(page.getByText("1 von 1")).toBeVisible();
    // es-015 is now first: "Du möchtest sagen, dass du ein bisschen Spanisch sprichst."
    await expect(
      page.getByText("Du möchtest sagen, dass du ein bisschen Spanisch sprichst."),
    ).toBeVisible();
  });

  test("due item appears first; future items excluded; unseen items fill remaining slots", async ({
    page,
  }) => {
    // Pre-populate: item 05 due, items 01-03 future, rest unseen
    const now = Date.now();
    const schedules: Record<string, unknown> = {
      "voc-001-01": {
        itemId: "voc-001-01",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now + 86_400_000,
        intervalDays: 4,
      },
      "voc-001-02": {
        itemId: "voc-001-02",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now + 86_400_000,
        intervalDays: 4,
      },
      "voc-001-03": {
        itemId: "voc-001-03",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now + 86_400_000,
        intervalDays: 4,
      },
      "voc-001-05": {
        itemId: "voc-001-05",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now - 1000,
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

    await page.goto("/review");

    // Queue: 1 due (05) + 3 unseen (04, 06, 07) = 4 items
    // Items 01-03 are future → excluded
    await expect(page.getByText("1 von 4")).toBeVisible();

    // First item is the due item (voc-001-05), not an unseen item
    await expect(page.getByText("Du suchst die Toilette")).toBeVisible();
  });
});
