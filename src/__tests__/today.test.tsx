import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import Home from "@/app/page";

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

const STORAGE_KEY = "hablaflow:voc-001:v1";

beforeEach(() => {
  localStorage.clear();
});

describe("Today entry point", () => {
  it("fresh learner: shows 3 new items available with CTA", async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText("3")).toBeInTheDocument();
    });

    expect(screen.getByText("Ausdrücke bereit")).toBeInTheDocument();
    expect(screen.getByText("3 neu")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Heute lernen" }),
    ).toHaveAttribute("href", "/review");
  });

  it("mixed state: shows correct due/new breakdown", async () => {
    const now = Date.now();
    const schedules: Record<string, unknown> = {
      "voc-001-01": {
        itemId: "voc-001-01",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 172_800_000,
        nextReview: now - 1000,
        intervalDays: 2,
      },
      "voc-001-02": {
        itemId: "voc-001-02",
        correctCount: 1,
        incorrectCount: 0,
        lastReviewed: now - 86_400_000,
        nextReview: now + 86_400_000,
        intervalDays: 2,
      },
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, attempts: [], schedules }),
    );

    render(<Home />);

    // Queue: 1 due (01) + 3 unseen (03, 04, 05) = 4. Item 02 is future → excluded.
    await waitFor(() => {
      expect(screen.getByText("4")).toBeInTheDocument();
    });

    expect(screen.getByText("Ausdrücke bereit")).toBeInTheDocument();
    expect(
      screen.getByText("1 Wiederholung · 3 neu"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Heute lernen" }),
    ).toBeInTheDocument();
  });

  it("nothing available: shows finished message, no CTA", async () => {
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

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, attempts: [], schedules }),
    );

    render(<Home />);

    await waitFor(() => {
      expect(
        screen.getByText("Für jetzt bist du fertig."),
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole("link", { name: "Heute lernen" }),
    ).not.toBeInTheDocument();
  });
});
