import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TypedProductionSession from "@/components/TypedProductionSession";
import WritePage from "@/app/write/page";
import Home from "@/app/page";
import { allItems } from "@/data/content";
import { STORAGE_KEY_FOR_TEST } from "@/lib/review/persistence";
import type { ReviewItem, ReviewSchedule } from "@/lib/types";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const DAY = 86_400_000;

const items: ReviewItem[] = [
  {
    id: "t-01",
    promptDe: "Du fragst, wo jemand wohnt.",
    targetEs: "¿Dónde vives?",
    acceptedVariants: ["¿Dónde vive?"],
    explanation: "Dónde = wo.",
    cefrLevel: "A1",
    tags: ["question"],
  },
  {
    id: "t-02",
    promptDe: "Du sagst, dass du dreißig bist.",
    targetEs: "Tengo treinta años.",
    acceptedVariants: ["Tengo 30 años."],
    cefrLevel: "A1",
    tags: ["age"],
  },
  {
    id: "t-03",
    promptDe: "Du grüßt am Morgen.",
    targetEs: "Buenos días.",
    cefrLevel: "A1",
    tags: ["greeting"],
  },
];

function schedule(id: string, nextReview: number): ReviewSchedule {
  return {
    itemId: id,
    correctCount: 1,
    incorrectCount: 0,
    lastReviewed: nextReview - 2 * DAY,
    nextReview,
    intervalDays: 2,
  };
}

function seedStorage(ids: string[], nextReview = Date.now() - 1000) {
  const schedules: Record<string, ReviewSchedule> = {};
  ids.forEach((id) => {
    schedules[id] = schedule(id, nextReview);
  });
  localStorage.setItem(
    STORAGE_KEY_FOR_TEST,
    JSON.stringify({ version: 1, attempts: [], schedules }),
  );
}

function readStorage() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY_FOR_TEST) ?? "null");
}

async function typeAndSubmit(
  user: ReturnType<typeof userEvent.setup>,
  text: string,
) {
  await user.type(screen.getByLabelText("Deine Antwort auf Spanisch"), text);
  await user.click(screen.getByRole("button", { name: "Antwort prüfen" }));
}

