"use client";

import { PERSONS, type LearningUnit, type UnitPattern, type VerbForms } from "@/lib/units/types";
import { PRIMARY_BUTTON } from "./ui";
import { units } from "@/data/units";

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
          <mark key={index} className="bg-amarillo px-0.5 font-semibold text-ink">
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
  const source =
    pattern.sourceUnitId == null ? undefined : units.find((u) => u.id === pattern.sourceUnitId);
  const lines = unit.dialogue.filter((line) =>
    pattern.dialogueExamples.some((example) => line.es.includes(example)),
  );
  return (
    <section
      className="border-t-2 border-ink pt-5"
      aria-labelledby={`${pattern.id}-frame`}
    >
      <h3
        id={`${pattern.id}-frame`}
        lang="es"
        className="text-2xl font-semibold leading-snug break-words text-stone-900"
      >
        {pattern.frame}
      </h3>
      {source && (
        <p className="font-label mt-2 text-xs text-stone-600">
          Aus der Einheit <span lang="es">{source.titleEs}</span>
        </p>
      )}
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
                className="bg-ground px-4 py-3 text-base leading-relaxed text-stone-900"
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

/** Verb table (FORM-001): six persons, drilled at the end of „Bilden“. */
function FormsTable({ forms }: { forms: VerbForms }) {
  return (
    <section className="border-t-2 border-ink pt-5" aria-labelledby="forms-heading">
      <h3 id="forms-heading" className="text-2xl leading-snug font-semibold text-stone-900">
        Formen: <span lang="es">{forms.verb}</span>
      </h3>
      <p className="mt-2 text-base text-stone-800">
        {forms.meaningDe} · {forms.tenseDe}
      </p>
      <table className="mt-4 w-full border-collapse text-left">
        <caption className="sr-only">
          Formen von {forms.verb}, {forms.tenseDe}
        </caption>
        <tbody>
          {PERSONS.map((person, index) => (
            <tr key={person} className="border-b border-stone-200 last:border-b-0">
              <th
                scope="row"
                lang="es"
                className="w-1/2 py-2 pr-3 align-top text-sm font-medium text-stone-600"
              >
                {person}
              </th>
              <td lang="es" className="py-2 align-top text-lg font-bold break-words text-ink">
                {forms.forms[index]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">{forms.noteDe}</p>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        In Lateinamerika sagt man statt „vosotros“ „ustedes“ – mit der Form aus der letzten Zeile.
      </p>
    </section>
  );
}

export default function NoticeStep({ unit, onNext }: NoticeStepProps) {
  return (
    <div className="space-y-4">
      <h2 data-step-heading tabIndex={-1} className="font-display text-[2.75rem] text-ink focus:outline-none">
        Bemerken
      </h2>
      {unit.patterns.map((pattern) => (
        <PatternCard key={pattern.id} unit={unit} pattern={pattern} />
      ))}
      {unit.forms && <FormsTable forms={unit.forms} />}
      <button type="button" onClick={onNext} className={PRIMARY_BUTTON}>
        Weiter
      </button>
    </div>
  );
}
