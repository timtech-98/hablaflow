"use client";

import { useEffect, useRef, useState } from "react";
import { speakSpanish } from "@/lib/listening/tts";
import type { LearningUnit } from "@/lib/units/types";
import { OUTLINE_BUTTON, PRIMARY_BUTTON, PlayIcon, StopIcon } from "./ui";
import { useRecorder } from "./useRecorder";
import { useTtsAvailable } from "./useTtsAvailable";

interface ShadowStepProps {
  unit: LearningUnit;
  onNext: () => void;
}

export default function ShadowStep({ unit, onNext }: ShadowStepProps) {
  const lines = unit.rolePlay.turns.map((turn) => turn.learner.targetEs);
  const ttsOk = useTtsAvailable();
  const [speakError, setSpeakError] = useState(false);
  const mounted = useRef(true);
  const speakRun = useRef(0);
  const recorder = useRecorder(() => {
    speakRun.current += 1;
  });
  const { canRecord, recordings } = recorder;
  const audioError = speakError || recorder.playError;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      speakRun.current += 1;
    };
  }, []);

  function listen(text: string) {
    setSpeakError(false);
    recorder.stopPlayback();
    const id = ++speakRun.current;
    speakSpanish(text).catch((error: unknown) => {
      if (speakRun.current !== id || !mounted.current) return;
      if (/interrupted|canceled/i.test(String((error as Error)?.message ?? error))) return;
      setSpeakError(true);
    });
  }

  const active = recorder.active === null ? null : { index: recorder.active.key, state: recorder.active.state };
  const beginRecording = recorder.begin;
  const endRecording = recorder.end;
  const playRecording = recorder.play;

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
          const state = active?.index === index ? active.state : ("idle" as const);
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
