import type { ReviewItem } from "@/lib/types";

export const transportItems: ReviewItem[] = [
  {
    id: "es-044",
    promptDe: "Du möchtest eine Fahrkarte nach Cusco kaufen.",
    targetEs: "Un billete a Cusco, por favor.",
    acceptedVariants: [
      "Un boleto a Cusco, por favor.",
      "Quiero un boleto a Cusco.",
      "Un boleto para Cusco, por favor.",
      "Un pasaje a Cusco, por favor.",
      "Un pasaje para Cusco, por favor.",
      "Un billete para Cusco, por favor.",
      "Quiero un billete a Cusco.",
    ],
    explanation:
      "'Billete' = Fahrkarte. In Lateinamerika – zum Beispiel in Peru – sagt man 'boleto', für Fernbus und Flug oft 'pasaje'. 'A'/'para' = nach.",
    cefrLevel: "A1",
    tags: ["transport", "request"],
  },
  {
    id: "es-045",
    promptDe: "Du möchtest wissen, von welchem Gleis dein Zug abfährt.",
    targetEs: "¿De qué andén sale el tren?",
    acceptedVariants: ["¿De qué vía sale?", "¿Cuál es el andén?"],
    explanation: "'Andén' = Bahnsteig. 'Salir' = abfahren/losgehen. 'Vía' = Gleis.",
    cefrLevel: "A1",
    tags: ["transport", "question"],
  },
  {
    id: "es-046",
    promptDe: "Du steigst in ein Taxi und möchtest zum Flughafen fahren.",
    targetEs: "Al aeropuerto, por favor.",
    acceptedVariants: ["¿Me puede llevar al aeropuerto?", "Lléveme al aeropuerto, por favor."],
    explanation: "'Aeropuerto' = Flughafen. 'Llevar' = bringen/fahren.",
    cefrLevel: "A1",
    tags: ["transport", "request"],
  },
  {
    id: "es-047",
    promptDe: "Du möchtest wissen, wie lange die Fahrt dauert.",
    targetEs: "¿Cuánto se tarda?",
    acceptedVariants: ["¿Cuánto tarda?", "¿Cuánto tiempo tarda?", "¿Cuánto se demora?", "¿Cuánto tiempo se demora?"],
    explanation:
      "'Tardar' = dauern – überall verstanden. In vielen Ländern Lateinamerikas hörst du auch 'demorarse': ¿Cuánto se demora?",
    cefrLevel: "A1",
    tags: ["transport", "question", "time"],
  },
  {
    id: "es-048",
    promptDe: "Du suchst die Metro und möchtest fragen, wo sie ist.",
    targetEs: "¿Dónde está el metro?",
    acceptedVariants: ["¿Dónde está la estación de metro?", "¿Hay una estación de metro cerca?"],
    explanation: "'Metro' = U-Bahn. 'Cerca' = in der Nähe.",
    cefrLevel: "A1",
    tags: ["transport", "question", "navigation"],
  },
  {
    id: "es-049",
    promptDe: "Du möchtest wissen, wie du zum Stadtzentrum kommst.",
    targetEs: "¿Cómo llego al centro?",
    acceptedVariants: ["¿Cómo puedo llegar al centro?", "¿Cómo se llega al centro?"],
    explanation: "'Llegar' = ankommen. 'Al centro' = zum Zentrum. Nützliches Muster für jedes Ziel.",
    cefrLevel: "A1",
    tags: ["transport", "question", "navigation"],
  },
];
