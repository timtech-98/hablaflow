import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  getSpanishVoice,
  checkTtsAvailability,
  speakSpanish,
} from "../tts";

function makeVoice(
  lang: string,
  localService: boolean,
  name = "",
): SpeechSynthesisVoice {
  return { lang, localService, name, voiceURI: name, default: false } as SpeechSynthesisVoice;
}

describe("getSpanishVoice", () => {
  let getVoicesMock: ReturnType<typeof vi.fn>;
  let originalSpeechSynthesis: SpeechSynthesis | undefined;

  beforeEach(() => {
    getVoicesMock = vi.fn();
    originalSpeechSynthesis = (globalThis as Record<string, unknown>).speechSynthesis as SpeechSynthesis | undefined;
    (globalThis as Record<string, unknown>).speechSynthesis = {
      getVoices: getVoicesMock,
      cancel: vi.fn(),
      speak: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
      pending: false,
      speaking: false,
      paused: false,
      onvoiceschanged: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    } as unknown as SpeechSynthesis;
  });

  afterEach(() => {
    if (originalSpeechSynthesis === undefined) {
      delete (globalThis as Record<string, unknown>).speechSynthesis;
    } else {
      (globalThis as Record<string, unknown>).speechSynthesis = originalSpeechSynthesis;
    }
  });

  it("returns es-ES voice when it is the only Spanish voice", () => {
    const voice = makeVoice("es-ES", true, "Spanish Spain");
    getVoicesMock.mockReturnValue([voice]);
    expect(getSpanishVoice()).toBe(voice);
  });

  it("returns es-MX voice when available", () => {
    const voice = makeVoice("es-MX", true, "Spanish Mexico");
    getVoicesMock.mockReturnValue([voice]);
    expect(getSpanishVoice()).toBe(voice);
  });

  it("prefers network voice over local within the same variety", () => {
    const local = makeVoice("es-MX", true, "Local Mexico");
    const network = makeVoice("es-MX", false, "Network Mexico");
    getVoicesMock.mockReturnValue([local, network]);
    expect(getSpanishVoice()).toBe(network);
  });

  it("prefers a Spain voice over Latin American voices (VAR-002)", () => {
    const mx = makeVoice("es-MX", false, "Network Mexico");
    const es = makeVoice("es-ES", true, "Local Spain");
    getVoicesMock.mockReturnValue([mx, es]);
    // es-ES local beats es-MX network: the language group wins first
    expect(getSpanishVoice()).toBe(es);
  });

  it("orders es-ES > es-419 > es-MX > es-US > other es-*", () => {
    const voices = [
      makeVoice("es-ES", false, "Spain"),
      makeVoice("es-CO", false, "Colombia"),
      makeVoice("es-US", false, "US"),
      makeVoice("es_MX", false, "Mexico (Android tag)"),
      makeVoice("es-419", false, "Latin America"),
    ];
    const order: string[] = [];
    let remaining = [...voices];
    while (remaining.length > 0) {
      getVoicesMock.mockReturnValue(remaining);
      const best = getSpanishVoice()!;
      order.push(best.lang);
      remaining = remaining.filter((voice) => voice !== best);
    }
    expect(order).toEqual(["es-ES", "es-419", "es_MX", "es-US", "es-CO"]);
  });

  it("returns null when no Spanish voice available", () => {
    getVoicesMock.mockReturnValue([
      makeVoice("en-US", false, "English"),
      makeVoice("de-DE", true, "German"),
    ]);
    expect(getSpanishVoice()).toBeNull();
  });

  it("returns null when voices list is empty", () => {
    getVoicesMock.mockReturnValue([]);
    expect(getSpanishVoice()).toBeNull();
  });
});

describe("checkTtsAvailability", () => {
  let getVoicesMock: ReturnType<typeof vi.fn>;
  let originalSpeechSynthesis: SpeechSynthesis | undefined;

  beforeEach(() => {
    getVoicesMock = vi.fn();
    originalSpeechSynthesis = (globalThis as Record<string, unknown>).speechSynthesis as SpeechSynthesis | undefined;
    (globalThis as Record<string, unknown>).speechSynthesis = {
      getVoices: getVoicesMock,
      cancel: vi.fn(),
      speak: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
      pending: false,
      speaking: false,
      paused: false,
      onvoiceschanged: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    } as unknown as SpeechSynthesis;
  });

  afterEach(() => {
    if (originalSpeechSynthesis === undefined) {
      delete (globalThis as Record<string, unknown>).speechSynthesis;
    } else {
      (globalThis as Record<string, unknown>).speechSynthesis = originalSpeechSynthesis;
    }
  });

  it("returns available:true, hasSpanishVoice:true when es-ES voice present", () => {
    getVoicesMock.mockReturnValue([makeVoice("es-ES", false, "Spanish")]);
    expect(checkTtsAvailability()).toEqual({
      available: true,
      hasSpanishVoice: true,
    });
  });

  it("returns available:true, hasSpanishVoice:false when no Spanish voice", () => {
    getVoicesMock.mockReturnValue([makeVoice("en-US", false, "English")]);
    expect(checkTtsAvailability()).toEqual({
      available: true,
      hasSpanishVoice: false,
    });
  });

  it("returns available:true, hasSpanishVoice:false when voices list is empty", () => {
    getVoicesMock.mockReturnValue([]);
    expect(checkTtsAvailability()).toEqual({
      available: true,
      hasSpanishVoice: false,
    });
  });
});

