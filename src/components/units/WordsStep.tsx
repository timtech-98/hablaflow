"use client";

import { useEffect, useRef, useState } from "react";
import { speakSpanish } from "@/lib/listening/tts";
import type { ReviewItem } from "@/lib/types";
import { OUTLINE_BUTTON, PRIMARY_BUTTON, SMALL_BUTTON, PlayIcon, RepeatIntro } from "./ui";
import { useTtsAvailable } from "./useTtsAvailable";

interface WordsStepProps {
  words: readonly ReviewItem[];
  /** Repaso units recycle words of earlier units (REP-001). */
  recycled?: boolean;
  onNext: () => void;
}

type Phase = "study" | "recall" | "done";
type Round = "first" | "repeat";

/**
 * Step „Wörter“ (VOC-009): study list with audio, then honest self-rated
 * recall (German → say the Spanish word → reveal). Words rated „Noch nicht“
 * come back once at the end. Nothing is stored here — the unit's words enter
 * the review on completion.
 */
export default function WordsStep({ words, recycled = false, onNext }: WordsStepProps) {
  const ttsOk = useTtsAvailable();
  const [phase, setPhase] = useState<Phase>("study");
  const [round, setRound] = useState<Round>("first");
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [missed, setMissed] = useState<number[]>([]);
  const [known, setKnown] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const answerRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const mounted = useRef(true);
  const speakRun = useRef(0);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      speakRun.current += 1;
    };
  }, []);

  useEffect(() => {
    if (phase === "done") doneRef.current?.focus();
    else if (phase === "recall") (revealed ? answerRef : promptRef).current?.focus();
  }, [phase, round, index, revealed]);

  const queue = round === "first" ? words.map((_, i) => i) : missed;
  const word = phase === "recall" ? words[queue[index]] : undefined;

  function listen(text: string) {
    setAudioError(false);
    const id = ++speakRun.current;
    speakSpanish(text).catch((error: unknown) => {
      if (speakRun.current !== id || !mounted.current) return;
      if (/interrupted|canceled/i.test(String((error as Error)?.message ?? error))) return;
      setAudioError(true);
    });
  }

  function reveal() {
    setRevealed(true);
    if (ttsOk === true && word) listen(word.targetEs);
  }

  function rate(knew: boolean) {
    const nextMissed = round === "first" && !knew ? [...missed, queue[index]] : missed;
    if (round === "first") {
      setMissed(nextMissed);
      if (knew) setKnown((n) => n + 1);
    }
    setRevealed(false);
    if (index + 1 < queue.length) {
      setIndex(index + 1);
    } else if (round === "first" && nextMissed.length > 0) {
      setRound("repeat");
      setIndex(0);
    } else {
      setPhase("done");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2
          data-step-heading
          tabIndex={-1}
          className="font-display text-[2.75rem] text-ink focus:outline-none"
        >
          Wörter
        </h2>
        {phase === "recall" && (
          <p className="text-sm font-medium text-stone-600">
            {round === "first" ? "Wort" : "Noch einmal ·"} {index + 1} von {queue.length}
          </p>
        )}
      </div>

      {phase === "study" && (
        <>
          <p className="border-t-2 border-ink pt-5 text-base leading-relaxed text-stone-800">
            {recycled
              ? "Wörter aus den letzten Einheiten. Lies sie laut, dann fragst du dich selbst ab."
              : "Die wichtigsten Wörter aus dem Dialog. Lies sie laut mit Artikel – danach fragst du dich selbst ab. Alle kommen morgen in deine Wiederholung."}
          </p>
          <ul className="divide-y divide-stone-200 border-y-2 border-ink">
            {words.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0">
                  <span lang="es" className="block text-lg font-bold break-words text-ink">
                    {item.targetEs}
                  </span>
                  <span className="block text-sm text-stone-600">{item.promptDe}</span>
                </span>
                {ttsOk === true && (
                  <button
                    type="button"
                    onClick={() => listen(item.targetEs)}
                    aria-label={`„${item.targetEs}“ anhören`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    <PlayIcon />
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setPhase("recall")} className={PRIMARY_BUTTON}>
            Abfragen
          </button>
          <div className="text-center">
            <button type="button" onClick={onNext} className={SMALL_BUTTON}>
              Abfrage überspringen
            </button>
          </div>
        </>
      )}

      {phase === "recall" && word && (
        <section aria-label="Abfrage" className="space-y-4 border-t-2 border-ink pt-5">
          {round === "repeat" && index === 0 && <RepeatIntro count={queue.length} noun="Wörter" />}
          <p
            ref={promptRef}
            tabIndex={-1}
            className="text-2xl leading-snug font-bold text-ink focus:outline-none"
          >
            {word.promptDe}
          </p>
          {!revealed ? (
            <>
              <p className="text-base text-stone-700">Sag das spanische Wort laut – dann deck auf.</p>
              <button type="button" onClick={reveal} className={PRIMARY_BUTTON}>
                Aufdecken
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3 bg-ground p-4">
                <p
                  lang="es"
                  ref={answerRef}
                  tabIndex={-1}
                  className="text-2xl font-bold break-words text-ink focus:outline-none"
                >
                  {word.targetEs}
                </p>
                {ttsOk === true && (
                  <button
                    type="button"
                    onClick={() => listen(word.targetEs)}
                    aria-label={`„${word.targetEs}“ anhören`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    <PlayIcon />
                  </button>
                )}
              </div>
              {word.explanation && (
                <p className="text-sm leading-relaxed text-stone-600">{word.explanation}</p>
              )}
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => rate(false)} className={OUTLINE_BUTTON}>
                  Noch nicht
                </button>
                <button type="button" onClick={() => rate(true)} className={OUTLINE_BUTTON}>
                  Gewusst
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {phase === "done" && (
        <section className="space-y-4 border-t-2 border-ink pt-5">
          <p
            ref={doneRef}
            tabIndex={-1}
            role="status"
            className="text-lg font-semibold text-ink focus:outline-none"
          >
            {known} von {words.length} gewusst.
          </p>
          <button type="button" onClick={onNext} className={PRIMARY_BUTTON}>
            Weiter
          </button>
        </section>
      )}

      {audioError && (
        <p role="alert" className="text-sm text-stone-700">
          Audio konnte nicht abgespielt werden.
        </p>
      )}
    </div>
  );
}
