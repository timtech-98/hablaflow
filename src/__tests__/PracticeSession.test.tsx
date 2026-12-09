import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PracticeSession from "@/components/PracticeSession";
import type { ReviewItem } from "@/lib/types";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const REVIEW_KEY = "hablaflow:voc-001:v1";
const DAY = 86_400_000;

const itemA: ReviewItem = {
  id: "u01-a",
  promptDe: "Sag, dass du in Berlin wohnst.",
  targetEs: "Vivo en Berlín.",
  acceptedVariants: ["Yo vivo en Berlín."],
  cefrLevel: "A1",
  tags: ["unit", "u01"],
};
const itemB: ReviewItem = {
  id: "u01-b",
  promptDe: "Frag, woher jemand kommt.",
  targetEs: "¿De dónde eres?",
  cefrLevel: "A1",
  tags: ["unit", "u01"],
};

function seed() {
  const schedules = Object.fromEntries(
    [itemA, itemB].map((it) => [
      it.id,
      { itemId: it.id, correctCount: 0, incorrectCount: 0, lastReviewed: 0, nextReview: 1, intervalDays: 1 },
    ]),
  );
  localStorage.setItem(REVIEW_KEY, JSON.stringify({ version: 1, attempts: [], schedules }));
}

function stored() {
  return JSON.parse(localStorage.getItem(REVIEW_KEY) ?? "null");
}

beforeEach(() => {
  localStorage.clear();
  seed();
});

describe("PracticeSession (FLOW-001)", () => {
  it("write card: accepted answer persists a correct rating and advances", async () => {
    const user = userEvent.setup();
    render(
      <PracticeSession
        cards={[
          { item: itemA, mode: "write" },
          { item: itemB, mode: "speak" },
        ]}
        canPlay={false}
      />,
    );
    expect(screen.getByText("Schreiben · 1 von 2")).toBeInTheDocument();
    expect(screen.getByText(itemA.promptDe)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Deine Antwort auf Spanisch"), "Vivo en Berlín.");
    await user.click(screen.getByRole("button", { name: "Antwort prüfen" }));
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Weiter" }));

    const schedule = stored().schedules["u01-a"];
    expect(schedule.correctCount).toBe(1);
    expect(schedule.nextReview - schedule.lastReviewed).toBe(DAY);
    expect(stored().attempts).toHaveLength(1);
    expect(screen.getByText("Sprechen · 2 von 2")).toBeInTheDocument();
  });

  it("write card: a missing accent counts as right and is marked in the accepted form (INP-001)", async () => {
    const user = userEvent.setup();
    render(<PracticeSession cards={[{ item: itemA, mode: "write" }]} canPlay={false} />);
    await user.type(screen.getByLabelText("Deine Antwort auf Spanisch"), "Vivo en Berlin");
    await user.click(screen.getByRole("button", { name: "Antwort prüfen" }));
    expect(screen.getByText("So schreibt man es")).toBeInTheDocument();
    expect(screen.getByText(/^Akzente und ñ prüfen/)).toHaveTextContent("Akzente und ñ prüfen: Berlín");
    expect(screen.getByText("í", { selector: "mark" }).closest("dd")).toHaveTextContent("Vivo en Berlín.");
  });

  it("write card: a not-accepted answer lets the learner decide", async () => {
    const user = userEvent.setup();
    render(<PracticeSession cards={[{ item: itemB, mode: "write" }]} canPlay={false} />);
    await user.type(screen.getByLabelText("Deine Antwort auf Spanisch"), "Donde vives");
    await user.click(screen.getByRole("button", { name: "Antwort prüfen" }));
    expect(screen.getByRole("heading", { name: "Nicht automatisch erkannt." })).toBeInTheDocument();
    expect(screen.getByText("Richtig wäre")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Noch nicht gewusst" }));
    expect(stored().schedules["u01-b"].incorrectCount).toBe(1);
    expect(screen.getByRole("heading", { name: "Geschafft" })).toBeInTheDocument();
    expect(screen.getByText("Kommt morgen wieder")).toBeInTheDocument();
  });

  it("speak card: reveal, then self-rating; summary counts", async () => {
    const user = userEvent.setup();
    render(<PracticeSession cards={[{ item: itemB, mode: "speak" }]} canPlay={false} />);
    expect(screen.queryByText(itemB.targetEs)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Lösung zeigen" }));
    expect(screen.getByText(itemB.targetEs)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Anhören/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Gewusst" }));
    expect(stored().schedules["u01-b"].correctCount).toBe(1);
    const summary = screen.getByRole("main");
    expect(within(summary).getByText("1 Satz wiederholt")).toBeInTheDocument();
  });

  it("listen card without audio falls back to the German prompt", () => {
    render(<PracticeSession cards={[{ item: itemA, mode: "listen" }]} canPlay={false} />);
    expect(screen.getByText(itemA.promptDe)).toBeInTheDocument();
    expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toBeInTheDocument();
  });

  it("listen card with audio hides the prompt and checks against the spoken text only", async () => {
    const user = userEvent.setup();
    render(<PracticeSession cards={[{ item: itemA, mode: "listen" }]} canPlay />);
    expect(screen.getByText("Hören · 1 von 1")).toBeInTheDocument();
    expect(screen.queryByText(itemA.promptDe)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Anhören" })).toBeInTheDocument();
    await user.type(screen.getByLabelText("Was du gehört hast"), "Yo vivo en Berlín.");
    await user.click(screen.getByRole("button", { name: "Antwort prüfen" }));
    // The variant is a valid sentence but not what was said.
    expect(screen.getByRole("heading", { name: "Nicht automatisch erkannt." })).toBeInTheDocument();
    expect(screen.getByText(itemA.promptDe)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Doch richtig gehört" })).toBeInTheDocument();
  });

  it("shows an error and stays on the card when saving fails", async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    render(<PracticeSession cards={[{ item: itemB, mode: "speak" }]} canPlay={false} />);
    await user.click(screen.getByRole("button", { name: "Lösung zeigen" }));
    await user.click(screen.getByRole("button", { name: "Gewusst" }));
    expect(screen.getByRole("alert")).toHaveTextContent("nicht gespeichert");
    expect(screen.getByRole("button", { name: "Gewusst" })).toBeInTheDocument();
    spy.mockRestore();
    await user.click(screen.getByRole("button", { name: "Gewusst" }));
    expect(screen.getByRole("heading", { name: "Geschafft" })).toBeInTheDocument();
  });
});
