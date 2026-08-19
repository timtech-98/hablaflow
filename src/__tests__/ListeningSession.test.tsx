import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ListeningSession from "@/components/ListeningSession";
import type { ReviewItem } from "@/lib/types";

// Mock next/link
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

// Mock the TTS module
vi.mock("@/lib/listening/tts", () => ({
  checkTtsAvailability: vi.fn(() => ({ available: true, hasSpanishVoice: true })),
  speakSpanish: vi.fn(() => Promise.resolve()),
}));

import { checkTtsAvailability, speakSpanish } from "@/lib/listening/tts";

const mockCheckTts = vi.mocked(checkTtsAvailability);
const mockSpeakSpanish = vi.mocked(speakSpanish);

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

beforeEach(() => {
  vi.clearAllMocks();
  // Default: TTS available with Spanish voice
  mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: true });
  mockSpeakSpanish.mockResolvedValue(undefined);
});

describe("ListeningSession — empty state", () => {
  it("shows empty state message when pool is empty", () => {
    render(<ListeningSession items={[]} />);
    expect(
      screen.getByText(
        "Lerne zuerst einige Ausdrücke kennen, damit du sie hören kannst.",
      ),
    ).toBeInTheDocument();
  });

  it("empty state has link to /review", () => {
    render(<ListeningSession items={[]} />);
    expect(screen.getByRole("link", { name: "Heute lernen" })).toHaveAttribute(
      "href",
      "/review",
    );
  });

  it("empty state has ← Heute link", () => {
    render(<ListeningSession items={[]} />);
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});

describe("ListeningSession — TTS unavailable", () => {
  beforeEach(() => {
    mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: false });
  });

  it("shows blocking TTS unavailable state when no Spanish voice", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByText("Audio derzeit nicht verfügbar"),
      ).toBeInTheDocument();
    });
  });

  it("TTS unavailable state has retry button", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Erneut versuchen" }),
      ).toBeInTheDocument();
    });
  });

  it("TTS unavailable state has ← Heute link", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute(
        "href",
        "/",
      );
    });
  });

  it("TTS unavailable: no items displayed, no text fallback", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByText("Audio derzeit nicht verfügbar"),
      ).toBeInTheDocument();
    });
    // Spanish text must NOT be visible
    expect(screen.queryByText("Buenos días.")).not.toBeInTheDocument();
    expect(screen.queryByText("¿Cuánto cuesta?")).not.toBeInTheDocument();
    // No play button
    expect(
      screen.queryByRole("button", { name: "Anhören" }),
    ).not.toBeInTheDocument();
  });

  it("retry button re-checks TTS availability", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() => {
      expect(
        screen.getByText("Audio derzeit nicht verfügbar"),
      ).toBeInTheDocument();
    });

    // Now fix TTS
    mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: true });
    await user.click(screen.getByRole("button", { name: "Erneut versuchen" }));

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Anhören" }),
      ).toBeInTheDocument();
    });
  });
});

describe("ListeningSession — ready state", () => {
  it("shows Anhören button initially", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });
  });

  it("does NOT show reveal button initially", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByRole("button", { name: "Antwort anzeigen" }),
    ).not.toBeInTheDocument();
  });

  it("does NOT show rating buttons initially", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByRole("button", { name: "Verstanden" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Nicht verstanden" }),
    ).not.toBeInTheDocument();
  });

  it("does NOT show Spanish text initially", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });
    expect(screen.queryByText("Buenos días.")).not.toBeInTheDocument();
  });

  it("shows progress header", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(screen.getByText("1 von 2")).toBeInTheDocument();
    });
  });
});

describe("ListeningSession — after play (listened state)", () => {
  it("shows Antwort anzeigen after play", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Antwort anzeigen" }),
      ).toBeInTheDocument();
    });
  });

  it("still no rating buttons after play (only after reveal)", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Antwort anzeigen" }),
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole("button", { name: "Verstanden" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Nicht verstanden" }),
    ).not.toBeInTheDocument();
  });

  it("still no Spanish text after play, before reveal", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Antwort anzeigen" }),
      ).toBeInTheDocument();
    });

    expect(screen.queryByText("Buenos días.")).not.toBeInTheDocument();
  });
});

