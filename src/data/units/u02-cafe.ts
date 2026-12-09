import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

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
  vocabulary: [
    unitWord("u02-w01", "der Milchkaffee", "el café con leche"),
    unitWord("u02-w02", "das Wasser", "el agua", [], "„Agua“ ist weiblich, steht aber mit „el“: el agua fría."),
    unitWord("u02-w03", "der Orangensaft", "el zumo de naranja", ["el jugo de naranja"], "In Lateinamerika sagt man „el jugo“."),
    unitWord("u02-w04", "die Flasche", "la botella"),
    unitWord("u02-w05", "das Glas (zum Trinken)", "el vaso"),
    unitWord("u02-w06", "der Tisch", "la mesa"),
    unitWord("u02-w07", "der Kuchen", "la tarta", ["el pastel", "la torta"], "In Lateinamerika sagt man eher „el pastel“ oder „la torta“."),
    unitWord("u02-w08", "der Toast (geröstetes Brot)", "la tostada"),
    unitWord("u02-w09", "die Karte (zum Bezahlen)", "la tarjeta"),
    unitWord("u02-w10", "bezahlen", "pagar"),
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
        unitItem("u02-p1-d4", "Bestell höflich (Sie-Form, mit „poner“) einen Milchkaffee.", "¿Me pone un café con leche, por favor?", orderVariants("un café con leche")),
        unitItem("u02-p1-d5", "Sag mit „quería“, dass du gern eine Empanada hättest.", "Quería una empanada, por favor.", orderVariants("una empanada")),
        unitItem("u02-p1-d6", "Bestell bei einem Freund hinter der Theke (du-Form, mit „poner“) ein Bier.", "¿Me pones una cerveza, por favor?", orderVariants("una cerveza"),
          "Unter Freunden duzt man: ¿Me pones…? Gegenüber Fremden: ¿Me pone…?"),
        unitItem("u02-p1-d7", "Bestell höflich (Sie-Form) zwei Kaffee.", "¿Me pone dos cafés, por favor?", orderVariants("dos cafés"),
          "Mehrzahl: un café → dos cafés."),
        unitItem("u02-p1-d8", "Sag mit „quería“, dass du gern einen Toast mit Tomate hättest.", "Quería una tostada con tomate, por favor.", orderVariants("una tostada con tomate"),
          "„Tostada con tomate“ ist in Spanien ein typisches Frühstück."),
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
        unitItem("u02-p2-d4", "Bestell eine heiße Schokolade.", "Un chocolate caliente, por favor.", [
          ...orderVariants("un chocolate caliente"),
          ...orderVariants("un chocolate"),
        ], "„Chocolate“ endet auf -e und ist männlich: un chocolate."),
        unitItem("u02-p2-d5", "Bestell ein Glas Milch.", "Un vaso de leche, por favor.", orderVariants("un vaso de leche"),
          "Das Glas ist männlich (un vaso), die Milch weiblich (la leche)."),
        unitItem("u02-p2-d6", "Bestell ein belegtes Brötchen.", "Un bocadillo, por favor.", [
          ...orderVariants("un bocadillo"),
          ...orderVariants("un sándwich"),
        ], "In Spanien ist ein „bocadillo“ ein belegtes Baguette. In Lateinamerika sagt man meist „sándwich“ – beides zählt."),
        unitItem("u02-p2-d7", "Bestell eine Limonade.", "Una limonada, por favor.", orderVariants("una limonada")),
        unitItem("u02-p2-d8", "Bestell ein Wasser mit Kohlensäure.", "Un agua con gas, por favor.", [
          ...orderVariants("un agua con gas"),
          ...orderVariants("agua con gas"),
        ], "„Agua“ ist weiblich, aber vor betontem a steht „un“ bzw. „el“: un agua, el agua – trotzdem: el agua fría."),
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
        unitItem("u02-p3-d4", "Frag höflich (Sie-Form), was du schuldest.", "¿Cuánto le debo?", [
          "¿Cuánto le debo, por favor?",
          "¿Qué le debo?",
        ], "„Deber“ = schulden. „¿Cuánto le debo?“ hörst du in Spanien und Lateinamerika."),
        unitItem("u02-p3-d5", "Bitte um die Rechnung.", "La cuenta, por favor.", [
          "¿Me trae la cuenta, por favor?",
          "¿Nos trae la cuenta, por favor?",
          "¿Me cobra, por favor?",
        ], "In Lateinamerika hörst du auch „¿Me cobra?“ (Kassieren Sie bitte?)."),
        unitItem("u02-p3-d6", "Die Kellnerin fragt „¿Algo más?“. Sag ja, noch ein Wasser.", "Sí, un agua, por favor.", [
          "Sí, un agua.",
          "Sí, un vaso de agua, por favor.",
          "Sí, una botella de agua, por favor.",
        ]),
        unitItem("u02-p3-d7", "Frag, ob du bar zahlen kannst.", "¿Puedo pagar en efectivo?", [
          "¿Se puede pagar en efectivo?",
          "¿Puedo pagar en efectivo, por favor?",
        ], "„En efectivo“ = bar."),
        unitItem("u02-p3-d8", "Frag, was der Kuchen kostet.", "¿Cuánto cuesta la tarta?", [
          "¿Cuánto es la tarta?",
          "¿Cuánto vale la tarta?",
          "¿Cuánto cuesta la torta?",
          "¿Cuánto es la torta?",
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
  forms: {
    verb: "querer",
    meaningDe: "wollen, möchten",
    tenseDe: "Präsens",
    forms: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
    noteDe:
      "e → ie in allen Formen außer nosotros und vosotros – genauso bei preferir und pensar. Die Endungen bleiben regelmäßig. Beim Bestellen klingt „quería“ (ich hätte gern) höflicher als „quiero“.",
    paradigms: [
      { verb: "preferir", meaningDe: "lieber mögen", forms: ["prefiero", "prefieres", "prefiere", "preferimos", "preferís", "prefieren"] },
      { verb: "pensar", meaningDe: "denken", forms: ["pienso", "piensas", "piensa", "pensamos", "pensáis", "piensan"] },
    ],
    drills: [
      formDrill("u02-f-d1", "querer", "wir", "___ dos cafés con leche.", "Queremos dos cafés con leche.", "queremos", ["Nosotros queremos dos cafés con leche."]),
      formDrill("u02-f-d2", "querer", "ihr", "¿Qué ___ tomar?", "¿Qué queréis tomar?", "queréis", ["¿Qué quieren tomar?"], "In Lateinamerika sagt man „ustedes quieren“ statt „vosotros queréis“ – beides zählt."),
      formDrill("u02-f-d3", "querer", "sie (Mehrzahl)", "Mis amigos ___ un zumo de naranja.", "Mis amigos quieren un zumo de naranja.", "quieren", ["Mis amigos quieren un jugo de naranja."]),
      formDrill("u02-f-d4", "querer", "er/sie", "Mi amiga ___ un té.", "Mi amiga quiere un té.", "quiere"),
      formDrill("u02-f-d5", "preferir", "ich", "___ el té verde.", "Prefiero el té verde.", "prefiero", ["Yo prefiero el té verde."]),
      formDrill("u02-f-d6", "preferir", "ihr", "¿Qué ___, café o té?", "¿Qué preferís, café o té?", "preferís", ["¿Vosotros qué preferís, café o té?", "¿Qué prefieren, café o té?", "¿Ustedes qué prefieren, café o té?"], "In Lateinamerika: „ustedes prefieren“ – beides zählt."),
      formDrill("u02-f-d7", "preferir", "wir", "___ la terraza.", "Preferimos la terraza.", "preferimos", ["Nosotros preferimos la terraza."]),
      formDrill("u02-f-d8", "pensar", "sie (Mehrzahl)", "Mis amigos ___ que el café es caro.", "Mis amigos piensan que el café es caro.", "piensan"),
      formDrill("u02-f-d9", "pensar", "du", "¿Qué ___?", "¿Qué piensas?", "piensas", ["¿Tú qué piensas?"]),
      formDrill("u02-f-d10", "tomar", "wir", "___ un café en la terraza.", "Tomamos un café en la terraza.", "tomamos", ["Nosotros tomamos un café en la terraza."]),
      formDrill("u02-f-d11", "beber", "sie (Mehrzahl)", "Los niños ___ zumo.", "Los niños beben zumo.", "beben", ["Los niños beben jugo."]),
      formDrill("u02-f-d12", "comer", "ihr", "¿___ algo?", "¿Coméis algo?", "coméis", ["¿Vosotros coméis algo?", "¿Comen algo?", "¿Ustedes comen algo?"], "In Lateinamerika: „ustedes comen“ – beides zählt."),
      formDrill("u02-f-d13", "querer", "du", "¿___ azúcar?", "¿Quieres azúcar?", "quieres", ["¿Tú quieres azúcar?"]),
      formDrill("u02-f-d14", "pagar", "wir", "___ con tarjeta.", "Pagamos con tarjeta.", "pagamos", ["Nosotros pagamos con tarjeta."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Du bist im Café. Bestell für dich und eine Freundin etwas zu trinken und zu essen, sag, dass das alles ist, und frag, was es kostet.",
    modelEs:
      "Hola, buenos días. ¿Me pone un café con leche, por favor? Y para mi amiga, un té. También quería un cruasán y una tostada. Nada más, gracias. ¿Cuánto es?",
    modelDe:
      "Hallo, guten Morgen. Bringen Sie mir bitte einen Milchkaffee? Und für meine Freundin einen Tee. Außerdem hätte ich gern ein Croissant und einen Toast. Das ist alles, danke. Was macht das?",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u02-r1", "u02-r2", "u02-r3", "u02-r4", "u02-p1-d2", "u02-p2-d1"],
};
