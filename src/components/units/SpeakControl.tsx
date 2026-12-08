"use client";

import { useEffect, useRef, useState } from "react";
import {
  SpeechInputError,
  isSpeechRecognitionSupported,
  startRecognition,
  type SpeechSession,
} from "@/lib/units/speech-recognition";
import { MicIcon, OUTLINE_BUTTON } from "./ui";

export const SPEECH_PRIVACY_NOTE =
  "Die Spracherkennung läuft über deinen Browser (in Chrome und Edge über die Server des Browser-Herstellers). HablaFlow speichert keine Aufnahmen.";

const ERROR_MESSAGE = {
  "no-speech": "Nichts verstanden. Versuch es noch einmal oder tippe.",
  "not-allowed": "Kein Mikrofonzugriff. Du kannst die Antwort tippen.",
  other: "Spracherkennung nicht verfügbar. Du kannst die Antwort tippen.",
} as const;

interface SpeakControlProps {
  /** Called with the recognition alternatives, best first. */
  onResult: (alternatives: string[]) => void;
  /** True until the privacy note was shown once in this page session. */
  showPrivacyNote: boolean;
  onPrivacyNoteShown: () => void;
  disabled?: boolean;
  /** Increment to abort an active recognition session (e.g. after a typed submit). */
  abortSignal?: number;
}

/**
 * SPK-001 speak control. Renders nothing when the browser has no speech
 * recognition, so typing stays the only (fully working) input.
 */
export default function SpeakControl({
  onResult,
  showPrivacyNote,
  onPrivacyNoteShown,
  disabled = false,
  abortSignal = 0,
}: SpeakControlProps) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [noteVisible] = useState(showPrivacyNote);
  const sessionRef = useRef<SpeechSession | null>(null);
  const mounted = useRef(true);
  const onResultRef = useRef(onResult);

  useEffect(() => {
    onResultRef.current = onResult;
  });

  useEffect(() => {
    mounted.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser API is only readable after mount
    setSupported(isSpeechRecognitionSupported());
    return () => {
      mounted.current = false;
      sessionRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (abortSignal === 0) return;
    sessionRef.current?.abort();
    sessionRef.current = null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reacts to an external abort request
    setListening(false);
  }, [abortSignal]);

  // The note is shown once per page session: tell the parent as soon as it is visible.
  useEffect(() => {
    if (supported && noteVisible) onPrivacyNoteShown();
  }, [supported, noteVisible, onPrivacyNoteShown]);

  if (!supported) return null;

  function handleClick() {
    if (listening) {
      sessionRef.current?.stop();
      return;
    }
    setMessage("");
    setListening(true);
    window.speechSynthesis?.cancel?.();
    const session = startRecognition();
    sessionRef.current = session;
    session.result.then(
      (alternatives) => {
        if (!mounted.current || sessionRef.current !== session) return;
        sessionRef.current = null;
        setListening(false);
        onResultRef.current(alternatives);
      },
      (error: unknown) => {
        if (!mounted.current || sessionRef.current !== session) return;
        sessionRef.current = null;
        setListening(false);
        const kind = error instanceof SpeechInputError ? error.kind : "other";
        setMessage(ERROR_MESSAGE[kind]);
      },
    );
  }

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={listening}
        disabled={disabled}
        className={`${OUTLINE_BUTTON} ${listening ? "border-fucsia bg-fucsia text-white hover:bg-fucsia" : ""}`}
      >
        <MicIcon />
        Sprechen
      </button>
      <p
        aria-live="polite"
        className={`text-sm text-stone-700 ${listening || message ? "mt-2" : ""}`}
      >
        {listening ? "Ich höre zu …" : message}
      </p>
      {noteVisible && (
        <p className="mt-2 text-xs leading-relaxed text-stone-600">
          {SPEECH_PRIVACY_NOTE}
        </p>
      )}
    </div>
  );
}
