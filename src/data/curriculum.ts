export interface CurriculumStage {
  id: string;
  name: string;
  description: string;
  itemIds: string[];
}

export const stages: CurriculumStage[] = [
  {
    id: "stage-1",
    name: "Erste Worte",
    description: "Grundlegende Verständigung und Vorstellung",
    itemIds: [
      "voc-001-01", // No entiendo
      "voc-001-06", // Hola, mucho gusto
      "es-016",     // ¿Cómo se llama?
      "voc-001-08", // ¿Puede hablar más despacio?
      "es-015",     // Hablo un poco de español
      "voc-001-10", // ¿Me puede ayudar?
    ],
  },
  {
    id: "stage-2",
    name: "Im Alltag",
    description: "Bestellen, bezahlen und Orte finden",
    itemIds: [
      "voc-001-03", // Un café con leche
      "voc-001-07", // Me gustaría un vaso de agua
      "voc-001-02", // ¿Me trae la cuenta?
      "voc-001-04", // ¿Cuánto cuesta?
      "voc-001-05", // ¿Dónde está el baño?
    ],
  },
  {
    id: "stage-3",
    name: "Unterwegs",
    description: "Orientierung, Uhrzeiten und persönliche Angaben",
    itemIds: [
      "voc-001-09", // ¿Dónde está la estación de tren?
      "es-011",     // ¿Qué hora es?
      "es-012",     // ¿A qué hora abre?
      "es-013",     // Tengo una cita mañana a las diez
      "es-014",     // Soy de Alemania
    ],
  },
];
