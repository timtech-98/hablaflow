import { test, expect, type Page } from "@playwright/test";

const STORAGE_KEY = "hablaflow:voc-001:v1";
const DAY = 86_400_000;

function schedule(id: string, nextReview: number) {
  return {
    itemId: id,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: nextReview - 2 * DAY,
    nextReview,
    intervalDays: 2,
  };
}

async function seed(page: Page, entries: Record<string, number>) {
  const schedules: Record<string, unknown> = {};
  for (const [id, nextReview] of Object.entries(entries)) {
    schedules[id] = schedule(id, nextReview);
  }
  await page.addInitScript(
    (data) => {
      // Seed only once so reloads inside a test keep persisted progress
      if (localStorage.getItem(data.key) === null) {
        localStorage.setItem(data.key, JSON.stringify(data.value));
      }
    },
    { key: STORAGE_KEY, value: { version: 1, attempts: [], schedules } },
  );
}

async function readStore(page: Page) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null"),
    STORAGE_KEY,
  );
}

const answerLabel = "Deine Antwort auf Spanisch";

test.describe("VOC-008-T3: Typed Production", () => {
  test("fresh learner: /write shows the no-introduced empty state, Today has no link", async ({
    page,
  }) => {
    await page.goto("/write");
    await expect(
      page.getByText(
        "Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.",
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Heute lernen" }),
    ).toHaveAttribute("href", "/review");
    await expect(page.getByRole("link", { name: "← Heute" })).toBeVisible();

    await page.goto("/");
    await expect(page.getByRole("link", { name: "Heute lernen" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Schreibübung →" }),
    ).toHaveCount(0);
  });

  test("future-only schedules: nothing-due state and no Today link", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() + DAY });
    await page.goto("/write");
    await expect(
      page.getByText("Gerade ist keine Schreibübung fällig."),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "← Heute" })).toBeVisible();

    await page.goto("/");
    await expect(page.getByRole("link", { name: "Hörübung →" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Schreibübung →" }),
    ).toHaveCount(0);
  });

  test("excluded template items never create a Typed session or Today link", async ({
    page,
  }) => {
    await seed(page, { "voc-001-06": Date.now() - 1000 });
    await page.goto("/write");
    await expect(
      page.getByText(
        "Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.",
      ),
    ).toBeVisible();
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Hörübung →" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Schreibübung →" }),
    ).toHaveCount(0);
  });

  test("Today link appears for a due item, keeps Review primary, and opens /write", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Heute lernen" })).toHaveAttribute(
      "href",
      "/review",
    );
    await expect(
      page.getByRole("link", { name: "Lernpfad ansehen →" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Hörübung →" })).toBeVisible();
    await page.getByRole("link", { name: "Schreibübung →" }).click();
    await expect(page).toHaveURL("/write");
    await expect(page.getByText("1 von 1")).toBeVisible();
  });

  test("answer hidden before submit; typed correct answer completes and updates shared schedule once", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/write");

    await expect(
      page.getByText("Du möchtest jemanden fragen, wo er wohnt."),
    ).toBeVisible();
    await expect(page.getByText("Dónde vives")).toHaveCount(0);
    await expect(page.getByText("Vivir")).toHaveCount(0);
    const submit = page.getByRole("button", { name: "Antwort prüfen" });
    await expect(submit).toBeDisabled();

    const input = page.getByLabel(answerLabel);
    await expect(input).not.toBeFocused();
    await input.fill("   ");
    await expect(submit).toBeDisabled();
    await input.fill("¿dónde   vives?");
    await input.press("Enter");

    const heading = page.getByRole("heading", { level: 2, name: "Richtig." });
    await expect(heading).toBeFocused();
    await expect(page.getByText("Musterantwort")).toBeVisible();
    await expect(page.getByText(/Vivir/)).toBeVisible();

    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Geschafft" }),
    ).toBeFocused();
    await expect(page.getByText("1 Ausdruck geschrieben")).toBeVisible();
    await expect(page.getByRole("button", { name: /Nochmal/ })).toHaveCount(0);

    const store = await readStore(page);
    expect(store.attempts).toHaveLength(1);
    expect(store.attempts[0]).toMatchObject({
      itemId: "es-054",
      rating: "correct",
    });
    expect(store.schedules["es-054"].correctCount).toBe(2);
    expect(store.schedules["es-054"].nextReview).toBeGreaterThan(Date.now());
    expect(Object.keys(store)).toEqual(["version", "attempts", "schedules"]);

    // Shared schedule: reloading /write shows nothing due, Today link is gone
    await page.reload();
    await expect(
      page.getByText("Gerade ist keine Schreibübung fällig."),
    ).toBeVisible();
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Hörübung →" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Schreibübung →" }),
    ).toHaveCount(0);
  });

  test("variant, writing attention, and not-accepted paths with manual dispositions", async ({
    page,
  }) => {
    const now = Date.now();
    await seed(page, {
      "es-054": now - 3000,
      "es-055": now - 2000,
      "voc-001-01": now - 1000,
    });
    await page.goto("/write");
    await expect(page.getByText("1 von 3")).toBeVisible();

    // 1: accepted variant
    await page.getByLabel(answerLabel).fill("¿Dónde vive?");
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await expect(
      page.getByRole("heading", { level: 2, name: "Richtig." }),
    ).toBeFocused();
    await expect(page.getByText("Diese Variante ist akzeptiert.")).toBeVisible();
    await expect(page.getByText("Akzeptierte Form")).toBeVisible();
    await expect(page.getByText("Musterantwort")).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // 2: writing attention (missing accent + punctuation)
    await expect(page.getByLabel(answerLabel)).toBeFocused();
    await page.getByLabel(answerLabel).fill("En que trabajas");
    await page.getByLabel(answerLabel).press("Enter");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Inhaltlich richtig — achte auf die Schreibweise.",
      }),
    ).toBeFocused();
    await expect(page.getByText("Akzentzeichen prüfen")).toBeVisible();
    await expect(page.getByText("Spanische Satzzeichen prüfen")).toBeVisible();
    await page.getByRole("button", { name: "Weiter" }).click();

    // 3: not accepted -> manual incorrect
    await page.getByLabel(answerLabel).fill("No lo sé");
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Nicht automatisch erkannt.",
      }),
    ).toBeFocused();
    await expect(page.getByText("Weitere akzeptierte Antworten")).toBeVisible();
    await expect(page.getByRole("button", { name: "Weiter" })).toHaveCount(0);
    await page.getByRole("button", { name: "Noch nicht gewusst" }).click();

    await expect(
      page.getByRole("heading", { level: 1, name: "Geschafft" }),
    ).toBeVisible();
    await expect(page.getByText("3 Ausdrücke geschrieben")).toBeVisible();

    const store = await readStore(page);
    expect(store.attempts.map((a: { rating: string }) => a.rating)).toEqual([
      "correct",
      "correct",
      "incorrect",
    ]);
    expect(store.schedules["voc-001-01"].intervalDays).toBe(1);
    expect(store.schedules["voc-001-01"].incorrectCount).toBe(1);
  });

  test("plausible unlisted answer can be confirmed as Sinngleich gewusst", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/write");
    await page.getByLabel(answerLabel).fill("¿En qué ciudad vives?");
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    await page.getByRole("button", { name: "Sinngleich gewusst" }).click();
    const store = await readStore(page);
    expect(store.attempts).toHaveLength(1);
    expect(store.attempts[0].rating).toBe("correct");
    expect(store.schedules["es-054"].intervalDays).toBe(4);
  });

  test("persistence failure stays on feedback and retry writes exactly one attempt", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/write");
    await page.getByLabel(answerLabel).fill("¿Dónde vives?");
    await page.getByRole("button", { name: "Antwort prüfen" }).click();

    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      let failed = false;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (!failed) {
          failed = true;
          throw new Error("quota");
        }
        return original.call(this, key, value);
      };
    });

    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(
      page.getByRole("alert").filter({ hasText: "Lernfortschritt" }),
    ).toContainText(
      "Dein Lernfortschritt konnte gerade nicht gespeichert werden.",
    );
    await expect(
      page.getByRole("heading", { level: 2, name: "Richtig." }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Übung beenden" })).toBeVisible();
    expect((await readStore(page)).attempts).toHaveLength(0);

    await page.getByRole("button", { name: "Erneut versuchen" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Geschafft" }),
    ).toBeVisible();
    expect((await readStore(page)).attempts).toHaveLength(1);
  });

  test("exit link from active session returns to Today without writing", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/write");
    await page.getByRole("link", { name: "Übung beenden" }).click();
    await expect(page).toHaveURL("/");
    expect((await readStore(page)).attempts).toHaveLength(0);
  });

  test("320px mobile flow: no overflow, 16px input, 44px controls", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await seed(page, { "es-054": Date.now() - 1000 });
    await page.goto("/write");

    const input = page.getByLabel(answerLabel);
    await expect(input).toBeVisible();
    const metrics = await input.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        fontSize: parseFloat(style.fontSize),
        height: el.getBoundingClientRect().height,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    expect(metrics.fontSize).toBeGreaterThanOrEqual(16);
    expect(metrics.height).toBeGreaterThanOrEqual(44);
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);

    const exit = await page
      .getByRole("link", { name: "Übung beenden" })
      .boundingBox();
    expect(exit!.width).toBeGreaterThanOrEqual(44);
    expect(exit!.height).toBeGreaterThanOrEqual(44);

    await input.fill("xyz");
    await page.getByRole("button", { name: "Antwort prüfen" }).click();
    for (const name of ["Sinngleich gewusst", "Noch nicht gewusst"]) {
      const box = await page.getByRole("button", { name }).boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    }
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    );
    expect(overflow).toBe(true);
    await page.getByRole("button", { name: "Noch nicht gewusst" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Geschafft" }),
    ).toBeVisible();
  });

  test("cross-route: /listen and /write input leave schedule untouched; /review completion removes the item from /write", async ({
    page,
  }) => {
    await seed(page, {
      "es-054": Date.now() - 2000,
      "es-055": Date.now() - 1000,
    });
    // /listen must not mutate the productive schedule
    await page.goto("/listen");
    const start = await readStore(page);
    const startSchedules = JSON.stringify(start.schedules);
    await page.goto("/write");
    await expect(page.getByLabel(answerLabel)).toBeVisible();
    expect(JSON.stringify((await readStore(page)).schedules)).toBe(
      startSchedules,
    );

    // Complete the first due item in /review
    await page.goto("/review");
    await page.getByRole("button", { name: "Antwort anzeigen" }).click();
    await page.getByRole("button", { name: "Gewusst", exact: true }).click();
    const afterReview = await readStore(page);
    expect(afterReview.attempts).toHaveLength(1);
    const reviewedId = afterReview.attempts[0].itemId as string;
    expect(afterReview.schedules[reviewedId].nextReview).toBeGreaterThan(
      Date.now(),
    );

    // /write now offers only the other due item
    await page.goto("/write");
    await expect(page.getByText("1 von 1")).toBeVisible();
    await expect(
      page.getByText("Du möchtest jemanden fragen, wo er wohnt."),
    ).toHaveCount(reviewedId === "es-054" ? 0 : 1);
  });

  test("Review, Listen and Learn responsibilities remain intact", async ({
    page,
  }) => {
    await seed(page, { "es-054": Date.now() - 1000 });

    await page.goto("/review");
    await expect(page.getByRole("button", { name: "Antwort anzeigen" })).toBeVisible();
    await expect(page.getByLabel(answerLabel)).toHaveCount(0);

    await page.goto("/listen");
    await expect(
      page.getByText(/Audio derzeit nicht verfügbar|Hör zu und versuche/).first(),
    ).toBeVisible();

    await page.goto("/learn");
    await expect(page.locator("h1")).toBeVisible();
  });
});
