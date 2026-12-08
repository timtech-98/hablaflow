import type { ReviewItem } from "@/lib/types";

/**
 * Compact constructor for unit review items (drills and role-play turns).
 * The unit id is derived from the item id prefix ("u01-…" → "u01").
 */
export function unitItem(
  id: string,
  promptDe: string,
  targetEs: string,
  acceptedVariants: string[] = [],
  explanation?: string,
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
    cefrLevel: "A1",
    tags: ["unit", unitId],
  };
}
