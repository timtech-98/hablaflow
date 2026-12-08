"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { checkTtsAvailability, speakSpanish } from "@/lib/listening/tts";
import type { LearningUnit } from "@/lib/units/types";
import {
  OUTLINE_BUTTON,
  PRIMARY_BUTTON,
  PlayIcon,
  SMALL_BUTTON,
  StatusIcon,
  StopIcon,
} from "./ui";

interface UnderstandStepProps {
  unit: LearningUnit;
  onNext: () => void;
}

export default function UnderstandStep({ unit, onNext }: UnderstandStepProps) {
  const [ttsOk, setTtsOk] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [translations, setTranslations] = useState<ReadonlySet<number>>(new Set());
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => unit.comprehension.map(() => null),
  );
  const runId = useRef(0);

  const refreshTts = useCallback(() => {
    const { available, hasSpanishVoice } = checkTtsAvailability();
    setTtsOk(available && hasSpanishVoice);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- speech voices are only readable after mount
    refreshTts();
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    synth?.addEventListener?.("voiceschanged", refreshTts);
    return () => {
      synth?.removeEventListener?.("voiceschanged", refreshTts);
      runId.current += 1;
      synth?.cancel?.();
    };
  }, [refreshTts]);

  function stopAudio() {
    runId.current += 1;
    window.speechSynthesis?.cancel?.();
    setPlaying(false);
  }

  async function playAll() {
    if (playing) {
      stopAudio();
      return;
    }
    const id = ++runId.current;
    setAudioError(false);
    setPlaying(true);
    try {
      for (const line of unit.dialogue) {
        if (runId.current !== id) return;
        await speakSpanish(line.es);
      }
    } catch {
      if (runId.current === id) setAudioError(true);
    } finally {
      if (runId.current === id) setPlaying(false);
    }
  }

  function playLine(text: string) {
    runId.current += 1;
    const id = runId.current;
    setPlaying(false);
    setAudioError(false);
    speakSpanish(text).catch(() => {
      if (runId.current === id) setAudioError(true);
    });
  }

  function toggleTranslation(index: number) {
    setTranslations((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function answer(questionIndex: number, optionIndex: number) {
    if (answers[questionIndex] !== null) return;
    setAnswers((previous) =>
      previous.map((value, i) => (i === questionIndex ? optionIndex : value)),
    );
    requestAnimationFrame(() =>
      document.getElementById(`question-${questionIndex}-feedback`)?.focus(),
    );
  }

  const transcriptVisible = showTranscript || ttsOk === false;
  const allAnswered = answers.every((value) => value !== null);

  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
        Verstehen
      </h2>

      <section className="border-t-2 border-ink pt-5">
        <p className="text-base leading-relaxed text-stone-800">{unit.scenarioDe}</p>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">{unit.goalDe}</p>
      </section>

      <section className="border-t-2 border-ink pt-5" aria-labelledby="dialog-heading">
        <h3 id="dialog-heading" className="text-base font-semibold text-stone-900">
          Dialog
        </h3>

        {ttsOk === true && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={playAll} className={OUTLINE_BUTTON}>
              {playing ? <StopIcon /> : <PlayIcon />}
              {playing ? "Stopp" : "Dialog anhören"}
            </button>
            {!showTranscript && (
              <button
                type="button"
                onClick={() => setShowTranscript(true)}
                className={OUTLINE_BUTTON}
              >
                Text anzeigen
              </button>
            )}
          </div>
        )}
        {ttsOk === false && (
          <p className="mt-3 bg-stone-100 px-4 py-3 text-sm text-stone-800">
            Audio ist in diesem Browser nicht verfügbar – lies den Dialog.
          </p>
        )}
        {audioError && (
          <p role="alert" className="mt-3 text-sm text-stone-700">
            Audio konnte nicht abgespielt werden.
          </p>
        )}

        {transcriptVisible && (
          <ol className="mt-5 space-y-5">
            {unit.dialogue.map((line, index) => (
              <li
                key={index}
                className={
                  line.speaker === "partner"
                    ? "mr-6 sm:mr-16"
                    : "ml-6 bg-ground px-4 py-3 sm:ml-16"
                }
              >
                <p className="font-label text-[0.7rem] text-ink">
                  {line.speaker === "partner" ? unit.partnerRoleDe : "Du"}
                </p>
                <p lang="es" className="mt-0.5 text-lg leading-relaxed text-stone-900">
                  {line.es}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  {ttsOk === true && (
                    <button
                      type="button"
                      onClick={() => playLine(line.es)}
                      aria-label="Zeile anhören"
                      className={`${SMALL_BUTTON} gap-1.5`}
                    >
                      <PlayIcon />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleTranslation(index)}
                    aria-expanded={translations.has(index)}
                    className={SMALL_BUTTON}
                  >
                    Übersetzung
                  </button>
                </div>
                {translations.has(index) && (
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">{line.de}</p>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>

      {unit.comprehension.map((question, qi) => {
        const chosen = answers[qi];
        const answered = chosen !== null;
        const correct = answered && chosen === question.correctIndex;
        return (
          <section
            key={qi}
            className="border-t-2 border-ink pt-5"
            aria-labelledby={`question-${qi}-label`}
          >
            <h3 id={`question-${qi}-label`} className="text-base font-semibold text-stone-900">
              {question.questionDe}
            </h3>
            <ul className="mt-3 space-y-2">
              {question.optionsDe.map((option, oi) => {
                const isChosen = chosen === oi;
                return (
                  <li key={oi}>
                    <button
                      type="button"
                      disabled={answered}
                      aria-pressed={isChosen}
                      onClick={() => answer(qi, oi)}
                      className={`min-h-12 w-full border-2 px-4 py-3 text-left text-sm font-medium text-stone-900 transition-colors ${
                        isChosen
                          ? "border-stone-700 bg-ground"
                          : "border-stone-300 bg-white hover:border-stone-400"
                      } disabled:cursor-not-allowed ${answered && !isChosen ? "opacity-60" : ""}`}
                    >
                      {option}
                    </button>
                  </li>
                );
              })}
            </ul>
            {answered && (
              <div
                id={`question-${qi}-feedback`}
                tabIndex={-1}
                className="mt-4"
              >
                <p
                  className={`flex items-start gap-2 px-4 py-3 text-base font-semibold ${
                    correct ? "bg-verde/10 text-verde" : "bg-amarillo/25 text-ink"
                  }`}
                >
                  <StatusIcon kind={correct ? "check" : "attention"} />
                  <span>{correct ? "Richtig" : "Nicht ganz"}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {question.explanationDe}
                </p>
              </div>
            )}
          </section>
        );
      })}

      <button type="button" onClick={onNext} disabled={!allAnswered} className={PRIMARY_BUTTON}>
        Weiter
      </button>
    </div>
  );
}
