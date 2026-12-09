import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { units } from "@/data/units";
import { chapters } from "@/data/units/chapters";

// Mock next/link to render a plain <a> in jsdom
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

const REVIEW_KEY = "hablaflow:voc-001:v1";
const UNIT_KEY = "hablaflow:units:v1";
const DAY = 86_400_000;

function schedule(itemId: string, nextReview: number) {
  return { itemId, correctCount: 1, incorrectCount: 0, lastReviewed: 0, nextReview, intervalDays: 2 };
}

function seedSchedules(entries: [string, number][]) {
  localStorage.setItem(
    REVIEW_KEY,
    JSON.stringify({
      version: 1,
      attempts: [],
      schedules: Object.fromEntries(entries.map(([id, due]) => [id, schedule(id, due)])),
    }),
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe("Today (FLOW-001)", () => {
  it("fresh learner: the unit is the only primary action, no phrases are offered", async () => {
    render(<Home />);
    const unitLink = await screen.findByRole("link", { name: "Einheit starten" });
    expect(unitLink).toHaveAttribute("href", "/units/u01");
    expect(unitLink).toHaveAttribute("data-variant", "primary");
    expect(screen.getByText("Einheit 1: Sich vorstellen")).toBeInTheDocument();
    expect(screen.getByText("Noch nichts zu wiederholen.")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Jetzt wiederholen" })).not.toBeInTheDocument();
    expect(screen.getByText(/Hören · Schreiben · Sprechen/)).toBeInTheDocument();
  });

  it("offers no links to the retired listening, writing and learning-path pages", async () => {
    render(<Home />);
    await screen.findByRole("link", { name: "Einheit starten" });
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    for (const retired of ["/listen", "/write", "/learn"]) {
      expect(hrefs).not.toContain(retired);
    }
  });

  it("due sentences: count, sources and estimate; review is primary, unit secondary", async () => {
    const [a, b] = units[0].reviewItemIds;
    const c = units[1].reviewItemIds[0];
    seedSchedules([
      [a, Date.now() - DAY],
      [b, Date.now() - DAY],
      [c, Date.now() - DAY],
      ["voc-001-01", Date.now() - DAY],
      [units[0].reviewItemIds[2], Date.now() + DAY], // future → not counted as due
    ]);
    render(<Home />);
    const review = await screen.findByRole("link", { name: "Jetzt wiederholen" });
    expect(review).toHaveAttribute("href", "/review");
    expect(review).toHaveAttribute("data-variant", "primary");
    expect(screen.getByText("4", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("Sätze fällig")).toBeInTheDocument();
    expect(
      screen.getByText(`aus ${units[0].titleEs}, ${units[1].titleEs} und früheren Übungen · ca. 2 Min.`),
    ).toBeInTheDocument();
    expect(screen.getByText("5 Sätze in deiner Wiederholung")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Einheit starten →" })).toHaveAttribute("data-variant", "secondary");
  });

  it("scheduled but nothing due: says when the next review comes", async () => {
    seedSchedules([[units[0].reviewItemIds[0], Date.now() + 3 * 3_600_000]]);
    render(<Home />);
    expect(await screen.findByText("Alles frisch.")).toBeInTheDocument();
    expect(screen.getByText("Die nächste Wiederholung ist in etwa 3 Stunden fällig.")).toBeInTheDocument();
    expect(screen.getByText("1 Satz in deiner Wiederholung")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Einheit starten" })).toHaveAttribute("data-variant", "primary");
  });

  it("shows the next not-completed unit", async () => {
    localStorage.setItem(UNIT_KEY, JSON.stringify({ version: 1, completed: { u01: { completedAt: 1 } } }));
    render(<Home />);
    expect(await screen.findByText("Einheit 2: Über die Familie sprechen")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Einheit starten" })).toHaveAttribute("href", "/units/u07");
  });

  it("shows only the current chapter of the path, not every unit (PATH-001)", async () => {
    localStorage.setItem(
      UNIT_KEY,
      JSON.stringify({ version: 1, completed: Object.fromEntries(chapters[0].units.map((u) => [u.id, { completedAt: 1 }])) }),
    );
    render(<Home />);
    expect(await screen.findByRole("heading", { level: 2, name: chapters[1].titleEs })).toBeInTheDocument();
    expect(screen.getByText(`Kapitel 2 von ${chapters.length} · A1 · 0 von ${chapters[1].units.length} geschafft`)).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(chapters[1].units.length);
    expect(screen.getByRole("link", { name: "Ganzer Lernweg →" })).toHaveAttribute("href", "/units");
  });

  it("all units completed: completion poster with one overview link", async () => {
    const completed = Object.fromEntries(units.map((u) => [u.id, { completedAt: 1 }]));
    localStorage.setItem(UNIT_KEY, JSON.stringify({ version: 1, completed }));
    render(<Home />);
    expect(await screen.findByText("Alle Einheiten erledigt")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Ganzer Lernweg →" })).toHaveLength(1);
    // The path ends in the last chapter, every station stamped (PATH-001).
    const last = chapters[chapters.length - 1];
    expect(screen.getByRole("heading", { level: 2, name: last.titleEs })).toBeInTheDocument();
    expect(screen.getAllByText(/Erledigt/)).toHaveLength(last.units.length);
  });
});
