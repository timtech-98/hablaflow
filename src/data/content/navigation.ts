import type { ReviewItem } from "@/lib/types";

export const navigationItems: ReviewItem[] = [
  {
    id: "voc-001-04",
    promptDe: "Du möchtest wissen, wie viel etwas kostet.",
    targetEs: "¿Cuánto cuesta?",
    acceptedVariants: ["¿Cuánto vale?"],
    explanation: "'Cuánto' = wie viel. 'Costar' und 'valer' = kosten.",
    cefrLevel: "A1",
    tags: ["shopping", "question", "price"],
  },
  {
    id: "voc-001-05",
    promptDe: "Du suchst die Toilette und möchtest fragen, wo sie ist.",
    targetEs: "Perdone, ¿dónde está el baño?",
    acceptedVariants: [
      "¿Dónde están los baños?",
      "¿Dónde está el baño, por favor?",
    ],
    explanation:
      "'Perdone' = Entschuldigung (höflich). 'Dónde está' = wo ist.",
    cefrLevel: "A1",
    tags: ["location", "question", "navigation"],
  },
  {
    id: "voc-001-09",
    promptDe:
      "Du suchst den Bahnhof und möchtest jemanden nach dem Weg fragen.",
    targetEs: "Perdone, ¿dónde está la estación de tren?",
    acceptedVariants: ["Disculpe, ¿dónde está la estación?"],
    explanation:
      "'La estación de tren' = der Bahnhof. 'Perdone/Disculpe' = Entschuldigung.",
    cefrLevel: "A1",
    tags: ["navigation", "question", "location"],
  },
];