beforeEach(() => {
  localStorage.clear();
  seedStorage(["t-01", "t-02", "t-03"]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("TypedProductionSession — input phase", () => {
  it("hides target, variants and explanation before a submitted attempt", () => {
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    expect(screen.getByText("Du fragst, wo jemand wohnt.")).toBeInTheDocument();
    expect(screen.queryByText(/Dónde vives/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Dónde vive\?/)).not.toBeInTheDocument();
    expect(screen.queryByText("Dónde = wo.")).not.toBeInTheDocument();
    expect(screen.queryByText(/Musterantwort/)).not.toBeInTheDocument();
    expect(screen.getByText("1 von 3")).toBeInTheDocument();
  });

  it("has a labeled single-line Spanish input with no hint, reveal or skip", () => {
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    const input = screen.getByLabelText("Deine Antwort auf Spanisch");
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("lang", "es");
    expect(input).toHaveAttribute("spellcheck", "false");
    expect(input).toHaveAttribute("autocomplete", "off");
    expect(input).toHaveAttribute("autocorrect", "off");
    expect(input).not.toHaveFocus();
    expect(
      screen.queryByRole("button", { name: /anzeigen|Hinweis|überspringen/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Übung beenden" }),
    ).toHaveAttribute("href", "/");
  });

  it("disables submit for blank or whitespace-only input and ignores Enter", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    const submit = screen.getByRole("button", { name: "Antwort prüfen" });
    expect(submit).toBeDisabled();

    const input = screen.getByLabelText("Deine Antwort auf Spanisch");
    await user.type(input, "   {Enter}");
    expect(submit).toBeDisabled();
    expect(screen.queryByRole("heading", { level: 2 })).not.toBeInTheDocument();
    expect(screen.queryByText(/Musterantwort/)).not.toBeInTheDocument();
  });

  it("submits with Enter and moves focus to the feedback heading", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await user.type(
      screen.getByLabelText("Deine Antwort auf Spanisch"),
      "¿Dónde vives?{Enter}",
    );
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Richtig.");
    expect(heading).toHaveFocus();
  });

  it("evaluates exactly once when submit fires twice", () => {
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    const input = screen.getByLabelText("Deine Antwort auf Spanisch");
    fireEvent.change(input, { target: { value: "¿Dónde vives?" } });
    const form = input.closest("form") as HTMLFormElement;
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  });
});

describe("TypedProductionSession — feedback states", () => {
  it("correct canonical: positive heading, answers, explanation, Weiter", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "  ¿DÓNDE   vives?  ");

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Richtig.",
    );
    expect(screen.getByText("Deine Antwort")).toBeInTheDocument();
    expect(screen.getAllByText("Musterantwort")).toHaveLength(1);
    expect(screen.queryByText("Akzeptierte Form")).not.toBeInTheDocument();
    expect(screen.getByText("Dónde = wo.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Weiter" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Sinngleich gewusst" }),
    ).not.toBeInTheDocument();
  });

  it("matched variant: shows variant as accepted and canonical separately", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Dónde vive?");

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Richtig.",
    );
    expect(screen.getByText("Akzeptierte Form")).toBeInTheDocument();
    expect(screen.getByText("Diese Variante ist akzeptiert.")).toBeInTheDocument();
    expect(screen.getByText("Musterantwort")).toBeInTheDocument();
    expect(screen.getByText("¿Dónde vives?")).toHaveAttribute("lang", "es");
  });

  it("diacritics only: writing-attention heading and one notice", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Donde vives?");

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Inhaltlich richtig — achte auf die Schreibweise.",
    );
    expect(screen.getByText("Akzentzeichen prüfen")).toBeInTheDocument();
    expect(
      screen.queryByText("Spanische Satzzeichen prüfen"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Akzeptierte Form")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Weiter" })).toBeInTheDocument();
  });

  it("combined issues are listed together in contract order", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "Donde vives");

    const list = screen.getByRole("list");
    const entries = within(list).getAllByRole("listitem");
    expect(entries.map((e) => e.textContent)).toEqual([
      "Akzentzeichen prüfen",
      "Spanische Satzzeichen prüfen",
    ]);
  });

  it("not accepted: honest copy, canonical, variants disclosure, two actions, no issues or diff", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Donde vivse?");

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Nicht automatisch erkannt.",
    );
    expect(
      screen.getByText(
        "HablaFlow kann hier nur hinterlegte Antworten sicher prüfen. Vergleiche deine Form mit der Musterantwort.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("¿Donde vivse?")).toBeInTheDocument();
    expect(screen.getByText("¿Dónde vives?")).toBeInTheDocument();
    expect(screen.getByText("Dónde = wo.")).toBeInTheDocument();
    expect(screen.getByText("Weitere akzeptierte Antworten")).toBeInTheDocument();
    expect(screen.getByText("¿Dónde vive?")).toBeInTheDocument();
    expect(screen.queryByText("Akzentzeichen prüfen")).not.toBeInTheDocument();
    expect(screen.queryByText("Akzeptierte Form")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sinngleich gewusst" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Noch nicht gewusst" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Weiter" })).not.toBeInTheDocument();
  });

  it("no variants disclosure when the item has no variants", async () => {
    const user = userEvent.setup();
    render(
      <TypedProductionSession items={[items[2]]} hasIntroducedItems />,
    );
    await typeAndSubmit(user, "Hola");
    expect(
      screen.queryByText("Weitere akzeptierte Antworten"),
    ).not.toBeInTheDocument();
  });

  it("ñ is not folded: anos is not accepted", async () => {
    const user = userEvent.setup();
    render(
      <TypedProductionSession items={[items[1]]} hasIntroducedItems />,
    );
    await typeAndSubmit(user, "Tengo treinta anos.");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Nicht automatisch erkannt.",
    );
  });
});

