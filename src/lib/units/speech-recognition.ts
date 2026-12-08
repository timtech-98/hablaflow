/**
 * Thin browser wrapper around the Web Speech recognition API (ADR-007 §3).
 *
 * Kept separate from components so tests can fake `window.SpeechRecognition`
 * and so no component touches the vendor-prefixed API directly.
 * Recognition only starts on an explicit call; nothing is stored here.
 */

export type SpeechInputErrorKind = "no-speech" | "not-allowed" | "other";

export class SpeechInputError extends Error {
  readonly kind: SpeechInputErrorKind;
  constructor(kind: SpeechInputErrorKind) {
    super(`Speech input error: ${kind}`);
    this.name = "SpeechInputError";
    this.kind = kind;
  }
}

interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionResult {
  length: number;
  [index: number]: RecognitionAlternative;
}
interface RecognitionEvent {
  results: { length: number; [index: number]: RecognitionResult };
}
interface RecognitionErrorEvent {
  error: string;
}
interface RecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous?: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionConstructor = new () => RecognitionInstance;

function getConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getConstructor() !== null;
}

export interface SpeechSession {
  /** Resolves with the recognition alternatives (best first); rejects with SpeechInputError. */
  result: Promise<string[]>;
  /** Ask the recognizer to finish; the result still settles. */
  stop(): void;
  /** Cancel silently (e.g. on unmount); the result promise never settles. */
  abort(): void;
}

/**
 * Start one recognition (Spain Spanish model es-ES per ADR-010 — Latin
 * American forms are still accepted through variants;
 * final results only, up to 3 alternatives).
 */
export function startRecognition(): SpeechSession {
  const Ctor = getConstructor();
  if (Ctor === null) {
    return {
      result: Promise.reject(new SpeechInputError("other")),
      stop: () => {},
      abort: () => {},
    };
  }
  const recognition = new Ctor();
  recognition.lang = "es-ES";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;

  const result = new Promise<string[]>((resolve, reject) => {
    let settled = false;
    const settle = (fn: () => void) => {
      if (settled) return;
      settled = true;
      fn();
    };
    recognition.onresult = (event) => {
      const first = event.results[0];
      const alternatives: string[] = [];
      if (first) {
        for (let i = 0; i < first.length; i += 1) {
          const transcript = first[i]?.transcript?.trim();
          if (transcript) alternatives.push(transcript);
        }
      }
      settle(() =>
        alternatives.length > 0
          ? resolve(alternatives)
          : reject(new SpeechInputError("no-speech")),
      );
    };
    recognition.onerror = (event) => {
      const kind: SpeechInputErrorKind =
        event.error === "no-speech"
          ? "no-speech"
          : event.error === "not-allowed" || event.error === "service-not-allowed"
            ? "not-allowed"
            : "other";
      settle(() => reject(new SpeechInputError(kind)));
    };
    recognition.onend = () => {
      settle(() => reject(new SpeechInputError("no-speech")));
    };
  });

  try {
    recognition.start();
  } catch {
    return {
      result: Promise.reject(new SpeechInputError("other")),
      stop: () => {},
      abort: () => {},
    };
  }

  return {
    result,
    stop: () => {
      try {
        recognition.stop();
      } catch {
        /* already stopped */
      }
    },
    abort: () => {
      recognition.onresult = null;
      recognition.onend = null;
      recognition.onerror = null;
      try {
        recognition.abort();
      } catch {
        /* already stopped */
      }
    },
  };
}
