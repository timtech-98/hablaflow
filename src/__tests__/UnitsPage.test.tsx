import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import UnitsPage from "@/app/units/page";
import { units } from "@/data/units";
import { chapters } from "@/data/units/chapters";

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

const UNIT_KEY = "hablaflow:units:v1";

beforeEach(() => localStorage.clear());

describe("/units list", () => {
  it("shows the path: chapters in order, every unit linked, goal and start only on the next station", async () => {
    render(<UnitsPage />);
    expect(
      await screen.findByRole("heading", { level: 1, name: "Dein Lernweg" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(
      chapters.map((c) => c.titleEs),
    );
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute("href", "/");

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(units.length);
    units.forEach((unit, i) => {
      const link = within(items[i]).getByRole("link");
      expect(link).toHaveAttribute("href", `/units/${unit.id}`);
      expect(link).toHaveTextContent(`Einheit ${i + 1}`);
      expect(link).toHaveTextContent(unit.titleDe.replace(/^Wiederholung: /, ""));
      if (i === 0) expect(link).toHaveTextContent(unit.goalDe);
      else expect(link).not.toHaveTextContent(unit.goalDe);
    });
    expect(within(items[0]).getByRole("link")).toHaveAttribute("aria-current", "step");
    expect(screen.getAllByText("Starten")).toHaveLength(1);
    expect(screen.getAllByText("Als Nächstes")).toHaveLength(1);
    expect(within(items[0]).getByText("Als Nächstes")).toBeInTheDocument();
    expect(screen.queryByText(/Erledigt/)).not.toBeInTheDocument();
  });

  it("marks completed units and moves 'Als Nächstes' to the first open unit", async () => {
    localStorage.setItem(
      UNIT_KEY,
      JSON.stringify({
        version: 1,
        completed: { u01: { completedAt: 1 }, u02: { completedAt: 2 } },
      }),
    );
    render(<UnitsPage />);
    const items = await screen.findAllByRole("listitem");
    expect(within(items[0]).getByText(/Erledigt/)).toBeInTheDocument();
    expect(within(items[1]).getByText("Als Nächstes")).toBeInTheDocument();
    expect(within(items[2]).getByText(/Erledigt/)).toBeInTheDocument();
    expect(screen.getAllByText("Als Nächstes")).toHaveLength(1);
  });

  it("no 'Als Nächstes' when everything is completed; all units stay linked (no locking)", async () => {
    const completed = Object.fromEntries(units.map((u) => [u.id, { completedAt: 1 }]));
    localStorage.setItem(UNIT_KEY, JSON.stringify({ version: 1, completed }));
    render(<UnitsPage />);
    const items = await screen.findAllByRole("listitem");
    expect(screen.queryByText("Als Nächstes")).not.toBeInTheDocument();
    expect(screen.getAllByText(/Erledigt/)).toHaveLength(units.length);
    items.forEach((item) => expect(within(item).getByRole("link")).toBeInTheDocument());
  });

  it("malformed storage falls back to fresh state", async () => {
    localStorage.setItem(UNIT_KEY, "{broken");
    render(<UnitsPage />);
    expect(await screen.findByText("Als Nächstes")).toBeInTheDocument();
  });

  it("labels repaso units (REP-001)", async () => {
    render(<UnitsPage />);
    await screen.findAllByRole("listitem");
    expect(screen.getAllByText("Repaso", { exact: true })).toHaveLength(
      units.filter((u) => u.kind === "repaso").length,
    );
  });
});
