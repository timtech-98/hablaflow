/**
 * Content model for learning units (UNIT-001, ADR-006, ADR-007).
 *
 * A unit = one scenario + 2–3 patterns, run as:
 * understand → notice → build → apply → fluency → finish.
 *
 * Every productive prompt is expressed as a ReviewItem so the existing
 * deterministic evaluator (`evaluateTypedAnswer`) and the shared review
 * schedule can be reused unchanged.
 */

import type { ReviewItem } from "@/lib/types";

/** "partner" = the other person in the scene, "learner" = the learner's role. */
export type DialogueSpeaker = "partner" | "learner";

export interface DialogueLine {
  speaker: DialogueSpeaker;
  /** Spanish line (shown, spoken via TTS). */
  es: string;
  /** German translation (hidden until requested). */
  de: string;
}

export interface ComprehensionQuestion {
  /** Question in German about the dialogue. */
  questionDe: string;
  /** Answer options in German (3). */
  optionsDe: string[];
  /** Index into optionsDe. */
  correctIndex: number;
  /** One-sentence German explanation shown after answering. */
  explanationDe: string;
}

export interface UnitPattern {
  /** Stable id, e.g. "u01-p1". */
  id: string;
  /** The reusable frame with a slot, e.g. "Me llamo ___." */
  frame: string;
  /** What the pattern is for, in German. */
  meaningDe: string;
  /** Short explicit grammar/usage note in German (1–3 sentences). */
  noteDe: string;
  /** Exact substrings of dialogue lines that use this pattern (for highlighting). */
  dialogueExamples: string[];
  /** Build-step prompts: German cue → Spanish sentence using the pattern. */
  drills: ReviewItem[];
  /** Repaso units only (REP-001): the unit this frame comes from. */
  sourceUnitId?: string;
}

export interface RolePlayTurn {
  /** What the partner says before the learner's turn (Spanish). */
  partnerEs: string;
  /** German translation of the partner line. */
  partnerDe: string;
  /** The learner's turn: promptDe = German cue, targetEs/variants = accepted answers. */
  learner: ReviewItem;
}

/** Person labels for `VerbForms.forms`, in order (FORM-001). */
export const PERSONS = [
  "yo",
  "tú",
  "él / ella / usted",
  "nosotros / nosotras",
  "vosotros / vosotras",
  "ellos / ellas / ustedes",
] as const;

/** One verb of the unit in all six persons, drilled in sentences (FORM-001, ADR-012). */
export interface VerbForms {
  /** Infinitive, e.g. "tener". */
  verb: string;
  /** German meaning, e.g. "haben". */
  meaningDe: string;
  /** Tense label in German, e.g. "Präsens". */
  tenseDe: string;
  /** Six forms in `PERSONS` order. */
  forms: readonly [string, string, string, string, string, string];
  /** Short German note on the pattern of the forms. */
  noteDe: string;
  /** 4 gap-sentence drills, ids `uNN-f-dN`. */
  drills: ReviewItem[];
}

/** Step „Frei sprechen“ (SPK-003, ADR-012): open task, not evaluated. */
export interface FreeSpeakingTask {
  /** German task about the learner's own life, e.g. „Erzähl von deiner Familie …“. */
  promptDe: string;
  /** Spanish model answer, 3–5 sentences, using the unit's frames. */
  modelEs: string;
  /** German translation of the model answer. */
  modelDe: string;
}

export interface LearningUnit {
  /** Stable id, e.g. "u01" or "r01". Order of `units` array defines recommended order. */
  id: string;
  /** "repaso" = review unit that mixes three earlier units (REP-001, ADR-012 §2). Default "unit". */
  kind?: "unit" | "repaso";
  /** Repaso units only: ids of the three units it recycles. */
  recycles?: string[];
  /** Short German title, e.g. "Sich vorstellen". */
  titleDe: string;
  /** Spanish scene title, shown on the unit's poster (UI-003). */
  titleEs: string;
  /** One-sentence German scene description. */
  scenarioDe: string;
  /** German can-do goal: "Nach dieser Einheit kannst du …". */
  goalDe: string;
  cefrLevel: "A1" | "A2";
  /** German label of the partner role, e.g. "Kellnerin". */
  partnerRoleDe: string;
  /** Step 1: input dialogue (6–10 lines). */
  dialogue: DialogueLine[];
  /** Step „Wörter“ (VOC-009): 10 key words or chunks from the unit, ids `uNN-wNN`. */
  vocabulary: ReviewItem[];
  /** Step 1: comprehension check (2 questions). */
  comprehension: ComprehensionQuestion[];
  /** Steps 2 + 3: patterns with notes and drills. */
  patterns: UnitPattern[];
  /** Step 4: guided role-play. */
  rolePlay: {
    introDe: string;
    turns: RolePlayTurn[];
  };
  /** Forms in „Bemerken“ and „Bilden“ (FORM-001); absent for repaso units. */
  forms?: VerbForms;
  /** Step „Frei sprechen“ (SPK-003). */
  freeSpeaking: FreeSpeakingTask;
  /**
   * Step 6: ids of drill/role-play items that enter the shared review
   * schedule when the unit is finished.
   */
  reviewItemIds: string[];
}