describe("TypedProductionSession — schedule mapping and persistence", () => {
  it("Weiter after correct updates the shared schedule once and advances with next input focused", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Dónde vives?");
    await user.click(screen.getByRole("button", { name: "Weiter" }));

    const stored = readStorage();
    expect(stored.attempts).toHaveLength(1);
    expect(stored.attempts[0]).toMatchObject({
      itemId: "t-01",
      rating: "correct",
    });
    expect(stored.schedules["t-01"].correctCount).toBe(2);
    expect(stored.schedules["t-01"].intervalDays).toBe(4);
    expect(stored.schedules["t-01"].nextReview).toBeGreaterThan(Date.now());
    expect(stored.schedules["t-02"].correctCount).toBe(1);

    expect(screen.getByText("2 von 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveFocus();
    expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveValue("");
    expect(Object.keys(stored)).toEqual(["version", "attempts", "schedules"]);
    expect(Object.keys(stored.attempts[0]).sort()).toEqual([
      "itemId",
      "rating",
      "timestamp",
    ]);
  });

  it("writing attention maps to correct", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "Donde vives");
    await user.click(screen.getByRole("button", { name: "Weiter" }));
    const stored = readStorage();
    expect(stored.attempts[0].rating).toBe("correct");
    expect(stored.schedules["t-01"].intervalDays).toBe(4);
  });

  it("not accepted + Sinngleich gewusst maps to correct", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿En qué lugar vives?");
    await user.click(screen.getByRole("button", { name: "Sinngleich gewusst" }));
    const stored = readStorage();
    expect(stored.attempts[0]).toMatchObject({ itemId: "t-01", rating: "correct" });
    expect(stored.schedules["t-01"].correctCount).toBe(2);
  });

  it("not accepted + Noch nicht gewusst maps to incorrect and resets the interval", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "xyz");
    await user.click(screen.getByRole("button", { name: "Noch nicht gewusst" }));
    const stored = readStorage();
    expect(stored.attempts[0]).toMatchObject({ itemId: "t-01", rating: "incorrect" });
    expect(stored.schedules["t-01"].incorrectCount).toBe(1);
    expect(stored.schedules["t-01"].intervalDays).toBe(1);
  });

  it("rapid double activation creates one attempt", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Dónde vives?");
    const weiter = screen.getByRole("button", { name: "Weiter" });
    fireEvent.click(weiter);
    fireEvent.click(weiter);
    expect(readStorage().attempts).toHaveLength(1);
    expect(screen.getByText("2 von 3")).toBeInTheDocument();
  });

  it("persistence failure keeps feedback, alerts, and retries without duplicating", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Dónde vives?");

    const setItem = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementationOnce(() => {
        throw new Error("quota");
      });
    await user.click(screen.getByRole("button", { name: "Weiter" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Dein Lernfortschritt konnte gerade nicht gespeichert werden.",
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Richtig.",
    );
    expect(screen.getByText("1 von 3")).toBeInTheDocument();
    expect(readStorage().attempts).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Weiter" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Übung beenden" })).toBeInTheDocument();

    const retry = screen.getByRole("button", { name: "Erneut versuchen" });
    expect(retry).toHaveFocus();
    await user.click(retry);

    expect(setItem).toHaveBeenCalledTimes(2);
    expect(readStorage().attempts).toHaveLength(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByText("2 von 3")).toBeInTheDocument();
  });

  it("not-accepted failure retries the already chosen disposition only", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "xyz");

    vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new Error("quota");
    });
    await user.click(screen.getByRole("button", { name: "Noch nicht gewusst" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Noch nicht gewusst");
    expect(
      screen.queryByRole("button", { name: "Sinngleich gewusst" }),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Erneut versuchen" }));

    const stored = readStorage();
    expect(stored.attempts).toHaveLength(1);
    expect(stored.attempts[0].rating).toBe("incorrect");
  });

  it("a missing schedule never advances or writes", async () => {
    const user = userEvent.setup();
    localStorage.clear();
    render(<TypedProductionSession items={items} hasIntroducedItems />);
    await typeAndSubmit(user, "¿Dónde vives?");
    await user.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("1 von 3")).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY_FOR_TEST)).toBeNull();
  });
});

