import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

/**
 * „De primero, quería la ensalada.“ and its accepted forms: every course
 * label × with/without „quería“ (Spain, model) or „quisiera“ (Latin America) ×
 * with/without „por favor“.
 */
function courseVariants(labels: string[], dish: string): string[] {
  return labels.flatMap((label) =>
    ["quisiera ", "quería ", ""].flatMap((want) => [
      `${label}, ${want}${dish}.`,
      `${label}, ${want}${dish}, por favor.`,
    ]),
  );
}

export const unit04: LearningUnit = {
  id: "u04",
  titleDe: "Im Restaurant",
  titleEs: "En el restaurante",
  scenarioDe:
    "Mittags in einem Restaurant in Ciudad de Panamá: Eine Kellnerin nimmt die Bestellung auf. Beide siezen sich.",
  goalDe:
    "Nach dieser Einheit kannst du ein Menü in Gängen bestellen, sagen, was dir schmeckt und was nicht, und um Dinge bitten.",
  cefrLevel: "A1",
  partnerRoleDe: "Kellnerin",
  dialogue: [
    { speaker: "partner", es: "Buenas tardes. ¿Qué va a pedir de entrada?", de: "Guten Tag. Was nehmen Sie als Vorspeise?" },
    { speaker: "learner", es: "De primero, quería la sopa de verduras.", de: "Als ersten Gang hätte ich gern die Gemüsesuppe." },
    { speaker: "partner", es: "Muy bien. ¿Y de plato principal?", de: "Sehr gut. Und als Hauptgericht?" },
    { speaker: "learner", es: "¿Qué me recomienda?", de: "Was empfehlen Sie mir?" },
    { speaker: "partner", es: "La corvina está muy buena hoy.", de: "Die Corvina (ein Meeresfisch) ist heute sehr gut." },
    { speaker: "learner", es: "Vale, pues la corvina. Pero no me gustan mucho las patatas fritas. ¿Puede ser con ensalada?", de: "Okay, dann die Corvina. Aber ich mag Pommes nicht so gern. Geht das mit Salat?" },
    { speaker: "partner", es: "Sí, claro. ¿Y para tomar?", de: "Ja, natürlich. Und zu trinken?" },
    { speaker: "learner", es: "Agua sin gas, por favor.", de: "Stilles Wasser, bitte." },
    { speaker: "partner", es: "Perfecto. Ya se lo traigo.", de: "Perfekt. Ich bringe es Ihnen sofort." },
  ],
  vocabulary: [
    unitWord("u04-w01", "die Suppe", "la sopa"),
    unitWord("u04-w02", "das Gemüse", "las verduras", [], "Gemüse steht im Spanischen meist in der Mehrzahl."),
    unitWord("u04-w03", "das Eis (zum Essen)", "el helado"),
    unitWord("u04-w04", "der Fisch (als Essen)", "el pescado", [], "Lebender Fisch: el pez. Auf dem Teller: el pescado."),
    unitWord("u04-w05", "das Hähnchen", "el pollo"),
    unitWord("u04-w06", "der Nachtisch", "el postre"),
    unitWord("u04-w07", "die Pommes", "las patatas fritas", ["las papas fritas"], "In Lateinamerika sagt man „las papas fritas“."),
    unitWord("u04-w08", "der Salat (Gericht)", "la ensalada"),
    unitWord("u04-w09", "das Brot", "el pan"),
    unitWord("u04-w10", "die Rechnung", "la cuenta"),
  ],
  comprehension: [
    {
      questionDe: "Was nimmt der Gast als zweiten Gang?",
      optionsDe: ["Fisch", "Hähnchen", "Reis mit Huhn"],
      correctIndex: 0,
      explanationDe: "„Vale, pues la corvina“ = Okay, dann die Corvina – ein Fisch, der in Panamá sehr beliebt ist. In Lateinamerika würde man eher „Bueno, entonces…“ sagen.",
    },
    {
      questionDe: "Was möchte der Gast statt Pommes?",
      optionsDe: ["Salat", "Reis", "Gemüsesuppe"],
      correctIndex: 0,
      explanationDe: "„¿Puede ser con ensalada?“ = Geht das mit Salat?",
    },
  ],
  patterns: [
    {
      id: "u04-p1",
      frame: "De primero / de segundo, quería ___.",
      meaningDe: "So bestellst du ein Menü Gang für Gang.",
      noteDe:
        "In Spanien bestellt man Gang für Gang: de primero, de segundo, de postre – beim „menú del día“ ganz typisch. „Quería“ = ich hätte gern. In Lateinamerika heißt die Vorspeise „entrada“, das Hauptgericht „plato principal“ (in Mittelamerika und Mexiko „plato fuerte“), und man sagt eher „quisiera“ – so fragt hier auch die Kellnerin. Alles zählt als richtig.",
      dialogueExamples: ["De primero, quería la sopa de verduras", "¿Y de plato principal?"],
      drills: [
        unitItem("u04-p1-d1", "Bestell als ersten Gang den Salat.", "De primero, quería la ensalada.", [
          ...courseVariants(["De primero", "De entrada"], "la ensalada"),
        ], "In Lateinamerika: „De entrada, quisiera la ensalada.“"),
        unitItem("u04-p1-d2", "Bestell als zweiten Gang das Hähnchen.", "De segundo, quería el pollo.", [
          ...courseVariants(["De segundo", "De plato principal", "De plato fuerte"], "el pollo"),
        ], "In Lateinamerika sagt man „de plato principal“, in Mittelamerika und Mexiko auch „de plato fuerte“."),
        unitItem("u04-p1-d3", "Bestell als Nachtisch das Eis.", "De postre, quería el helado.", [
          ...courseVariants(["De postre"], "el helado"),
          ...courseVariants(["De postre"], "un helado"),
        ]),
        unitItem("u04-p1-d4", "Bestell als ersten Gang die Linsen.", "De primero, quería las lentejas.", [
          ...courseVariants(["De primero", "De entrada"], "las lentejas"),
        ], "Lentejas (Linsen) sind ein Klassiker im spanischen Mittagsmenü."),
        unitItem("u04-p1-d5", "Bestell als zweiten Gang den Fisch.", "De segundo, quería el pescado.", [
          ...courseVariants(["De segundo", "De plato principal", "De plato fuerte"], "el pescado"),
        ]),
        unitItem("u04-p1-d6", "Bestell als Nachtisch den Flan.", "De postre, quería el flan.", [
          ...courseVariants(["De postre"], "el flan"),
          ...courseVariants(["De postre"], "un flan"),
        ], "Flan ist ein Karamellpudding – in Spanien und Lateinamerika überall auf der Karte."),
        unitItem("u04-p1-d7", "Bestell als ersten Gang die Paella.", "De primero, quería la paella.", [
          ...courseVariants(["De primero", "De entrada"], "la paella"),
        ]),
        unitItem("u04-p1-d8", "Bestell als zweiten Gang das Steak.", "De segundo, quería el filete.", [
          ...courseVariants(["De segundo", "De plato principal", "De plato fuerte"], "el filete"),
          ...courseVariants(["De segundo", "De plato principal", "De plato fuerte"], "el bistec"),
        ], "In Spanien „filete“, in Lateinamerika oft „bistec“ – beides zählt."),
      ],
    },
    {
      id: "u04-p2",
      frame: "Me gusta ___. / Me gustan ___.",
      meaningDe: "So sagst du, was dir schmeckt oder gefällt – und was nicht.",
      noteDe:
        "„Gustar“ funktioniert wie „gefallen“: Das Ding ist das Subjekt. Ein Ding → me gusta el pescado. Mehrere → me gustan las patatas (in Lateinamerika: papas). Verneint: no me gusta(n).",
      dialogueExamples: ["no me gustan mucho las patatas fritas"],
      drills: [
        unitItem("u04-p2-d1", "Sag, dass dir Fisch schmeckt.", "Me gusta el pescado.", [
          "Me gusta mucho el pescado.",
        ], "Im Spanischen steht hier der Artikel: el pescado."),
        unitItem("u04-p2-d2", "Sag, dass du Oliven magst.", "Me gustan las aceitunas.", [
          "Me gustan mucho las aceitunas.",
        ], "Mehrere Oliven → gustan (Mehrzahl)."),
        unitItem("u04-p2-d3", "Sag, dass du keine Tomaten magst.", "No me gustan los tomates.", [
          "No me gustan mucho los tomates.",
          "No me gusta el tomate.",
          "No me gusta mucho el tomate.",
        ], "„No“ steht ganz vorne, vor „me“."),
        unitItem("u04-p2-d4", "Sag, dass dir Kaffee schmeckt.", "Me gusta el café.", ["Me gusta mucho el café."]),
        unitItem("u04-p2-d5", "Sag, dass du Kartoffeln magst.", "Me gustan las patatas.", [
          "Me gustan mucho las patatas.",
          "Me gustan las papas.",
          "Me gustan mucho las papas.",
        ], "Mehrere Kartoffeln → gustan. In Lateinamerika heißen sie „papas“."),
        unitItem("u04-p2-d6", "Sag, dass dir Fleisch nicht schmeckt.", "No me gusta la carne.", ["No me gusta mucho la carne."]),
        unitItem("u04-p2-d7", "Sag, dass du keine Pilze magst.", "No me gustan los champiñones.", [
          "No me gustan mucho los champiñones.",
          "No me gustan las setas.",
          "No me gustan los hongos.",
        ], "Champiñones = Champignons, setas = Pilze allgemein (Spanien), in Lateinamerika „hongos“."),
        unitItem("u04-p2-d8", "Frag jemanden (du), ob ihm oder ihr Fisch schmeckt.", "¿Te gusta el pescado?", ["¿A ti te gusta el pescado?"],
          "„Te gusta“ = dir gefällt. Bei „usted“: ¿Le gusta?"),
      ],
    },
    {
      id: "u04-p3",
      frame: "¿Puede ser con ___? / ¿Me trae ___?",
      meaningDe: "So äußerst du Wünsche und bittest um etwas.",
      noteDe:
        "„¿Puede ser con…?“ = Geht das mit…? „Traer“ = bringen: ¿Me trae…? ist die höfliche Sie-Form gegenüber Kellnern. Stilles Wasser = agua sin gas.",
      dialogueExamples: ["¿Puede ser con ensalada?", "Agua sin gas, por favor."],
      drills: [
        unitItem("u04-p3-d1", "Frag, ob das mit Reis möglich ist.", "¿Puede ser con arroz?", ["¿Puede ser con arroz, por favor?"]),
        unitItem("u04-p3-d2", "Bitte die Kellnerin (Sie-Form) um mehr Brot.", "¿Me trae más pan, por favor?", [
          "¿Me trae más pan?",
          "¿Nos trae más pan, por favor?",
        ]),
        unitItem("u04-p3-d3", "Bestell ein stilles Wasser.", "Agua sin gas, por favor.", [
          "Un agua sin gas, por favor.",
          "¿Me trae un agua sin gas, por favor?",
          "Quisiera agua sin gas, por favor.",
          "Quisiera un agua sin gas.",
          "Quería agua sin gas, por favor.",
          "Quería un agua sin gas.",
        ]),
        unitItem("u04-p3-d4", "Frag, ob das mit Pommes möglich ist.", "¿Puede ser con patatas fritas?", [
          "¿Puede ser con patatas fritas, por favor?",
          "¿Puede ser con papas fritas?",
          "¿Puede ser con papas fritas, por favor?",
        ]),
        unitItem("u04-p3-d5", "Bitte den Kellner (Sie-Form) um die Rechnung.", "¿Me trae la cuenta, por favor?", [
          "¿Me trae la cuenta?",
          "¿Nos trae la cuenta, por favor?",
          "¿Nos trae la cuenta?",
        ]),
        unitItem("u04-p3-d6", "Bitte den Kellner (Sie-Form) um eine Serviette.", "¿Me trae una servilleta, por favor?", ["¿Me trae una servilleta?"]),
        unitItem("u04-p3-d7", "Frag, ob das ohne Zwiebel möglich ist.", "¿Puede ser sin cebolla?", ["¿Puede ser sin cebolla, por favor?"]),
        unitItem("u04-p3-d8", "Bestell ein Glas Rotwein.", "Una copa de vino tinto, por favor.", [
          "Un vaso de vino tinto, por favor.",
          "¿Me trae una copa de vino tinto, por favor?",
          "Quería una copa de vino tinto, por favor.",
          "Quisiera una copa de vino tinto, por favor.",
        ], "Wein trinkt man aus einer „copa“ (Stielglas). Rotwein = vino tinto."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist mittags in einem kleinen Restaurant in Cartagena (an der Karibikküste Kolumbiens). Die Kellnerin siezt dich, du siezt sie.",
    turns: [
      {
        partnerEs: "Hola, buenas. ¿Qué va a pedir de entrada?",
        partnerDe: "Hallo, guten Tag. Was nehmen Sie als Vorspeise?",
        learner: unitItem("u04-r1", "Bestell als ersten Gang die Gemüsesuppe.", "De primero, quería la sopa de verduras.", [
          ...courseVariants(["De primero", "De entrada"], "la sopa de verduras"),
          "La sopa de verduras, por favor.",
          "Quisiera la sopa de verduras.",
          "Quería la sopa de verduras.",
        ]),
      },
      {
        partnerEs: "¿Y de plato principal?",
        partnerDe: "Und als Hauptgericht?",
        learner: unitItem("u04-r2", "Nimm das Hähnchen und frag, ob es mit Salat geht.", "El pollo. ¿Puede ser con ensalada?", [
          "El pollo, por favor. ¿Puede ser con ensalada?",
          ...courseVariants(["De segundo", "De plato principal", "De plato fuerte"], "el pollo").map(
            (order) => `${order} ¿Puede ser con ensalada?`,
          ),
          "Quisiera el pollo. ¿Puede ser con ensalada?",
          "Quería el pollo. ¿Puede ser con ensalada?",
        ]),
      },
      {
        partnerEs: "Sí, claro. ¿Y para tomar?",
        partnerDe: "Ja, natürlich. Und zu trinken?",
        learner: unitItem("u04-r3", "Bestell ein stilles Wasser.", "Agua sin gas, por favor.", [
          "Un agua sin gas, por favor.",
          "Quisiera agua sin gas, por favor.",
          "Quisiera un agua sin gas.",
          "Quería agua sin gas, por favor.",
          "Quería un agua sin gas.",
        ]),
      },
      {
        partnerEs: "¿Qué tal? ¿Todo bien?",
        partnerDe: "Wie ist es? Alles gut?",
        learner: unitItem("u04-r4", "Die Kellnerin fragt, ob alles gut ist. Sag ja, dir schmeckt das Hähnchen sehr.", "Sí, me gusta mucho el pollo.", [
          "Sí, el pollo me gusta mucho.",
          "Me gusta mucho el pollo.",
          "Sí, el pollo está muy bueno.",
          "Sí, está muy bueno.",
          "Sí, el pollo está muy rico.",
          "Sí, está muy rico.",
        ], "„Rico“ = lecker – in Lateinamerika sehr gebräuchlich: ¡Está muy rico!"),
      },
      {
        partnerEs: "¿Va a querer postre?",
        partnerDe: "Möchten Sie einen Nachtisch?",
        learner: unitItem("u04-r5", "Sag „nein, danke“ und bitte um die Rechnung.", "No, gracias. ¿Me trae la cuenta, por favor?", [
          "No, gracias. ¿Me trae la cuenta?",
          "No, gracias. La cuenta, por favor.",
          "No, gracias, la cuenta, por favor.",
        ]),
      },
    ],
  },
  forms: {
    verb: "pedir",
    meaningDe: "bestellen, bitten um",
    tenseDe: "Präsens",
    forms: ["pido", "pides", "pide", "pedimos", "pedís", "piden"],
    noteDe:
      "e → i in allen Formen außer nosotros und vosotros – genauso bei servir und repetir. Die Endungen sind die regelmäßigen von -ir.",
    paradigms: [
      { verb: "servir", meaningDe: "servieren", forms: ["sirvo", "sirves", "sirve", "servimos", "servís", "sirven"] },
      { verb: "repetir", meaningDe: "wiederholen, nachnehmen", forms: ["repito", "repites", "repite", "repetimos", "repetís", "repiten"] },
    ],
    drills: [
      formDrill("u04-f-d1", "pedir", "wir", "___ la cuenta.", "Pedimos la cuenta.", "pedimos", ["Nosotros pedimos la cuenta."]),
      formDrill("u04-f-d2", "pedir", "ihr", "¿Qué ___ de primero?", "¿Qué pedís de primero?", "pedís", ["¿Qué piden de primero?"], "In Lateinamerika sagt man „ustedes piden“ statt „vosotros pedís“ – beides zählt."),
      formDrill("u04-f-d3", "pedir", "sie (Mehrzahl)", "Ellos siempre ___ pescado.", "Ellos siempre piden pescado.", "piden"),
      formDrill("u04-f-d4", "pedir", "ich", "___ una ensalada.", "Pido una ensalada.", "pido"),
      formDrill("u04-f-d5", "servir", "er/sie", "El restaurante ___ comida casera.", "El restaurante sirve comida casera.", "sirve"),
      formDrill("u04-f-d6", "servir", "sie (Mehrzahl)", "Aquí ___ el menú del día.", "Aquí sirven el menú del día.", "sirven"),
      formDrill("u04-f-d7", "repetir", "ich", "Siempre ___ el postre.", "Siempre repito el postre.", "repito", [], "„Repetir“ heißt beim Essen auch „nachnehmen“."),
      formDrill("u04-f-d8", "pedir", "du", "¿Qué ___ de postre?", "¿Qué pides de postre?", "pides", ["¿Tú qué pides de postre?"]),
      formDrill("u04-f-d9", "comer", "wir", "Hoy ___ en el restaurante.", "Hoy comemos en el restaurante.", "comemos", ["Hoy nosotros comemos en el restaurante."]),
      formDrill("u04-f-d10", "beber", "ihr", "¿Qué ___?", "¿Qué bebéis?", "bebéis", ["¿Vosotros qué bebéis?", "¿Qué beben?", "¿Ustedes qué beben?"], "In Lateinamerika: „ustedes beben“ – beides zählt."),
      formDrill("u04-f-d11", "cenar", "wir", "___ a las nueve.", "Cenamos a las nueve.", "cenamos", ["Nosotros cenamos a las nueve."], "In Spanien isst man spät zu Abend – 21 Uhr ist normal."),
      formDrill("u04-f-d12", "compartir", "ihr", "¿___ el postre?", "¿Compartís el postre?", "compartís", ["¿Vosotros compartís el postre?", "¿Comparten el postre?", "¿Ustedes comparten el postre?"], "In Lateinamerika: „ustedes comparten“ – beides zählt."),
      formDrill("u04-f-d13", "tomar", "sie (Mehrzahl)", "Mis padres ___ vino tinto.", "Mis padres toman vino tinto.", "toman"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl, was du gern isst und was nicht – und bestell dann ein ganzes Essen: Vorspeise, Hauptgericht und etwas zu trinken.",
    modelEs:
      "Me gusta mucho el pescado, pero no me gustan las patatas fritas. De primero quería una ensalada mixta. De segundo, la merluza a la plancha. ¿Puede ser con verduras? Y para beber, agua sin gas, por favor.",
    modelDe:
      "Ich mag Fisch sehr, aber ich mag keine Pommes. Als Vorspeise hätte ich gern einen gemischten Salat. Als Hauptgericht den gegrillten Seehecht. Geht das mit Gemüse? Und zu trinken stilles Wasser, bitte.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u04-r1", "u04-r2", "u04-r3", "u04-r4", "u04-r5", "u04-p2-d3", "u04-p3-d2"],
};
