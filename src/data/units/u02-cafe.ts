import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/**
 * Accepted ways to order „thing“: bare, the Spain forms „¿Me pone(s)…?“ /
 * „Quería…“ (model, ADR-010) and the Latin American „¿Me da…?“,
 * „¿Me regala…?“ (Costa Rica, Colombia) and „Quisiera…“.
 */
function orderVariants(thing: string): string[] {
  const forms = [
    `${thing}, por favor.`,
    `${thing}.`,
    ...["¿Me da", "¿Me regala", "¿Me pone", "¿Me pones"].flatMap((ask) => [
      `${ask} ${thing}, por favor?`,
      `${ask} ${thing}?`,
    ]),
    ...["Quisiera", "Quería"].flatMap((want) => [`${want} ${thing}, por favor.`, `${want} ${thing}.`]),
  ];
  return forms.map((form) => form.charAt(0).toUpperCase() + form.slice(1));
}

export const unit02: LearningUnit = {
  id: "u02",
  titleDe: "Im Café bestellen",
  titleEs: "En el café",
  scenarioDe:
    "Morgens in einem Café in Lima: Eine Kellnerin bedient einen Gast und siezt ihn – in Lateinamerika ist „usted“ im Service üblich.",
  goalDe:
    "Nach dieser Einheit kannst du im Café bestellen, „ein/eine“ richtig verwenden und nach dem Preis fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Kellnerin",
  dialogue: [
    { speaker: "partner", es: "Buenos días. ¿Qué le sirvo?", de: "Guten Morgen. Was darf ich Ihnen bringen?" },
    { speaker: "learner", es: "Buenos días. ¿Me pone un café con leche, por favor?", de: "Guten Morgen. Bringen Sie mir einen Milchkaffee, bitte?" },
    { speaker: "partner", es: "Claro. ¿Con leche normal o de almendras?", de: "Klar. Mit normaler Milch oder Mandelmilch?" },
    { speaker: "learner", es: "De almendras, por favor. Y quería también una empanada.", de: "Mandelmilch, bitte. Und ich hätte auch gern eine Empanada." },
    { speaker: "partner", es: "Muy bien. ¿Algo más?", de: "Sehr gut. Noch etwas?" },
    { speaker: "learner", es: "No, nada más, gracias. ¿Cuánto es?", de: "Nein, nichts weiter, danke. Was macht das?" },
    { speaker: "partner", es: "Son quince soles.", de: "Das macht fünfzehn Soles." },
    { speaker: "learner", es: "Aquí tiene.", de: "Bitte schön." },
    { speaker: "partner", es: "Gracias. Ahorita se lo traigo a la mesa.", de: "Danke. Ich bringe es Ihnen gleich an den Tisch." },
  ],
  comprehension: [
    {
      questionDe: "Was bestellt der Gast außer dem Kaffee?",
      optionsDe: ["Eine Empanada", "Ein Croissant", "Einen Orangensaft"],
      correctIndex: 0,
      explanationDe: "„Una empanada“ = eine gefüllte Teigtasche – in ganz Lateinamerika beliebt.",
    },
    {
      questionDe: "Wie viel kostet alles zusammen?",
      optionsDe: ["15 Soles", "50 Soles", "5 Soles"],
      correctIndex: 0,
      explanationDe: "„Son quince soles“ = Das macht fünfzehn Soles. Der Sol ist die Währung Perus.",
    },
  ],
  patterns: [
    {
      id: "u02-p1",
      frame: "¿Me pone ___, por favor? / Quería ___.",
      meaningDe: "So bestellst du in einem Café oder einer Bar.",
      noteDe:
        "In Spanien bestellt man mit „poner“ (wörtlich: hinstellen): ¿Me pone…? (Sie) oder ¿Me pones…? (du). Ebenso höflich: „Quería…“ = ich hätte gern. In Lateinamerika sagt man meist „¿Me da…?“ oder „Quisiera…“, in Costa Rica oft „¿Me regala…?“ (wörtlich: Schenken Sie mir…?). Hier in Lima versteht man dich mit allem – und alles zählt als richtig.",
      dialogueExamples: ["¿Me pone un café con leche, por favor?", "quería también una empanada"],
      drills: [
        unitItem(
          "u02-p1-d1",
          "Bestell höflich (Sie-Form, mit „poner“) ein Glas Wasser.",
          "¿Me pone un vaso de agua, por favor?",
          orderVariants("un vaso de agua"),
          "In Lateinamerika sagt man eher „¿Me da un vaso de agua?“ – beides ist richtig.",
        ),
        unitItem(
          "u02-p1-d2",
          "Bestell höflich (Sie-Form, mit „poner“) einen Orangensaft.",
          "¿Me pone un zumo de naranja, por favor?",
          [...orderVariants("un zumo de naranja"), ...orderVariants("un jugo de naranja")],
          "„Zumo“ sagt man in Spanien, in Lateinamerika „jugo“ – beides ist richtig.",
        ),
        unitItem(
          "u02-p1-d3",
          "Sag mit „quería“, dass du gern ein Croissant hättest.",
          "Quería un cruasán, por favor.",
          [...orderVariants("un cruasán"), ...orderVariants("un croissant")],
          "„Quería“ klingt hier höflich wie „ich hätte gern“. Die spanische Schreibweise ist „cruasán“, „croissant“ geht auch. In Lateinamerika hörst du öfter „Quisiera…“.",
        ),
      ],
    },
    {
      id: "u02-p2",
      frame: "un ___ / una ___",
      meaningDe: "Ein/eine: Jedes spanische Nomen ist männlich oder weiblich.",
      noteDe:
        "Viele männliche Nomen enden auf -o (un vaso), viele weibliche auf -a (una empanada). Das Geschlecht passt nicht immer zum Deutschen: el café, la leche, el té.",
      dialogueExamples: ["un café con leche", "una empanada"],
      drills: [
        unitItem(
          "u02-p2-d1",
          "Bestell eine Flasche Wasser.",
          "Una botella de agua, por favor.",
          orderVariants("una botella de agua"),
          "„Botella“ endet auf -a und ist weiblich: una botella.",
        ),
        unitItem(
          "u02-p2-d2",
          "Bestell einen Tee.",
          "Un té, por favor.",
          orderVariants("un té"),
          "„Té“ (Tee) trägt einen Akzent – ohne Akzent ist „te“ das Pronomen „dir/dich“.",
        ),
        unitItem(
          "u02-p2-d3",
          "Bestell ein Stück Kuchen.",
          "Un trozo de tarta, por favor.",
          [
            ...orderVariants("un trozo de tarta"),
            ...orderVariants("un pedazo de torta"),
            ...orderVariants("un pedazo de pastel"),
            ...orderVariants("una porción de torta"),
          ],
          "In Spanien sagt man „tarta“. In Lateinamerika heißt Kuchen je nach Land „torta“ (z. B. hier in Peru) oder „pastel“ (z. B. Mexiko) – alle sind richtig.",
        ),
      ],
    },
    {
      id: "u02-p3",
      frame: "Nada más, gracias. / ¿Cuánto es?",
      meaningDe: "So beendest du die Bestellung und fragst, was es kostet.",
      noteDe:
        "„Nada más“ = nichts weiter. Doppelte Verneinung ist im Spanischen normal: No, nada más. „¿Cuánto es?“ fragt nach dem Gesamtbetrag, „¿Cuánto le debo?“ (Was schulde ich Ihnen?) ist ebenfalls üblich.",
      dialogueExamples: ["No, nada más, gracias.", "¿Cuánto es?"],
      drills: [
        unitItem("u02-p3-d1", "Die Kellnerin fragt „¿Algo más?“. Sag, dass du nichts weiter möchtest.", "No, nada más, gracias.", [
          "Nada más, gracias.",
          "No, nada más.",
          "No, gracias, nada más.",
        ]),
        unitItem("u02-p3-d2", "Frag, was es macht.", "¿Cuánto es?", [
          "¿Cuánto es, por favor?",
          "¿Cuánto le debo?",
          "¿Cuánto te debo?",
        ]),
        unitItem("u02-p3-d3", "Frag, ob du mit Karte zahlen kannst.", "¿Puedo pagar con tarjeta?", [
          "¿Se puede pagar con tarjeta?",
          "¿Puedo pagar con tarjeta, por favor?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist in einer „soda“ in San José (Costa Rica) – einem kleinen, einfachen Lokal. Die Kellnerin siezt dich, wie dort üblich.",
    turns: [
      {
        partnerEs: "Buenas, ¿qué le sirvo?",
        partnerDe: "Hallo, was darf ich Ihnen bringen?",
        learner: unitItem(
          "u02-r1",
          "Bestell höflich einen Tee (Sie-Form, mit „poner“).",
          "¿Me pone un té, por favor?",
          [
            ...orderVariants("un té"),
            "Buenas, ¿me pone un té, por favor?",
            "Hola, ¿me pone un té, por favor?",
            "Hola, ¿me pones un té, por favor?",
            "Buenas, ¿me da un té, por favor?",
            "Hola, ¿me da un té, por favor?",
          ],
          "In Costa Rica würdest du oft „¿Me regala un té?“ hören – auch das ist richtig.",
        ),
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
        partnerEs: "Con mucho gusto. ¿Algo más?",
        partnerDe: "Sehr gern. Noch etwas?",
        learner: unitItem(
          "u02-r3",
          "Sag, dass du auch gern eine Empanada hättest.",
          "Sí, quería también una empanada.",
          [
            "Sí, quisiera también una empanada.",
            "Sí, también una empanada, por favor.",
            "Sí, una empanada, por favor.",
            "Quisiera también una empanada.",
            "Sí, quisiera una empanada, por favor.",
            "Sí, ¿me da también una empanada?",
            "Sí, ¿me da una empanada, por favor?",
            "Quería también una empanada.",
          ],
          "„Con mucho gusto“ (sehr gern) hörst du in Costa Rica ständig – auch als Antwort auf „gracias“.",
        ),
      },
      {
        partnerEs: "Aquí tiene.",
        partnerDe: "Bitte schön.",
        learner: unitItem("u02-r4", "Bedank dich und frag, was es macht.", "Gracias. ¿Cuánto es?", [
          "Gracias, ¿cuánto es?",
          "Muchas gracias. ¿Cuánto es?",
          "Gracias. ¿Cuánto le debo?",
          "Gracias, ¿cuánto le debo?",
          "Gracias. ¿Cuánto te debo?",
        ]),
      },
    ],
  },
  reviewItemIds: ["u02-r1", "u02-r2", "u02-r3", "u02-r4", "u02-p1-d2", "u02-p2-d1"],
};
