import type { ReviewItem } from "@/lib/types";

export type TypedEvaluationStatus =
  | "correct"
  | "correct_with_writing_attention"
  | "not_accepted";

/**
 * Writing hints that do not block a correct answer. Sentence punctuation is
 * not graded (INP-001): ¿ ¡ are hard to type on many keyboards, and the
 * correct written form is always shown in the feedback.
 */
export type WritingIssue = "diacritics";

export interface TypedEvaluation {
  status: TypedEvaluationStatus;
  submitted: string;
  canonicalAnswer: string;
  matchedAnswer: string | null;
  matchedCandidateIndex: number | null;
  issues: WritingIssue[];
}

const UNICODE_WHITESPACE_EDGES =
  /^[\p{White_Space}\uFEFF]+|[\p{White_Space}\uFEFF]+$/gu;
const UNICODE_WHITESPACE_RUN = /[\p{White_Space}\uFEFF]+/gu;
const MARKED_LETTER = /[áéíóúüñ]/gu;
const SENTENCE_PUNCTUATION = /[¿?¡!.,;:…]/gu;

/** Accents and ñ: a missing mark is a writing hint, not an error (INP-001). */
const FOLDED_LETTERS: Readonly<Record<string, string>> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ü: "u",
  ñ: "n",
};

function trimUnicodeWhitespace(value: string): string {
  return value.replace(UNICODE_WHITESPACE_EDGES, "");
}

function collapseUnicodeWhitespace(value: string): string {
  return value.replace(UNICODE_WHITESPACE_RUN, " ");
}

/** Case, whitespace and sentence punctuation do not count (INP-001). */
function normalizeStructure(value: string): string {
  const normalized = value.normalize("NFC");
  return removeSentencePunctuation(normalized).toLocaleLowerCase("es");
}

function normalizeWritingWhitespace(value: string): string {
  return collapseUnicodeWhitespace(trimUnicodeWhitespace(value));
}

function foldMarkedLetters(value: string): string {
  return value.replace(MARKED_LETTER, (marked) => FOLDED_LETTERS[marked]);
}

function removeSentencePunctuation(value: string): string {
  return normalizeWritingWhitespace(value.replace(SENTENCE_PUNCTUATION, ""));
}

function foldWritingForm(structurallyNormalized: string): string {
  return foldMarkedLetters(structurallyNormalized);
}

export function evaluateTypedAnswer(
  item: ReviewItem,
  submitted: string,
): TypedEvaluation {
  const candidates = [item.targetEs, ...(item.acceptedVariants ?? [])];
  const normalizedSubmission = normalizeStructure(submitted);
  const normalizedCandidates = candidates.map(normalizeStructure);

  // Prefer the candidate written exactly like the submission (incl. punctuation),
  // so a learner who typed an accepted variant sees no correction.
  const exactSubmission = normalizeWritingWhitespace(submitted.normalize("NFC")).toLocaleLowerCase("es");
  const exactMatchIndex = candidates.findIndex(
    (candidate) =>
      normalizeWritingWhitespace(candidate.normalize("NFC")).toLocaleLowerCase("es") === exactSubmission,
  );
  const structuralMatchIndex =
    exactMatchIndex >= 0
      ? exactMatchIndex
      : normalizedCandidates.findIndex((candidate) => candidate === normalizedSubmission);
  if (structuralMatchIndex >= 0) {
    return {
      status: "correct",
      submitted,
      canonicalAnswer: item.targetEs,
      matchedAnswer: candidates[structuralMatchIndex],
      matchedCandidateIndex: structuralMatchIndex,
      issues: [],
    };
  }

  const foldedSubmission = foldWritingForm(normalizedSubmission);
  let selected:
    | {
        candidate: string;
        index: number;
        issues: WritingIssue[];
      }
    | undefined;

  normalizedCandidates.forEach((normalizedCandidate, index) => {
    if (foldWritingForm(normalizedCandidate) !== foldedSubmission) {
      return;
    }

    const issues: WritingIssue[] = ["diacritics"];
    if (selected == null) {
      selected = {
        candidate: candidates[index],
        index,
        issues,
      };
    }
  });

  if (selected != null) {
    return {
      status: "correct_with_writing_attention",
      submitted,
      canonicalAnswer: item.targetEs,
      matchedAnswer: selected.candidate,
      matchedCandidateIndex: selected.index,
      issues: selected.issues,
    };
  }

  return {
    status: "not_accepted",
    submitted,
    canonicalAnswer: item.targetEs,
    matchedAnswer: null,
    matchedCandidateIndex: null,
    issues: [],
  };
}
