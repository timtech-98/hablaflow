import type { ReviewItem } from "@/lib/types";

export const restaurantItems: ReviewItem[] = [
  {
    id: "voc-001-02",
    promptDe:
      "Du möchtest im Restaurant höflich nach der Rechnung fragen.",
    targetEs: "¿Me trae la cuenta, por favor?",
    acceptedVariants: ["La cuenta, por favor."],
    explanation: "'La cuenta' = die Rechnung. 'Traer' = bringen.",
    cefrLevel: "A1",
    tags: ["restaurant", "request"],
  },
  {
    id: "voc-001-03",
    promptDe: "Du möchtest in einem Café einen Kaffee mit Milch bestellen.",
    targetEs: "Un café con leche, por favor.",
    acceptedVariants: [
      "¿Me da un café con leche, por favor?",
      "¿Me regala un café con leche, por favor?",
      "¿Me pone un café con leche, por favor?",
    ],
    explanation:
      "'Con leche' = mit Milch. In Spanien bestellt man oft mit '¿Me pone…?', in Lateinamerika mit '¿Me da…?' (Costa Rica: '¿Me regala…?').",
    cefrLevel: "A1",
    tags: ["café", "ordering", "request"],
  },
  {
    id: "voc-001-07",
    promptDe:
      "Du möchtest in einem Restaurant sagen, dass du gerne Wasser hättest.",
    targetEs: "Me gustaría un vaso de agua, por favor.",
    acceptedVariants: [
      "Un agua, por favor.",
      "Quisiera un vaso de agua, por favor.",
    ],
    explanation:
      "'Me gustaría' = Ich hätte gerne. 'Un vaso de agua' = ein Glas Wasser.",
    cefrLevel: "A1",
    tags: ["restaurant", "request", "ordering"],
  },
];
