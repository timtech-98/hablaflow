import type { CefrLevel, ReviewItem } from "@/lib/types";

/**
 * Compact constructor for A1 unit review items (drills and role-play turns).
 * The unit id is derived from the item id prefix ("u01-…" → "u01").
 */
export function unitItem(
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return buildItem("A1", id, promptDe, targetEs, acceptedVariants, explanation);
}

/** Same as `unitItem`, for A2 units (CONT-002). */
export function unitItemA2(
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return buildItem("A2", id, promptDe, targetEs, acceptedVariants, explanation);
}

/** Vocabulary item of a unit (VOC-009): German meaning → Spanish word with article. */
export function unitWord(
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return withWordTag(buildItem("A1", id, promptDe, targetEs, acceptedVariants, explanation));
}

/** Same as `unitWord`, for A2 units. */
export function unitWordA2(
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return withWordTag(buildItem("A2", id, promptDe, targetEs, acceptedVariants, explanation));
}

/** German person cue for form drills (FORM-001). */
export type PersonCue = "ich" | "du" | "er/sie" | "Sie" | "wir" | "ihr" | "sie (Mehrzahl)";

/**
 * Gap-sentence drill for the unit's verb forms (FORM-001). Accepts the full
 * sentence, the bare form, and the caller's extra variants (e.g. the
 * Latin American „ustedes“ sentence for an „ihr“ drill).
 */
export function formDrill(
  id: string,
  verb: string,
  person: PersonCue,
  gapEs: string,
  targetEs: string,
  form: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return buildFormDrill("A1", id, verb, person, gapEs, targetEs, form, acceptedVariants, explanation);
}

/** Same as `formDrill`, for A2 units. */
export function formDrillA2(
  id: string,
  verb: string,
  person: PersonCue,
  gapEs: string,
  targetEs: string,
  form: string,
  acceptedVariants: string[] = [],
  explanation?: string,
): ReviewItem {
  return buildFormDrill("A2", id, verb, person, gapEs, targetEs, form, acceptedVariants, explanation);
}

function buildFormDrill(
  cefrLevel: CefrLevel,
  id: string,
  verb: string,
  person: PersonCue,
  gapEs: string,
  targetEs: string,
  form: string,
  acceptedVariants: string[],
  explanation: string | undefined,
): ReviewItem {
  const item = buildItem(
    cefrLevel,
    id,
    `Setz „${verb}“ ein – ${person}: „${gapEs}“`,
    targetEs,
    [form, ...acceptedVariants],
    explanation,
  );
  // Verb and person drive the selection and the hint in „Bilden“ (ADR-013).
  return { ...item, tags: [...item.tags, "form", `verb:${verb}`, `person:${person}`] };
}

function withWordTag(item: ReviewItem): ReviewItem {
  return { ...item, tags: [...item.tags, "word"] };
}

function buildItem(
  cefrLevel: CefrLevel,
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[],
  explanation: string | undefined,
): ReviewItem {
  const unitId = id.split("-")[0];
  // Generated variant lists may repeat the target or each other.
  acceptedVariants = [...new Set(acceptedVariants)].filter((variant) => variant !== targetEs);
  return {
    id,
    promptDe,
    targetEs,
    ...(acceptedVariants.length > 0 ? { acceptedVariants } : {}),
    ...(explanation != null ? { explanation } : {}),
    cefrLevel,
    tags: ["unit", unitId],
  };
}
