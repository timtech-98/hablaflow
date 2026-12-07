import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/** "¿Hay …?" → ["Perdona, ¿hay …?", "Perdone, ¿hay …?", "Hola, ¿hay …?"] */
function politeVariants(question: string): string[] {
  const lowered = `¿${question.charAt(1).toLowerCase()}${question.slice(2)}`;
  const withCerca = question.includes("por aquí?") ? [question.replace("por aquí?", "por aquí cerca?")] : [];
  return [
    ...withCerca,
    ...["Perdona", "Perdone", "Hola"].flatMap((prefix) =>
      [lowered, ...withCerca.map((q) => `¿${q.charAt(1).toLowerCase()}${q.slice(2)}`)].map((q) => `${prefix}, ${q}`),
    ),
  ];
}

export const unit03: LearningUnit = {
  id: "u03",
  titleDe: "Nach dem Weg fragen",
  scenarioDe:
    "Eine Touristin sucht in Salamanca eine Apotheke und fragt einen Passanten.",
  goalDe:
    "Nach dieser Einheit kannst du fragen, ob es etwas in der Nähe gibt, wo ein bestimmter Ort ist und ob er weit weg ist – und du verstehst einfache Wegbeschreibungen.",
  cefrLevel: "A1",
  partnerRoleDe: "Passant",
  dialogue: [
    { speaker: "learner", es: "Perdona, ¿hay una farmacia por aquí?", de: "Entschuldige, gibt es hier in der Nähe eine Apotheke?" },
    { speaker: "partner", es: "Sí, hay una en la calle Mayor.", de: "Ja, es gibt eine in der Calle Mayor." },
    { speaker: "learner", es: "¿Y dónde está la calle Mayor?", de: "Und wo ist die Calle Mayor?" },
    { speaker: "partner", es: "Sigue todo recto y luego gira a la derecha.", de: "Geh geradeaus und dann bieg rechts ab." },
    { speaker: "learner", es: "¿Está lejos?", de: "Ist es weit?" },
    { speaker: "partner", es: "No, está muy cerca. A cinco minutos andando.", de: "Nein, es ist ganz nah. Fünf Minuten zu Fuß." },
    { speaker: "learner", es: "¿Hay también un supermercado cerca?", de: "Gibt es auch einen Supermarkt in der Nähe?" },
    { speaker: "partner", es: "Sí, al lado de la farmacia.", de: "Ja, neben der Apotheke." },
    { speaker: "learner", es: "Muchas gracias.", de: "Vielen Dank." },
    { speaker: "partner", es: "De nada. ¡Hasta luego!", de: "Gern geschehen. Bis später!" },
  ],
  comprehension: [
    {
      questionDe: "Wo ist die Apotheke?",
      optionsDe: ["In der Calle Mayor", "Am Bahnhof", "Neben der Kathedrale"],
      correctIndex: 0,
      explanationDe: "„Hay una en la calle Mayor“ = Es gibt eine in der Calle Mayor.",
    },
    {
      questionDe: "Wie weit ist es?",
      optionsDe: ["Fünf Minuten zu Fuß", "Zehn Minuten mit dem Bus", "Ziemlich weit"],
      correctIndex: 0,
      explanationDe: "„A cinco minutos andando“ = fünf Minuten zu Fuß.",
    },
  ],
  patterns: [
    {
      id: "u03-p1",
      frame: "¿Hay ___ por aquí?",
      meaningDe: "So fragst du, ob es (irgend)ein Geschäft oder einen Ort in der Nähe gibt.",
      noteDe:
        "„Hay“ = es gibt. Es bleibt immer gleich – egal ob eins oder mehrere. Danach steht „un/una“ oder gar kein Artikel, aber nie „el/la“.",
      dialogueExamples: ["¿hay una farmacia por aquí?", "¿Hay también un supermercado cerca?"],
      drills: [
        unitItem("u03-p1-d1", "Frag, ob es hier in der Nähe einen Geldautomaten gibt.", "¿Hay un cajero por aquí?", [
          ...politeVariants("¿Hay un cajero por aquí?"),
          "¿Hay un cajero automático por aquí?",
          "¿Hay un cajero cerca?",
        ], "„Cajero (automático)“ = Geldautomat."),
        unitItem("u03-p1-d2", "Frag, ob es hier in der Nähe ein Restaurant gibt.", "¿Hay un restaurante por aquí?", [
          ...politeVariants("¿Hay un restaurante por aquí?"),
          "¿Hay un restaurante cerca?",
        ]),
        unitItem("u03-p1-d3", "Frag, ob es hier eine Bushaltestelle gibt.", "¿Hay una parada de autobús por aquí?", [
          ...politeVariants("¿Hay una parada de autobús por aquí?"),
          "¿Hay una parada de autobús cerca?",
        ]),
      ],
    },
    {
      id: "u03-p2",
      frame: "¿Dónde está ___?",
      meaningDe: "So fragst du nach einem bestimmten, bekannten Ort.",
      noteDe:
        "Für einen bestimmten Ort nimmst du „estar“: ¿Dónde está la estación? Für „gibt es (irgendein)…?“ nimmst du „hay“: ¿Hay una farmacia? Faustregel: el/la → está, un/una → hay.",
      dialogueExamples: ["¿Y dónde está la calle Mayor?"],
      drills: [
        unitItem("u03-p2-d1", "Frag, wo das Museo del Prado ist.", "¿Dónde está el Museo del Prado?", [
          ...politeVariants("¿Dónde está el Museo del Prado?"),
          "¿Dónde está el Prado?",
        ]),
        unitItem("u03-p2-d2", "Frag, wo die Plaza Mayor ist.", "¿Dónde está la Plaza Mayor?", [
          ...politeVariants("¿Dónde está la Plaza Mayor?"),
        ]),
        unitItem("u03-p2-d3", "Achtung, Kontrast: Frag, ob es hier eine Bank gibt.", "¿Hay un banco por aquí?", [
          ...politeVariants("¿Hay un banco por aquí?"),
          "¿Hay un banco cerca?",
        ], "Irgendeine Bank → „hay un banco“, nicht „está“."),
      ],
    },
    {
      id: "u03-p3",
      frame: "Está cerca / lejos / a la derecha.",
      meaningDe: "So beschreibst und erfragst du, wo etwas liegt.",
      noteDe:
        "Die Lage beschreibst du mit „estar“: está cerca (nah), está lejos (weit), está a la derecha / a la izquierda (rechts/links). „Todo recto“ = geradeaus.",
      dialogueExamples: ["¿Está lejos?", "está muy cerca"],
      drills: [
        unitItem("u03-p3-d1", "Frag, ob es weit ist.", "¿Está lejos?", ["¿Está muy lejos?"]),
        unitItem("u03-p3-d2", "Sag, dass es links ist.", "Está a la izquierda.", []),
        unitItem("u03-p3-d3", "Sag, dass es sehr nah ist.", "Está muy cerca.", ["Está cerca."]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du bist in Granada und suchst eine Apotheke. Du sprichst einen jungen Mann auf der Straße an; ihr duzt euch.",
    turns: [
      {
        partnerEs: "Hola, ¿buscas algo?",
        partnerDe: "Hallo, suchst du etwas?",
        learner: unitItem("u03-r1", "Frag, ob es hier in der Nähe eine Apotheke gibt.", "¿Hay una farmacia por aquí?", [
          ...politeVariants("¿Hay una farmacia por aquí?"),
          "Sí, ¿hay una farmacia por aquí?",
          "¿Hay una farmacia cerca?",
          "Sí, ¿hay una farmacia cerca?",
        ]),
      },
      {
        partnerEs: "Sí, hay una en la plaza.",
        partnerDe: "Ja, es gibt eine am Platz.",
        learner: unitItem("u03-r2", "Frag, wo der Platz (la plaza) ist.", "¿Dónde está la plaza?", [
          "¿Y dónde está la plaza?",
        ]),
      },
      {
        partnerEs: "Sigue todo recto y gira a la izquierda.",
        partnerDe: "Geh geradeaus und bieg links ab.",
        learner: unitItem("u03-r3", "Frag, ob es weit ist.", "¿Está lejos?", [
          "¿Y está lejos?",
          "¿Está muy lejos?",
        ]),
      },
      {
        partnerEs: "No, está a dos minutos.",
        partnerDe: "Nein, es ist zwei Minuten entfernt.",
        learner: unitItem("u03-r4", "Bedank dich und verabschiede dich.", "Muchas gracias. ¡Hasta luego!", [
          "Muchas gracias, ¡hasta luego!",
          "Gracias. ¡Hasta luego!",
          "Gracias, ¡hasta luego!",
          "Muchas gracias. Adiós.",
          "Gracias, adiós.",
        ]),
      },
    ],
  },
  reviewItemIds: ["u03-r1", "u03-r2", "u03-r3", "u03-r4", "u03-p1-d1", "u03-p2-d1", "u03-p3-d2"],
};
