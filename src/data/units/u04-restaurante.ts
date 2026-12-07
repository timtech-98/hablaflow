import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

export const unit04: LearningUnit = {
  id: "u04",
  titleDe: "Im Restaurant",
  scenarioDe:
    "Mittags in einem Restaurant in Madrid: Eine Kellnerin nimmt die Bestellung für das Tagesmenü auf. Beide siezen sich.",
  goalDe:
    "Nach dieser Einheit kannst du ein Menü in Gängen bestellen, sagen, was dir schmeckt und was nicht, und um Dinge bitten.",
  cefrLevel: "A1",
  partnerRoleDe: "Kellnerin",
  dialogue: [
    { speaker: "partner", es: "Buenas tardes. ¿Qué va a tomar de primero?", de: "Guten Tag. Was nehmen Sie als ersten Gang?" },
    { speaker: "learner", es: "De primero, quería la sopa de verduras.", de: "Als ersten Gang hätte ich gern die Gemüsesuppe." },
    { speaker: "partner", es: "Muy bien. ¿Y de segundo?", de: "Sehr gut. Und als zweiten Gang?" },
    { speaker: "learner", es: "¿Qué me recomienda?", de: "Was empfehlen Sie mir?" },
    { speaker: "partner", es: "El pescado está muy bueno hoy.", de: "Der Fisch ist heute sehr gut." },
    { speaker: "learner", es: "Vale, pues el pescado. Pero no me gustan mucho las patatas fritas. ¿Puede ser con ensalada?", de: "Okay, dann den Fisch. Aber ich mag Pommes nicht so gern. Geht das mit Salat?" },
    { speaker: "partner", es: "Sí, claro. ¿Y para beber?", de: "Ja, natürlich. Und zu trinken?" },
    { speaker: "learner", es: "Agua sin gas, por favor.", de: "Stilles Wasser, bitte." },
    { speaker: "partner", es: "Perfecto. Enseguida se lo traigo.", de: "Perfekt. Ich bringe es Ihnen sofort." },
  ],
  comprehension: [
    {
      questionDe: "Was nimmt der Gast als zweiten Gang?",
      optionsDe: ["Fisch", "Hähnchen", "Paella"],
      correctIndex: 0,
      explanationDe: "„Vale, pues el pescado“ = Okay, dann den Fisch.",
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
        "Beim „menú del día“ wählst du einen ersten Gang (de primero), einen zweiten (de segundo) und den Nachtisch (de postre). „Quería“ ist eine höfliche Form von „ich möchte“.",
      dialogueExamples: ["De primero, quería la sopa de verduras", "¿Y de segundo?"],
      drills: [
        unitItem("u04-p1-d1", "Bestell als ersten Gang den Salat.", "De primero, quería la ensalada.", [
          "De primero, la ensalada.",
          "De primero, la ensalada, por favor.",
          "De primero, quería la ensalada, por favor.",
        ]),
        unitItem("u04-p1-d2", "Bestell als zweiten Gang das Hähnchen.", "De segundo, quería el pollo.", [
          "De segundo, el pollo.",
          "De segundo, el pollo, por favor.",
          "De segundo, quería el pollo, por favor.",
        ]),
        unitItem("u04-p1-d3", "Bestell als Nachtisch das Eis.", "De postre, quería el helado.", [
          "De postre, el helado.",
          "De postre, el helado, por favor.",
          "De postre, un helado, por favor.",
          "De postre, quería un helado.",
        ]),
      ],
    },
    {
      id: "u04-p2",
      frame: "Me gusta ___. / Me gustan ___.",
      meaningDe: "So sagst du, was dir schmeckt oder gefällt – und was nicht.",
      noteDe:
        "„Gustar“ funktioniert wie „gefallen“: Das Ding ist das Subjekt. Ein Ding → me gusta el pescado. Mehrere → me gustan las patatas. Verneint: no me gusta(n).",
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
          "Quería agua sin gas, por favor.",
          "Quería un agua sin gas.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist mittags in einem Restaurant in Madrid und bestellst das Tagesmenü. Die Kellnerin siezt dich, du siezt sie.",
    turns: [
      {
        partnerEs: "Hola, buenas. ¿Qué va a tomar de primero?",
        partnerDe: "Hallo, guten Tag. Was nehmen Sie als ersten Gang?",
        learner: unitItem("u04-r1", "Bestell als ersten Gang die Gemüsesuppe.", "De primero, quería la sopa de verduras.", [
          "De primero, la sopa de verduras.",
          "De primero, la sopa de verduras, por favor.",
          "La sopa de verduras, por favor.",
          "Quería la sopa de verduras.",
        ]),
      },
      {
        partnerEs: "¿Y de segundo?",
        partnerDe: "Und als zweiten Gang?",
        learner: unitItem("u04-r2", "Nimm das Hähnchen und frag, ob es mit Salat geht.", "El pollo. ¿Puede ser con ensalada?", [
          "El pollo, por favor. ¿Puede ser con ensalada?",
          "De segundo, el pollo. ¿Puede ser con ensalada?",
          "Quería el pollo. ¿Puede ser con ensalada?",
          "De segundo, quería el pollo. ¿Puede ser con ensalada?",
        ]),
      },
      {
        partnerEs: "Sí, claro. ¿Y para beber?",
        partnerDe: "Ja, natürlich. Und zu trinken?",
        learner: unitItem("u04-r3", "Bestell ein stilles Wasser.", "Agua sin gas, por favor.", [
          "Un agua sin gas, por favor.",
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
        ]),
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
