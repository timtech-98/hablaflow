"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { speakSpanish } from "@/lib/listening/tts";
import type { LearningUnit } from "@/lib/units/types";
import PromptExercise, { type ExerciseResult } from "./PromptExercise";
import { PRIMARY_BUTTON, PlayIcon, RepeatIntro, SMALL_BUTTON } from "./ui";
import { useTtsAvailable } from "./useTtsAvailable";

interface RolePlayStepProps {
  unit: LearningUnit;
  showPrivacyNote: boolean;
  onPrivacyNoteShown: () => void;
  /** Called once per turn with first-try correctness (for the step-6 summary). */
  onTurnResult: (itemId: string, firstTry: boolean) => void;
  onNext: () => void;
}

const RETRY_MESSAGE =
  "Noch nicht ganz. Versuch es noch einmal – denk an die Muster dieser Einheit.";

function PartnerBubble({
  label,
  es,
  de,
  onReplay,
}: {
  label: string;
  es: string;
  de: string;
  onReplay?: () => void;
}) {
  const [showTranslation, setShowTranslation] = useState(false);
  return (
    <li className="mr-8">
      <div className="py-1">
        <p className="text-sm font-medium text-stone-600">{label}</p>
        <p lang="es" className="mt-0.5 text-lg leading-relaxed break-words text-stone-900">
          {es}
        </p>
        <div className="mt-1 -ml-3 flex flex-wrap items-center gap-1">
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              aria-label="Zeile anhören"
              className={SMALL_BUTTON}
            >
              <PlayIcon />
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowTranslation((shown) => !shown)}
            aria-expanded={showTranslation}
            className={SMALL_BUTTON}
          >
            Übersetzung
          </button>
        </div>
        {showTranslation && (
          <p className="text-sm leading-relaxed text-stone-600">{de}</p>
        )}
      </div>
    </li>
  );
}

function LearnerBubble({ line }: { line: string }) {
  return (
    <li className="ml-8">
      <div className="bg-ground px-4 py-3">
        <p className="text-sm font-medium text-ink">Du</p>
        <p lang="es" className="mt-0.5 text-lg leading-relaxed break-words text-stone-900">
          {line}
        </p>
      </div>
    </li>
  );
}

export default function RolePlayStep({
  unit,
  showPrivacyNote,
  onPrivacyNoteShown,
  onTurnResult,
  onNext,
}: RolePlayStepProps) {
  const turns = unit.rolePlay.turns;
  const [lines, setLines] = useState<string[]>([]);
  const index = lines.length;
  const finished = index >= turns.length;
  const current = finished ? null : turns[index];
  // Repeat round (LOOP-001): turns missed on the first try, once, after the conversation.
  const [missed, setMissed] = useState<number[]>([]);
  const [repeated, setRepeated] = useState(0);
  const repeatTurn = finished && repeated < missed.length ? turns[missed[repeated]] : null;
  const done = finished && repeatTurn == null;

  const ttsOk = useTtsAvailable();
  const [audioError, setAudioError] = useState(false);
  const autoPlayed = useRef(-1);
  const speakRun = useRef(0);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (done) nextRef.current?.focus();
  }, [done]);

  useEffect(() => {
    if (ttsOk !== true || finished || autoPlayed.current === index) return;
    autoPlayed.current = index;
    // Autoplay is a convenience: a failure stays silent, the replay button reports errors.
    speakRun.current += 1;
    speakSpanish(turns[index].partnerEs).catch(() => {});
  }, [ttsOk, finished, index, turns]);

  function replay(text: string) {
    setAudioError(false);
    const id = ++speakRun.current;
    speakSpanish(text).catch((error: unknown) => {
      if (speakRun.current !== id) return;
      if (/interrupted|canceled/i.test(String((error as Error)?.message ?? error))) return;
      setAudioError(true);
    });
  }

  function complete(result: ExerciseResult) {
    onTurnResult(turns[index].learner.id, result.firstTry);
    if (!result.firstTry) setMissed((previous) => [...previous, index]);
    setLines((previous) => [...previous, result.line]);
  }

  function completeRepeat() {
    setRepeated((count) => count + 1);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
          Anwenden
        </h2>
        {!finished && (
          <p className="text-sm font-medium text-stone-600">
            Runde {index + 1} von {turns.length}
          </p>
        )}
        {repeatTurn && (
          <p className="text-sm font-medium text-stone-600">
            Noch einmal · {repeated + 1} von {missed.length}
          </p>
        )}
      </div>

      <section className="border-t-2 border-ink pt-5">
        <p className="text-base leading-relaxed text-stone-800">{unit.rolePlay.introDe}</p>
      </section>

      <ul className="space-y-3" aria-label="Gespräch">
        {turns.slice(0, index).map((turn, i) => (
          <Fragment key={i}>
            <PartnerBubble label={unit.partnerRoleDe} es={turn.partnerEs} de={turn.partnerDe} />
            <LearnerBubble line={lines[i]} />
          </Fragment>
        ))}
        {current && (
          <PartnerBubble
            key={index}
            label={unit.partnerRoleDe}
            es={current.partnerEs}
            de={current.partnerDe}
            onReplay={ttsOk === true ? () => replay(current.partnerEs) : undefined}
          />
        )}
      </ul>
      {audioError && (
        <p role="alert" className="text-sm text-stone-700">
          Audio konnte nicht abgespielt werden.
        </p>
      )}

      {current && (
        <PromptExercise
          key={current.learner.id}
          item={current.learner}
          retryMessage={RETRY_MESSAGE}
          focusInputOnMount={index > 0}
          showPrivacyNote={showPrivacyNote}
          onPrivacyNoteShown={onPrivacyNoteShown}
          onComplete={complete}
        />
      )}

      {repeatTurn && (
        <section aria-labelledby="roleplay-repeat" className="space-y-4 border-t-2 border-ink pt-5">
          <h3 id="roleplay-repeat" className="font-display text-3xl text-ink">
            Noch einmal
          </h3>
          <RepeatIntro count={missed.length} />
          <ul aria-label="Noch einmal">
            <PartnerBubble
              key={`repeat-${repeated}`}
              label={unit.partnerRoleDe}
              es={repeatTurn.partnerEs}
              de={repeatTurn.partnerDe}
              onReplay={ttsOk === true ? () => replay(repeatTurn.partnerEs) : undefined}
            />
          </ul>
          <PromptExercise
            key={`repeat-${repeatTurn.learner.id}`}
            item={repeatTurn.learner}
            retryMessage={RETRY_MESSAGE}
            focusInputOnMount
            showPrivacyNote={showPrivacyNote}
            onPrivacyNoteShown={onPrivacyNoteShown}
            onComplete={completeRepeat}
          />
        </section>
      )}

      {done && (
        <button ref={nextRef} type="button" onClick={onNext} className={PRIMARY_BUTTON}>
          Weiter
        </button>
      )}
    </div>
  );
}
