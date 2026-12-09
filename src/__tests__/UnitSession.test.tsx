import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StrictMode } from "react";
import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UnitSession from "@/components/UnitSession";
import BuildStep from "@/components/units/BuildStep";
import { planSession } from "@/lib/units/plan";
import { reviewSentence } from "@/components/units/FinishStep";
import UnitPage from "@/app/units/[unitId]/page";
import UnitNotFound from "@/app/units/not-found";
import { SPEECH_PRIVACY_NOTE } from "@/components/units/SpeakControl";
import { units, unitItems, unitWords } from "@/data/units";
import type { LearningUnit } from "@/lib/units/types";

/** Drills of „Bilden“ in order for a fresh learner with Math.random mocked to 0 (ADR-013). */
function buildDrills(u: LearningUnit) {
  return planSession(u, {}, () => 0).map((d) => d.drill);
}
import { FakeRecognition } from "@/__tests__/helpers/fake-recognition";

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

vi.mock("@/lib/listening/tts", () => ({
  checkTtsAvailability: vi.fn(() => ({ available: true, hasSpanishVoice: true })),
  speakSpanish: vi.fn(() => Promise.resolve()),
}));

vi.mock("@/lib/units/recording", () => ({
  isRecordingSupported: vi.fn(() => false),
  startRecording: vi.fn(),
}));

import { checkTtsAvailability, speakSpanish } from "@/lib/listening/tts";
import { isRecordingSupported, startRecording } from "@/lib/units/recording";
import { loadReviewData } from "@/lib/review/persistence";
import { loadUnitProgress } from "@/lib/units/progress";

const mockCheckTts = vi.mocked(checkTtsAvailability);
const mockSpeak = vi.mocked(speakSpanish);
const mockSupported = vi.mocked(isRecordingSupported);
const mockStartRecording = vi.mocked(startRecording);
const unit = units[0];

vi.setConfig({ testTimeout: 30_000 });

beforeEach(() => {
  vi.clearAllMocks();
  mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: true });
  mockSpeak.mockResolvedValue(undefined);
  mockSupported.mockReturnValue(false);
  localStorage.clear();
  FakeRecognition.uninstall();
  // Fixed drill selection: the authored first picks (ADR-013).
  vi.spyOn(Math, "random").mockReturnValue(0);
});
afterEach(() => {
  FakeRecognition.uninstall();
  vi.restoreAllMocks();
});

async function answerQuestions(choices: number[] = [0, 0], forUnit: LearningUnit = unit) {
  const sections = await screen.findAllByRole("region");
  const questionSections = forUnit.comprehension.map((q) =>
    sections.find((s) => within(s).queryByRole("heading", { name: q.questionDe }) != null)!,
  );
  for (let i = 0; i < questionSections.length; i += 1) {
    const options = within(questionSections[i]).getAllByRole("button");
    await userEvent.click(options[choices[i]]);
  }
}

/** 2 = Bemerken, 3 = Bilden (the Wörter step is skipped). */
async function goToStep(target: 2 | 3, forUnit: LearningUnit = unit) {
  await answerQuestions([0, 0], forUnit);
  await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  await userEvent.click(screen.getByRole("button", { name: "Abfrage überspringen" }));
  if (target === 3) {
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }
}

