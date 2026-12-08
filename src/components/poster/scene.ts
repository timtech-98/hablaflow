/**
 * Poster color per unit (UI-003 „Cartel de la Movida“). Each pair passes
 * 4.5:1 for body text: white on fucsia/cobalto/verde/violeta, ink on
 * amarillo/naranja. Units beyond the list cycle through it.
 */
export interface SceneColors {
  /** background utility */
  bg: string;
  /** text color utility on that background */
  fg: string;
  /** muted text on the background (still ≥ 4.5:1) */
  fgMuted: string;
  /** raw hex for inline use (e.g. SVG) */
  hex: string;
}

const SCENES: readonly SceneColors[] = [
  { bg: "bg-fucsia", fg: "text-white", fgMuted: "text-white", hex: "#d1006f" },
  { bg: "bg-amarillo", fg: "text-ink", fgMuted: "text-ink/80", hex: "#ffc700" },
  { bg: "bg-cobalto", fg: "text-white", fgMuted: "text-white/90", hex: "#1f3fbf" },
  { bg: "bg-naranja", fg: "text-ink", fgMuted: "text-ink/85", hex: "#ff5a1f" },
  { bg: "bg-violeta", fg: "text-white", fgMuted: "text-white/90", hex: "#6e2bd9" },
  { bg: "bg-verde", fg: "text-white", fgMuted: "text-white", hex: "#00804d" },
];

export function sceneColors(index: number): SceneColors {
  return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length];
}

/** Two-digit scene number, e.g. 2 → "02". */
export function sceneNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
