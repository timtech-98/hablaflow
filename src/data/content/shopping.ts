import type { ReviewItem } from "@/lib/types";

export const shoppingItems: ReviewItem[] = [
  {
    id: "es-031",
    promptDe:
      "Ein Verkäufer fragt, ob er dir helfen kann. Du möchtest sagen, dass du dich nur umschaust.",
    targetEs: "Solo estoy mirando, gracias.",
    acceptedVariants: ["Solo miro, gracias.", "Estoy mirando, gracias."],
    explanation:
      "'Mirar' = schauen. 'Solo' = nur. Höfliche Art, einen Verkäufer freundlich abzulehnen.",
    cefrLevel: "A1",
    tags: ["shopping", "statement"],
  },
  {
    id: "es-032",
    promptDe: "Du möchtest fragen, ob es das auch in einer anderen Größe gibt.",
    targetEs: "¿Lo tiene en otra talla?",
    acceptedVariants: ["¿Tiene una talla más grande?", "¿Tiene una talla más pequeña?"],
    explanation:
      "'Talla' = Kleidergröße. 'Otro/a' = andere/r. 'Más grande' = größer. 'Más pequeño' = kleiner.",
    cefrLevel: "A1",
    tags: ["shopping", "question"],
  },
  {
    id: "es-033",
    promptDe: "Du hast dich entschieden und möchtest sagen, dass du diesen Artikel nimmst.",
    targetEs: "Me llevo esto.",
    acceptedVariants: ["Me lo llevo.", "Quiero comprar esto."],
    explanation:
      "'Llevarse' = mitnehmen — in Geschäften: 'ich nehme das'. 'Esto' = dies/das hier.",
    cefrLevel: "A1",
    tags: ["shopping", "statement"],
  },
  {
    id: "es-034",
    promptDe: "Du möchtest an der Kasse wissen, wie viel alles zusammen kostet.",
    targetEs: "¿Cuánto es en total?",
    acceptedVariants: ["¿Cuánto es?", "¿Cuánto le debo?"],
    explanation:
      "'En total' = insgesamt. '¿Cuánto le debo?' = Wie viel schulde ich Ihnen? (höflich).",
    cefrLevel: "A1",
    tags: ["shopping", "question", "price"],
  },
  {
    id: "es-035",
    promptDe: "Du möchtest fragen, ob du mit Karte bezahlen kannst.",
    targetEs: "¿Puedo pagar con tarjeta?",
    acceptedVariants: ["¿Aceptan tarjeta?", "¿Se puede pagar con tarjeta?"],
    explanation: "'Pagar' = bezahlen. 'Tarjeta' = Karte. 'Con' = mit.",
    cefrLevel: "A1",
    tags: ["shopping", "question", "payment"],
  },
  {
    id: "es-036",
    promptDe:
      "Du findest etwas zu teuer und möchtest fragen, ob es etwas Günstigeres gibt.",
    targetEs: "¿Tiene algo más barato?",
    acceptedVariants: ["¿Hay algo más barato?"],
    explanation:
      "'Barato' = günstig. 'Más barato' = günstiger. 'Caro' = teuer. 'Demasiado' = zu (viel).",
    cefrLevel: "A1",
    tags: ["shopping", "question", "price"],
  },
  {
    id: "es-037",
    promptDe: "Du hast deine Einkäufe und möchtest fragen, wo du bezahlen kannst.",
    targetEs: "¿Dónde puedo pagar?",
    acceptedVariants: ["¿Dónde está la caja?", "¿Dónde se paga?"],
    explanation: "'Pagar' = bezahlen. 'La caja' = die Kasse.",
    cefrLevel: "A1",
    tags: ["shopping", "question"],
  },
];
