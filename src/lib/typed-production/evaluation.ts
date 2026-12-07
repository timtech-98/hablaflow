import type { ReviewItem } from "@/lib/types";

export type TypedEvaluationStatus =
  | "correct"
  | "correct_with_writing_attention"
  | "not_accepted";

export type WritingIssue = "diacritics" | "sentence_punctuation";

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
const MARKED_VOWEL = /[áéíóúü]/gu;
const SENTENCE_PUNCTUATION = /[¿?¡!.,;:…]/gu;

const FOLDED_VOWELS: Readonly<Record<string, string>> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ü: "u",
};

function trimUnicodeWhitespace(value: string): string {
  return value.replace(UNICODE_WHITESPACE_EDGES, "");
}

function collapseUnicodeWhitespace(value: string): string {
  return value.replace(UNICODE_WHITESPACE_RUN, " ");
}

function normalizeStructure(value: string): string {
  const normalized = value.normalize("NFC");
  const trimmed = trimUnicodeWhitespace(normalized);
  return collapseUnicodeWhitespace(trimmed).toLocaleLowerCase("es");
}

function normalizeWritingWhitespace(value: string): string {
  return collapseUnicodeWhitespace(trimUnicodeWhitespace(value));
}

function foldMarkedVowels(value: string): string {
  return value.replace(
    MARKED_VOWEL,
    (markedVowel) => FOLDED_VOWELS[markedVowel],
  );
}

function removeSentencePunctuation(value: string): string {
  return normalizeWritingWhitespace(value.replace(SENTENCE_PUNCTUATION, ""));
}

function foldWritingForm(structurallyNormalized: string): string {
  return removeSentencePunctuation(foldMarkedVowels(structurallyNormalized));
}

function classifyWritingIssues(
  normalizedSubmission: string,
  normalizedCandidate: string,
): WritingIssue[] {
  const issues: WritingIssue[] = [];

  const submissionWithoutPunctuation = removeSentencePunctuation(
    normalizedSubmission,
  );
  const candidateWithoutPunctuation = removeSentencePunctuation(
    normalizedCandidate,
  );
  if (
    submissionWithoutPunctuation !== candidateWithoutPunctuation &&
    foldMarkedVowels(submissionWithoutPunctuation) ===
      foldMarkedVowels(candidateWithoutPunctuation)
  ) {
    issues.push("diacritics");
  }

  const submissionWithFoldedVowels = foldMarkedVowels(normalizedSubmission);
  const candidateWithFoldedVowels = foldMarkedVowels(normalizedCandidate);
  if (
    submissionWithFoldedVowels !== candidateWithFoldedVowels &&
    removeSentencePunctuation(submissionWithFoldedVowels) ===
      removeSentencePunctuation(candidateWithFoldedVowels)
  ) {
    issues.push("sentence_punctuation");
  }

  return issues;
}

export function evaluateTypedAnswer(
  item: ReviewItem,
  submitted: string,
): TypedEvaluation {
  const candidates = [item.targetEs, ...(item.acceptedVariants ?? [])];
  const normalizedSubmission = normalizeStructure(submitted);
  const normalizedCandidates = candidates.map(normalizeStructure);

  const structuralMatchIndex = normalizedCandidates.findIndex(
    (candidate) => candidate === normalizedSubmission,
  );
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

    const issues = classifyWritingIssues(
      normalizedSubmission,
      normalizedCandidate,
    );
    if (selected == null || issues.length < selected.issues.length) {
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
