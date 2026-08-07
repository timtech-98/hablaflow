import type { ReviewItem } from "@/lib/types";

export const socialItems: ReviewItem[] = [
  {
    id: "es-056",
    promptDe: "Du möchtest jemandem vorschlagen, zusammen essen zu gehen.",
    targetEs: "¿Vamos a cenar?",
    acceptedVariants: ["¿Quieres ir a cenar?", "¿Cenamos juntos?"],
    explanation: "'¿Vamos a...?' = Gehen wir...? / Sollen wir...? 'Cenar' = abendessen.",
    cefrLevel: "A1",
    tags: ["social", "question", "plans"],
  },
  {
    id: "es-057",
    promptDe: "Jemand schlägt etwas vor und du findest die Idee gut.",
    targetEs: "¡Sí, buena idea!",
    acceptedVariants: ["¡Claro!", "¡Vale!", "¡Perfecto!"],
    explanation: "'Buena idea' = gute Idee. '¡Vale!' = OK/In Ordnung (Spanien). '¡Claro!' = Klar/Natürlich. Auch nützlich: '¡Me parece bien!' = Das finde ich gut!",
    cefrLevel: "A1",
    tags: ["social", "statement", "plans"],
  },
  {
    id: "es-058",
    promptDe: "Du möchtest vorschlagen, sich um acht Uhr zu treffen.",
    targetEs: "¿Quedamos a las ocho?",
    acceptedVariants: ["¿Nos vemos a las ocho?", "A las ocho, ¿te parece bien?"],
    explanation: "'Quedar' = sich verabreden/treffen. 'A las ocho' = um acht Uhr.",
    cefrLevel: "A1",
    tags: ["social", "question", "time", "plans"],
  },
  {
    id: "es-059",
    promptDe: "Jemand lädt dich ein, aber du kannst leider nicht.",
    targetEs: "Lo siento, no puedo.",
    acceptedVariants: ["No puedo, lo siento.", "Me encantaría, pero no puedo."],
    explanation: "'No puedo' = Ich kann nicht. 'Me encantaría, pero...' = Ich würde gerne, aber... (höflicher).",
    cefrLevel: "A1",
    tags: ["social", "statement", "plans"],
  },
  {
    id: "es-060",
    promptDe: "Du hast dich mit jemandem verabredet und möchtest wissen, wo ihr euch treffen sollt.",
    targetEs: "¿Dónde quedamos?",
    acceptedVariants: ["¿Dónde nos vemos?", "¿En qué lugar quedamos?"],
    explanation: "'¿Dónde quedamos?' = Wo treffen wir uns? 'Quedar' = sich treffen/verabreden.",
    cefrLevel: "A1",
    tags: ["social", "question", "plans"],
  },
];
