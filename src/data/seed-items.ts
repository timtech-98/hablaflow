import type { ReviewItem } from "@/lib/types";

/**
 * Seed vocabulary for VOC-001: 10 A1-level items for active Spanish production.
 *
 * Each item presents a communicative situation in German.
 * The learner attempts to produce the target Spanish chunk/sentence.
 *
 * Content guidelines applied:
 * - Broadly understandable Spanish (no dialect-specific forms).
 * - Useful real-world communicative functions.
 * - Chunks/sentences, not isolated word-translation pairs.
 * - Prompts describe intent without revealing the Spanish answer.
 */
export const seedItems: ReviewItem[] = [
  {
    id: "voc-001-01",
    promptDe:
      "Du verstehst nicht, was jemand gesagt hat, und möchtest das höflich sagen.",
    targetEs: "No entiendo. ¿Puede repetir, por favor?",
    acceptedVariants: ["No he entendido. ¿Puede repetir?"],
    explanation:
      "'No entiendo' = Ich verstehe nicht. 'Repetir' = wiederholen.",
    cefrLevel: "A1",
    tags: ["communication", "request", "comprehension"],
  },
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
    acceptedVariants: ["¿Me pone un café con leche, por favor?"],
    explanation: "'Con leche' = mit Milch. 'Poner' wird beim Bestellen verwendet.",
    cefrLevel: "A1",
    tags: ["café", "ordering", "request"],
  },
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
    id: "voc-001-06",
    promptDe:
      "Du triffst jemanden zum ersten Mal und möchtest dich höflich vorstellen.",
    targetEs: "Hola, mucho gusto. Me llamo...",
    acceptedVariants: ["Hola, me llamo... Encantado."],
    explanation:
      "'Mucho gusto' = Freut mich. 'Me llamo' = Ich heiße.",
    cefrLevel: "A1",
    tags: ["greeting", "introduction"],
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
  {
    id: "voc-001-08",
    promptDe:
      "Jemand spricht zu schnell. Du möchtest höflich bitten, langsamer zu sprechen.",
    targetEs: "¿Puede hablar más despacio, por favor?",
    acceptedVariants: ["Más despacio, por favor."],
    explanation:
      "'Más despacio' = langsamer. 'Hablar' = sprechen.",
    cefrLevel: "A1",
    tags: ["communication", "request", "comprehension"],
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
  {
    id: "voc-001-10",
    promptDe: "Du brauchst Hilfe und möchtest jemanden höflich darum bitten.",
    targetEs: "¿Me puede ayudar, por favor?",
    acceptedVariants: ["Necesito ayuda, por favor."],
    explanation:
      "'Ayudar' = helfen. 'Necesitar' = brauchen.",
    cefrLevel: "A1",
    tags: ["request", "communication"],
  },
];
