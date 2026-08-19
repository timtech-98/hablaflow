import { test, expect } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";

/**
 * Build a localStorage payload with schedules for N items.
 * Uses the first N items from the seed data (voc-001-01 through voc-001-0N).
 */
function makeSchedules(count: number): Record<string, unknown> {
  const now = Date.now();
  const schedules: Record<string, unknown> = {};
  for (let i = 1; i <= Math.min(count, 10); i++) {
    const id = `voc-001-${String(i).padStart(2, "0")}`;
    schedules[id] = {
      itemId: id,
      correctCount: 1,
      incorrectCount: 0,
      lastReviewed: now - 172_800_000,
      nextReview: now + 86_400_000,
      intervalDays: 2,
    };
  }
  return schedules;
}

test.describe("VOC-007: Listening Foundation", () => {
  test("fresh learner: /listen shows empty state", async ({ page }) => {
    // No localStorage — fresh learner
    await page.goto("/listen");

    await expect(
      page.getByText(
        "Lerne zuerst einige Ausdrücke kennen, damit du sie hören kannst.",
      ),
    ).toBeVisible();

    // Link to /review
    await expect(page.getByRole("link", { name: "Heute lernen" })).toBeVisible();

    // Back to home
    await expect(page.getByRole("link", { name: "← Heute" })).toBeVisible();
  });

  test("fresh learner: Today does NOT show Hörübung link", async ({ page }) => {
    await page.goto("/");

    // Wait for Today to load
    await expect(page.locator("h1")).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Hörübung →" }),
    ).not.toBeVisible();
  });

  test("learner with schedules: Today shows Hörübung link", async ({
    page,
  }) => {
    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: makeSchedules(3) },
      },
    );

    await page.goto("/");

    // Wait for Today to hydrate
    await expect(page.getByText("Ausdrücke bereit")).toBeVisible();

    // Hörübung link visible
    const link = page.getByRole("link", { name: "Hörübung →" });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/listen");
  });

  test("Hörübung link navigates to /listen", async ({ page }) => {
    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: makeSchedules(3) },
      },
    );

    await page.goto("/");
    await expect(page.getByText("Ausdrücke bereit")).toBeVisible();

    await page.getByRole("link", { name: "Hörübung →" }).click();
    await expect(page).toHaveURL("/listen");
  });

  test("learner with schedules: /listen shows listening session (not empty state)", async ({
    page,
  }) => {
    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: makeSchedules(3) },
      },
    );

    await page.goto("/listen");

    // Wait for the page to settle out of the initial loading state
    await page.waitForFunction(() => {
      const body = document.body.textContent ?? "";
      return (
        body.includes("Audio derzeit nicht verfügbar") ||
        body.includes("Anhören") ||
        body.includes("Hör zu und versuche")
      );
    }, { timeout: 8000 });

    // Should not show empty state
    await expect(
      page.getByText(
        "Lerne zuerst einige Ausdrücke kennen, damit du sie hören kannst.",
      ),
    ).not.toBeVisible();

    // Session is in one of the expected active states
    const bodyText = await page.locator("body").textContent();
    const isActiveState =
      (bodyText?.includes("Anhören") ?? false) ||
      (bodyText?.includes("Audio derzeit nicht verfügbar") ?? false) ||
      (bodyText?.includes("Hör zu und versuche") ?? false);

    expect(isActiveState).toBe(true);
  });

  test("/listen: ← Heute or × returns to home", async ({ page }) => {
    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: makeSchedules(3) },
      },
    );

    await page.goto("/listen");

    // Wait for page to settle into a state — TTS check runs asynchronously
    // Either TTS unavailable (← Heute visible) or active session (× or Beenden visible)
    await page.waitForFunction(() => {
      const body = document.body.textContent ?? "";
      return (
        body.includes("Audio derzeit nicht verfügbar") ||
        body.includes("Anhören") ||
        body.includes("Lerne zuerst")
      );
    }, { timeout: 5000 });

    // Find an exit navigation link — any of these are valid
    const possibleExitLinks = [
      page.getByRole("link", { name: "← Heute" }).first(),
      page.getByRole("link", { name: "Übung beenden" }),
    ];

    let clicked = false;
    for (const link of possibleExitLinks) {
      const visible = await link.isVisible().catch(() => false);
      if (visible) {
        await link.click();
        clicked = true;
        break;
      }
    }

    expect(clicked).toBe(true);
    await expect(page).toHaveURL("/");
  });

  test("/listen: Beenden link exits to home when session is active", async ({
    page,
  }) => {
    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: makeSchedules(3) },
      },
    );

    await page.goto("/listen");

    // Wait for page state
    await page.waitForFunction(() => {
      const body = document.body.textContent ?? "";
      return (
        body.includes("Audio derzeit nicht verfügbar") ||
        body.includes("Anhören") ||
        body.includes("Lerne zuerst")
      );
    }, { timeout: 5000 });

    // If active session: "Beenden" link visible. If TTS unavailable: "← Heute" visible.
    // Both should navigate home.
    const beendenLink = page.getByRole("link", { name: "Beenden" });
    const ttsHeuteLink = page.getByRole("link", { name: "← Heute" }).first();

    const beendenVisible = await beendenLink.isVisible().catch(() => false);
    const ttsVisible = await ttsHeuteLink.isVisible().catch(() => false);

    if (beendenVisible) {
      await beendenLink.click();
    } else if (ttsVisible) {
      await ttsHeuteLink.click();
    } else {
      throw new Error("No exit navigation found on /listen page");
    }

    await expect(page).toHaveURL("/");
  });

  test("Listening does NOT modify localStorage schedules", async ({ page }) => {
    const initialSchedules = makeSchedules(3);

    await page.addInitScript(
      (data) => {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      },
      {
        key: STORAGE_KEY,
        value: { version: 1, attempts: [], schedules: initialSchedules },
      },
    );

    await page.goto("/listen");

    // Wait for page to load
    await page.waitForTimeout(500);

    // Read localStorage after visiting /listen
    const stored = await page.evaluate((key) => {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    }, STORAGE_KEY);

    // Schedules must be unchanged
    expect(stored).not.toBeNull();
    const scheduleKeys = Object.keys(stored.schedules ?? {});
    expect(scheduleKeys).toHaveLength(Object.keys(initialSchedules).length);
    // No new keys added
    scheduleKeys.forEach((k) => {
      expect(Object.keys(initialSchedules)).toContain(k);
    });
    // Attempts unchanged (Listening does not write attempts)
    expect(stored.attempts).toHaveLength(0);
  });

  test("Today page: other routes unchanged (Review and Learn still accessible)", async ({
    page,
  }) => {
    await page.goto("/");

    // Review link always present
    await expect(page.getByRole("link", { name: "Heute lernen" })).toBeVisible();

    // Learn link always present
    await expect(page.getByRole("link", { name: "Lernpfad ansehen →" })).toBeVisible();
  });
});
