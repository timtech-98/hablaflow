import type { ReviewItem } from "@/lib/types";

export const politenessItems: ReviewItem[] = [
  {
    id: "es-017",
    promptDe: "Du möchtest dich bei jemandem bedanken.",
    targetEs: "Muchas gracias.",
    acceptedVariants: ["Gracias.", "Muchísimas gracias."],
    explanation: "'Gracias' = Danke. 'Muchas gracias' = Vielen Dank.",
    cefrLevel: "A1",
    tags: ["politeness", "social"],
  },
  {
    id: "es-018",
    promptDe: "Du möchtest dich freundlich verabschieden.",
    targetEs: "¡Hasta luego!",
    acceptedVariants: ["¡Adiós!", "¡Hasta pronto!", "¡Nos vemos!"],
    explanation:
      "'Hasta luego' = Bis später. 'Adiós' = Auf Wiedersehen. '¡Nos vemos!' = Wir sehen uns!",
    cefrLevel: "A1",
    tags: ["greeting", "social"],
  },
  {
    id: "es-019",
    promptDe: "Du möchtest jemanden fragen, wie es ihm geht.",
    targetEs: "¿Cómo está?",
    acceptedVariants: ["¿Cómo estás?", "¿Qué tal?"],
    explanation:
      "'¿Cómo está?' = Wie geht es Ihnen? (formal). '¿Qué tal?' = Wie geht's? (informell, sehr gebräuchlich).",
    cefrLevel: "A1",
    tags: ["social", "question"],
  },
  {
    id: "es-020",
    promptDe:
      "Jemand fragt, wie es dir geht. Du möchtest sagen, dass es dir gut geht, und höflich zurückfragen.",
    targetEs: "Bien, gracias. ¿Y usted?",
    acceptedVariants: ["Muy bien, gracias. ¿Y tú?", "Bien, ¿y tú?"],
    explanation:
      "'Bien' = gut. '¿Y usted?' = Und Ihnen? (formal). '¿Y tú?' = Und dir? (informell).",
    cefrLevel: "A1",
    tags: ["social", "statement"],
  },
  {
    id: "es-021",
    promptDe: "Jemand bedankt sich bei dir. Du möchtest höflich antworten.",
    targetEs: "De nada.",
    acceptedVariants: ["No hay de qué."],
    explanation: "'De nada' = Gern geschehen / Nichts zu danken.",
    cefrLevel: "A1",
    tags: ["politeness", "social"],
  },
  {
    id: "es-022",
    promptDe:
      "Du hast jemanden versehentlich angerempelt und möchtest dich entschuldigen.",
    targetEs: "¡Perdón!",
    acceptedVariants: ["¡Perdone!", "Disculpe.", "Lo siento."],
    explanation:
      "'¡Perdón!' = Verzeihung — die häufigste spontane Entschuldigung. 'Lo siento' = Es tut mir leid (stärker, eher bei ernsteren Situationen).",
    cefrLevel: "A1",
    tags: ["politeness", "social"],
  },
  {
    id: "es-023",
    promptDe: "Du möchtest fragen, ob jemand Englisch spricht.",
    targetEs: "¿Habla inglés?",
    acceptedVariants: ["¿Habla usted inglés?", "¿Hablas inglés?"],
    explanation:
      "'Hablar' = sprechen. 'Inglés' = Englisch. Nützlich als Notfall-Kommunikationsstrategie.",
    cefrLevel: "A1",
    tags: ["communication", "question"],
  },
];
