"use client";

import { useEffect, useRef, useState } from "react";
import { speakSpanish } from "@/lib/listening/tts";
import {
  isRecordingSupported,
  startRecording,
  type RecordingSession,
} from "@/lib/units/recording";
import type { LearningUnit } from "@/lib/units/types";
import { OUTLINE_BUTTON, PRIMARY_BUTTON, PlayIcon, StopIcon } from "./ui";
import { useTtsAvailable } from "./useTtsAvailable";

interface ShadowStepProps {
  unit: LearningUnit;
  onNext: () => void;
}

type RowState = "idle" | "starting" | "recording";

export default function ShadowStep({ unit, onNext }: ShadowStepProps) {
  const lines = unit.rolePlay.turns.map((turn) => turn.learner.targetEs);
  const ttsOk = useTtsAvailable();
  const [canRecord, setCanRecord] = useState<boolean | null>(null);
  const [active, setActive] = useState<{ index: number; state: RowState } | null>(null);
  const [recordings, setRecordings] = useState<Record<number, string>>({});
  const [audioError, setAudioError] = useState(false);

  const session = useRef<RecordingSession | null>(null);
  const urls = useRef<Record<number, string>>({});
  const player = useRef<HTMLAudioElement | null>(null);
  const mounted = useRef(true);
  const attempt = useRef(0);
  const speakRun = useRef(0);

  useEffect(() => {
    mounted.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser APIs are only readable after mount
    setCanRecord(isRecordingSupported());
    return () => {
      mounted.current = false;
      attempt.current += 1;
      speakRun.current += 1;
      session.current?.cancel();
      session.current = null;
      player.current?.pause();
      player.current = null;
      Object.values(urls.current).forEach((url) => URL.revokeObjectURL(url));
      urls.current = {};
    };
  }, []);

  function listen(text: string) {
    setAudioError(false);
    const id = ++speakRun.current;
    speakSpanish(text).catch((error: unknown) => {
      if (speakRun.current !== id || !mounted.current) return;
      if (/interrupted|canceled/i.test(String((error as Error)?.message ?? error))) return;
      setAudioError(true);
    });
  }

  async function beginRecording(index: number) {
    speakRun.current += 1;
    window.speechSynthesis?.cancel?.();
    player.current?.pause();
    const id = ++attempt.current;
    setActive({ index, state: "starting" });
    try {
      const started = await startRecording();
      if (!mounted.current || attempt.current !== id) {
        started.cancel();
        return;
      }
      session.current = started;
      setActive({ index, state: "recording" });
    } catch {
      if (!mounted.current || attempt.current !== id) return;
      setActive(null);
      setCanRecord(false);
    }
  }

  async function endRecording(index: number) {
    const current = session.current;
    if (!current) return;
    session.current = null;
    try {
      const blob = await current.stop();
      if (!mounted.current) return;
      const previous = urls.current[index];
      if (previous) URL.revokeObjectURL(previous);
      const url = URL.createObjectURL(blob);
      urls.current[index] = url;
      setRecordings((all) => ({ ...all, [index]: url }));
    } catch {
      if (!mounted.current) return;
      setCanRecord(false);
    } finally {
      if (mounted.current) setActive(null);
    }
  }

  function playRecording(index: number) {
    const url = urls.current[index];
    if (!url) return;
    window.speechSynthesis?.cancel?.();
    player.current?.pause();
    const audio = new Audio(url);
    player.current = audio;
    audio.play()?.catch?.(() => setAudioError(true));
  }

  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
        Flüssig sprechen
      </h2>

      <section className="border-t-2 border-ink pt-5">
        <p className="text-base leading-relaxed text-stone-800">
          Hör dir jede deiner Zeilen an und sprich sie sofort laut nach – zweimal. Achte auf
          Rhythmus und Melodie, nicht auf Perfektion.
        </p>
        {canRecord === false && (
          <p className="mt-3 bg-stone-100 px-4 py-3 text-sm text-stone-800">
            Sprich laut nach – Aufnehmen ist hier nicht verfügbar.
          </p>
        )}
      </section>

      <ol className="space-y-3">
        {lines.map((line, index) => {
          const state = active?.index === index ? active.state : "idle";
          const otherBusy = active !== null && active.index !== index;
          return (
            <li key={index} className="border-t-2 border-ink pt-5">
              <p
                id={`shadow-line-${index}`}
                lang="es"
                className="text-lg leading-relaxed break-words text-stone-900"
              >
                {line}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ttsOk === true && (
                  <button
                    type="button"
                    onClick={() => listen(line)}
                    disabled={active !== null}
                    aria-describedby={`shadow-line-${index}`}
                    className={OUTLINE_BUTTON}
                  >
                    <PlayIcon />
                    Anhören
                  </button>
                )}
                {canRecord === true && (
                  <button
                    type="button"
                    onClick={() =>
                      state === "recording" ? endRecording(index) : beginRecording(index)
                    }
                    disabled={state === "starting" || otherBusy}
                    aria-describedby={`shadow-line-${index}`}
                    className={`${OUTLINE_BUTTON} ${state === "recording" ? "border-fucsia bg-fucsia text-white hover:bg-fucsia" : ""}`}
                  >
                    {state === "recording" ? <StopIcon /> : null}
                    {state === "recording" ? "Stopp" : "Aufnehmen"}
                  </button>
                )}
                {recordings[index] && state === "idle" && (
                  <button
                    type="button"
                    onClick={() => playRecording(index)}
                    aria-describedby={`shadow-line-${index}`}
                    className={OUTLINE_BUTTON}
                  >
                    <PlayIcon />
                    Meine Aufnahme
                  </button>
                )}
              </div>
              <p aria-live="polite" className="text-sm text-stone-700">
                {state === "recording" ? "Aufnahme läuft …" : ""}
              </p>
            </li>
          );
        })}
      </ol>
      {audioError && (
        <p role="alert" className="text-sm text-stone-700">
          Audio konnte nicht abgespielt werden.
        </p>
      )}

      <button type="button" onClick={onNext} className={PRIMARY_BUTTON}>
        Weiter
      </button>
    </div>
  );
}