// Minimal mock class that acts like SpeechSynthesisUtterance
class MockSpeechSynthesisUtterance {
  text: string;
  lang = "";
  rate = 1;
  pitch = 1;
  voice: SpeechSynthesisVoice | null = null;
  onend: ((event: SpeechSynthesisEvent) => void) | null = null;
  onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

describe("speakSpanish", () => {
  let speakMock: ReturnType<typeof vi.fn>;
  let cancelMock: ReturnType<typeof vi.fn>;
  let getVoicesMock: ReturnType<typeof vi.fn>;
  let originalSpeechSynthesis: SpeechSynthesis | undefined;
  let originalSpeechSynthesisUtterance: unknown;

  beforeEach(() => {
    speakMock = vi.fn();
    cancelMock = vi.fn();
    getVoicesMock = vi.fn();
    originalSpeechSynthesis = (globalThis as Record<string, unknown>).speechSynthesis as SpeechSynthesis | undefined;
    originalSpeechSynthesisUtterance = (globalThis as Record<string, unknown>).SpeechSynthesisUtterance;

    (globalThis as Record<string, unknown>).speechSynthesis = {
      getVoices: getVoicesMock,
      cancel: cancelMock,
      speak: speakMock,
      pause: vi.fn(),
      resume: vi.fn(),
      pending: false,
      speaking: false,
      paused: false,
      onvoiceschanged: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    } as unknown as SpeechSynthesis;

    // Replace with the mock class (constructable)
    (globalThis as Record<string, unknown>).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
  });

  afterEach(() => {
    if (originalSpeechSynthesis === undefined) {
      delete (globalThis as Record<string, unknown>).speechSynthesis;
    } else {
      (globalThis as Record<string, unknown>).speechSynthesis = originalSpeechSynthesis;
    }
    (globalThis as Record<string, unknown>).SpeechSynthesisUtterance = originalSpeechSynthesisUtterance;
  });

  it("calls speechSynthesis.speak with the voice's lang, rate, pitch", () => {
    const voice = makeVoice("es-MX", false, "Network Mexico");
    getVoicesMock.mockReturnValue([voice]);

    let capturedUtterance: MockSpeechSynthesisUtterance | null = null;
    speakMock.mockImplementation((utt: MockSpeechSynthesisUtterance) => {
      capturedUtterance = utt;
      // Trigger onend synchronously
      utt.onend?.(new Event("end") as SpeechSynthesisEvent);
    });

    speakSpanish("Hola");

    expect(cancelMock).toHaveBeenCalled();
    expect(speakMock).toHaveBeenCalledOnce();
    expect(capturedUtterance).not.toBeNull();
    expect(capturedUtterance!.lang).toBe("es-MX");
    expect(capturedUtterance!.rate).toBe(0.9);
    expect(capturedUtterance!.pitch).toBe(1.0);
    expect(capturedUtterance!.voice).toBe(voice);
  });

  it("resolves when playback ends", async () => {
    const voice = makeVoice("es-ES", false, "Network Spain");
    getVoicesMock.mockReturnValue([voice]);

    speakMock.mockImplementation((utt: MockSpeechSynthesisUtterance) => {
      utt.onend?.(new Event("end") as SpeechSynthesisEvent);
    });

    await expect(speakSpanish("¿Cuánto cuesta?")).resolves.toBeUndefined();
  });

  it("rejects on utterance error event", async () => {
    const voice = makeVoice("es-ES", false, "Network Spain");
    getVoicesMock.mockReturnValue([voice]);

    speakMock.mockImplementation((utt: MockSpeechSynthesisUtterance) => {
      const errorEvent = Object.assign(new Event("error"), { error: "synthesis-failed" });
      utt.onerror?.(errorEvent as SpeechSynthesisErrorEvent);
    });

    await expect(speakSpanish("¿Cuánto cuesta?")).rejects.toThrow(
      "SpeechSynthesis error",
    );
  });

  it("rejects when no Spanish voice is available", async () => {
    getVoicesMock.mockReturnValue([makeVoice("en-US", false, "English")]);

    await expect(speakSpanish("Hola")).rejects.toThrow(
      "No Spanish voice available",
    );
  });
});
