import type { ReviewItem } from "@/lib/types";

export const foodItems: ReviewItem[] = [
  {
    id: "es-024",
    promptDe: "Du möchtest in einer Bar ein Bier bestellen.",
    targetEs: "Una cerveza, por favor.",
    acceptedVariants: ["¿Me pone una cerveza?", "Ponme una cerveza, por favor."],
    explanation:
      "'Cerveza' = Bier. 'Poner' wird in Spanien oft beim Bestellen an der Theke verwendet.",
    cefrLevel: "A1",
    tags: ["restaurant", "ordering"],
  },
  {
    id: "es-025",
    promptDe: "Du möchtest den Kellner nach der Speisekarte fragen.",
    targetEs: "La carta, por favor.",
    acceptedVariants: [
      "¿Me trae la carta, por favor?",
      "¿Tiene la carta?",
      "El menú, por favor.",
    ],
    explanation:
      "'La carta' = die Speisekarte (Spanien). 'El menú' wird auch verwendet, besonders in Lateinamerika.",
    cefrLevel: "A1",
    tags: ["restaurant", "request"],
  },
  {
    id: "es-026",
    promptDe: "Du möchtest den Kellner fragen, was er empfiehlt.",
    targetEs: "¿Qué me recomienda?",
    acceptedVariants: ["¿Qué recomienda?", "¿Qué nos recomienda?"],
    explanation: "'Recomendar' = empfehlen. Eine höfliche Art, sich beraten zu lassen.",
    cefrLevel: "A1",
    tags: ["restaurant", "question"],
  },
  {
    id: "es-027",
    promptDe: "Du möchtest das Tagesgericht bestellen.",
    targetEs: "El menú del día, por favor.",
    acceptedVariants: ["Quiero el menú del día.", "Me pone el menú del día."],
    explanation:
      "'Menú del día' = Tagesmenü — ein festes Angebot mit Vorspeise, Hauptgericht und Dessert, typisch in Spanien.",
    cefrLevel: "A1",
    tags: ["restaurant", "ordering", "food"],
  },
  {
    id: "es-028",
    promptDe: "Du möchtest im Restaurant sagen, dass du Vegetarier bist.",
    targetEs: "Soy vegetariano.",
    acceptedVariants: ["Soy vegetariana."],
    explanation:
      "'Vegetariano/a' = Vegetarier(in). Nützliche Alternative: 'No como carne' = Ich esse kein Fleisch — bedeutungsähnlich, aber keine Identitätsaussage.",
    cefrLevel: "A1",
    tags: ["restaurant", "statement", "food"],
  },
  {
    id: "es-029",
    promptDe:
      "Du hast eine Allergie und möchtest fragen, ob ein Gericht Nüsse enthält.",
    targetEs: "¿Lleva frutos secos?",
    acceptedVariants: ["¿Tiene frutos secos?", "¿Contiene frutos secos?"],
    explanation:
      "'Frutos secos' = Nüsse/Schalenfrüchte — der übliche Allergen-Oberbegriff in Spanien. 'Llevar' = enthalten (bei Gerichten). Gleiches Muster für: '¿Lleva gluten?' / '¿Lleva lactosa?'.",
    cefrLevel: "A1",
    tags: ["restaurant", "question", "food"],
  },
  {
    id: "es-030",
    promptDe: "Du möchtest dem Kellner sagen, dass das Essen sehr gut schmeckt.",
    targetEs: "¡Está muy rico!",
    acceptedVariants: ["¡Está muy bueno!", "¡Está delicioso!", "¡Qué rico!"],
    explanation:
      "'Rico' = lecker/köstlich. Man verwendet 'estar' (nicht 'ser') für den aktuellen Zustand des Essens.",
    cefrLevel: "A1",
    tags: ["restaurant", "statement", "food"],
  },
];
