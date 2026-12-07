"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ReviewItem } from "@/lib/types";
import {
  evaluateTypedAnswer,
  type TypedEvaluation,
  type TypedEvaluationStatus,
} from "@/lib/typed-production/evaluation";
import {
  evaluateSpoken,
  isFirstTryCorrect,
  resolveAttempt,
} from "@/lib/units/evaluation";
import SpeakControl from "./SpeakControl";
import { PRIMARY_BUTTON, StatusIcon, type StatusKind } from "./ui";

export interface ExerciseResult {
  /** Accepted on the first submit (typed or spoken). */
  firstTry: boolean;
  /** Matched accepted form if accepted, else the model answer. */
  line: string;
}

interface PromptExerciseProps {
  item: ReviewItem;
  /** Pattern frame shown as a hint chip above the prompt (step 3). */
  frameHint?: string;
  /** Message after the first not-accepted answer (the input stays for one retry). */
  retryMessage: ReactNode;
  /** Focus the input when this exercise appears (not for the first one in a step). */
  focusInputOnMount: boolean;
  showPrivacyNote: boolean;
  onPrivacyNoteShown: () => void;
  onComplete: (result: ExerciseResult) => void;
}

const ISSUE_LABEL = {
  diacritics: "Akzentzeichen prüfen",
  sentence_punctuation: "Spanische Satzzeichen prüfen",
} as const;

const HEADING: Record<
  "correct" | "attention" | "reveal",
  { text: string; tone: string; icon: StatusKind }
> = {
  correct: { text: "Richtig.", tone: "bg-emerald-50 text-emerald-900", icon: "check" },
  attention: {
    text: "Inhaltlich richtig — achte auf die Schreibweise.",
    tone: "bg-amber-50 text-amber-900",
    icon: "attention",
  },
  reveal: {
    text: "Nicht automatisch erkannt.",
    tone: "bg-stone-100 text-stone-800",
    icon: "info",
  },
};

interface FinalFeedback {
  kind: "correct" | "attention" | "reveal";
  mode: "typed" | "spoken";
  /** Typed text or heard transcript. */
  submitted: string;
  matchedAnswer: string | null;
  issues: TypedEvaluation["issues"];
  firstTry: boolean;
}

function AnswerBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl bg-stone-50 p-4">
      <dt className="text-sm font-medium text-stone-600">{label}</dt>
      <dd
        lang="es"
        className="mt-1 text-lg font-medium leading-relaxed break-words text-stone-900"
      >
        {text}
      </dd>
    </div>
  );
}

function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

function statusToKind(status: TypedEvaluationStatus): "correct" | "attention" | "reveal" {
  if (status === "correct") return "correct";
  if (status === "correct_with_writing_attention") return "attention";
  return "reveal";
}

