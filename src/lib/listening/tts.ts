/**
 * TTS utility for Spanish audio playback via the Web Speech API.
 *
 * Voice selection policy (binding per VOC-007 Decision G):
 * 1. Prefer es-ES voice
 * 2. Fall back to any es-* voice
 * 3. Among matches, prefer network voices (localService === false)
 * 4. Returns null when no Spanish voice is available
 *
 * TTS failure behavior:
 * - speakSpanish rejects (never silently fails) on playback error
 * - No text fallback is ever provided here
 */

export interface TtsAvailability {
  available: boolean;
  hasSpanishVoice: boolean;
}

/**
 * Select the best available Spanish voice.
 *
 * Priority:
 * 1. es-ES network voice
 * 2. es-ES local voice
 * 3. other es-* network voice
 * 4. other es-* local voice
 * 5. null if none found
 */
export function getSpanishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) {
    return null;
  }

  const esES = voices.filter((v) => v.lang === "es-ES");
  const esOther = voices.filter(
    (v) => v.lang !== "es-ES" && v.lang.startsWith("es"),
  );

  // Prefer network voices (localService === false) within each group
  const esESNetwork = esES.filter((v) => !v.localService);
  const esESLocal = esES.filter((v) => v.localService);
  const esOtherNetwork = esOther.filter((v) => !v.localService);
  const esOtherLocal = esOther.filter((v) => v.localService);

  return (
    esESNetwork[0] ??
    esESLocal[0] ??
    esOtherNetwork[0] ??
    esOtherLocal[0] ??
    null
  );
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
    utterance.lang = "es-ES";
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
