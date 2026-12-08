import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item } from "./helpers";

export const unit18: LearningUnit = {
  id: "u18",
  titleDe: "Smalltalk",
  titleEs: "¡Qué calor!",
  scenarioDe:
    "Auf der Fähre zur Vulkaninsel Ometepe (Nicaragua). Neben dir sitzt Alexis, ein junger Nicaraguaner, und fängt ein Gespräch an – mit „vos“.",
  goalDe:
    "Nach dieser Einheit kannst du übers Wetter reden, deine Meinung sagen und erzählen, was du gerade machst und seit wann.",
  cefrLevel: "A2",
  partnerRoleDe: "Mitreisender",
  dialogue: [
    { speaker: "partner", es: "¡Qué calor hace hoy! ¿Verdad?", de: "Ist das heute heiß, oder?" },
    { speaker: "learner", es: "Sí, hace muchísimo calor. Y hay mucha humedad.", de: "Ja, es ist wahnsinnig heiß. Und sehr feucht." },
    { speaker: "partner", es: "Es que estamos en verano. ¿Vos de dónde sos?", de: "Es ist eben Trockenzeit. Woher kommst du?" },
    { speaker: "learner", es: "Soy de Alemania, pero estoy viajando por Centroamérica.", de: "Ich komme aus Deutschland, aber ich reise gerade durch Mittelamerika." },
    { speaker: "partner", es: "¡Qué bien! ¿Y qué te parece Nicaragua?", de: "Wie schön! Und wie findest du Nicaragua?" },
    { speaker: "learner", es: "Me parece un país precioso. La gente es muy amable.", de: "Ich finde es ein wunderschönes Land. Die Leute sind sehr freundlich." },
    { speaker: "partner", es: "¿Cuánto tiempo llevás aquí?", de: "Wie lange bist du schon hier?" },
    { speaker: "learner", es: "Llevo dos semanas. Estoy aprendiendo mucho español.", de: "Seit zwei Wochen. Ich lerne gerade viel Spanisch." },
    { speaker: "partner", es: "¡Y hablás muy bien!", de: "Und du sprichst sehr gut!" },
    { speaker: "learner", es: "Gracias, eres muy amable.", de: "Danke, das ist sehr nett von dir." },
  ],
  comprehension: [
    {
      questionDe: "Wie lange ist der Gast schon in Nicaragua?",
      optionsDe: ["Zwei Wochen", "Zwei Monate", "Seit gestern"],
      correctIndex: 0,
      explanationDe: "„Llevo dos semanas“ = Ich bin seit zwei Wochen hier (wörtlich: ich „trage“ zwei Wochen).",
    },
    {
      questionDe: "Wie findet der Gast Nicaragua?",
      optionsDe: ["Wunderschön, mit freundlichen Menschen", "Zu heiß", "Ziemlich teuer"],
      correctIndex: 0,
      explanationDe:
        "„Me parece un país precioso.“ Übrigens: „verano“ heißt in Mittelamerika die Trockenzeit (etwa Dezember bis April), nicht Juli und August.",
    },
  ],
  patterns: [
    {
      id: "u18-p1",
      frame: "Hace calor. / Está lloviendo. / Hay humedad.",
      meaningDe: "So sprichst du übers Wetter – der Klassiker im Smalltalk.",
      noteDe:
        "Wetter mit „hacer“: hace calor, hace frío, hace sol, hace viento, hace buen tiempo. Für das, was gerade passiert: está lloviendo (es regnet gerade). Mit „hay“: hay humedad, hay niebla. „¿Verdad?“ oder „¿no?“ am Ende = oder? / nicht wahr?",
      dialogueExamples: ["¡Qué calor hace hoy!", "hace muchísimo calor", "hay mucha humedad"],
      drills: [
        item("u18-p1-d1", "Sag, dass es heute sehr kalt ist.", "Hoy hace mucho frío.", ["Hace mucho frío hoy.", "¡Qué frío hace hoy!"]),
        item("u18-p1-d2", "Sag, dass es gerade regnet.", "Está lloviendo.", ["Ahora está lloviendo.", "Está lloviendo ahora."]),
        item("u18-p1-d3", "Sag: Heute ist schönes Wetter, oder?", "Hoy hace buen tiempo, ¿verdad?", [
          "Hace buen tiempo hoy, ¿verdad?",
          "Hoy hace buen tiempo, ¿no?",
          "Hace buen tiempo, ¿verdad?",
        ]),
      ],
    },
    {
      id: "u18-p2",
      frame: "¿Qué te parece ___? – Me parece ___.",
      meaningDe: "So fragst du nach einer Meinung und sagst deine.",
      noteDe:
        "„Parecer“ funktioniert wie „gustar“: me parece (ich finde), ¿qué te parece? (wie findest du?). Bei mehreren Dingen: me parecen. Ebenso üblich: creo que … (ich glaube, dass …).",
      dialogueExamples: ["¿Y qué te parece Nicaragua?", "Me parece un país precioso"],
      drills: [
        item("u18-p2-d1", "Frag jemanden (du), wie er oder sie die Stadt findet.", "¿Qué te parece la ciudad?"),
        item("u18-p2-d2", "Sag, dass du das Essen hier sehr gut findest.", "La comida de aquí me parece muy buena.", [
          "La comida aquí me parece muy buena.",
          "Me parece muy buena la comida de aquí.",
          "Me parece muy rica la comida de aquí.",
        ]),
        item("u18-p2-d3", "Sag, dass du glaubst, dass es morgen regnet.", "Creo que mañana va a llover.", [
          "Creo que va a llover mañana.",
          "Mañana creo que va a llover.",
          "Creo que mañana llueve.",
        ]),
      ],
    },
    {
      id: "u18-p3",
      frame: "Estoy ___ndo. / Llevo ___.",
      meaningDe: "So sagst du, was du gerade (in dieser Zeit) machst und seit wann.",
      noteDe:
        "estar + Gerundium für das, was gerade läuft: estoy viajando, estoy aprendiendo. -ar → -ando, -er/-ir → -iendo (leer → leyendo). „Llevar“ + Zeitraum = schon … lang: Llevo dos semanas aquí. Frage: ¿Cuánto tiempo llevas aquí? (In Nicaragua mit vos: llevás.)",
      dialogueExamples: ["estoy viajando por Centroamérica", "Llevo dos semanas", "Estoy aprendiendo mucho español"],
      drills: [
        item("u18-p3-d1", "Sag, dass du gerade ein Buch über Nicaragua liest.", "Estoy leyendo un libro sobre Nicaragua.", [], "Leer → leyendo (mit y)."),
        item("u18-p3-d2", "Frag jemanden (du), wie lange er oder sie schon in Spanien ist.", "¿Cuánto tiempo llevas en España?", [
          "¿Cuánto llevas en España?",
        ]),
        item("u18-p3-d3", "Sag, dass du seit drei Monaten Spanisch lernst.", "Llevo tres meses aprendiendo español.", [
          "Estoy aprendiendo español desde hace tres meses.",
          "Aprendo español desde hace tres meses.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Auf einer Party in A Coruña (Galicien) kommst du mit Iria ins Gespräch. Draußen regnet es.",
    turns: [
      {
        partnerEs: "¡Vaya tiempo! Llueve todo el día.",
        partnerDe: "Was für ein Wetter! Es regnet den ganzen Tag.",
        learner: item("u18-r1", "Sag: Ja, und es ist auch ziemlich kalt, oder?", "Sí, y también hace bastante frío, ¿verdad?", [
          "Sí, y hace bastante frío, ¿verdad?",
          "Sí, y también hace bastante frío, ¿no?",
          "Sí, y hace bastante frío, ¿no?",
        ]),
      },
      {
        partnerEs: "Aquí es normal. ¿Y tú qué haces en Coruña?",
        partnerDe: "Hier ist das normal. Und was machst du in Coruña?",
        learner: item("u18-r2", "Sag, dass du gerade einen Spanischkurs machst.", "Estoy haciendo un curso de español.", [
          "Ahora estoy haciendo un curso de español.",
          "Estoy haciendo un curso de español aquí.",
        ]),
      },
      {
        partnerEs: "¡Anda! ¿Y cuánto tiempo llevas aquí?",
        partnerDe: "Ach was! Und wie lange bist du schon hier?",
        learner: item("u18-r3", "Sag, dass du seit einem Monat hier bist.", "Llevo un mes aquí.", [
          "Llevo aquí un mes.",
          "Llevo un mes.",
          "Estoy aquí desde hace un mes.",
        ]),
      },
      {
        partnerEs: "¿Y qué te parece la ciudad?",
        partnerDe: "Und wie findest du die Stadt?",
        learner: item("u18-r4", "Sag, dass du sie sehr schön findest, aber es regnet viel.", "Me parece muy bonita, pero llueve mucho.", [
          "Me parece muy bonita. Pero llueve mucho.",
          "Me parece muy bonita, pero llueve demasiado.",
          "Me parece preciosa, pero llueve mucho.",
        ], "La ciudad ist weiblich → bonita."),
      },
    ],
  },
  reviewItemIds: ["u18-r1", "u18-r2", "u18-r3", "u18-r4", "u18-p1-d2", "u18-p2-d1", "u18-p3-d3"],
};
