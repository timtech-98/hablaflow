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
  {
    id: "stage-4",
    name: "Höflichkeit & Umgang",
    description: "Danken, grüßen und sich im Gespräch bewegen",
    itemIds: [
      "es-017",
      "es-018",
      "es-019",
      "es-020",
      "es-021",
      "es-022",
      "es-023",
    ],
  },
  {
    id: "stage-5",
    name: "Essen bestellen",
    description: "Im Restaurant sicher bestellen und kommunizieren",
    itemIds: [
      "es-024",
      "es-025",
      "es-026",
      "es-027",
      "es-028",
      "es-029",
      "es-030",
    ],
  },
  {
    id: "stage-6",
    name: "Einkaufen",
    description: "In Geschäften einkaufen und bezahlen",
    itemIds: [
      "es-031",
      "es-032",
      "es-033",
      "es-034",
      "es-035",
      "es-036",
      "es-037",
    ],
  },
  {
    id: "stage-7",
    name: "Hotel & Unterkunft",
    description: "Einchecken, Probleme melden und Fragen stellen",
    itemIds: [
      "es-038",
      "es-039",
      "es-040",
      "es-041",
      "es-042",
      "es-043",
    ],
  },
  {
    id: "stage-8",
    name: "Unterwegs & Transport",
    description: "Tickets kaufen, Taxis nehmen und den Weg finden",
    itemIds: [
      "es-044",
      "es-045",
      "es-046",
      "es-047",
      "es-048",
      "es-049",
    ],
  },
  {
    id: "stage-9",
    name: "Über sich & andere",
    description: "Alter, Beruf, Vorlieben und persönliche Fragen",
    itemIds: [
      "es-050",
      "es-051",
      "es-052",
      "es-053",
      "es-054",
      "es-055",
    ],
  },
  {
    id: "stage-10",
    name: "Pläne & Verabredungen",
    description: "Vorschlagen, sich verabreden und absagen",
    itemIds: [
      "es-056",
      "es-057",
      "es-058",
      "es-059",
      "es-060",
    ],
  },
];
