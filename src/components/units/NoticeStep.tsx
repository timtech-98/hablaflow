"use client";

import type { LearningUnit, UnitPattern } from "@/lib/units/types";
import { PRIMARY_BUTTON } from "./ui";

interface NoticeStepProps {
  unit: LearningUnit;
  onNext: () => void;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Split a line so that every example substring is wrapped in <mark>. */
function HighlightedLine({ text, examples }: { text: string; examples: string[] }) {
  const pattern = new RegExp(
    `(${[...examples].sort((a, b) => b.length - a.length).map(escapeRegExp).join("|")})`,
    "g",
  );
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={index} className="rounded bg-amber-100 px-0.5 font-medium text-amber-950">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function PatternCard({ unit, pattern }: { unit: LearningUnit; pattern: UnitPattern }) {
  const lines = unit.dialogue.filter((line) =>
    pattern.dialogueExamples.some((example) => line.es.includes(example)),
  );
  return (
    <section
      className="rounded-2xl bg-white p-6 shadow-sm"
      aria-labelledby={`${pattern.id}-frame`}
    >
      <h3
        id={`${pattern.id}-frame`}
        lang="es"
        className="text-2xl font-semibold leading-snug break-words text-stone-900"
      >
        {pattern.frame}
      </h3>
      <p className="mt-2 text-base text-stone-800">{pattern.meaningDe}</p>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">{pattern.noteDe}</p>
      {lines.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-medium text-stone-600">Im Dialog</p>
          <ul className="mt-2 space-y-2">
            {lines.map((line, index) => (
              <li
                key={index}
                lang="es"
                className="rounded-xl bg-stone-50 px-4 py-3 text-base leading-relaxed text-stone-900"
              >
                <HighlightedLine text={line.es} examples={pattern.dialogueExamples} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default function NoticeStep({ unit, onNext }: NoticeStepProps) {
  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="text-xl font-semibold text-stone-900">
        Bemerken
      </h2>
      {unit.patterns.map((pattern) => (
        <PatternCard key={pattern.id} unit={unit} pattern={pattern} />
      ))}
      <button type="button" onClick={onNext} className={PRIMARY_BUTTON}>
        Weiter
      </button>
    </div>
  );
}
