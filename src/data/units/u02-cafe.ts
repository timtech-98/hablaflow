import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

export const unit02: LearningUnit = {
  id: "u02",
  titleDe: "Im Café bestellen",
  scenarioDe:
    "Morgens in einer Bar in Madrid: Ein Gast bestellt Frühstück beim Kellner, der ihn – wie in Spanien üblich – duzt.",
  goalDe:
    "Nach dieser Einheit kannst du im Café bestellen, „ein/eine“ richtig verwenden und nach dem Preis fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Kellner",
  dialogue: [
    { speaker: "partner", es: "Buenos días. ¿Qué te pongo?", de: "Guten Morgen. Was darf ich dir bringen?" },
    { speaker: "learner", es: "Hola. ¿Me pones un café con leche, por favor?", de: "Hallo. Bringst du mir einen Milchkaffee, bitte?" },
    { speaker: "partner", es: "Claro. ¿Con leche normal o de avena?", de: "Klar. Mit normaler Milch oder Hafermilch?" },
    { speaker: "learner", es: "De avena, por favor. Y quería también una tostada con tomate.", de: "Hafermilch, bitte. Und ich hätte auch gern einen Toast mit Tomate." },
    { speaker: "partner", es: "Muy bien. ¿Algo más?", de: "Sehr gut. Noch etwas?" },
    { speaker: "learner", es: "No, nada más, gracias. ¿Cuánto es?", de: "Nein, nichts weiter, danke. Was macht das?" },
    { speaker: "partner", es: "Son cuatro euros con cincuenta.", de: "Das macht vier Euro fünfzig." },
    { speaker: "learner", es: "Aquí tienes.", de: "Bitte schön." },
    { speaker: "partner", es: "Gracias. Ahora te lo llevo a la mesa.", de: "Danke. Ich bringe es dir gleich an den Tisch." },
  ],
  comprehension: [
    {
      questionDe: "Was bestellt der Gast außer dem Kaffee?",
      optionsDe: ["Einen Toast mit Tomate", "Ein Croissant", "Einen Orangensaft"],
      correctIndex: 0,
      explanationDe: "„Una tostada con tomate“ = ein Toast mit Tomate – ein typisches spanisches Frühstück.",
    },
    {
      questionDe: "Wie viel kostet alles zusammen?",
      optionsDe: ["4,50 €", "5,40 €", "3,50 €"],
      correctIndex: 0,
      explanationDe: "„Cuatro euros con cincuenta“ = vier Euro fünfzig.",
    },
  ],
  patterns: [
    {
      id: "u02-p1",
      frame: "¿Me pones ___, por favor? / Quería ___.",
      meaningDe: "So bestellst du in einer spanischen Bar oder einem Café.",
      noteDe:
        "In Spanien bestellt man oft mit „poner“ (wörtlich: hinstellen): ¿Me pones…? (du) oder ¿Me pone…? (Sie). Ebenso höflich: „Quería…“ = ich hätte gern.",
      dialogueExamples: ["¿Me pones un café con leche, por favor?", "quería también una tostada con tomate"],
      drills: [
        unitItem("u02-p1-d1", "Bestell (du-Form, mit „poner“) ein Glas Wasser.", "¿Me pones un vaso de agua, por favor?", [
          "¿Me pones un vaso de agua?",
          "¿Me pone un vaso de agua, por favor?",
          "¿Me pone un vaso de agua?",
        ]),
        unitItem("u02-p1-d2", "Bestell höflich (Sie-Form, mit „poner“) einen Orangensaft.", "¿Me pone un zumo de naranja, por favor?", [
          "¿Me pone un zumo de naranja?",
        ], "„Zumo“ sagt man in Spanien, in Lateinamerika „jugo“."),
        unitItem("u02-p1-d3", "Sag mit „quería“, dass du gern ein Croissant hättest.", "Quería un cruasán, por favor.", [
          "Quería un cruasán.",
          "Quería un croissant, por favor.",
          "Quería un croissant.",
        ], "Die spanische Schreibweise ist „cruasán“, „croissant“ ist ebenfalls üblich."),
      ],
    },
    {
      id: "u02-p2",
      frame: "un ___ / una ___",
      meaningDe: "Ein/eine: Jedes spanische Nomen ist männlich oder weiblich.",
      noteDe:
        "Viele männliche Nomen enden auf -o (un vaso), viele weibliche auf -a (una tostada). Das Geschlecht passt nicht immer zum Deutschen: el café, la leche, el té.",
      dialogueExamples: ["un café con leche", "una tostada con tomate"],
      drills: [
        unitItem("u02-p2-d1", "Bestell eine Flasche Wasser.", "Una botella de agua, por favor.", [
          "Una botella de agua.",
          "¿Me pones una botella de agua, por favor?",
          "¿Me pones una botella de agua?",
          "¿Me pone una botella de agua, por favor?",
          "Quería una botella de agua, por favor.",
          "Quería una botella de agua.",
        ], "„Botella“ endet auf -a und ist weiblich: una botella."),
        unitItem("u02-p2-d2", "Bestell einen Tee.", "Un té, por favor.", [
          "Un té.",
          "¿Me pones un té, por favor?",
          "¿Me pones un té?",
          "Quería un té, por favor.",
          "Quería un té.",
        ], "„Té“ (Tee) trägt einen Akzent – ohne Akzent ist „te“ das Pronomen „dir/dich“."),
        unitItem("u02-p2-d3", "Bestell ein Stück Kuchen.", "Un trozo de tarta, por favor.", [
          "Un trozo de tarta.",
          "¿Me pones un trozo de tarta, por favor?",
          "¿Me pones un trozo de tarta?",
          "Quería un trozo de tarta, por favor.",
          "Quería un trozo de tarta.",
        ]),
      ],
    },
    {
      id: "u02-p3",
      frame: "Nada más, gracias. / ¿Cuánto es?",
      meaningDe: "So beendest du die Bestellung und fragst, was es kostet.",
      noteDe:
        "„Nada más“ = nichts weiter. Doppelte Verneinung ist im Spanischen normal: No, nada más. „¿Cuánto es?“ fragt nach dem Gesamtbetrag.",
      dialogueExamples: ["No, nada más, gracias.", "¿Cuánto es?"],
      drills: [
        unitItem("u02-p3-d1", "Der Kellner fragt „¿Algo más?“. Sag, dass du nichts weiter möchtest.", "No, nada más, gracias.", [
          "Nada más, gracias.",
          "No, nada más.",
          "No, gracias, nada más.",
        ]),
        unitItem("u02-p3-d2", "Frag, was es macht.", "¿Cuánto es?", [
          "¿Cuánto es, por favor?",
          "¿Cuánto te debo?",
          "¿Cuánto le debo?",
        ]),
        unitItem("u02-p3-d3", "Frag, ob du mit Karte zahlen kannst.", "¿Puedo pagar con tarjeta?", [
          "¿Se puede pagar con tarjeta?",
          "¿Puedo pagar con tarjeta, por favor?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du bist in einer Bar in Valencia. Der Kellner kommt an deinen Tisch und duzt dich.",
    turns: [
      {
        partnerEs: "Hola, ¿qué te pongo?",
        partnerDe: "Hallo, was darf ich dir bringen?",
        learner: unitItem("u02-r1", "Bestell einen Tee (mit „poner“).", "¿Me pones un té, por favor?", [
          "¿Me pones un té?",
          "Hola, ¿me pones un té, por favor?",
          "¿Me pone un té, por favor?",
          "Un té, por favor.",
          "Quería un té, por favor.",
        ]),
      },
      {
        partnerEs: "¿Con leche o sin leche?",
        partnerDe: "Mit oder ohne Milch?",
        learner: unitItem("u02-r2", "Sag: ohne Milch, bitte.", "Sin leche, por favor.", [
          "Sin leche.",
          "Sin leche, gracias.",
        ]),
      },
      {
        partnerEs: "Vale. ¿Algo más?",
        partnerDe: "Okay. Noch etwas?",
        learner: unitItem("u02-r3", "Sag, dass du auch gern ein Croissant hättest.", "Sí, quería también un cruasán.", [
          "Sí, quería también un croissant.",
          "Sí, también un cruasán, por favor.",
          "Sí, también un croissant, por favor.",
          "Sí, un cruasán, por favor.",
          "Sí, un croissant, por favor.",
          "Quería también un cruasán.",
          "Quería también un croissant.",
        ]),
      },
      {
        partnerEs: "Aquí tienes.",
        partnerDe: "Bitte schön.",
        learner: unitItem("u02-r4", "Bedank dich und frag, was es macht.", "Gracias. ¿Cuánto es?", [
          "Gracias, ¿cuánto es?",
          "Muchas gracias. ¿Cuánto es?",
          "Gracias. ¿Cuánto te debo?",
        ]),
      },
    ],
  },
  reviewItemIds: ["u02-r1", "u02-r2", "u02-r3", "u02-r4", "u02-p1-d2", "u02-p2-d1"],
};
