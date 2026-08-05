import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReviewSession from "@/components/ReviewSession";
import type { ReviewItem } from "@/lib/types";

beforeEach(() => {
  localStorage.clear();
});

const testItems: ReviewItem[] = [
  {
    id: "t-01",
    promptDe: "Du möchtest höflich grüßen.",
    targetEs: "Buenos días.",
    explanation: "'Buenos días' = Guten Tag.",
    cefrLevel: "A1",
    tags: ["greeting"],
  },
  {
    id: "t-02",
    promptDe: "Du möchtest nach dem Preis fragen.",
    targetEs: "¿Cuánto cuesta?",
    cefrLevel: "A1",
    tags: ["shopping"],
  },
];

describe("ReviewSession", () => {
  it("initial state: shows prompt, hides Spanish, shows reveal, no rating buttons", () => {
    render(<ReviewSession items={testItems} />);

    // German prompt visible
    expect(
      screen.getByText("Du möchtest höflich grüßen."),
    ).toBeInTheDocument();

    // Spanish answer not visible
    expect(screen.queryByText("Buenos días.")).not.toBeInTheDocument();

    // Reveal button visible
    expect(
      screen.getByRole("button", { name: "Antwort anzeigen" }),
    ).toBeInTheDocument();

    // Rating buttons not visible
    expect(
      screen.queryByRole("button", { name: "Gewusst" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Nicht gewusst" }),
    ).not.toBeInTheDocument();

    // Progress shows "1 von 2"
    expect(screen.getByText("1 von 2")).toBeInTheDocument();
  });

  it("reveal: shows Spanish target and rating buttons", async () => {
    const user = userEvent.setup();
    render(<ReviewSession items={testItems} />);

    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));

    // Spanish answer visible
    expect(screen.getByText("Buenos días.")).toBeInTheDocument();

    // Explanation visible
    expect(
      screen.getByText("'Buenos días' = Guten Tag."),
    ).toBeInTheDocument();

    // Rating buttons visible
    expect(
      screen.getByRole("button", { name: "Gewusst" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Nicht gewusst" }),
    ).toBeInTheDocument();

    // Reveal button gone
    expect(
      screen.queryByRole("button", { name: "Antwort anzeigen" }),
    ).not.toBeInTheDocument();
  });

  it("progression: rating advances to next item with hidden answer", async () => {
    const user = userEvent.setup();
    render(<ReviewSession items={testItems} />);

    // Reveal + rate first item
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Gewusst" }));

    // Now on second item
    expect(screen.getByText("2 von 2")).toBeInTheDocument();
    expect(
      screen.getByText("Du möchtest nach dem Preis fragen."),
    ).toBeInTheDocument();

    // Spanish hidden again
    expect(screen.queryByText("¿Cuánto cuesta?")).not.toBeInTheDocument();

    // Reveal button is back
    expect(
      screen.getByRole("button", { name: "Antwort anzeigen" }),
    ).toBeInTheDocument();
  });

  it("completion: shows summary with real counts from attempts", async () => {
    const user = userEvent.setup();
    render(<ReviewSession items={testItems} />);

    // Item 1: correct
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Gewusst" }));

    // Item 2: incorrect
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Nicht gewusst" }));

    // Completion screen
    expect(screen.getByText("Geschafft")).toBeInTheDocument();
    expect(screen.getByText("2 Ausdrücke")).toBeInTheDocument();

    // Both count labels present with real values from attempts
    expect(screen.getByText("Gewusst")).toBeInTheDocument();
    expect(screen.getByText("Nicht gewusst")).toBeInTheDocument();
    // Both counts are "1" — verify both rendered
    const countElements = screen.getAllByText("1");
    expect(countElements).toHaveLength(2);
  });

  it("empty state: shows honest message instead of fake completion", () => {
    render(<ReviewSession items={[]} />);

    expect(
      screen.getByText("Gerade gibt es nichts zu wiederholen."),
    ).toBeInTheDocument();

    // Must NOT show completion screen
    expect(screen.queryByText("Geschafft")).not.toBeInTheDocument();
    expect(screen.queryByText("0 Ausdrücke")).not.toBeInTheDocument();
  });

  it("persistence failure: shows warning and session continues", async () => {
    // Make localStorage.setItem throw
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = vi.fn(() => {
      throw new Error("QuotaExceededError");
    });

    const user = userEvent.setup();
    render(<ReviewSession items={testItems} />);

    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Gewusst" }));

    // Warning shown
    expect(
      screen.getByText(
        "Dein Lernfortschritt konnte gerade nicht gespeichert werden.",
      ),
    ).toBeInTheDocument();

    // Session continues — now on second item
    expect(screen.getByText("2 von 2")).toBeInTheDocument();

    Storage.prototype.setItem = original;
  });
});
