import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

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
  reviewItemIds: ["u04-r1", "u04-r2", "u04-r3", "u04-r4", "u04-r5", "u04-p2-d3", "u04-p3-d2"],
};
