import type { ReviewItem } from "@/lib/types";

export const personalItems: ReviewItem[] = [
  {
    id: "es-014",
    promptDe: "Jemand fragt dich, woher du kommst, und du möchtest antworten, dass du aus Deutschland bist.",
    targetEs: "Soy de Alemania.",
    acceptedVariants: ["Vengo de Alemania."],
    explanation: "'Soy de' = Ich bin aus/komme aus. 'Venir de' = kommen aus.",
    cefrLevel: "A1",
    tags: ["personal", "introduction", "statement"],
  },
  {
    id: "es-015",
    promptDe: "Du möchtest sagen, dass du ein bisschen Spanisch sprichst.",
    targetEs: "Hablo un poco de español.",
    acceptedVariants: ["Sé un poco de español."],
    explanation: "'Hablar' = sprechen. 'Un poco de' = ein bisschen.",
    cefrLevel: "A1",
    tags: ["personal", "communication", "statement"],
  },
  {
    id: "es-016",
    promptDe: "Du möchtest jemanden höflich nach seinem Namen fragen.",
    targetEs: "¿Cómo se llama?",
    acceptedVariants: ["¿Cómo te llamas?", "¿Cuál es su nombre?"],
    explanation: "'Cómo se llama' = Wie heißen Sie (formal). 'Cómo te llamas' = Wie heißt du (informal).",
    cefrLevel: "A1",
    tags: ["personal", "question", "introduction"],
  },
];
