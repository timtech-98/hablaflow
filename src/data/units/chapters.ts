import { groupChapters } from "@/lib/units/chapters";
import type { ChapterTitle } from "@/lib/units/chapters";
import { units } from "./index";

/** Chapter titles, keyed by the repaso that closes the chapter (PATH-001). */
const CHAPTER_TITLES: Record<string, ChapterTitle> = {
  r01: { titleEs: "Primeros pasos", titleDe: "Erste Schritte" },
  r02: { titleEs: "Día a día", titleDe: "Uhrzeit, Wege und Alltag" },
  r03: { titleEs: "Llegar y quedarse", titleDe: "Ankommen und wohnen" },
  r04: { titleEs: "Fuera de casa", titleDe: "Freizeit und unterwegs" },
  r05: { titleEs: "Trabajo y planes", titleDe: "Arbeit, Reisen und Pläne" },
  r06: { titleEs: "Resolver y charlar", titleDe: "Probleme lösen und plaudern" },
  r07: { titleEs: "Antes y ahora", titleDe: "Beschreiben und von früher erzählen" },
  r08: { titleEs: "Contar historias", titleDe: "Erzählen, wünschen, raten" },
};

/** Title for units after the last repaso (none today). */
const OPEN_CHAPTER: ChapterTitle = { titleEs: "Lo que viene", titleDe: "Neue Szenen" };

export const chapters = groupChapters(units, CHAPTER_TITLES, OPEN_CHAPTER);