describe("ListeningSession — revealed state", () => {
  async function playAndReveal(user: ReturnType<typeof userEvent.setup>) {
    render(<ListeningSession items={testItems} />);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Anhören/i }),
      ).toBeInTheDocument();
    });
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Antwort anzeigen" }),
      ).toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
  }

  it("shows targetEs after reveal", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    expect(screen.getByText("Buenos días.")).toBeInTheDocument();
  });

  it("shows promptDe after reveal", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    expect(
      screen.getByText("Du möchtest höflich grüßen."),
    ).toBeInTheDocument();
  });

  it("shows explanation after reveal", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    expect(
      screen.getByText("'Buenos días' = Guten Tag."),
    ).toBeInTheDocument();
  });

  it("shows rating buttons after reveal", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    expect(
      screen.getByRole("button", { name: "Verstanden" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Nicht verstanden" }),
    ).toBeInTheDocument();
  });

  it("shows replay button after reveal", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    expect(
      screen.getByRole("button", { name: /Nochmal hören/i }),
    ).toBeInTheDocument();
  });

  it("rating Verstanden advances to next item", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    await user.click(screen.getByRole("button", { name: "Verstanden" }));
    // Now on item 2 — phase resets to listened (previous play)
    await waitFor(() => {
      expect(screen.getByText("2 von 2")).toBeInTheDocument();
    });
  });

  it("rating Nicht verstanden advances to next item", async () => {
    const user = userEvent.setup();
    await playAndReveal(user);
    await user.click(screen.getByRole("button", { name: "Nicht verstanden" }));
    await waitFor(() => {
      expect(screen.getByText("2 von 2")).toBeInTheDocument();
    });
  });
});

describe("ListeningSession — completion", () => {
  it("shows Geschafft! on completion", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    // Item 1: play → reveal → Verstanden
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Verstanden" }));

    // Item 2: play → reveal → Nicht verstanden
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Nicht verstanden" }));

    await waitFor(() => {
      expect(screen.getByText("Geschafft!")).toBeInTheDocument();
    });
  });

  it("completion summary counts only rated items", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    // Item 1: play → reveal → Verstanden
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Verstanden" }));

    // Item 2: play → reveal → Nicht verstanden
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Nicht verstanden" }));

    // Summary: 1 von 2 verstanden
    await waitFor(() => {
      expect(screen.getByText("1 von 2")).toBeInTheDocument();
    });
    expect(screen.getByText("verstanden")).toBeInTheDocument();
  });

  it("completion shows Nochmal üben and ← Heute", async () => {
    const user = userEvent.setup();
    render(<ListeningSession items={[testItems[0]]} />);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Verstanden" }));

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Nochmal üben" }),
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});

describe("ListeningSession — item TTS error", () => {
  it("shows retry and skip when item playback fails", async () => {
    mockSpeakSpanish.mockRejectedValueOnce(new Error("synthesis-failed"));
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByText("Audio konnte nicht abgespielt werden"),
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole("button", { name: "Erneut versuchen" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Überspringen" }),
    ).toBeInTheDocument();
  });

  it("item error: no Spanish text shown (no text fallback)", async () => {
    mockSpeakSpanish.mockRejectedValueOnce(new Error("synthesis-failed"));
    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByText("Audio konnte nicht abgespielt werden"),
      ).toBeInTheDocument();
    });

    // No Spanish text as fallback
    expect(screen.queryByText("Buenos días.")).not.toBeInTheDocument();
  });

  it("skip: skipped items not counted in results", async () => {
    // Item 1 fails, skip it. Item 2 succeeds and is rated.
    mockSpeakSpanish
      .mockRejectedValueOnce(new Error("synthesis-failed"))
      .mockResolvedValue(undefined);

    const user = userEvent.setup();
    render(<ListeningSession items={testItems} />);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });

    await waitFor(() => {
      expect(
        screen.getByText("Audio konnte nicht abgespielt werden"),
      ).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Überspringen" }));

    // Now on item 2
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /Anhören/i }));
    });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Antwort anzeigen" })).toBeInTheDocument(),
    );
    await user.click(screen.getByRole("button", { name: "Antwort anzeigen" }));
    await user.click(screen.getByRole("button", { name: "Verstanden" }));

    // Completion: 1 von 1 (only rated items counted)
    await waitFor(() => {
      expect(screen.getByText("Geschafft!")).toBeInTheDocument();
    });
    // 1 verstanden, rated total = 1 (not 2, since item 1 was skipped)
    expect(screen.getByText("1 von 1")).toBeInTheDocument();
  });
});

describe("ListeningSession — Beenden (exit)", () => {
  it("shows Beenden link that navigates to /", async () => {
    render(<ListeningSession items={testItems} />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Anhören/i })).toBeInTheDocument(),
    );
    expect(screen.getByRole("link", { name: "Beenden" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
