"use client";

import { useEffect, useRef, useState } from "react";
import SpanishKeys from "@/components/SpanishKeys";
import MarkedAnswer from "@/components/MarkedAnswer";
import { missingMarks } from "@/lib/typed-production/missing-marks";
import Link from "next/link";
import SessionHeader from "@/components/shell/SessionHeader";
import { PRIMARY_BUTTON, OUTLINE_BUTTON, PlayIcon, StatusIcon, type StatusKind } from "@/components/units/ui";
import type { ReviewItem } from "@/lib/types";
import type { PracticeCard, PracticeMode } from "@/lib/review/practice";
import { evaluateTypedAnswer, type TypedEvaluation } from "@/lib/typed-production/evaluation";
import { createInitialSchedule, updateSchedule } from "@/lib/review/scheduling";
import { loadSchedule, persistAttemptAndSchedule } from "@/lib/review/persistence";
import { speakSpanish } from "@/lib/listening/tts";

type Rating = "correct" | "incorrect";

/**
 * Mixed review („Wiederholen“, FLOW-001). The band on top takes the color of
 * the current mode, so the switch between writing, speaking and listening is
 * visible as a change of poster, not as a small badge.
 */
const MODE = {
  write: {
    es: "Escribe",
    label: "Schreiben",
    hint: "Tippe den Satz auf Spanisch.",
    band: "bg-verde text-white",
  },
  speak: {
    es: "Habla",
    label: "Sprechen",
    hint: "Sag den Satz laut auf Spanisch, dann vergleiche.",
    band: "bg-fucsia text-white",
  },
  listen: {
    es: "Escucha",
    label: "Hören",
    hint: "Hör zu und schreib mit, was du hörst.",
    band: "bg-cobalto text-white",
  },
} as const satisfies Record<PracticeMode, unknown>;

export function PracticeBand({ mode }: { mode: PracticeMode | null }) {
  const m =
    mode === null
      ? { es: "Repaso", hint: "Was du in Einheiten gelernt hast – gemischt: hören, schreiben, sprechen.", band: "bg-amarillo text-ink" }
      : MODE[mode];
  return (
    <div className={`${m.band} transition-colors duration-300`}>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-2 px-4 pt-6 pb-5 sm:px-6">
        <p lang="es" aria-hidden="true" className="font-display text-[clamp(2.75rem,7vw,4.75rem)]">
          {m.es}
        </p>
        <p className="pb-1.5 text-sm font-semibold">{m.hint}</p>
      </div>
    </div>
  );
}

const STATUS: Record<TypedEvaluation["status"], { text: string; tone: string; icon: StatusKind }> = {
  correct: { text: "Richtig.", tone: "bg-verde/10 text-verde", icon: "check" },
  correct_with_writing_attention: {
    text: "Inhaltlich richtig – achte auf die Schreibweise.",
    tone: "bg-amarillo/25 text-ink",
    icon: "attention",
  },
  not_accepted: { text: "Nicht automatisch erkannt.", tone: "bg-stone-100 text-ink", icon: "info" },
};

const ISSUE_LABEL = {
  diacritics: "Akzente und ñ prüfen",
} as const;

const RATE_BUTTON =
  "min-h-12 flex-1 border-2 bg-paper px-4 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

function Answer({
  label,
  text,
  es = true,
  children,
}: {
  label: string;
  text: string;
  es?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-ground p-4">
      <dt className="text-sm font-medium text-stone-600">{label}</dt>
      <dd lang={es ? "es" : undefined} className="mt-1 text-2xl font-bold leading-snug break-words text-ink">
        {children ?? text}
      </dd>
    </div>
  );
}

/** Play button for the Spanish audio; reports failure to the caller. */
function ListenButton({
  text,
  label,
  onError,
  buttonRef,
}: {
  text: string;
  label: string;
  onError?: () => void;
  buttonRef?: React.Ref<HTMLButtonElement>;
}) {
  const [playing, setPlaying] = useState(false);
  async function play() {
    setPlaying(true);
    try {
      await speakSpanish(text);
    } catch {
      onError?.();
    } finally {
      setPlaying(false);
    }
  }
  return (
    <button ref={buttonRef} type="button" onClick={play} disabled={playing} aria-busy={playing} className={OUTLINE_BUTTON}>
      <PlayIcon />
      {playing ? "Spielt …" : label}
    </button>
  );
}

interface CardProps {
  item: ReviewItem;
  canPlay: boolean;
  autoFocus: boolean;
  busy: boolean;
  onRate: (rating: Rating) => void;
}

