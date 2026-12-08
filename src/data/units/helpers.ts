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