export default function PromptExercise({
  item,
  frameHint,
  retryMessage,
  focusInputOnMount,
  showPrivacyNote,
  onPrivacyNoteShown,
  onComplete,
}: PromptExerciseProps) {
  const [value, setValue] = useState("");
  const [attempt, setAttempt] = useState(1);
  const [retrying, setRetrying] = useState(false);
  const [feedback, setFeedback] = useState<FinalFeedback | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lock = useRef(false);
  const [abortSignal, setAbortSignal] = useState(0);

  useEffect(() => {
    if (focusInputOnMount) inputRef.current?.focus();
  }, [focusInputOnMount]);

  useEffect(() => {
    if (feedback) headingRef.current?.focus();
  }, [feedback]);

  function conclude(
    accepted: boolean,
    final: Omit<FinalFeedback, "firstTry" | "kind"> & { kind: FinalFeedback["kind"] },
  ) {
    const outcome = resolveAttempt(accepted, attempt);
    if (outcome === "retry") {
      setAttempt(2);
      setRetrying(true);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
      return;
    }
    lock.current = true;
    setFeedback({ ...final, firstTry: isFirstTryCorrect(accepted, attempt) });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || isBlank(value)) return;
    setAbortSignal((n) => n + 1);
    const evaluation = evaluateTypedAnswer(item, value);
    conclude(evaluation.status !== "not_accepted", {
      kind: statusToKind(evaluation.status),
      mode: "typed",
      submitted: evaluation.submitted,
      matchedAnswer: evaluation.matchedAnswer,
      issues: evaluation.issues,
    });
  }

  function handleSpoken(alternatives: string[]) {
    if (lock.current) return;
    const spoken = evaluateSpoken(item, alternatives);
    setValue(spoken.transcript);
    conclude(spoken.status === "correct", {
      kind: spoken.status === "correct" ? "correct" : "reveal",
      mode: "spoken",
      submitted: spoken.transcript,
      matchedAnswer: spoken.matchedAnswer,
      issues: [],
    });
  }

  const heading = feedback ? HEADING[feedback.kind] : null;
  const showMatched =
    feedback != null &&
    feedback.kind !== "reveal" &&
    feedback.matchedAnswer != null &&
    feedback.matchedAnswer !== feedback.submitted.trim();
  const variants = item.acceptedVariants ?? [];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {frameHint && (
        <p className="mb-3">
          <span className="sr-only">Muster: </span>
          <span
            lang="es"
            className="inline-block rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-stone-800"
          >
            {frameHint}
          </span>
        </p>
      )}
      <p id={`prompt-${item.id}`} className="text-lg leading-relaxed text-stone-800">
        {item.promptDe}
      </p>

      {feedback === null && (
        <form onSubmit={handleSubmit} className="mt-5" noValidate>
          {retrying && (
            <p
              id={`retry-${item.id}`}
              role="status"
              className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
            >
              {retryMessage}
            </p>
          )}
          <label
            htmlFor={`answer-${item.id}`}
            className="block text-sm font-medium text-stone-700"
          >
            Deine Antwort auf Spanisch
          </label>
          <input
            id={`answer-${item.id}`}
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
            aria-describedby={
              retrying ? `retry-${item.id} prompt-${item.id}` : `prompt-${item.id}`
            }
            className="mt-2 block min-h-12 w-full rounded-xl border-2 border-stone-300 bg-white px-4 py-2.5 text-base text-stone-900 focus:border-stone-500"
          />
          <button type="submit" disabled={isBlank(value)} className={`mt-5 ${PRIMARY_BUTTON}`}>
            Antwort prüfen
          </button>
          <SpeakControl
            onResult={handleSpoken}
            abortSignal={abortSignal}
            showPrivacyNote={showPrivacyNote}
            onPrivacyNoteShown={onPrivacyNoteShown}
          />
        </form>
      )}

      {feedback && heading && (
        <div className="mt-5">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className={`flex items-start gap-2 rounded-xl px-4 py-3 text-base font-semibold ${heading.tone}`}
          >
            <StatusIcon kind={heading.icon} />
            <span>{heading.text}</span>
          </h3>

          <dl className="mt-4 space-y-3">
            {feedback.submitted !== "" && (
              <AnswerBlock
                label={feedback.mode === "spoken" ? "Gehört" : "Deine Antwort"}
                text={feedback.submitted}
              />
            )}
            {showMatched && (
              <AnswerBlock label="Akzeptierte Form" text={feedback.matchedAnswer as string} />
            )}
            {feedback.kind === "reveal" && (
              <AnswerBlock label="Musterantwort" text={item.targetEs} />
            )}
          </dl>

          {feedback.issues.length > 0 && (
            <ul className="mt-3 space-y-1 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              {feedback.issues.map((issue) => (
                <li key={issue}>{ISSUE_LABEL[issue]}</li>
              ))}
            </ul>
          )}

          {feedback.kind === "reveal" && item.explanation && (
            <p className="mt-4 text-sm leading-relaxed text-stone-600">{item.explanation}</p>
          )}

          {feedback.kind === "reveal" && variants.length > 0 && (
            <details className="mt-4 rounded-xl border border-stone-200 px-4">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-stone-700">
                Weitere akzeptierte Antworten
              </summary>
              <ul className="space-y-1 pb-3">
                {variants.map((variant) => (
                  <li key={variant} lang="es" className="text-base break-words text-stone-900">
                    {variant}
                  </li>
                ))}
              </ul>
            </details>
          )}

          <button
            type="button"
            onClick={() =>
              onComplete({
                firstTry: feedback.firstTry,
                line: feedback.kind === "reveal" ? item.targetEs : (feedback.matchedAnswer ?? item.targetEs),
              })
            }
            className={`mt-6 ${PRIMARY_BUTTON}`}
          >
            Weiter
          </button>
        </div>
      )}
    </div>
  );
}
