import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 } from "./helpers";

/** Repaso 7 (REP-001): u19 Ciudad · u20 Cocina · u21 Cuando era pequeño. */
export const repaso07: LearningUnit = {
  id: "r07",
  kind: "repaso",
  recycles: ["u19", "u20", "u21"],
  titleDe: "Wiederholung: Sonntagsessen in Bilbao",
  titleEs: "Repaso · Comida en familia",
  scenarioDe:
    "Bilbao, Sonntagsessen bei Anes Familie: Ihr Vater Iñaki hat gekocht und erzählt beim Essen, wie die Familie früher gelebt hat.",
  goalDe:
    "Nach dieser Wiederholung kannst du sagen, wo etwas liegt und wie es dir geht, am Tisch um etwas bitten und erzählen, wie es früher war.",
  cefrLevel: "A2",
  partnerRoleDe: "Gastgeber",
  dialogue: [
    { speaker: "partner", es: "¡Bienvenido! ¿Qué tal estás?", de: "Willkommen! Wie geht's dir?" },
    { speaker: "learner", es: "Muy bien, gracias. ¡Qué casa tan bonita!", de: "Sehr gut, danke. Was für ein schönes Haus!" },
    { speaker: "partner", es: "Gracias. Está en el casco viejo, al lado de la catedral.", de: "Danke. Es liegt in der Altstadt, neben der Kathedrale." },
    { speaker: "learner", es: "¿Me pasas el pan, por favor?", de: "Gibst du mir bitte das Brot?" },
    { speaker: "partner", es: "Toma. Y prueba el bacalao, es la receta de mi madre.", de: "Hier. Und probier den Kabeljau, das ist das Rezept meiner Mutter." },
    { speaker: "learner", es: "¡Está buenísimo! ¿Siempre has vivido aquí?", de: "Der ist super lecker! Hast du immer hier gewohnt?" },
    { speaker: "partner", es: "No. Antes vivíamos en un pueblo de la costa.", de: "Nein. Früher haben wir in einem Dorf an der Küste gewohnt." },
    { speaker: "learner", es: "¿Y cómo era la vida allí?", de: "Und wie war das Leben dort?" },
    { speaker: "partner", es: "Muy tranquila. No había turistas y casi todos éramos pescadores.", de: "Sehr ruhig. Es gab keine Touristen, und fast alle waren wir Fischer." },
    { speaker: "learner", es: "¡Qué interesante! Estoy muy contento de estar aquí.", de: "Wie interessant! Ich freue mich sehr, hier zu sein." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Wo liegt das Haus der Familie?",
      optionsDe: ["In der Altstadt, neben der Kathedrale", "In einem Dorf an der Küste", "Am Fluss, neben dem Museum"],
      correctIndex: 0,
      explanationDe: "„Está en el casco viejo, al lado de la catedral.“ Wo etwas liegt → estar.",
    },
    {
      questionDe: "Wie war das Leben früher?",
      optionsDe: ["Ruhig – ohne Touristen, fast alle waren Fischer", "Laut und voller Touristen", "Die Familie lebte in Madrid"],
      correctIndex: 0,
      explanationDe: "„No había turistas y casi todos éramos pescadores.“ Beschreibung der Vergangenheit → Imperfekt.",
    },
  ],
  patterns: [
    {
      id: "r07-p1",
      sourceUnitId: "u19",
      frame: "___ está en ___.",
      meaningDe: "Sagen, wo etwas liegt.",
      noteDe: "Ort → immer „estar“, auch bei Häusern und Städten. de + el = del: al lado del mercado.",
      dialogueExamples: ["Está en el casco viejo"],
      drills: [
        unitItemA2("r07-p1-d1", "Sag: Die Kathedrale liegt in der Altstadt.", "La catedral está en el casco viejo.", [
          "La catedral está en el casco antiguo.",
          "La catedral está en el centro histórico.",
        ]),
        unitItemA2("r07-p1-d2", "Sag: Das Restaurant liegt neben dem Markt.", "El restaurante está al lado del mercado.", [
          "El restaurante está junto al mercado.",
        ]),
        unitItemA2("r07-p1-d3", "Sag: Das Dorf liegt an der Küste.", "El pueblo está en la costa."),
      ],
    },
    {
      id: "r07-p2",
      sourceUnitId: "u20",
      frame: "¿Me pasas ___? / Pásame ___.",
      meaningDe: "Am Tisch um etwas bitten.",
      noteDe: "Als Frage weicher: ¿Me pasas …? Als Befehl hängt „me“ hinten an: pásame.",
      dialogueExamples: ["¿Me pasas el pan"],
      drills: [
        unitItemA2("r07-p2-d1", "Bitte (du) als Frage um den Wein.", "¿Me pasas el vino?", [
          "¿Me pasas el vino, por favor?",
        ]),
        unitItemA2("r07-p2-d2", "Bitte (du) als Befehl um die Servietten.", "Pásame las servilletas.", [
          "Pásame las servilletas, por favor.",
          "Dame las servilletas.",
          "Dame las servilletas, por favor.",
        ]),
        unitItemA2("r07-p2-d3", "Bitte (du) als Frage um ein Glas.", "¿Me pasas un vaso?", [
          "¿Me pasas un vaso, por favor?",
        ]),
      ],
    },
    {
      id: "r07-p3",
      sourceUnitId: "u21",
      frame: "Antes ___.",
      meaningDe: "Erzählen, wie es früher regelmäßig war.",
      noteDe: "„Antes“ + Imperfekt: antes vivíamos, antes no había, antes era.",
      dialogueExamples: ["Antes vivíamos en un pueblo de la costa"],
      drills: [
        unitItemA2("r07-p3-d1", "Sag: Früher gab es hier keine Touristen.", "Antes aquí no había turistas.", [
          "Antes no había turistas aquí.",
          "Aquí antes no había turistas.",
        ]),
        unitItemA2("r07-p3-d2", "Sag: Früher bin ich jeden Sonntag schwimmen gegangen.", "Antes iba a nadar todos los domingos.", [
          "Antes todos los domingos iba a nadar.",
          "Antes iba a nadar cada domingo.",
        ]),
        unitItemA2("r07-p3-d3", "Sag: Früher war meine Stadt viel ruhiger.", "Antes mi ciudad era mucho más tranquila.", [
          "Mi ciudad antes era mucho más tranquila.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Am Abend ruft Lupe aus deinem Kochkurs in Oaxaca an und will wissen, wie es dir in Bilbao geht.",
    turns: [
      {
        partnerEs: "¡Hola! ¿Cómo estás? ¿Qué tal Bilbao?",
        partnerDe: "Hallo! Wie geht's dir? Wie ist Bilbao?",
        learner: unitItemA2("r07-r1", "Sag: Mir geht es sehr gut, aber ich bin ein bisschen müde.", "Estoy muy bien, pero un poco cansado.", [
          "Estoy muy bien, pero un poco cansada.",
          "Muy bien, pero estoy un poco cansado.",
          "Muy bien, pero estoy un poco cansada.",
        ], "Zustand → estar. Frauen sagen „cansada“."),
      },
      {
        partnerEs: "¿Y cómo es la ciudad?",
        partnerDe: "Und wie ist die Stadt?",
        learner: unitItemA2("r07-r2", "Sag: Sie ist modern und sehr grün und liegt nah am Meer.", "Es moderna y muy verde, y está cerca del mar.", [
          "Es moderna, muy verde y está cerca del mar.",
        ], "Wie sie ist → es. Wo sie liegt → está."),
      },
      {
        partnerEs: "¿Ya hiciste la receta del guacamole?",
        partnerDe: "Hast du das Guacamole-Rezept schon gemacht?",
        learner: unitItemA2("r07-r3", "Sag: Ja, gestern. Früher habe ich nie gekocht!", "Sí, ayer. ¡Antes nunca cocinaba!", [
          "Sí, ayer. Antes no cocinaba nunca.",
        ], "Gewohnheit früher → Imperfekt: cocinaba."),
      },
      {
        partnerEs: "¡Qué bien! Mándame una foto.",
        partnerDe: "Wie schön! Schick mir ein Foto.",
        learner: unitItemA2("r07-r4", "Sag: Klar – und schick du mir bitte noch ein Rezept.", "Claro. Y tú, mándame otra receta, por favor.", [
          "Claro. Y tú mándame otra receta, por favor.",
          "Claro. Y tú, envíame otra receta, por favor.",
          "Claro. ¿Y tú me mandas otra receta?",
        ], "Befehl mit „me“ hinten: mándame."),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl von einem Besuch bei einer Familie: wo das Haus liegt, wie es dir geht, was es zu essen gab und wie die Familie früher gelebt hat.",
    modelEs:
      "La casa de Ane está en el casco viejo de Bilbao. Hoy estoy muy contento. Su padre ha cocinado bacalao y está buenísimo. Antes la familia vivía en un pueblo de la costa. Allí no había turistas.",
    modelDe:
      "Anes Haus liegt in der Altstadt von Bilbao. Heute bin ich sehr froh. Ihr Vater hat Kabeljau gekocht, und er ist super lecker. Früher hat die Familie in einem Dorf an der Küste gewohnt. Dort gab es keine Touristen.",
  },
  reviewItemIds: ["r07-r1", "r07-r2", "r07-r3", "r07-r4", "r07-p1-d1", "r07-p3-d1"],
};