describe("/units/[unitId] page", () => {
  it("renders the unit session for a known id", async () => {
    render(await UnitPage({ params: Promise.resolve({ unitId: "u02" }) }));
    expect(screen.getByRole("heading", { level: 1, name: units.find((u) => u.id === "u02")!.titleDe })).toBeInTheDocument();
  });

  it("calls notFound() for an unknown id", async () => {
    await expect(UnitPage({ params: Promise.resolve({ unitId: "nope" }) })).rejects.toMatchObject({
      digest: expect.stringContaining("404"),
    });
  });

  it("remounts the session when the unit changes (key per unit)", async () => {
    const view = render(await UnitPage({ params: Promise.resolve({ unitId: "u01" }) }));
    await answerQuestions();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText(/Schritt 2 von 8/)).toBeInTheDocument();
    view.rerender(await UnitPage({ params: Promise.resolve({ unitId: "u02" }) }));
    expect(screen.getByText(/Schritt 1 von 8/)).toBeInTheDocument();
  });

  it("not-found UI links back to /units", () => {
    render(<UnitNotFound />);
    expect(screen.getByRole("heading", { name: "Diese Einheit gibt es nicht." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Zu den Lerneinheiten" })).toHaveAttribute("href", "/units");
  });
});

describe("UnitSession header", () => {
  it("shows the exit control, unit title and step indicator", () => {
    render(<UnitSession unit={unit} />);
    expect(screen.getByRole("link", { name: "Einheit verlassen" })).toHaveAttribute("href", "/units");
    expect(screen.getByRole("heading", { level: 1, name: unit.titleDe })).toBeInTheDocument();
    expect(screen.getByText("Schritt 1 von 8 · Verstehen")).toBeInTheDocument();
  });
});

describe("Step 1 — Verstehen", () => {
  it("shows the intro, hides the transcript until requested, and reveals it", async () => {
    render(<UnitSession unit={unit} />);
    expect(screen.getByText(unit.scenarioDe)).toBeInTheDocument();
    expect(screen.getByText(unit.goalDe)).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Dialog anhören" })).toBeInTheDocument();
    expect(screen.queryByText(unit.dialogue[0].es)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Text anzeigen" }));
    const first = screen.getByText(unit.dialogue[0].es);
    expect(first).toHaveAttribute("lang", "es");
    expect(screen.getAllByRole("button", { name: "Zeile anhören" })).toHaveLength(unit.dialogue.length);
    expect(screen.getAllByText(unit.partnerRoleDe).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Du").length).toBeGreaterThan(0);
  });

  it("plays all lines in order and the button becomes Stopp while playing", async () => {
    let release!: () => void;
    mockSpeak.mockImplementation((text: string) =>
      text === unit.dialogue[1].es
        ? new Promise<void>((resolve) => {
            release = resolve;
          })
        : Promise.resolve(),
    );
    render(<UnitSession unit={unit} />);
    await userEvent.click(await screen.findByRole("button", { name: "Dialog anhören" }));
    expect(await screen.findByRole("button", { name: "Stopp" })).toBeInTheDocument();
    expect(mockSpeak.mock.calls.map((c) => c[0])).toEqual([unit.dialogue[0].es, unit.dialogue[1].es]);

    await act(async () => release());
    await waitFor(() => expect(mockSpeak).toHaveBeenCalledTimes(unit.dialogue.length));
    expect(mockSpeak.mock.calls.map((c) => c[0])).toEqual(unit.dialogue.map((l) => l.es));
    expect(await screen.findByRole("button", { name: "Dialog anhören" })).toBeInTheDocument();
  });

  it("Stopp ends the playback sequence", async () => {
    mockSpeak.mockImplementation(() => new Promise<void>(() => {}));
    render(<UnitSession unit={unit} />);
    await userEvent.click(await screen.findByRole("button", { name: "Dialog anhören" }));
    await userEvent.click(await screen.findByRole("button", { name: "Stopp" }));
    expect(screen.getByRole("button", { name: "Dialog anhören" })).toBeInTheDocument();
    expect(mockSpeak).toHaveBeenCalledTimes(1);
  });

  it("plays a single line and toggles its translation", async () => {
    render(<UnitSession unit={unit} />);
    await userEvent.click(await screen.findByRole("button", { name: "Text anzeigen" }));
    await userEvent.click(screen.getAllByRole("button", { name: "Zeile anhören" })[2]);
    expect(mockSpeak).toHaveBeenCalledWith(unit.dialogue[2].es);

    expect(screen.queryByText(unit.dialogue[0].de)).not.toBeInTheDocument();
    const toggles = screen.getAllByRole("button", { name: "Übersetzung" });
    await userEvent.click(toggles[0]);
    expect(screen.getByText(unit.dialogue[0].de)).toBeInTheDocument();
    await userEvent.click(toggles[0]);
    expect(screen.queryByText(unit.dialogue[0].de)).not.toBeInTheDocument();
  });

  it("falls back to the transcript with a note when TTS is unavailable", async () => {
    mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: false });
    render(<UnitSession unit={unit} />);
    expect(
      await screen.findByText("Audio ist in diesem Browser nicht verfügbar – lies den Dialog."),
    ).toBeInTheDocument();
    expect(screen.getByText(unit.dialogue[0].es)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Dialog anhören" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Zeile anhören" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Übersetzung" }).length).toBe(unit.dialogue.length);
  });

  it("keeps Weiter disabled until both questions are answered; feedback is not color-only", async () => {
    render(<UnitSession unit={unit} />);
    const next = screen.getByRole("button", { name: "Weiter" });
    expect(next).toBeDisabled();

    const q0 = unit.comprehension[0];
    const q1 = unit.comprehension[1];
    // wrong answer on question 1 (does not block)
    const wrongIndex = (q0.correctIndex + 1) % q0.optionsDe.length;
    await userEvent.click(screen.getByRole("button", { name: q0.optionsDe[wrongIndex] }));
    expect(screen.getByText("Nicht ganz")).toBeInTheDocument();
    expect(screen.getByText(q0.explanationDe)).toBeInTheDocument();
    for (const option of q0.optionsDe) {
      expect(screen.getByRole("button", { name: option })).toBeDisabled();
    }
    expect(screen.getByRole("button", { name: q0.optionsDe[wrongIndex] })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(next).toBeDisabled();

    await userEvent.click(screen.getByRole("button", { name: q1.optionsDe[q1.correctIndex] }));
    expect(screen.getByText("Richtig")).toBeInTheDocument();
    expect(screen.getByText(q1.explanationDe)).toBeInTheDocument();
    expect(next).toBeEnabled();
  });

  it("Weiter moves to step 2 (Wörter) and focuses its heading", async () => {
    render(<UnitSession unit={unit} />);
    await answerQuestions();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText("Schritt 2 von 8 · Wörter")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Wörter" })).toHaveFocus();
  });

  it("skipping the word quiz moves to Bemerken", async () => {
    render(<UnitSession unit={unit} />);
    await goToStep(2);
    expect(screen.getByText("Schritt 3 von 8 · Bemerken")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Bemerken" })).toHaveFocus();
  });
});

describe("Forms (FORM-001)", () => {
  it("„Bemerken“ shows the verb table with six persons and the ustedes hint", async () => {
    // Every unit now has further verbs (VAR-003 rollout); the single-verb table stays the fallback.
    const base = units.find((u) => u.id === "u07")!;
    const single = { ...base, forms: { ...base.forms!, paradigms: undefined } };
    render(<UnitSession unit={single} />);
    await goToStep(2, single);
    const forms = single.forms!;
    const table = screen.getByRole("table", { name: `Formen von ${forms.verb}, ${forms.tenseDe}` });
    expect(within(table).getAllByRole("row")).toHaveLength(6);
    for (const form of forms.forms) expect(within(table).getByText(form)).toHaveAttribute("lang", "es");
    expect(screen.getByText(forms.noteDe)).toBeInTheDocument();
    expect(screen.getByText(/statt „vosotros“ „ustedes“/)).toBeInTheDocument();
  });

  it("„Bemerken“ shows -ar, -er and -ir verbs side by side with the endings set off (VAR-003)", async () => {
    render(<UnitSession unit={unit} />);
    await goToStep(2);
    const forms = unit.forms!;
    const verbs = [forms.verb, ...forms.paradigms!.map((p) => p.verb)];
    expect(verbs).toEqual(["hablar", "comer", "vivir"]);
    const table = screen.getByRole("table", { name: `Formen von hablar, comer, vivir, ${forms.tenseDe}` });
    expect(within(table).getAllByRole("columnheader").map((th) => th.textContent)).toEqual([
      "hablarsprechen",
      "comeressen",
      "vivirwohnen, leben",
    ]);
    const groups = within(table).getAllByRole("rowgroup").slice(1);
    expect(groups).toHaveLength(6);
    const nosotros = groups.find((group) => within(group).queryByRole("rowheader", { name: "nosotros / nosotras" }))!;
    const cells = within(nosotros).getAllByRole("cell");
    // A soft hyphen sits before the ending so long forms can break there on narrow screens.
    expect(cells.map((cell) => cell.textContent)).toEqual(["habl\u00ADamos", "com\u00ADemos", "viv\u00ADimos"]);
    expect(within(cells[2]).getByText("imos")).toHaveClass("text-fucsia");
    expect(screen.getByText(forms.noteDe)).toBeInTheDocument();
  });

  it("„Bemerken“ lets long forms without a coloured ending break after the infinitive part (320 px)", async () => {
    const u24 = units.find((u) => u.id === "u24")!;
    render(<UnitSession unit={u24} />);
    await goToStep(2, u24);
    const table = screen.getByRole("table", { name: "Formen von viajar, vivir, poder, Konditional" });
    const nosotros = within(table)
      .getAllByRole("rowgroup")
      .find((group) => within(group).queryByRole("rowheader", { name: "nosotros / nosotras" }))!;
    expect(within(nosotros).getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
      "viajar\u00ADíamos",
      "vivir\u00ADíamos",
      "pod\u00ADríamos",
    ]);
  });

  it("„Bemerken“ colours endings only for verbs with regular endings (estar/ser stay plain)", async () => {
    const u03 = units.find((u) => u.id === "u03")!;
    render(<UnitSession unit={u03} />);
    await goToStep(2, u03);
    const table = screen.getByRole("table", { name: "Formen von estar, ser, Präsens" });
    expect(table.querySelectorAll(".text-fucsia")).toHaveLength(0);
    expect(screen.queryByText("Endungen")).not.toBeInTheDocument();
  });

  it("„Bilden“ asks 4 form drills after the pattern drills with the drill's verb on the chip and in the hint", async () => {
    const onDrillResult = vi.fn();
    render(
      <BuildStep
        unit={unit}
        showPrivacyNote={false}
        onPrivacyNoteShown={() => {}}
        onDrillResult={onDrillResult}
        onNext={() => {}}
      />,
    );
    const planned = planSession(unit, {}, () => 0);
    const formDrills = planned.filter((entry) => entry.pattern === null).map((entry) => entry.drill);
    expect(formDrills).toHaveLength(4);
    expect(new Set(formDrills.map((drill) => drill.tags.find((t) => t.startsWith("verb:"))))).toEqual(
      new Set(["verb:hablar", "verb:comer", "verb:vivir"]),
    );
    for (const entry of planned.slice(0, planned.length - formDrills.length)) {
      await submit(entry.drill.targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    const forms = unit.forms!;
    for (const drill of formDrills) {
      const verb = drill.tags.find((t) => t.startsWith("verb:"))!.slice(5);
      expect(screen.getByText(drill.promptDe)).toBeInTheDocument();
      expect(screen.getByText(`${verb} · ${forms.tenseDe}`)).toBeInTheDocument();
      if (verb === "comer") {
        await submit("Hola");
        expect(screen.getByRole("status")).toHaveTextContent(
          "Noch nicht ganz. Schau auf die Formen von comer und auf die Endungen in der Tabelle.",
        );
      }
      // the bare form is accepted
      await submit(drill.acceptedVariants![0]);
      expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    expect(onDrillResult).toHaveBeenCalledWith(formDrills.find((d) => d.tags.includes("verb:comer"))!.id, false);
  });
});

describe("Repaso units (REP-001)", () => {
  const repaso = units.find((u) => u.kind === "repaso")!;

  it("labels the header, recycles words of its three units and names the source unit of each frame", async () => {
    render(<UnitSession unit={repaso} />);
    expect(screen.getByText(/· Repaso/)).toBeInTheDocument();
    const sections = await screen.findAllByRole("region");
    for (const q of repaso.comprehension) {
      const section = sections.find((sec) => within(sec).queryByRole("heading", { name: q.questionDe }) != null)!;
      await userEvent.click(within(section).getAllByRole("button")[0]);
    }
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText(/Wörter aus den letzten Einheiten/)).toBeInTheDocument();
    const words = unitWords(repaso);
    expect(words).toHaveLength(12);
    for (const word of words) expect(screen.getByText(word.targetEs)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Abfrage überspringen" }));
    const source = units.find((u) => u.id === repaso.patterns[0].sourceUnitId)!;
    expect(screen.getAllByText(source.titleEs, { exact: false }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("interleaves the drills across patterns in „Bilden“", async () => {
    render(
      <BuildStep
        unit={repaso}
        showPrivacyNote={false}
        onPrivacyNoteShown={() => {}}
        onDrillResult={() => {}}
        onNext={() => {}}
      />,
    );
    const expected = [repaso.patterns[0].drills[0], repaso.patterns[1].drills[0], repaso.patterns[2].drills[0]];
    for (const drill of expected) {
      expect(screen.getByText(drill.promptDe)).toBeInTheDocument();
      await submit(drill.targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    expect(screen.getByText(repaso.patterns[0].drills[1].promptDe)).toBeInTheDocument();
  });
});

describe("Step 2 — Wörter (VOC-009)", () => {
  async function goToWords() {
    render(<UnitSession unit={unit} />);
    await answerQuestions();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }

  it("lists every word with article, meaning and a listen button", async () => {
    await goToWords();
    for (const word of unit.vocabulary) {
      expect(screen.getByText(word.targetEs)).toHaveAttribute("lang", "es");
      expect(screen.getByText(word.promptDe)).toBeInTheDocument();
    }
    await userEvent.click(screen.getByRole("button", { name: `„${unit.vocabulary[0].targetEs}“ anhören` }));
    expect(mockSpeak).toHaveBeenCalledWith(unit.vocabulary[0].targetEs);
  });

  it("recall: German first, reveal plays the word, „Noch nicht“ words come back once, then the score", async () => {
    await goToWords();
    await userEvent.click(screen.getByRole("button", { name: "Abfragen" }));
    const n = unit.vocabulary.length;
    for (let i = 0; i < n; i += 1) {
      expect(screen.getByText(`Wort ${i + 1} von ${n}`)).toBeInTheDocument();
      const prompt = screen.getByText(unit.vocabulary[i].promptDe);
      expect(prompt).toHaveFocus();
      expect(screen.queryByText(unit.vocabulary[i].targetEs)).not.toBeInTheDocument();
      await userEvent.click(screen.getByRole("button", { name: "Aufdecken" }));
      expect(screen.getByText(unit.vocabulary[i].targetEs)).toHaveFocus();
      expect(mockSpeak).toHaveBeenLastCalledWith(unit.vocabulary[i].targetEs);
      await userEvent.click(screen.getByRole("button", { name: i === 1 ? "Noch nicht" : "Gewusst" }));
    }
    expect(screen.getByText("Noch einmal · 1 von 1")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Dieses Wort saß beim ersten Mal nicht.");
    expect(screen.getByText(unit.vocabulary[1].promptDe)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Aufdecken" }));
    await userEvent.click(screen.getByRole("button", { name: "Noch nicht" }));
    expect(screen.getByText(`${n - 1} von ${n} gewusst.`)).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText("Schritt 3 von 8 · Bemerken")).toBeInTheDocument();
  });
});

describe("Step 3 — Bemerken", () => {
  it("shows every pattern with meaning, note and highlighted dialogue examples", async () => {
    render(<UnitSession unit={unit} />);
    await goToStep(2);
    for (const pattern of unit.patterns) {
      const heading = screen.getByRole("heading", { name: pattern.frame });
      expect(heading).toHaveAttribute("lang", "es");
      expect(screen.getByText(pattern.meaningDe)).toBeInTheDocument();
      expect(screen.getByText(pattern.noteDe)).toBeInTheDocument();
    }
    const marks = Array.from(document.querySelectorAll("mark")).map((m) => m.textContent);
    for (const pattern of unit.patterns) {
      for (const example of pattern.dialogueExamples) {
        expect(marks).toContain(example);
      }
    }
    const line = screen.getByText((_, el) => el?.tagName === "LI" && el.textContent === unit.dialogue[1].es);
    expect(line).toHaveAttribute("lang", "es");
    expect(within(line).getByText("Me llamo Jonas").tagName).toBe("MARK");
  });

  it("Weiter moves to step 3", async () => {
    render(<UnitSession unit={unit} />);
    await goToStep(3);
    expect(screen.getByText("Schritt 4 von 8 · Bilden")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Bilden" })).toHaveFocus();
  });
});

const firstDrill = unit.patterns[0].drills[0];
const firstFrame = unit.patterns[0].frame;

async function submit(text: string) {
  const input = screen.getByLabelText("Deine Antwort auf Spanisch");
  await userEvent.clear(input);
  await userEvent.click(input);
  await userEvent.paste(text);
  await userEvent.click(screen.getByRole("button", { name: "Antwort prüfen" }));
}

describe("Step 3 — Bilden", () => {
  async function renderStep3() {
    render(<UnitSession unit={unit} />);
    await goToStep(3);
  }

  it("shows the frame chip, prompt and input with /write input rules; answer is hidden", async () => {
    await renderStep3();
    expect(screen.getByText(firstDrill.promptDe)).toBeInTheDocument();
    expect(screen.getByText(firstFrame)).toBeInTheDocument();
    const input = screen.getByLabelText("Deine Antwort auf Spanisch");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("lang", "es");
    expect(input).toHaveAttribute("spellcheck", "false");
    expect(input).toHaveAttribute("autocorrect", "off");
    expect(screen.queryByText(firstDrill.targetEs)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Antwort prüfen" })).toBeDisabled();
    await userEvent.type(input, "   ");
    expect(screen.getByRole("button", { name: "Antwort prüfen" })).toBeDisabled();
  });

  it("Enter submits; a correct answer shows Richtig and focuses the feedback", async () => {
    await renderStep3();
    await userEvent.type(screen.getByLabelText("Deine Antwort auf Spanisch"), `${firstDrill.targetEs}{Enter}`);
    const heading = screen.getByRole("heading", { level: 3, name: "Richtig." });
    expect(heading).toHaveFocus();
    expect(screen.getByRole("button", { name: "Weiter" })).toBeInTheDocument();
  });

  it("shows the matched form when it differs from what was typed", async () => {
    await renderStep3();
    await submit("soy anna.");
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    expect(screen.getByText("So schreibt man es")).toBeInTheDocument();
    expect(screen.getByText("Soy Anna.")).toBeInTheDocument();
  });

  it("missing ¿ ? is not graded: Richtig plus the punctuated form (INP-001)", async () => {
    await renderStep3();
    await submit(firstDrill.targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await submit("Cómo te llamas");
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    expect(screen.getByText("So schreibt man es")).toBeInTheDocument();
    expect(screen.getByText("¿Cómo te llamas?")).toBeInTheDocument();
    expect(screen.queryByText(/Satzzeichen/)).not.toBeInTheDocument();
  });

  it("writing attention counts as correct with the accepted form and issue notices", async () => {
    await renderStep3();
    await submit(firstDrill.targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await submit("como te llamas");
    expect(
      screen.getByRole("heading", { name: "Inhaltlich richtig — achte auf die Schreibweise." }),
    ).toBeInTheDocument();
    expect(screen.getByText("So schreibt man es")).toBeInTheDocument();
    // the hint names the word and the accepted form marks the missing letter
    const hint = screen.getByText(/^Akzente und ñ prüfen/);
    expect(hint).toHaveTextContent("Akzente und ñ prüfen: Cómo");
    const missing = screen.getByText("ó", { selector: "mark" });
    expect(missing.closest("dd")).toHaveTextContent("¿Cómo te llamas?");
    expect(screen.queryByText("Noch nicht ganz", { exact: false })).not.toBeInTheDocument();
  });

  it("first wrong answer: retry hint with the frame, value kept and selected, no answer shown", async () => {
    await renderStep3();
    await submit("Hola");
    expect(screen.getByRole("status")).toHaveTextContent(`Noch nicht ganz. Nutze das Muster: ${firstFrame}`);
    const input = screen.getByLabelText("Deine Antwort auf Spanisch") as HTMLInputElement;
    expect(input.value).toBe("Hola");
    await waitFor(() => expect(input).toHaveFocus());
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(4);
    expect(screen.queryByText(firstDrill.targetEs)).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Nicht automatisch erkannt." })).not.toBeInTheDocument();
  });

  it("retry hint is part of the input description while retrying", async () => {
    await renderStep3();
    const input = screen.getByLabelText("Deine Antwort auf Spanisch");
    expect(input.getAttribute("aria-describedby")).not.toContain("retry-");
    await submit("Hola");
    const hint = screen.getByRole("status");
    expect(hint.id).not.toBe("");
    expect(input.getAttribute("aria-describedby")).toContain(hint.id);
  });

  it("a late speech result after a typed submit is ignored", async () => {
    FakeRecognition.install();
    await renderStep3();
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    const recognition = FakeRecognition.last;
    await submit(firstDrill.targetEs);
    expect(recognition.aborted).toBe(true);
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    await act(async () => recognition.emitResult(["adiós"]));
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    expect(screen.queryByText("Gehört")).not.toBeInTheDocument();
  });

  it("a late speech result after a typed retry attempt is ignored", async () => {
    FakeRecognition.install();
    await renderStep3();
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    const recognition = FakeRecognition.last;
    await submit("Hola");
    await act(async () => recognition.emitResult(["adiós"]));
    expect(screen.getByRole("status")).toHaveTextContent("Noch nicht ganz");
    expect(screen.queryByRole("heading", { name: "Nicht automatisch erkannt." })).not.toBeInTheDocument();
  });

  it("second wrong answer reveals model answer, own answer and further accepted answers", async () => {
    await renderStep3();
    await submit("Hola");
    await submit("Hola otra vez");
    expect(screen.getByRole("heading", { name: "Nicht automatisch erkannt." })).toHaveFocus();
    expect(screen.getByText("Deine Antwort")).toBeInTheDocument();
    expect(screen.getByText("Hola otra vez")).toBeInTheDocument();
    expect(screen.getByText("Musterantwort")).toBeInTheDocument();
    expect(screen.getByText(firstDrill.targetEs)).toBeInTheDocument();
    expect(screen.getByText("Weitere akzeptierte Antworten")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /gewusst|Selbst/ })).not.toBeInTheDocument();
  });

  it("a corrected retry is accepted", async () => {
    await renderStep3();
    await submit("Hola");
    await submit(firstDrill.targetEs);
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
  });

  it("Weiter advances through all drills in content order and then to step 4", async () => {
    await renderStep3();
    const drills = buildDrills(unit);
    for (let i = 0; i < drills.length; i += 1) {
      expect(screen.getByText(`Übung ${i + 1} von ${drills.length}`)).toBeInTheDocument();
      expect(screen.getByText(drills[i].promptDe)).toBeInTheDocument();
      await submit(drills[i].targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
      if (i + 1 < drills.length) {
        await waitFor(() => expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveFocus());
      }
    }
    expect(screen.getByText("Schritt 5 von 8 · Anwenden")).toBeInTheDocument();
  });

  it("speech mode: best alternative wins, 'Gehört' is shown, no writing notices", async () => {
    FakeRecognition.install();
    await renderStep3();
    expect(await screen.findByText(SPEECH_PRIVACY_NOTE)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    await act(async () => FakeRecognition.last.emitResult(["me llamo ana", "me llamo anna"]));
    expect(screen.getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    expect(screen.getByText("Gehört")).toBeInTheDocument();
    expect(screen.getByText("me llamo anna")).toBeInTheDocument();
    expect(screen.queryByText("Deine Antwort")).not.toBeInTheDocument();
    expect(screen.queryByText(/prüfen$/)).not.toBeInTheDocument();
  });

  it("speech errors never consume the retry", async () => {
    FakeRecognition.install();
    await renderStep3();
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    await act(async () => FakeRecognition.last.emitError("no-speech"));
    expect(screen.getByText("Nichts verstanden. Versuch es noch einmal oder tippe.")).toBeInTheDocument();
    // typing still works and the first wrong typed answer is still a retry, not a reveal
    await submit("Hola");
    expect(screen.getByRole("status")).toHaveTextContent("Noch nicht ganz. Nutze das Muster:");
  });

  it("speech mode: wrong speech gets one retry with the frame, then reveal showing Gehört", async () => {
    FakeRecognition.install();
    await renderStep3();
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    await act(async () => FakeRecognition.last.emitResult(["hola", "ola"]));
    expect(screen.getByRole("status")).toHaveTextContent("Noch nicht ganz. Nutze das Muster:");
    await userEvent.click(screen.getByRole("button", { name: "Sprechen" }));
    await act(async () => FakeRecognition.last.emitResult(["adiós"]));
    expect(screen.getByRole("heading", { name: "Nicht automatisch erkannt." })).toBeInTheDocument();
    expect(screen.getByText("Gehört")).toBeInTheDocument();
    expect(screen.getByText("adiós")).toBeInTheDocument();
  });

  it("hides the speak control when speech recognition is unsupported", async () => {
    await renderStep3();
    expect(screen.queryByRole("button", { name: "Sprechen" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toBeInTheDocument();
  });

  it("shows the privacy note only once per page session", async () => {
    FakeRecognition.install();
    await renderStep3();
    expect(await screen.findByText(SPEECH_PRIVACY_NOTE)).toBeInTheDocument();
    await submit(firstDrill.targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await screen.findByRole("button", { name: "Sprechen" });
    expect(screen.queryByText(SPEECH_PRIVACY_NOTE)).not.toBeInTheDocument();
  });
});

describe("BuildStep first-try counting", () => {
  it("reports first-try correctness per drill (retry and reveal count as not first try)", async () => {
    const onDrillResult = vi.fn();
    const onNext = vi.fn();
    render(
      <BuildStep
        unit={unit}
        showPrivacyNote={false}
        onPrivacyNoteShown={() => {}}
        onDrillResult={onDrillResult}
        onNext={onNext}
      />,
    );
    const drills = buildDrills(unit);

    // drill 1: correct on first try
    await submit(drills[0].targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    // drill 2: wrong, then correct on retry -> not first try
    await submit("Hola");
    await submit(drills[1].targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    // drill 3: wrong twice -> reveal, not first try
    await submit("Hola");
    await submit("Adiós");
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));

    expect(onDrillResult.mock.calls).toEqual([
      [drills[0].id, true],
      [drills[1].id, false],
      [drills[2].id, false],
    ]);
    expect(onNext).not.toHaveBeenCalled();
  });
});

describe("BuildStep repeat round (LOOP-001)", () => {
  function renderBuild() {
    const onDrillResult = vi.fn();
    const onNext = vi.fn();
    render(
      <BuildStep
        unit={unit}
        showPrivacyNote={false}
        onPrivacyNoteShown={() => {}}
        onDrillResult={onDrillResult}
        onNext={onNext}
      />,
    );
    return { onDrillResult, onNext };
  }

  it("asks missed drills once more after the last drill, in order, without reporting them again", async () => {
    const { onDrillResult, onNext } = renderBuild();
    const drills = buildDrills(unit);
    const missed = [1, 3];
    for (let i = 0; i < drills.length; i += 1) {
      if (missed.includes(i)) {
        await submit("Hola");
        await submit("Adiós");
      } else {
        await submit(drills[i].targetEs);
      }
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    expect(onNext).not.toHaveBeenCalled();
    expect(screen.getByText("Noch einmal · 1 von 2")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Diese 2 Sätze saßen beim ersten Mal nicht. Noch ein Versuch, dann geht es weiter.",
    );
    expect(screen.getByText(drills[1].promptDe)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveFocus());

    // a miss in the repeat round reveals as usual and adds no further round
    await submit("Hola");
    await submit("Adiós");
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText("Noch einmal · 2 von 2")).toBeInTheDocument();
    expect(screen.getByText(drills[3].promptDe)).toBeInTheDocument();
    await submit(drills[3].targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));

    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onDrillResult).toHaveBeenCalledTimes(drills.length);
    expect(onDrillResult.mock.calls.filter(([, ok]) => !ok).map(([id]) => id)).toEqual([
      drills[1].id,
      drills[3].id,
    ]);
  });

  it("goes straight on when nothing was missed", async () => {
    const { onNext } = renderBuild();
    for (const drill of buildDrills(unit)) {
      await submit(drill.targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Noch einmal/)).not.toBeInTheDocument();
  });
});

const turns = unit.rolePlay.turns;

async function finishDrills(wrongOnFirst = false) {
  const drills = buildDrills(unit);
  for (let i = 0; i < drills.length; i += 1) {
    if (wrongOnFirst && i === 0) {
      await submit("Hola");
      await submit("Adiós");
    } else {
      await submit(drills[i].targetEs);
    }
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }
  if (wrongOnFirst) {
    // LOOP-001: the missed drill comes back once.
    await submit(drills[0].targetEs);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }
}

async function goToRolePlay(options?: { strict?: boolean; wrongOnFirst?: boolean }) {
  render(options?.strict ? <StrictMode><UnitSession unit={unit} /></StrictMode> : <UnitSession unit={unit} />);
  await goToStep(3);
  await finishDrills(options?.wrongOnFirst);
}

async function playTurn(index: number) {
  await submit(turns[index].learner.targetEs);
  await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
}

async function goToShadowing() {
  await goToRolePlay();
  for (let i = 0; i < turns.length; i += 1) await playTurn(i);
  await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
}

describe("Step 4 — Anwenden", () => {
  it("shows the intro, the first partner bubble, the German cue and no pattern frame", async () => {
    await goToRolePlay();
    expect(screen.getByText("Schritt 5 von 8 · Anwenden")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Anwenden" })).toHaveFocus();
    expect(screen.getByText(unit.rolePlay.introDe)).toBeInTheDocument();
    expect(screen.getByText(turns[0].partnerEs)).toHaveAttribute("lang", "es");
    expect(screen.getByText(turns[0].learner.promptDe)).toBeInTheDocument();
    expect(screen.queryByText("Muster:")).not.toBeInTheDocument();
    for (const pattern of unit.patterns) {
      expect(screen.queryByText(pattern.frame)).not.toBeInTheDocument();
    }
  });

  it("auto-plays the partner line once when it appears, and the replay button plays it again", async () => {
    await goToRolePlay();
    await waitFor(() => expect(mockSpeak).toHaveBeenCalledWith(turns[0].partnerEs));
    const calls = () => mockSpeak.mock.calls.filter((c) => c[0] === turns[0].partnerEs).length;
    expect(calls()).toBe(1);
    await userEvent.click(screen.getByRole("button", { name: "Zeile anhören" }));
    expect(calls()).toBe(2);
  });

  it("role-play replay ignores interrupted/canceled rejections", async () => {
    await goToRolePlay();
    mockSpeak.mockRejectedValueOnce(new Error("SpeechSynthesis error: interrupted"));
    await userEvent.click(screen.getByRole("button", { name: "Zeile anhören" }));
    await act(async () => {});
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    mockSpeak.mockRejectedValueOnce(new Error("SpeechSynthesis error: audio-busy"));
    await userEvent.click(screen.getByRole("button", { name: "Zeile anhören" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });

  it("does not auto-play and hides replay when TTS is unavailable", async () => {
    mockCheckTts.mockReturnValue({ available: true, hasSpanishVoice: false });
    await goToRolePlay();
    expect(screen.getByText(turns[0].partnerEs)).toBeInTheDocument();
    expect(mockSpeak).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Zeile anhören" })).not.toBeInTheDocument();
  });

  it("toggles the partner translation", async () => {
    await goToRolePlay();
    expect(screen.queryByText(turns[0].partnerDe)).not.toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: "Übersetzung" });
    await userEvent.click(toggle);
    expect(screen.getByText(turns[0].partnerDe)).toBeInTheDocument();
    await userEvent.click(toggle);
    expect(screen.queryByText(turns[0].partnerDe)).not.toBeInTheDocument();
  });

  it("uses the role-play retry message, then reveals the model line as a Du bubble", async () => {
    await goToRolePlay();
    await submit("Hola");
    expect(
      screen.getByText("Noch nicht ganz. Versuch es noch einmal – denk an die Muster dieser Einheit."),
    ).toBeInTheDocument();
    await submit("Adiós");
    expect(screen.getByRole("heading", { name: "Nicht automatisch erkannt." })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    const log = screen.getByRole("list", { name: "Gespräch" });
    expect(within(log).getByText(turns[0].learner.targetEs)).toHaveAttribute("lang", "es");
    expect(within(log).getByText("Du")).toBeInTheDocument();
    expect(screen.getByText(turns[1].partnerEs)).toBeInTheDocument();
    expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveFocus();
  });

  it("adds the matched accepted form as the Du bubble and offers Weiter after the last turn", async () => {
    await goToRolePlay();
    for (let i = 0; i < turns.length; i += 1) {
      await playTurn(i);
      const log = screen.getByRole("list", { name: "Gespräch" });
      expect(within(log).getAllByText("Du")).toHaveLength(i + 1);
    }
    expect(screen.queryByLabelText("Deine Antwort auf Spanisch")).not.toBeInTheDocument();
    const next = screen.getByRole("button", { name: "Weiter" });
    expect(next).toHaveFocus();
    await userEvent.click(next);
    expect(screen.getByText("Schritt 6 von 8 · Flüssig sprechen")).toBeInTheDocument();
  });
});

describe("Step 4 — Anwenden repeat round (LOOP-001)", () => {
  it("asks a missed turn again after the conversation, with its partner line; Weiter only afterwards", async () => {
    await goToRolePlay();
    await submit("Hola");
    await submit("Adiós");
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    for (let i = 1; i < turns.length; i += 1) await playTurn(i);

    const section = screen.getByRole("region", { name: "Noch einmal" });
    expect(screen.getByText("Noch einmal · 1 von 1")).toBeInTheDocument();
    expect(within(section).getByRole("status")).toHaveTextContent(
      "Dieser Satz saß beim ersten Mal nicht.",
    );
    expect(within(section).getByText(turns[0].partnerEs)).toHaveAttribute("lang", "es");
    expect(within(section).getByText(turns[0].learner.promptDe)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Weiter" })).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Deine Antwort auf Spanisch")).toHaveFocus());

    await submit(turns[0].learner.targetEs);
    expect(within(section).getByRole("heading", { name: "Richtig." })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));

    expect(screen.queryByRole("region", { name: "Noch einmal" })).not.toBeInTheDocument();
    const next = screen.getByRole("button", { name: "Weiter" });
    expect(next).toHaveFocus();
    // the conversation keeps the first-round line
    const log = screen.getByRole("list", { name: "Gespräch" });
    expect(within(log).getAllByText("Du")).toHaveLength(turns.length);
    await userEvent.click(next);
    expect(screen.getByText("Schritt 6 von 8 · Flüssig sprechen")).toBeInTheDocument();
  });
});

describe("Step 5 — Flüssig sprechen", () => {
  it("shows the instruction and the learner lines with TTS playback", async () => {
    await goToShadowing();
    expect(screen.getByRole("heading", { level: 2, name: "Flüssig sprechen" })).toHaveFocus();
    expect(
      screen.getByText(/Hör dir jede deiner Zeilen an und sprich sie sofort laut nach – zweimal\./),
    ).toBeInTheDocument();
    for (const turn of turns) {
      expect(screen.getByText(turn.learner.targetEs)).toHaveAttribute("lang", "es");
    }
    const listen = screen.getAllByRole("button", { name: "Anhören" });
    expect(listen).toHaveLength(turns.length);
    mockSpeak.mockClear();
    await userEvent.click(listen[1]);
    expect(mockSpeak).toHaveBeenCalledWith(turns[1].learner.targetEs);
  });

  it("an interrupted/canceled TTS rejection never shows the audio alert; real failures do", async () => {
    await goToShadowing();
    const listen = screen.getAllByRole("button", { name: "Anhören" });
    mockSpeak.mockRejectedValueOnce(new Error("SpeechSynthesis error: interrupted"));
    await userEvent.click(listen[0]);
    mockSpeak.mockRejectedValueOnce(new Error("SpeechSynthesis error: canceled"));
    await userEvent.click(listen[1]);
    await act(async () => {});
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    mockSpeak.mockRejectedValueOnce(new Error("SpeechSynthesis error: audio-busy"));
    await userEvent.click(listen[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent("Audio konnte nicht abgespielt werden.");
  });

  it("only the latest listen request may set the audio error", async () => {
    await goToShadowing();
    const listen = screen.getAllByRole("button", { name: "Anhören" });
    let rejectFirst!: (e: Error) => void;
    mockSpeak.mockReturnValueOnce(new Promise<void>((_, reject) => (rejectFirst = reject)));
    await userEvent.click(listen[0]);
    mockSpeak.mockResolvedValueOnce(undefined);
    await userEvent.click(listen[1]);
    await act(async () => rejectFirst(new Error("SpeechSynthesis error: audio-busy")));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables Anhören while a recording is active and cancels TTS when it starts", async () => {
    mockSupported.mockReturnValue(true);
    mockStartRecording.mockResolvedValue({ stop: vi.fn(async () => new Blob(["x"])), cancel: vi.fn() });
    const cancelSpeech = vi.fn();
    vi.stubGlobal("speechSynthesis", { cancel: cancelSpeech });
    await goToShadowing();
    await userEvent.click(screen.getAllByRole("button", { name: "Aufnehmen" })[0]);
    await screen.findByRole("button", { name: "Stopp" });
    expect(cancelSpeech).toHaveBeenCalled();
    for (const button of screen.getAllByRole("button", { name: "Anhören" })) {
      expect(button).toBeDisabled();
    }
    await userEvent.click(screen.getByRole("button", { name: "Stopp" }));
    await screen.findByRole("button", { name: "Meine Aufnahme" });
    for (const button of screen.getAllByRole("button", { name: "Anhören" })) {
      expect(button).toBeEnabled();
    }
    vi.unstubAllGlobals();
  });

  it("shows the fallback text and no record controls when recording is unsupported", async () => {
    await goToShadowing();
    expect(screen.getByText("Sprich laut nach – Aufnehmen ist hier nicht verfügbar.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Aufnehmen" })).not.toBeInTheDocument();
  });

  it("records, stops, plays back and revokes the object URLs on leave", async () => {
    mockSupported.mockReturnValue(true);
    const stopTrack = vi.fn();
    const stop = vi.fn(async () => new Blob(["x"], { type: "audio/webm" }));
    mockStartRecording.mockResolvedValue({ stop, cancel: stopTrack });
    const createUrl = vi.fn(() => "blob:fake-1");
    const revokeUrl = vi.fn();
    Object.assign(URL, { createObjectURL: createUrl, revokeObjectURL: revokeUrl });
    const play = vi.fn(() => Promise.resolve());
    const audioCtor = vi.fn(function AudioMock() {
      return { play, pause: vi.fn() };
    });
    vi.stubGlobal("Audio", audioCtor);

    await goToShadowing();
    expect(screen.queryByText("Sprich laut nach – Aufnehmen ist hier nicht verfügbar.")).not.toBeInTheDocument();
    const record = screen.getAllByRole("button", { name: "Aufnehmen" });
    await userEvent.click(record[0]);
    expect(await screen.findByRole("button", { name: "Stopp" })).toBeInTheDocument();
    expect(screen.getByText("Aufnahme läuft …")).toBeInTheDocument();
    // other rows cannot start while recording
    for (const button of screen.getAllByRole("button", { name: "Aufnehmen" })) {
      expect(button).toBeDisabled();
    }
    await userEvent.click(screen.getByRole("button", { name: "Stopp" }));
    const mine = await screen.findByRole("button", { name: "Meine Aufnahme" });
    expect(createUrl).toHaveBeenCalledTimes(1);
    await userEvent.click(mine);
    expect(audioCtor).toHaveBeenCalledWith("blob:fake-1");
    expect(play).toHaveBeenCalled();

    // leaving the step revokes the object URL
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(revokeUrl).toHaveBeenCalledWith("blob:fake-1");
    vi.unstubAllGlobals();
  });

  it("cancels an active recording on unmount", async () => {
    mockSupported.mockReturnValue(true);
    const cancel = vi.fn();
    mockStartRecording.mockResolvedValue({ stop: vi.fn(), cancel });
    await goToShadowing();
    await userEvent.click(screen.getAllByRole("button", { name: "Aufnehmen" })[0]);
    await screen.findByRole("button", { name: "Stopp" });
    cleanup();
    expect(cancel).toHaveBeenCalled();
  });

  it("falls back to the unavailable text when microphone access fails", async () => {
    mockSupported.mockReturnValue(true);
    mockStartRecording.mockRejectedValue(new Error("denied"));
    await goToShadowing();
    await userEvent.click(screen.getAllByRole("button", { name: "Aufnehmen" })[0]);
    expect(
      await screen.findByText("Sprich laut nach – Aufnehmen ist hier nicht verfügbar."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Aufnehmen" })).not.toBeInTheDocument();
  });
});

describe("Step 6 — Frei sprechen (SPK-003)", () => {
  async function goToFreeSpeaking() {
    await goToShadowing();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }

  it("shows the task and the unit's frames; the model answer is hidden until requested", async () => {
    await goToFreeSpeaking();
    expect(screen.getByText("Schritt 7 von 8 · Frei sprechen")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Frei sprechen" })).toHaveFocus();
    expect(screen.getByText(unit.freeSpeaking.promptDe)).toBeInTheDocument();
    for (const pattern of unit.patterns) {
      expect(screen.getByText(pattern.frame, { selector: "li" })).toHaveAttribute("lang", "es");
    }
    expect(screen.queryByText(unit.freeSpeaking.modelEs)).not.toBeInTheDocument();
    expect(screen.getByText("Sprich laut – Aufnehmen ist hier nicht verfügbar.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Aufnehmen" })).not.toBeInTheDocument();
  });

  it("reveals the model with listen button, translation toggle and frame self-check", async () => {
    await goToFreeSpeaking();
    await userEvent.click(screen.getByRole("button", { name: "Beispielantwort zeigen" }));
    expect(screen.getByRole("heading", { name: "Beispielantwort" })).toHaveFocus();
    expect(screen.getByText(unit.freeSpeaking.modelEs)).toHaveAttribute("lang", "es");
    expect(screen.queryByText(unit.freeSpeaking.modelDe)).not.toBeInTheDocument();

    const toggle = screen.getByRole("button", { name: "Übersetzung zeigen" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(screen.getByText(unit.freeSpeaking.modelDe)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Anhören" }));
    expect(mockSpeak).toHaveBeenCalledWith(unit.freeSpeaking.modelEs);

    const group = screen.getByRole("group", { name: "Vergleiche: Welche Bausteine hast du benutzt?" });
    const boxes = within(group).getAllByRole("checkbox");
    expect(boxes).toHaveLength(unit.patterns.length);
    await userEvent.click(boxes[0]);
    expect(screen.getByText(`1 von ${unit.patterns.length} Bausteinen benutzt.`)).toBeInTheDocument();
  });

  it("records and plays back one take; a new take replaces the old one", async () => {
    mockSupported.mockReturnValue(true);
    let n = 0;
    const createUrl = vi.fn(() => `blob:take-${++n}`);
    const revokeUrl = vi.fn();
    vi.stubGlobal("URL", { ...URL, createObjectURL: createUrl, revokeObjectURL: revokeUrl });
    const play = vi.fn(() => Promise.resolve());
    const audioCtor = vi.fn(function (this: { play: () => Promise<void>; pause: () => void }) {
      this.play = play;
      this.pause = vi.fn();
    });
    vi.stubGlobal("Audio", audioCtor);
    mockStartRecording.mockImplementation(async () => ({
      stop: vi.fn(() => Promise.resolve(new Blob(["x"]))),
      cancel: vi.fn(),
    }));
    await goToFreeSpeaking();
    await userEvent.click(await screen.findByRole("button", { name: "Aufnehmen" }));
    expect(screen.getByRole("button", { name: "Beispielantwort zeigen" })).toBeDisabled();
    await userEvent.click(await screen.findByRole("button", { name: "Stopp" }));
    await userEvent.click(await screen.findByRole("button", { name: "Meine Aufnahme" }));
    expect(audioCtor).toHaveBeenCalledWith("blob:take-1");

    await userEvent.click(screen.getByRole("button", { name: "Neu aufnehmen" }));
    await userEvent.click(await screen.findByRole("button", { name: "Stopp" }));
    await screen.findByRole("button", { name: "Meine Aufnahme" });
    expect(revokeUrl).toHaveBeenCalledWith("blob:take-1");
    vi.unstubAllGlobals();
  });

  it("Weiter leads to Abschluss without revealing anything", async () => {
    await goToFreeSpeaking();
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByText("Schritt 8 von 8 · Abschluss")).toBeInTheDocument();
  });
});

describe("Step 7 — Abschluss", () => {
  async function goToFinish(options?: { strict?: boolean; wrongOnFirst?: boolean }) {
    await goToRolePlay(options);
    for (let i = 0; i < turns.length; i += 1) await playTurn(i);
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
  }

  it("shows the summary with first-try counts (a revealed drill does not count)", async () => {
    await goToFinish({ wrongOnFirst: true });
    // Only the drills asked in this run count (ADR-013): the plan plus the role-play turns.
    const total = buildDrills(unit).length + unit.rolePlay.turns.length;
    expect(total).toBeLessThan(unitItems(unit).length);
    expect(screen.getByText("Schritt 8 von 8 · Abschluss")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Einheit geschafft" })).toHaveFocus();
    expect(screen.getByText(unit.goalDe)).toBeInTheDocument();
    expect(screen.getByText("Beim ersten Versuch richtig")).toBeInTheDocument();
    expect(screen.getByText(`${total - 1} von ${total}`)).toBeInTheDocument();
    // LOOP-001: the missed drill (not a review item) is planned for tomorrow too.
    expect(unit.reviewItemIds).not.toContain(unit.patterns[0].drills[0].id);
    expect(
      screen.getByText(
        `${unit.reviewItemIds.length + 1} Sätze und ${unit.vocabulary.length} Wörter kommen in 24 Stunden in deine Wiederholung, darunter ein Satz, der heute noch nicht saß.`,
      ),
    ).toBeInTheDocument();
    const schedule = loadReviewData().schedules[unit.patterns[0].drills[0].id];
    expect(schedule.nextReview - schedule.lastReviewed!).toBe(86_400_000);
  });

  it("persists once: schedules due tomorrow, unit marked completed, no attempts", async () => {
    const before = Date.now();
    await goToFinish({ strict: true });
    const review = loadReviewData();
    expect(Object.keys(review.schedules).sort()).toEqual(
      [...unit.reviewItemIds, ...unit.vocabulary.map((word) => word.id)].sort(),
    );
    expect(review.attempts).toEqual([]);
    for (const schedule of Object.values(review.schedules)) {
      expect(schedule.nextReview - schedule.lastReviewed!).toBe(86_400_000);
      expect(schedule.lastReviewed ?? 0).toBeGreaterThanOrEqual(before);
      expect(schedule.intervalDays).toBe(1);
    }
    expect(loadUnitProgress().completed[unit.id]).toBeDefined();
  });

  it("writes each storage key exactly once even under StrictMode", async () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    await goToFinish({ strict: true });
    const keys = setItem.mock.calls.map((c) => c[0]);
    expect(keys.filter((k) => k === "hablaflow:units:v1")).toHaveLength(1);
    expect(keys.filter((k) => k === "hablaflow:voc-001:v1")).toHaveLength(1);
  });

  it("counts only items without a prior schedule", async () => {
    const existing = unit.reviewItemIds[0];
    localStorage.setItem(
      "hablaflow:voc-001:v1",
      JSON.stringify({
        version: 1,
        attempts: [],
        schedules: {
          [existing]: {
            itemId: existing,
            correctCount: 3,
            incorrectCount: 0,
            lastReviewed: 1,
            nextReview: 2,
            intervalDays: 7,
          },
        },
      }),
    );
    await goToFinish();
    expect(
      screen.getByText(`${unit.reviewItemIds.length - 1} Sätze und ${unit.vocabulary.length} Wörter kommen in 24 Stunden in deine Wiederholung.`),
    ).toBeInTheDocument();
    expect(loadReviewData().schedules[existing].intervalDays).toBe(7);
  });

  it("shows an alert with retry on storage failure and succeeds on retry without losing the count", async () => {
    const original = Storage.prototype.setItem;
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    await goToFinish();
    expect(screen.getByRole("alert")).toHaveTextContent("Dein Fortschritt konnte nicht gespeichert werden.");
    expect(screen.queryByRole("link", { name: "Nächste Einheit" })).not.toBeInTheDocument();
    spy.mockImplementation(original);
    await userEvent.click(screen.getByRole("button", { name: "Erneut versuchen" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(
      screen.getByText(`${unit.reviewItemIds.length} Sätze und ${unit.vocabulary.length} Wörter kommen in 24 Stunden in deine Wiederholung.`),
    ).toBeInTheDocument();
    expect(loadUnitProgress().completed[unit.id]).toBeDefined();
  });

  it("does not overwrite unreadable review data and shows the failure alert", async () => {
    localStorage.setItem("hablaflow:voc-001:v1", "{not json");
    await goToFinish();
    expect(screen.getByRole("alert")).toHaveTextContent("Dein Fortschritt konnte nicht gespeichert werden.");
    expect(localStorage.getItem("hablaflow:voc-001:v1")).toBe("{not json");
    expect(localStorage.getItem("hablaflow:units:v1")).toBeNull();
  });

  it("links to the next unit and to Heute", async () => {
    await goToFinish();
    expect(screen.getByRole("link", { name: "Nächste Einheit" })).toHaveAttribute("href", "/units/u07");
    expect(screen.getByRole("link", { name: "← Heute" })).toHaveAttribute("href", "/");
  });

  it("offers Zur Übersicht on the last unit", async () => {
    const last = units[units.length - 1];
    render(<UnitSession unit={last} />);
    const sections = await screen.findAllByRole("region");
    for (const q of last.comprehension) {
      const section = sections.find((s) => within(s).queryByRole("heading", { name: q.questionDe }) != null)!;
      await userEvent.click(within(section).getAllByRole("button")[0]);
    }
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await userEvent.click(screen.getByRole("button", { name: "Abfrage überspringen" }));
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    for (const drill of buildDrills(last)) {
      await submit(drill.targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    for (const turn of last.rolePlay.turns) {
      await submit(turn.learner.targetEs);
      await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    }
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    await userEvent.click(screen.getByRole("button", { name: "Weiter" }));
    expect(screen.getByRole("link", { name: "Zur Übersicht" })).toHaveAttribute("href", "/units");
    expect(screen.queryByRole("link", { name: "Nächste Einheit" })).not.toBeInTheDocument();
  });
});

describe("reviewSentence (LOOP-001, VOC-009)", () => {
  it("names planned sentences and words, and how many sentences did not work today", () => {
    expect(reviewSentence({ scheduledCount: 0, missedCount: 0 })).toBe(
      "Alles aus dieser Einheit ist schon in deiner Wiederholung.",
    );
    expect(reviewSentence({ scheduledCount: 1, missedCount: 0 })).toBe(
      "1 Satz kommt in 24 Stunden in deine Wiederholung.",
    );
    expect(reviewSentence({ scheduledCount: 1, missedCount: 1 })).toBe(
      "1 Satz kommt in 24 Stunden in deine Wiederholung – der Satz saß heute noch nicht.",
    );
    expect(reviewSentence({ scheduledCount: 7, missedCount: 0 })).toBe(
      "7 Sätze kommen in 24 Stunden in deine Wiederholung.",
    );
    expect(reviewSentence({ scheduledCount: 9, missedCount: 3 })).toBe(
      "9 Sätze kommen in 24 Stunden in deine Wiederholung, darunter 3 Sätze, die heute noch nicht saßen.",
    );
    expect(reviewSentence({ scheduledCount: 2, missedCount: 2 })).toBe(
      "2 Sätze kommen in 24 Stunden in deine Wiederholung – alle Sätze saßen heute noch nicht.",
    );
    expect(reviewSentence({ scheduledCount: 17, wordCount: 10, missedCount: 1 })).toBe(
      "7 Sätze und 10 Wörter kommen in 24 Stunden in deine Wiederholung, darunter ein Satz, der heute noch nicht saß.",
    );
    expect(reviewSentence({ scheduledCount: 1, wordCount: 1, missedCount: 0 })).toBe(
      "1 Wort kommt in 24 Stunden in deine Wiederholung.",
    );
  });
});