/** Schreiben and Hören (dictation): typed answer, deterministic feedback. */
function TypedCard({ item, mode, canPlay, autoFocus, busy, onRate }: CardProps & { mode: "write" | "listen" }) {
  const [value, setValue] = useState("");
  const [evaluation, setEvaluation] = useState<TypedEvaluation | null>(null);
  const [audioFailed, setAudioFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const feedbackRef = useRef<HTMLHeadingElement>(null);

  // Without audio a dictation turns into a writing exercise.
  const dictation = mode === "listen" && canPlay && !audioFailed;

  useEffect(() => {
    if (!autoFocus) return;
    if (dictation) playRef.current?.focus();
    else inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, []);

  useEffect(() => {
    if (evaluation) feedbackRef.current?.focus();
  }, [evaluation]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (value.trim().length === 0 || evaluation) return;
    // A dictation is checked against what was spoken, not against variants.
    const target = dictation ? { ...item, acceptedVariants: undefined } : item;
    setEvaluation(evaluateTypedAnswer(target, value));
  }

  const style = evaluation ? STATUS[evaluation.status] : null;
  // Point at the accent / ñ letters the learner left out (INP-001).
  const marks =
    evaluation?.issues.includes("diacritics") && evaluation.matchedAnswer
      ? missingMarks(evaluation.submitted, evaluation.matchedAnswer)
      : null;

  return (
    <>
      {dictation ? (
        <div className="flex flex-wrap items-center gap-4">
          <ListenButton text={item.targetEs} label="Anhören" buttonRef={playRef} onError={() => setAudioFailed(true)} />
          <p id="practice-prompt" className="text-base font-semibold text-ink">
            Was hörst du? Schreib es auf Spanisch.
          </p>
        </div>
      ) : (
        <p id="practice-prompt" className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
          {item.promptDe}
        </p>
      )}
      {mode === "listen" && audioFailed && (
        <p className="mt-3 text-sm text-stone-600" role="status">
          Das Audio ließ sich nicht abspielen – schreib den Satz stattdessen nach der deutschen Vorgabe.
        </p>
      )}

      {!evaluation ? (
        <form onSubmit={submit} className="mt-6" noValidate>
          <label htmlFor="practice-answer" className="block text-sm font-medium text-stone-700">
            {dictation ? "Was du gehört hast" : "Deine Antwort auf Spanisch"}
          </label>
          <input
            id="practice-answer"
            ref={inputRef}
            type="text"
            lang="es"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            enterKeyHint="send"
            aria-describedby="practice-prompt"
            className="mt-2 block min-h-12 w-full border-2 border-ink bg-paper px-4 py-2.5 text-lg text-ink"
          />
          <SpanishKeys inputRef={inputRef} onChange={setValue} />
          <button type="submit" disabled={value.trim().length === 0} className={`mt-5 ${PRIMARY_BUTTON}`}>
            Antwort prüfen
          </button>
        </form>
      ) : (
        style && (
          <div className="mt-6" aria-busy={busy}>
            <h2
              ref={feedbackRef}
              tabIndex={-1}
              className={`flex items-start gap-2 px-4 py-3 text-base font-semibold focus:outline-none ${style.tone}`}
            >
              <StatusIcon kind={style.icon} />
              <span>{style.text}</span>
            </h2>
            <dl className="mt-4 space-y-3">
              <Answer label="Deine Antwort" text={evaluation.submitted} />
              <Answer
                label={evaluation.status === "not_accepted" ? "Richtig wäre" : "So schreibt man es"}
                text={evaluation.matchedAnswer ?? evaluation.canonicalAnswer}
              >
                {marks && <MarkedAnswer segments={marks.segments} />}
              </Answer>
              {dictation && <Answer label="Bedeutung" text={item.promptDe} es={false} />}
            </dl>
            {evaluation.issues.length > 0 && (
              <ul className="mt-3 space-y-1 bg-amarillo/25 px-4 py-3 text-sm font-medium text-ink">
                {evaluation.issues.map((issue) => (
                  <li key={issue}>
                    {ISSUE_LABEL[issue]}
                    {marks && marks.words.length > 0 && (
                      <>
                        : <span lang="es">{marks.words.join(", ")}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {item.explanation && <p className="mt-4 text-sm leading-relaxed text-stone-600">{item.explanation}</p>}
            {canPlay && !audioFailed && !dictation && (
              <div className="mt-4">
                <ListenButton text={item.targetEs} label="Anhören" />
              </div>
            )}

            {evaluation.status === "not_accepted" ? (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onRate("incorrect")}
                  disabled={busy}
                  className={`${RATE_BUTTON} border-fucsia text-fucsia hover:bg-fucsia/10`}
                >
                  Noch nicht gewusst
                </button>
                <button
                  type="button"
                  onClick={() => onRate("correct")}
                  disabled={busy}
                  className={`${RATE_BUTTON} border-verde text-verde hover:bg-verde/10`}
                >
                  {dictation ? "Doch richtig gehört" : "Sinngleich gewusst"}
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => onRate("correct")} disabled={busy} className={`mt-6 ${PRIMARY_BUTTON}`}>
                Weiter
              </button>
            )}
          </div>
        )
      )}
    </>
  );
}

/** Sprechen: say it aloud, reveal with audio, rate yourself. */
function SpeakCard({ item, canPlay, autoFocus, busy, onRate }: CardProps) {
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLButtonElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) revealRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, []);

  useEffect(() => {
    if (revealed) answerRef.current?.focus();
  }, [revealed]);

  return (
    <>
      <p id="practice-prompt" className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
        {item.promptDe}
      </p>
      {!revealed ? (
        <>
          <p className="mt-4 text-sm text-stone-600">Sag es laut, bevor du nachschaust.</p>
          <button ref={revealRef} type="button" onClick={() => setRevealed(true)} className={`mt-6 ${PRIMARY_BUTTON}`}>
            Lösung zeigen
          </button>
        </>
      ) : (
        <div className="mt-6">
          <div ref={answerRef} tabIndex={-1} className="bg-ground p-4 focus:outline-none">
            <p lang="es" className="text-2xl font-bold leading-snug break-words text-ink">
              {item.targetEs}
            </p>
            {item.explanation && <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.explanation}</p>}
          </div>
          {canPlay && (
            <div className="mt-4">
              <ListenButton text={item.targetEs} label="Anhören" />
            </div>
          )}
          <p className="mt-6 text-sm font-semibold text-ink">Hast du es so gesagt?</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onRate("incorrect")}
              disabled={busy}
              className={`${RATE_BUTTON} border-fucsia text-fucsia hover:bg-fucsia/10`}
            >
              Nicht gewusst
            </button>
            <button
              type="button"
              onClick={() => onRate("correct")}
              disabled={busy}
              className={`${RATE_BUTTON} border-verde text-verde hover:bg-verde/10`}
            >
              Gewusst
            </button>
          </div>
        </div>
      )}
    </>
  );
}

interface PracticeSessionProps {
  cards: PracticeCard[];
  canPlay: boolean;
}

export default function PracticeSession({ cards, canPlay }: PracticeSessionProps) {
  const [index, setIndex] = useState(0);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [busy, setBusy] = useState(false);
  const [persistError, setPersistError] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const pendingTimestamp = useRef<number | null>(null);

  const card = cards[index] ?? null;
  const complete = card === null;

  useEffect(() => {
    if (complete && ratings.length > 0) doneRef.current?.focus();
  }, [complete, ratings.length]);

  function rate(rating: Rating) {
    if (!card || busy) return;
    setBusy(true);
    // Keep one timestamp across retries so a retry writes the same attempt.
    const now = pendingTimestamp.current ?? Date.now();
    pendingTimestamp.current = now;
    try {
      const existing = loadSchedule(card.item.id) ?? createInitialSchedule(card.item.id, now);
      persistAttemptAndSchedule(
        { itemId: card.item.id, rating, timestamp: now },
        updateSchedule(existing, rating, now),
      );
    } catch {
      setPersistError(true);
      setBusy(false);
      return;
    }
    pendingTimestamp.current = null;
    setPersistError(false);
    setRatings((previous) => [...previous, rating]);
    setIndex((i) => i + 1);
    setBusy(false);
  }

  if (complete) {
    const known = ratings.filter((r) => r === "correct").length;
    return (
      <>
        <PracticeBand mode={null} />
        <div className="flex min-h-[55dvh] flex-col items-center bg-ground px-4 py-10">
          <main className="w-full max-w-2xl">
            <div className="sheet animate-paste p-6 sm:p-10">
              <h1 ref={doneRef} tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
                Geschafft
              </h1>
              <p className="mt-2 text-lg font-bold text-ink">
                {ratings.length} {ratings.length === 1 ? "Satz" : "Sätze"} wiederholt
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t-2 border-ink pt-5">
                <div>
                  <dt className="text-sm font-medium text-stone-600">Gewusst</dt>
                  <dd className="font-display text-[2.6rem] text-verde">{known}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-stone-600">Kommt morgen wieder</dt>
                  <dd className="font-display text-[2.6rem] text-fucsia">{ratings.length - known}</dd>
                </div>
              </dl>
              <Link href="/" className={`mt-8 ${PRIMARY_BUTTON}`}>
                Zurück zu Heute
              </Link>
            </div>
          </main>
        </div>
      </>
    );
  }

  const mode = MODE[card.mode];

  return (
    <>
      <PracticeBand mode={card.mode} />
      <div className="flex min-h-[60dvh] flex-col bg-ground">
        <SessionHeader current={index + 1} total={cards.length} label={mode.label} />
        <main className="flex flex-1 flex-col items-center px-5 pb-10">
          <div className="w-full max-w-2xl">
            <h1 className="sr-only">Wiederholen – {mode.label}</h1>
            <div className="sheet p-6 sm:p-10">
              {card.mode === "speak" ? (
                <SpeakCard key={index} item={card.item} canPlay={canPlay} autoFocus={index > 0} busy={busy} onRate={rate} />
              ) : (
                <TypedCard
                  key={index}
                  item={card.item}
                  mode={card.mode}
                  canPlay={canPlay}
                  autoFocus={index > 0}
                  busy={busy}
                  onRate={rate}
                />
              )}
            </div>
            {persistError && (
              <p className="mt-4 text-center text-sm font-medium text-ink" role="alert">
                Dein Fortschritt konnte gerade nicht gespeichert werden. Wähle noch einmal, um es erneut zu versuchen.
              </p>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
