/**
 * TTS utility for Spanish audio playback via the Web Speech API.
 *
 * Voice selection policy (VAR-002 / ADR-010, replaces ADR-009):
 * 1. Prefer a Spain voice (es-ES) — the app's model variety
 * 2. Then Latin American voices: es-419, es-MX, es-US
 * 3. Then any other es-* voice
 * 4. Within each group prefer network voices (localService === false)
 * 5. Returns null when no Spanish voice is available
 *
 * TTS failure behavior:
 * - speakSpanish rejects (never silently fails) on playback error
 * - No text fallback is ever provided here
 */

export interface TtsAvailability {
  available: boolean;
  hasSpanishVoice: boolean;
}

/** Language tags in order of preference; "es-*" = any other Spanish voice. */
const VOICE_PREFERENCE = ["es-ES", "es-419", "es-MX", "es-US", "es-*"] as const;

/** Normalise "es_MX" (Android) to "es-MX". */
function langOf(voice: SpeechSynthesisVoice): string {
  return voice.lang.replace("_", "-");
}

function groupOf(voice: SpeechSynthesisVoice): number {
  const lang = langOf(voice);
  if (!lang.toLowerCase().startsWith("es")) return -1;
  const exact = VOICE_PREFERENCE.indexOf(lang as (typeof VOICE_PREFERENCE)[number]);
  return exact >= 0 ? exact : VOICE_PREFERENCE.indexOf("es-*");
}

/** Select the best available Spanish voice (see policy above). */
export function getSpanishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return null;
  }

  const ranked = window.speechSynthesis
    .getVoices()
    .map((voice, index) => ({ voice, index, group: groupOf(voice) }))
    .filter((entry) => entry.group >= 0)
    .sort(
      (a, b) =>
        a.group - b.group ||
        Number(a.voice.localService) - Number(b.voice.localService) ||
        a.index - b.index,
    );

  return ranked[0]?.voice ?? null;
}

/**
 * Check whether TTS is available and a Spanish voice can be found.
 *
 * Note: voices may be empty on first call (browser async population).
 * The caller should listen for the voiceschanged event and re-check.
 */
export function checkTtsAvailability(): TtsAvailability {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return { available: false, hasSpanishVoice: false };
  }
  const voice = getSpanishVoice();
  return { available: true, hasSpanishVoice: voice !== null };
}

/**
 * Speak the given Spanish text via SpeechSynthesis.
 *
 * Resolves when playback ends. Rejects on error or if no Spanish voice
 * is available (caller must treat this as item-level audio failure).
 *
 * Cancels any currently playing utterance before starting.
 */
export function speakSpanish(text: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      reject(new Error("SpeechSynthesis not available"));
      return;
    }

    const voice = getSpanishVoice();
    if (voice === null) {
      reject(new Error("No Spanish voice available"));
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langOf(voice);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.voice = voice;

    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      reject(new Error(`SpeechSynthesis error: ${event.error}`));
    };

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Resolve whether a Spanish voice is available, waiting up to `timeoutMs`
 * for the browser's asynchronous voice list (Chrome fills it late).
 */
export function waitForSpanishVoice(timeoutMs = 1000): Promise<boolean> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve(false);
  }
  if (getSpanishVoice() !== null) return Promise.resolve(true);
  const synth = window.speechSynthesis;
  return new Promise<boolean>((resolve) => {
    const finish = () => {
      synth.removeEventListener("voiceschanged", onChange);
      clearTimeout(timer);
      resolve(getSpanishVoice() !== null);
    };
    const onChange = () => {
      if (getSpanishVoice() !== null) finish();
    };
    const timer = setTimeout(finish, timeoutMs);
    synth.addEventListener("voiceschanged", onChange);
  });
}
