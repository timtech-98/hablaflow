import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SpeakControl, { SPEECH_PRIVACY_NOTE } from "@/components/units/SpeakControl";
import { FakeRecognition } from "@/__tests__/helpers/fake-recognition";

beforeEach(() => FakeRecognition.install());
afterEach(() => FakeRecognition.uninstall());

function setup(overrides: Partial<React.ComponentProps<typeof SpeakControl>> = {}) {
  const onResult = vi.fn();
  const onPrivacyNoteShown = vi.fn();
  render(
    <SpeakControl
      onResult={onResult}
      showPrivacyNote={false}
      onPrivacyNoteShown={onPrivacyNoteShown}
      {...overrides}
    />,
  );
  return { onResult, onPrivacyNoteShown };
}

describe("SpeakControl (SPK-001)", () => {
  it("renders nothing when speech recognition is unsupported", () => {
    FakeRecognition.uninstall();
    setup();
    expect(screen.queryByRole("button", { name: "Sprechen" })).not.toBeInTheDocument();
  });

  it("listens on tap (aria-pressed, live status) and passes the alternatives on success", async () => {
    const { onResult } = setup();
    const button = await screen.findByRole("button", { name: "Sprechen" });
    expect(button).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(button);
    expect(FakeRecognition.last.started).toBe(true);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Ich höre zu …")).toBeInTheDocument();

    await act(async () => FakeRecognition.last.emitResult(["hola", "ola", "hola."]));
    expect(onResult).toHaveBeenCalledWith(["hola", "ola", "hola."]);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByText("Ich höre zu …")).not.toBeInTheDocument();
  });

  it("a second tap while listening stops the recognizer", async () => {
    setup();
    const button = await screen.findByRole("button", { name: "Sprechen" });
    await userEvent.click(button);
    await userEvent.click(button);
    expect(FakeRecognition.instances[0].stopped).toBe(true);
    expect(FakeRecognition.instances).toHaveLength(1);
  });

  it.each([
    ["no-speech", "Nichts verstanden. Versuch es noch einmal oder tippe."],
    ["not-allowed", "Kein Mikrofonzugriff. Du kannst die Antwort tippen."],
    ["network", "Spracherkennung nicht verfügbar. Du kannst die Antwort tippen."],
  ])("shows the message for error %s and does not report a result", async (error, message) => {
    const { onResult } = setup();
    await userEvent.click(await screen.findByRole("button", { name: "Sprechen" }));
    await act(async () => FakeRecognition.last.emitError(error));
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(onResult).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Sprechen" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("shows the privacy note on first use and tells the parent once", async () => {
    const { onPrivacyNoteShown } = setup({ showPrivacyNote: true });
    expect(await screen.findByText(SPEECH_PRIVACY_NOTE)).toBeInTheDocument();
    expect(onPrivacyNoteShown).toHaveBeenCalled();
  });

  it("does not show the privacy note when it was already shown", async () => {
    setup({ showPrivacyNote: false });
    await screen.findByRole("button", { name: "Sprechen" });
    expect(screen.queryByText(SPEECH_PRIVACY_NOTE)).not.toBeInTheDocument();
  });

  it("cancels speech synthesis before starting recognition", async () => {
    const cancel = vi.fn();
    vi.stubGlobal("speechSynthesis", { cancel });
    setup();
    await userEvent.click(await screen.findByRole("button", { name: "Sprechen" }));
    expect(cancel).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("aborts a running recognition when the abort signal changes and ignores its late result", async () => {
    const onResult = vi.fn();
    const props = { onResult, showPrivacyNote: false, onPrivacyNoteShown: vi.fn() };
    const { rerender } = render(<SpeakControl {...props} abortSignal={0} />);
    await userEvent.click(await screen.findByRole("button", { name: "Sprechen" }));
    const recognition = FakeRecognition.last;
    rerender(<SpeakControl {...props} abortSignal={1} />);
    expect(recognition.aborted).toBe(true);
    expect(screen.getByRole("button", { name: "Sprechen" })).toHaveAttribute("aria-pressed", "false");
    await act(async () => recognition.emitResult(["hola"]));
    expect(onResult).not.toHaveBeenCalled();
  });

  it("uses the accurate privacy wording", () => {
    expect(SPEECH_PRIVACY_NOTE).toBe(
      "Die Spracherkennung läuft über deinen Browser (in Chrome und Edge über die Server des Browser-Herstellers). HablaFlow speichert keine Aufnahmen.",
    );
  });

  it("aborts a running recognition on unmount", async () => {
    const { unmount } = render(
      <SpeakControl onResult={vi.fn()} showPrivacyNote={false} onPrivacyNoteShown={vi.fn()} />,
    );
    await userEvent.click(await screen.findByRole("button", { name: "Sprechen" }));
    unmount();
    expect(FakeRecognition.last.aborted).toBe(true);
  });
});
