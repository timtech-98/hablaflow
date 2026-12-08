"use client";

import { useEffect, useRef, useState } from "react";
import { speakSpanish } from "@/lib/listening/tts";
import type { LearningUnit } from "@/lib/units/types";
import { OUTLINE_BUTTON, PRIMARY_BUTTON, SMALL_BUTTON, PlayIcon, StopIcon } from "./ui";
import { useRecorder } from "./useRecorder";
import { useTtsAvailable } from "./useTtsAvailable";

interface FreeSpeakStepProps {
  unit: LearningUnit;
  onNext: () => void;
}

const TAKE = 0;

/**
 * Step „Frei sprechen“ (SPK-003): an open speaking task with the unit's
 * frames as help, an optional local recording, then the model answer and a
 * self-check. Nothing is evaluated or stored.
 */
export default function FreeSpeakStep({ unit, onNext }: FreeSpeakStepProps) {
  const task = unit.freeSpeaking;
  const frames = unit.patterns.map((pattern) => pattern.frame);
  const ttsOk = useTtsAvailable();
  const [revealed, setRevealed] = useState(false);
  const [showGerman, setShowGerman] = useState(false);
  const [used, setUsed] = useState<Record<number, boolean>>({});
  const [speakError, setSpeakError] = useState(false);
  const modelHeading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(true);
  const speakRun = useRef(0);
  const recorder = useRecorder(() => {
    speakRun.current += 1;
  });
  const state = recorder.active?.state ?? "idle";
  const hasTake = recorder.recordings[TAKE] != null;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      speakRun.current += 1;
    };
  }, []);

  useEffect(() => {
    if (revealed) modelHeading.current?.focus();
  }, [revealed]);

  function listen() {
    setSpeakError(false);
    recorder.stopPlayback();
    const id = ++speakRun.current;
    speakSpanish(task.modelEs).catch((error: unknown) => {
      if (speakRun.current !== id || !mounted.current) return;
      if (/interrupted|canceled/i.test(String((error as Error)?.message ?? error))) return;
      setSpeakError(true);
    });
  }

  const usedCount = Object.values(used).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
        Frei sprechen
      </h2>

      <section aria-labelledby="free-task" className="border-t-2 border-ink pt-5">
        <p id="free-task" className="text-xl leading-snug font-bold text-ink">
          {task.promptDe}
        </p>
        <p className="mt-3 text-base leading-relaxed text-stone-800">
          Sprich etwa eine Minute, ohne abzulesen. Fehler sind erlaubt – es zählt, dass du
          eigene Sätze baust.
        </p>
        <div className="mt-4">
          <p className="text-sm font-medium text-stone-600">Bausteine aus dieser Einheit</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {frames.map((frame) => (
              <li
                key={frame}
                lang="es"
                className="border-2 border-ink px-3 py-1 text-sm font-semibold break-words text-ink"
              >
                {frame}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Deine Aufnahme" className="border-t-2 border-ink pt-5">
        {recorder.canRecord === false && (
          <p className="bg-stone-100 px-4 py-3 text-sm text-stone-800">
            Sprich laut – Aufnehmen ist hier nicht verfügbar.
          </p>
        )}
        {recorder.canRecord === true && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => (state === "recording" ? recorder.end(TAKE) : recorder.begin(TAKE))}
              disabled={state === "starting"}
              aria-describedby="free-task"
              className={`${OUTLINE_BUTTON} ${state === "recording" ? "border-fucsia bg-fucsia text-white hover:bg-fucsia" : ""}`}
            >
              {state === "recording" ? <StopIcon /> : null}
              {state === "recording" ? "Stopp" : hasTake ? "Neu aufnehmen" : "Aufnehmen"}
            </button>
            {hasTake && state === "idle" && (
              <button type="button" onClick={() => recorder.play(TAKE)} className={OUTLINE_BUTTON}>
                <PlayIcon />
                Meine Aufnahme
              </button>
            )}
          </div>
        )}
        <p aria-live="polite" className="text-sm text-stone-700">
          {state === "recording" ? "Aufnahme läuft …" : ""}
        </p>

        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            disabled={state !== "idle"}
            className={`mt-3 ${OUTLINE_BUTTON}`}
          >
            Beispielantwort zeigen
          </button>
        )}
      </section>

      {revealed && (
        <section aria-labelledby="free-model" className="border-t-2 border-ink pt-5">
          <h3
            id="free-model"
            ref={modelHeading}
            tabIndex={-1}
            className="text-base font-bold text-ink focus:outline-none"
          >
            Beispielantwort
          </h3>
          <div className="mt-3 bg-ground p-4">
            <p lang="es" className="text-lg leading-relaxed break-words text-stone-900">
              {task.modelEs}
            </p>
            {showGerman && (
              <p className="mt-3 text-base leading-relaxed text-stone-700">{task.modelDe}</p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {ttsOk === true && (
              <button type="button" onClick={listen} className={OUTLINE_BUTTON}>
                <PlayIcon />
                Anhören
              </button>
            )}
            <button
              type="button"
              aria-expanded={showGerman}
              onClick={() => setShowGerman((value) => !value)}
              className={SMALL_BUTTON}
            >
              {showGerman ? "Übersetzung ausblenden" : "Übersetzung zeigen"}
            </button>
          </div>

          <fieldset className="mt-6">
            <legend className="text-base font-bold text-ink">
              Vergleiche: Welche Bausteine hast du benutzt?
            </legend>
            <ul className="mt-2">
              {frames.map((frame, index) => (
                <li key={frame}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-base text-stone-900">
                    <input
                      type="checkbox"
                      checked={used[index] === true}
                      onChange={(event) =>
                        setUsed((all) => ({ ...all, [index]: event.target.checked }))
                      }
                      className="h-5 w-5 shrink-0 accent-ink"
                    />
                    <span lang="es" className="break-words">
                      {frame}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <p aria-live="polite" className="mt-2 text-sm text-stone-700">
              {usedCount > 0 ? `${usedCount} von ${frames.length} Bausteinen benutzt.` : ""}
            </p>
          </fieldset>

          <p className="mt-4 text-base leading-relaxed text-stone-800">
            Jetzt erzähl es noch einmal – diesmal etwas flüssiger. Nimm gern Teile aus der
            Beispielantwort mit.
          </p>
        </section>
      )}

      {(speakError || recorder.playError) && (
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
