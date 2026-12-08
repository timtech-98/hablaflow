import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/** Repaso 2 (REP-001): u03 Weg · u04 Restaurante · u08 Un día normal. */
export const repaso02: LearningUnit = {
  id: "r02",
  kind: "repaso",
  recycles: ["u03", "u04", "u08"],
  titleDe: "Wiederholung: Erster Arbeitstag",
  titleEs: "Repaso · Primer día",
  scenarioDe:
    "Dein erster Tag in einem Büro in San José, Costa Rica. Deine Kollegin Andrea zeigt dir alles und geht mit dir essen.",
  goalDe:
    "Nach dieser Wiederholung kannst du nach Orten fragen, sagen, was du gern isst, und deinen Tag in Schritten beschreiben – gemischt in einem Gespräch.",
  cefrLevel: "A1",
  partnerRoleDe: "Kollegin",
  dialogue: [
    { speaker: "partner", es: "Bienvenido a San José. ¿Qué tal tu primer día?", de: "Willkommen in San José. Wie ist dein erster Tag?" },
    { speaker: "learner", es: "Muy bien, gracias. Oye, ¿dónde está la cafetería?", de: "Sehr gut, danke. Sag mal, wo ist die Cafeteria?" },
    { speaker: "partner", es: "Está cerca, a la derecha de la entrada. ¿Tienes hambre?", de: "Sie ist ganz nah, rechts vom Eingang. Hast du Hunger?" },
    { speaker: "learner", es: "Sí, mucha. Primero voy al cajero y luego comemos, ¿vale?", de: "Ja, großen. Zuerst gehe ich zum Geldautomaten und dann essen wir, okay?" },
    { speaker: "partner", es: "Perfecto. El cajero está al lado de la cafetería.", de: "Perfekt. Der Geldautomat ist neben der Cafeteria." },
    { speaker: "learner", es: "Genial. ¿Y qué comida es típica aquí?", de: "Super. Und welches Essen ist hier typisch?" },
    { speaker: "partner", es: "El casado: arroz, frijoles, carne y ensalada. ¿Te gustan los frijoles?", de: "Der Casado: Reis, Bohnen, Fleisch und Salat. Magst du Bohnen?" },
    { speaker: "learner", es: "Sí, me gustan mucho. Pero no me gusta mucho la carne.", de: "Ja, sehr. Aber Fleisch mag ich nicht so sehr." },
    { speaker: "partner", es: "Entonces pide el casado con pescado. ¿A qué hora empiezas mañana?", de: "Dann bestell den Casado mit Fisch. Um wie viel Uhr fängst du morgen an?" },
    { speaker: "learner", es: "Mañana me levanto a las seis. Primero desayuno y luego vengo en autobús.", de: "Morgen stehe ich um sechs auf. Zuerst frühstücke ich und dann komme ich mit dem Bus." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Wo ist die Cafeteria?",
      optionsDe: ["Ganz nah, rechts vom Eingang", "Weit weg, am Bahnhof", "Links neben der Bank"],
      correctIndex: 0,
      explanationDe: "„Está cerca, a la derecha de la entrada“ = Sie ist nah, rechts vom Eingang.",
    },
    {
      questionDe: "Was isst der Gast nicht so gern?",
      optionsDe: ["Fleisch", "Bohnen", "Fisch"],
      correctIndex: 0,
      explanationDe:
        "„No me gusta mucho la carne“ – deshalb nimmt er den Casado mit Fisch. „Frijoles“ sagt man in Mittelamerika und Mexiko; in Spanien eher „alubias“.",
    },
  ],
  patterns: [
    {
      id: "r02-p1",
      sourceUnitId: "u03",
      frame: "¿Dónde está ___?",
      meaningDe: "Nach einem Ort fragen.",
      noteDe: "„Estar“ für den Ort. Antworten: Está cerca / lejos / a la derecha / a la izquierda / al lado de …",
      dialogueExamples: ["¿dónde está la cafetería?"],
      drills: [
        unitItem("r02-p1-d1", "Frag, wo die Haltestelle ist.", "¿Dónde está la parada?", [
          "Perdone, ¿dónde está la parada?",
          "Disculpe, ¿dónde está la parada?",
          "¿Dónde está la parada de autobús?",
        ]),
        unitItem("r02-p1-d2", "Sag, dass der Supermarkt links ist.", "El supermercado está a la izquierda."),
        unitItem("r02-p1-d3", "Frag, ob die Cafeteria weit weg ist.", "¿La cafetería está lejos?", [
          "¿Está lejos la cafetería?",
        ]),
      ],
    },
    {
      id: "r02-p2",
      sourceUnitId: "u04",
      frame: "Me gusta ___. / Me gustan ___.",
      meaningDe: "Sagen, was du (nicht) magst.",
      noteDe: "„Gusta“ bei einer Sache, „gustan“ bei mehreren. Verneint: no me gusta.",
      dialogueExamples: ["¿Te gustan los frijoles?", "no me gusta mucho la carne"],
      drills: [
        unitItem("r02-p2-d1", "Sag, dass du Reis sehr magst.", "Me gusta mucho el arroz."),
        unitItem("r02-p2-d2", "Sag, dass du keine Oliven magst.", "No me gustan las aceitunas."),
        unitItem("r02-p2-d3", "Frag Andrea (du), ob sie Fisch mag.", "¿Te gusta el pescado?", [
          "Andrea, ¿te gusta el pescado?",
          "¿A ti te gusta el pescado?",
        ]),
      ],
    },
    {
      id: "r02-p3",
      sourceUnitId: "u08",
      frame: "Primero ___, luego ___.",
      meaningDe: "Schritte in eine Reihenfolge bringen.",
      noteDe: "Statt „luego“ geht auch „después“. Mit „y“ dazwischen klingt es flüssiger: primero desayuno y luego …",
      dialogueExamples: ["Primero voy al cajero y luego comemos", "Primero desayuno y luego vengo en autobús"],
      drills: [
        unitItem("r02-p3-d1", "Sag: Zuerst dusche ich, dann frühstücke ich.", "Primero me ducho, luego desayuno.", [
          "Primero me ducho y luego desayuno.",
          "Primero me ducho, después desayuno.",
          "Primero me ducho y después desayuno.",
        ]),
        unitItem("r02-p3-d2", "Sag: Zuerst arbeite ich, dann gehe ich ins Fitnessstudio.", "Primero trabajo, luego voy al gimnasio.", [
          "Primero trabajo y luego voy al gimnasio.",
          "Primero trabajo, después voy al gimnasio.",
          "Primero trabajo y después voy al gimnasio.",
        ]),
        unitItem("r02-p3-d3", "Sag: Zuerst essen wir, dann gehen wir in den Park.", "Primero comemos, luego vamos al parque.", [
          "Primero comemos y luego vamos al parque.",
          "Primero comemos, después vamos al parque.",
          "Primero comemos y después vamos al parque.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Nach der Arbeit in San José. Andrea fragt, wie dein Tag war.",
    turns: [
      {
        partnerEs: "¿Qué tal el día? ¿Te gusta la oficina?",
        partnerDe: "Wie war der Tag? Gefällt dir das Büro?",
        learner: unitItem("r02-r1", "Sag ja – und dass dir die Kollegen sehr gefallen.", "Sí, me gustan mucho los compañeros.", [
          "Me gustan mucho los compañeros.",
          "Sí, me gustan mucho mis compañeros.",
        ]),
      },
      {
        partnerEs: "¿Y qué haces ahora?",
        partnerDe: "Und was machst du jetzt?",
        learner: unitItem("r02-r2", "Sag: Zuerst gehe ich zum Supermarkt, dann nach Hause.", "Primero voy al supermercado, luego a casa.", [
          "Primero voy al supermercado y luego a casa.",
          "Primero voy al supermercado, después a casa.",
          "Primero voy al supermercado y después a casa.",
          "Primero voy al supermercado y luego voy a casa.",
        ]),
      },
      {
        partnerEs: "El supermercado está cerca, al lado del parque.",
        partnerDe: "Der Supermarkt ist in der Nähe, neben dem Park.",
        learner: unitItem("r02-r3", "Frag, wo der Park ist.", "¿Dónde está el parque?", [
          "¿Y dónde está el parque?",
          "Perdona, ¿dónde está el parque?",
        ]),
      },
      {
        partnerEs: "Está a la izquierda, a cinco minutos. ¿Mañana comemos juntos otra vez?",
        partnerDe: "Links, fünf Minuten entfernt. Essen wir morgen wieder zusammen?",
        learner: unitItem("r02-r4", "Sag ja – du isst um zwölf Uhr.", "Sí, yo como a las doce.", [
          "Sí, como a las doce.",
          "Vale, como a las doce.",
          "Sí, a las doce.",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl von deinem Arbeitsplatz: Was liegt wo, was isst du gern (und was nicht), und wie läuft dein Morgen ab – zuerst, dann?",
    modelEs:
      "Mi oficina está en el centro, cerca de la estación. La cafetería está a la derecha de la entrada. Me gusta mucho el arroz, pero no me gustan las aceitunas. Me levanto a las siete. Primero desayuno y luego voy a la oficina en autobús.",
    modelDe:
      "Mein Büro ist im Zentrum, in der Nähe des Bahnhofs. Die Cafeteria ist rechts vom Eingang. Ich mag Reis sehr, aber ich mag keine Oliven. Ich stehe um sieben auf. Zuerst frühstücke ich, dann fahre ich mit dem Bus ins Büro.",
  },
  reviewItemIds: ["r02-r1", "r02-r2", "r02-r3", "r02-r4", "r02-p2-d2", "r02-p3-d1"],
};
