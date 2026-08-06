import type { ReviewItem } from "@/lib/types";

export const timeItems: ReviewItem[] = [
  {
    id: "es-011",
    promptDe: "Du möchtest wissen, wie spät es ist.",
    targetEs: "¿Qué hora es?",
    acceptedVariants: ["¿Tiene hora?"],
    explanation: "'Qué hora es' = Wie spät ist es. 'Tener hora' = die Uhrzeit haben (umgangssprachlich).",
    cefrLevel: "A1",
    tags: ["time", "question"],
  },
  {
    id: "es-012",
    promptDe: "Du möchtest wissen, um wie viel Uhr ein Geschäft öffnet.",
    targetEs: "¿A qué hora abre?",
    acceptedVariants: ["¿A qué hora abren?"],
    explanation: "'A qué hora' = Um wie viel Uhr. 'Abrir' = öffnen.",
    cefrLevel: "A1",
    tags: ["time", "question", "shopping"],
  },
  {
    id: "es-013",
    promptDe: "Du möchtest sagen, dass du morgen um zehn Uhr einen Termin hast.",
    targetEs: "Tengo una cita mañana a las diez.",
    acceptedVariants: ["Mañana tengo una cita a las diez."],
    explanation: "'Tener una cita' = einen Termin haben. 'A las diez' = um zehn Uhr.",
    cefrLevel: "A1",
    tags: ["time", "appointment", "statement"],
  },
];