describe("TypedProductionSession — completion and empty states", () => {
  it("completes with a four-part summary, no restart, and Today link", async () => {
    const user = userEvent.setup();
    render(<TypedProductionSession items={items} hasIntroducedItems />);

    await typeAndSubmit(user, "¿Dónde vives?");
    await user.click(screen.getByRole("button", { name: "Weiter" }));
    await typeAndSubmit(user, "Tengo treinta anos.");
    await user.click(screen.getByRole("button", { name: "Sinngleich gewusst" }));
    await typeAndSubmit(user, "Buenos dias");
    await user.click(screen.getByRole("button", { name: "Weiter" }));

    const heading = screen.getByRole("heading", { level: 1, name: "Geschafft" });
    expect(heading).toHaveFocus();
    expect(screen.getByText("3 Ausdrücke geschrieben")).toBeInTheDocument();
    const rowCount = (label: string) =>
      screen.getByText(label).nextElementSibling?.textContent;
    expect(rowCount("Automatisch akzeptiert")).toBe("1");
    expect(rowCount("Mit Hinweis zur Schreibweise")).toBe("1");
    expect(rowCount("Selbst als sinngleich bestätigt")).toBe("1");
    expect(rowCount("Noch nicht gewusst")).toBe("0");
    expect(
      screen.queryByRole("button", { name: /Nochmal/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(readStorage().attempts).toHaveLength(3);
  });

  it("empty state without introduced items", () => {
    render(<TypedProductionSession items={[]} hasIntroducedItems={false} />);
    expect(
      screen.getByText(
        "Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Heute lernen" })).toHaveAttribute(
      "href",
      "/review",
    );
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("empty state with introduced but nothing due", () => {
    render(<TypedProductionSession items={[]} hasIntroducedItems />);
    expect(
      screen.getByText("Gerade ist keine Schreibübung fällig."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Heute lernen" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "← Heute" })).toBeInTheDocument();
  });
});

describe("/write page eligibility", () => {
  const firstIds = allItems.slice(0, 3).map((i) => i.id);

  it("fresh learner sees the no-introduced empty state", async () => {
    localStorage.clear();
    render(<WritePage />);
    expect(
      await screen.findByText(
        "Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.",
      ),
    ).toBeInTheDocument();
  });

  it("only future schedules show the nothing-due state", async () => {
    seedStorage(firstIds, Date.now() + DAY);
    render(<WritePage />);
    expect(
      await screen.findByText("Gerade ist keine Schreibübung fällig."),
    ).toBeInTheDocument();
  });

  it("excluded templates never form a session", async () => {
    seedStorage(["voc-001-06", "es-038"]);
    render(<WritePage />);
    expect(
      await screen.findByText(
        "Lerne zuerst einige Ausdrücke kennen, bevor du sie schreibst.",
      ),
    ).toBeInTheDocument();
  });

  it("due items form a due-only session; unseen and future items never appear", async () => {
    const [a, b, c] = allItems.filter(
      (i) => i.id !== "voc-001-06" && i.id !== "es-038",
    );
    const now = Date.now();
    localStorage.setItem(
      STORAGE_KEY_FOR_TEST,
      JSON.stringify({
        version: 1,
        attempts: [],
        schedules: {
          [a.id]: schedule(a.id, now - 1000),
          [b.id]: schedule(b.id, now + DAY),
        },
      }),
    );
    render(<WritePage />);
    expect(await screen.findByText("1 von 1")).toBeInTheDocument();
    expect(screen.getByText(a.promptDe)).toBeInTheDocument();
    expect(screen.queryByText(b.promptDe)).not.toBeInTheDocument();
    expect(screen.queryByText(c.promptDe)).not.toBeInTheDocument();
    expect(screen.queryByText(a.targetEs)).not.toBeInTheDocument();
  });
});

describe("Today — Schreibübung link", () => {
  it("is hidden for a fresh learner", async () => {
    localStorage.clear();
    render(<Home />);
    await screen.findByRole("link", { name: "Heute lernen" });
    expect(
      screen.queryByRole("link", { name: "Schreibübung →" }),
    ).not.toBeInTheDocument();
  });

  it("is hidden when only future items are scheduled", async () => {
    seedStorage(allItems.slice(0, 3).map((i) => i.id), Date.now() + DAY);
    render(<Home />);
    await screen.findByRole("link", { name: "Hörübung →" });
    expect(
      screen.queryByRole("link", { name: "Schreibübung →" }),
    ).not.toBeInTheDocument();
  });

  it("is hidden when the only due items are excluded templates", async () => {
    seedStorage(["voc-001-06", "es-038"]);
    render(<Home />);
    await screen.findByRole("link", { name: "Hörübung →" });
    expect(
      screen.queryByRole("link", { name: "Schreibübung →" }),
    ).not.toBeInTheDocument();
  });

  it("is visible and secondary when a suitable item is due; Review stays primary", async () => {
    seedStorage([allItems[0].id]);
    render(<Home />);
    const link = await screen.findByRole("link", { name: "Schreibübung →" });
    expect(link).toHaveAttribute("href", "/write");
    expect(screen.getByRole("link", { name: "Heute lernen" })).toHaveAttribute(
      "href",
      "/review",
    );
    expect(screen.getByRole("link", { name: "Hörübung →" })).toHaveAttribute(
      "href",
      "/listen",
    );
    expect(
      screen.getByRole("link", { name: "Lernpfad ansehen →" }),
    ).toHaveAttribute("href", "/learn");
  });
});
