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
      "Disculpe, ¿dónde está el baño?",
      "¿Dónde están los baños?",
      "¿Dónde está el baño, por favor?",
    ],
    explanation:
      "'Perdone' = Entschuldigung (höflich). In Lateinamerika sagt man eher 'Disculpe' – beides ist richtig. 'Dónde está' = wo ist.",
    cefrLevel: "A1",
    tags: ["location", "question", "navigation"],
  },
  {
    id: "voc-001-09",
    promptDe:
      "Du suchst den Bahnhof und möchtest jemanden nach dem Weg fragen.",
    targetEs: "Perdone, ¿dónde está la estación de tren?",
    acceptedVariants: [
      "Disculpe, ¿dónde está la estación?",
      "Disculpe, ¿dónde está la estación de tren?",
    ],
    explanation:
      "'La estación de tren' = der Bahnhof. 'Perdone' = Entschuldigung; in Lateinamerika sagt man eher 'Disculpe'.",
    cefrLevel: "A1",
    tags: ["navigation", "question", "location"],
  },
];
