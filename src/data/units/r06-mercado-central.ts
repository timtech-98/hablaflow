import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 } from "./helpers";

/** Repaso 6 (REP-001): u16 Mercado · u17 Problema · u18 Charla. */
export const repaso06: LearningUnit = {
  id: "r06",
  kind: "repaso",
  recycles: ["u16", "u17", "u18"],
  titleDe: "Wiederholung: Im Mercado Central",
  titleEs: "Repaso · El Mercado Central",
  scenarioDe:
    "Ein heißer Vormittag im Mercado Central von Valencia. Du kaufst bei Pepa Orangen – und merkst plötzlich, dass deine Tasche weg ist.",
  goalDe:
    "Nach dieser Wiederholung kannst du vergleichen, höflich um Hilfe bitten und über Wetter und Eindrücke plaudern – auch wenn etwas schiefgeht.",
  cefrLevel: "A2",
  partnerRoleDe: "Händlerin",
  dialogue: [
    { speaker: "partner", es: "¡Buenos días! Hace calor hoy, ¿eh?", de: "Guten Morgen! Heiß heute, was?" },
    { speaker: "learner", es: "Sí, muchísimo. Perdone, ¿a cuánto están las naranjas?", de: "Ja, sehr. Entschuldigung, was kosten die Orangen?" },
    { speaker: "partner", es: "A dos euros el kilo. Estas son más dulces que las otras.", de: "Zwei Euro das Kilo. Diese hier sind süßer als die anderen." },
    { speaker: "learner", es: "Pues póngame dos kilos. ¡Ay, he perdido mi bolsa!", de: "Dann geben Sie mir zwei Kilo. Oh, ich habe meine Tasche verloren!" },
    { speaker: "partner", es: "¿Cómo es?", de: "Wie sieht sie aus?" },
    { speaker: "learner", es: "Es pequeña y verde. Tiene una cartera dentro.", de: "Sie ist klein und grün. Da ist eine Brieftasche drin." },
    { speaker: "partner", es: "Mire, ¿es esta? Está aquí, debajo de la mesa.", de: "Schauen Sie, ist es diese? Sie liegt hier, unter dem Tisch." },
    { speaker: "learner", es: "¡Sí, es mi bolsa! Muchísimas gracias. ¿Podría guardarme las naranjas un momento?", de: "Ja, das ist meine Tasche! Tausend Dank. Könnten Sie mir die Orangen kurz aufheben?" },
    { speaker: "partner", es: "Claro. ¿Y qué te parece el mercado?", de: "Klar. Und wie findest du den Markt?" },
    { speaker: "learner", es: "Me parece precioso. Llevo una semana en Valencia y vengo todos los días.", de: "Ich finde ihn wunderschön. Ich bin seit einer Woche in Valencia und komme jeden Tag her." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Was hat der Gast verloren?",
      optionsDe: ["Seine Tasche", "Sein Handy", "Seinen Koffer"],
      correctIndex: 0,
      explanationDe: "„He perdido mi bolsa“ – eine kleine, grüne Tasche mit der Brieftasche darin.",
    },
    {
      questionDe: "Wie lange ist der Gast schon in Valencia?",
      optionsDe: ["Eine Woche", "Einen Monat", "Drei Tage"],
      correctIndex: 0,
      explanationDe: "„Llevo una semana en Valencia“ = Ich bin seit einer Woche in Valencia.",
    },
  ],
  patterns: [
    {
      id: "r06-p1",
      sourceUnitId: "u16",
      frame: "más ___ (que)",
      meaningDe: "Zwei Dinge vergleichen.",
      noteDe: "más + Adjektiv + que. Unregelmäßig: mejor (besser), peor (schlechter).",
      dialogueExamples: ["más dulces que las otras"],
      drills: [
        unitItemA2("r06-p1-d1", "Sag, dass diese Tomaten billiger sind als die anderen.", "Estos tomates son más baratos que los otros."),
        unitItemA2("r06-p1-d2", "Sag, dass Valencia größer ist als Granada.", "Valencia es más grande que Granada."),
        unitItemA2("r06-p1-d3", "Sag, dass diese Erdbeeren besser sind als die anderen.", "Estas fresas son mejores que las otras."),
      ],
    },
    {
      id: "r06-p2",
      sourceUnitId: "u17",
      frame: "¿Podría ___?",
      meaningDe: "Besonders höflich um etwas bitten.",
      noteDe: "„¿Podría …?“ (Könnten Sie …?) + Infinitiv – für Bitten an Fremde. Pronomen hängen am Infinitiv: guardarme.",
      dialogueExamples: ["¿Podría guardarme las naranjas un momento?"],
      drills: [
        unitItemA2("r06-p2-d1", "Bitte höflich, dass die Person langsamer spricht.", "¿Podría hablar más despacio?", [
          "¿Podría hablar más despacio, por favor?",
        ]),
        unitItemA2("r06-p2-d2", "Bitte höflich um eine Tüte.", "¿Podría darme una bolsa?", [
          "¿Me podría dar una bolsa?",
          "¿Podría darme una bolsa, por favor?",
        ]),
        unitItemA2("r06-p2-d3", "Bitte höflich, dass die Person es wiederholt.", "¿Podría repetirlo?", [
          "¿Lo podría repetir?",
          "¿Podría repetir?",
          "¿Podría repetirlo, por favor?",
        ]),
      ],
    },
    {
      id: "r06-p3",
      sourceUnitId: "u18",
      frame: "¿Qué te parece ___? – Me parece ___.",
      meaningDe: "Nach einer Meinung fragen und antworten.",
      noteDe: "Bei „usted“: ¿Qué le parece …? Das Adjektiv passt sich an: el mercado me parece bonito, la ciudad me parece bonita.",
      dialogueExamples: ["qué te parece el mercado", "Me parece precioso"],
      drills: [
        unitItemA2("r06-p3-d1", "Frag Pepa (Sie), wie sie die Stadt findet.", "¿Qué le parece la ciudad?", [
          "¿Y a usted qué le parece la ciudad?",
        ]),
        unitItemA2("r06-p3-d2", "Sag, dass du den Markt sehr schön findest.", "El mercado me parece muy bonito.", [
          "Me parece muy bonito el mercado.",
        ]),
        unitItemA2("r06-p3-d3", "Frag eine Freundin (du), wie sie das Restaurant findet.", "¿Qué te parece el restaurante?"),
      ],
    },
  ],
  rolePlay: {
    introDe: "Am Abend in Valencia. Dein Koffer ist immer noch nicht da – du rufst bei der Fluggesellschaft an.",
    turns: [
      {
        partnerEs: "Buenas tardes, ¿en qué puedo ayudarle?",
        partnerDe: "Guten Abend, wie kann ich Ihnen helfen?",
        learner: unitItemA2("r06-r1", "Sag, dass dein Koffer immer noch nicht angekommen ist.", "Mi maleta todavía no ha llegado.", [
          "Mi maleta no ha llegado todavía.",
          "Mi maleta aún no ha llegado.",
          "Todavía no ha llegado mi maleta.",
        ]),
      },
      {
        partnerEs: "¿Cómo es su maleta?",
        partnerDe: "Wie sieht Ihr Koffer aus?",
        learner: unitItemA2("r06-r2", "Sag, dass er groß und schwarz ist und Rollen hat.", "Es grande y negra y tiene ruedas.", [
          "Es grande y negra, y tiene ruedas.",
          "Es una maleta grande y negra con ruedas.",
        ], "„La maleta“ ist weiblich: grande y negra."),
      },
      {
        partnerEs: "Vale. Mañana llega en el primer vuelo.",
        partnerDe: "Gut. Morgen kommt er mit dem ersten Flug.",
        learner: unitItemA2("r06-r3", "Frag höflich, ob sie dir eine E-Mail schicken könnte.", "¿Podría mandarme un correo?", [
          "¿Me podría mandar un correo?",
          "¿Podría enviarme un correo?",
          "¿Me podría enviar un correo?",
        ]),
      },
      {
        partnerEs: "Claro. ¿Y qué tal Valencia? ¿Hace mucho calor?",
        partnerDe: "Natürlich. Und wie ist Valencia? Ist es sehr heiß?",
        learner: unitItemA2("r06-r4", "Sag, dass es sehr heiß ist, du die Stadt aber wunderschön findest.", "Hace mucho calor, pero la ciudad me parece preciosa.", [
          "Sí, hace mucho calor, pero la ciudad me parece preciosa.",
          "Hace mucho calor, pero me parece una ciudad preciosa.",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl einer Freundin am Telefon von deinem Vormittag auf dem Markt: das Wetter, was du verglichen und gekauft hast, welches Problem es gab und wie du die Stadt findest.",
    modelEs:
      "Hoy hace mucho calor en Valencia. Esta mañana he ido al mercado. Las naranjas de aquí son más dulces que las de Alemania. He perdido mi bolsa, pero una señora muy amable la ha encontrado. La ciudad me parece preciosa.",
    modelDe:
      "Heute ist es in Valencia sehr heiß. Heute Vormittag war ich auf dem Markt. Die Orangen hier sind süßer als die in Deutschland. Ich habe meine Tasche verloren, aber eine sehr nette Frau hat sie gefunden. Ich finde die Stadt wunderschön.",
  },
  reviewItemIds: ["r06-r1", "r06-r2", "r06-r3", "r06-r4", "r06-p1-d1", "r06-p2-d1"],
};
