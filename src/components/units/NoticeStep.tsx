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
const ENDINGS: Record<string, readonly string[]> = {
  ar: ["o", "as", "a", "amos", "áis", "an"],
  er: ["o", "es", "e", "emos", "éis", "en"],
  ir: ["o", "es", "e", "imos", "ís", "en"],
};

/**
 * Form with the person ending set off, e.g. viv|imos, quier|o. A stem change
 * stays visible in the stem; forms without the regular ending (estoy) stay whole.
 */
function hasRegularEndings(verb: string, forms: readonly string[]): boolean {
  const endings = ENDINGS[verb.slice(-2)];
  return endings != null && forms.every((form, person) => form.endsWith(endings[person]) && form.length > endings[person].length);
}

function StemAndEnding({ verb, form, person }: { verb: string; form: string; person: number }) {
  const ending = ENDINGS[verb.slice(-2)][person];
  // Soft hyphen: a long form that does not fit a narrow column breaks right before its ending.
  return (
    <>
      {form.slice(0, -ending.length)}
      {"\u00AD"}
      <span className="text-fucsia">{ending}</span>
    </>
  );
}

/**
 * A form without a coloured ending gets its soft hyphen after the part it
 * shares with the infinitive (viajar|íamos, jug|ábamos), so a long form breaks
 * there instead of before its last letter. Forms with spaces wrap at the space.
 */
function withBreakPoint(verb: string, form: string): string {
  if (form.includes(" ")) return form;
  let shared = 0;
  while (shared < form.length && shared < verb.length && form[shared] === verb[shared]) shared++;
  if (shared < 2 || form.length - shared < 2) return form;
  return `${form.slice(0, shared)}\u00AD${form.slice(shared)}`;
}

function FormsTable({ forms }: { forms: VerbForms }) {
  const paradigms = forms.paradigms ?? [];
  if (paradigms.length > 0) return <ParadigmsTable forms={forms} />;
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
      <LatAmNote />
    </section>
  );
}

/** Unit verb plus regular -er/-ir verbs side by side, endings highlighted (VAR-003). */
function ParadigmsTable({ forms }: { forms: VerbForms }) {
  const verbs = [
    { verb: forms.verb, meaningDe: forms.meaningDe, forms: forms.forms },
    ...(forms.paradigms ?? []),
  ];
  const names = verbs.map((entry) => entry.verb);
  return (
    <section className="border-t-2 border-ink pt-5" aria-labelledby="forms-heading">
      <h3 id="forms-heading" className="text-2xl leading-snug font-semibold text-stone-900">
        Formen: <span lang="es">{names.join(" · ")}</span>
      </h3>
      <p className="mt-2 text-base text-stone-800">
        {forms.tenseDe}
        {verbs.some((entry) => hasRegularEndings(entry.verb, entry.forms)) && (
          <>
            {" "}
            · <span className="text-fucsia">Endungen</span> farbig
          </>
        )}
      </p>
      <table className="mt-4 w-full table-fixed border-collapse text-left">
        <caption className="sr-only">
          Formen von {names.join(", ")}, {forms.tenseDe}
        </caption>
        <thead>
          <tr className="border-b-2 border-ink">
            {verbs.map((entry) => (
              <th key={entry.verb} scope="col" className="pr-2 pb-2 align-bottom">
                <span lang="es" className="block text-base font-bold text-ink sm:text-lg">
                  {entry.verb}
                </span>
                <span className="block text-xs font-normal text-stone-600">{entry.meaningDe}</span>
              </th>
            ))}
          </tr>
        </thead>
        {/* One row group per person: label above, the forms below. Long forms (compartimos, viajaríamos) break with a hyphen at 320–375 px instead of running into the next column. */}
        {PERSONS.map((person, index) => (
          <tbody key={person} className="border-b border-stone-200 last:border-b-0">
            <tr>
              <th
                colSpan={verbs.length}
                scope="rowgroup"
                lang="es"
                className="pt-2 text-xs font-medium text-stone-600"
              >
                {person}
              </th>
            </tr>
            <tr>
              {verbs.map((entry) => (
                <td key={entry.verb} lang="es" className="pr-2 pb-2 align-top text-sm font-bold text-ink hyphens-auto [overflow-wrap:anywhere] min-[360px]:text-base sm:text-lg">
                  {hasRegularEndings(entry.verb, entry.forms) ? (
                    <StemAndEnding verb={entry.verb} form={entry.forms[index]} person={index} />
                  ) : (
                    withBreakPoint(entry.verb, entry.forms[index])
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        ))}
      </table>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">{forms.noteDe}</p>
      <LatAmNote />
    </section>
  );
}

function LatAmNote() {
  return (
    <p className="mt-2 text-sm leading-relaxed text-stone-600">
      In Lateinamerika sagt man statt „vosotros“ „ustedes“ – mit der Form aus der letzten Zeile.
    </p>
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
