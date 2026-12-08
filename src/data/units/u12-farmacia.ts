import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit12: LearningUnit = {
  id: "u12",
  titleDe: "In der Apotheke und beim Arzt",
  titleEs: "En la farmacia",
  scenarioDe:
    "Du bist in Liberia (Guanacaste, Costa Rica) und hast Halsschmerzen. In der Apotheke fragt dich die Apothekerin, was dir fehlt.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, was dir wehtut und welche Beschwerden du seit wann hast, und in der Apotheke nach einem Mittel fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Apothekerin",
  dialogue: [
    { speaker: "partner", es: "Buenas, ¿en qué le puedo servir?", de: "Hallo, womit kann ich Ihnen helfen?" },
    { speaker: "learner", es: "Hola. Me duele mucho la garganta.", de: "Hallo. Mir tut der Hals sehr weh." },
    { speaker: "partner", es: "¿Tiene fiebre también?", de: "Haben Sie auch Fieber?" },
    { speaker: "learner", es: "Sí, un poco. Y tengo tos.", de: "Ja, ein bisschen. Und ich habe Husten." },
    { speaker: "partner", es: "¿Desde cuándo?", de: "Seit wann?" },
    { speaker: "learner", es: "Desde ayer.", de: "Seit gestern." },
    { speaker: "partner", es: "Le recomiendo estas pastillas. Tome una cada ocho horas.", de: "Ich empfehle Ihnen diese Tabletten. Nehmen Sie alle acht Stunden eine." },
    { speaker: "learner", es: "¿Tiene algo para la tos también?", de: "Haben Sie auch etwas gegen den Husten?" },
    { speaker: "partner", es: "Sí, este jarabe. Si mañana no está mejor, vaya al médico.", de: "Ja, diesen Sirup. Wenn es morgen nicht besser ist, gehen Sie zum Arzt." },
    { speaker: "learner", es: "Muchas gracias.", de: "Vielen Dank." },
  ],
  vocabulary: [
    unitWord("u12-w01", "der Hals (innen)", "la garganta"),
    unitWord("u12-w02", "der Kopf", "la cabeza"),
    unitWord("u12-w03", "das Fieber", "la fiebre"),
    unitWord("u12-w04", "der Husten", "la tos"),
    unitWord("u12-w05", "die Tablette", "la pastilla"),
    unitWord("u12-w06", "der Sirup, der Hustensaft", "el jarabe"),
    unitWord("u12-w07", "der Arzt", "el médico", ["el doctor"]),
    unitWord("u12-w08", "der Rücken", "la espalda"),
    unitWord("u12-w09", "der Bauch", "la barriga", ["la panza"], "In Lateinamerika hört man oft „la panza“."),
    unitWord("u12-w10", "die Sonnencreme", "la crema solar"),
  ],
  comprehension: [
    {
      questionDe: "Was tut dem Gast weh?",
      optionsDe: ["Der Hals", "Der Kopf", "Der Bauch"],
      correctIndex: 0,
      explanationDe: "„Me duele la garganta“ = Mir tut der Hals weh.",
    },
    {
      questionDe: "Wie oft soll der Gast die Tabletten nehmen?",
      optionsDe: ["Alle acht Stunden eine", "Dreimal am Tag zwei", "Nur abends"],
      correctIndex: 0,
      explanationDe:
        "„Una cada ocho horas“ = alle acht Stunden eine. „Pastillas“ = Tabletten; in Spanien hörst du auch „comprimidos“.",
    },
  ],
  patterns: [
    {
      id: "u12-p1",
      frame: "Me duele ___. / Me duelen ___.",
      meaningDe: "So sagst du, was dir wehtut.",
      noteDe:
        "„Doler“ funktioniert wie „gustar“: Der Körperteil ist das Subjekt. Einer → me duele la cabeza; mehrere → me duelen los pies. Auf Spanisch steht der Artikel, nicht „mein“: me duele la espalda (mir tut der Rücken weh).",
      dialogueExamples: ["Me duele mucho la garganta"],
      drills: [
        unitItem("u12-p1-d1", "Sag, dass dir der Kopf wehtut.", "Me duele la cabeza.", ["Me duele mucho la cabeza.", "Tengo dolor de cabeza."]),
        unitItem("u12-p1-d2", "Sag, dass dir die Füße wehtun.", "Me duelen los pies.", ["Me duelen mucho los pies."], "Mehrere → duelen."),
        unitItem("u12-p1-d3", "Sag, dass dir der Bauch wehtut.", "Me duele la barriga.", [
          "Me duele mucho la barriga.",
          "Me duele el estómago.",
          "Me duele mucho el estómago.",
          "Tengo dolor de estómago.",
          "Me duele la panza.",
        ], "„La barriga“ (Spanien), „el estómago“ (überall), „la panza“ (viele Länder Lateinamerikas)."),
      ],
    },
    {
      id: "u12-p2",
      frame: "Tengo ___ desde ___.",
      meaningDe: "So beschreibst du Beschwerden und seit wann du sie hast.",
      noteDe:
        "Viele Beschwerden „hat“ man – ohne Artikel: tengo fiebre (Fieber), tengo tos (Husten), tengo diarrea (Durchfall). Seit wann: desde ayer (seit gestern), desde el lunes (seit Montag), desde hace tres días (seit drei Tagen).",
      dialogueExamples: ["Y tengo tos", "Desde ayer"],
      drills: [
        unitItem("u12-p2-d1", "Sag, dass du Fieber hast.", "Tengo fiebre.", ["Tengo un poco de fiebre."]),
        unitItem("u12-p2-d2", "Sag, dass du seit Montag Husten hast.", "Tengo tos desde el lunes.", ["Desde el lunes tengo tos."]),
        unitItem("u12-p2-d3", "Sag, dass du seit drei Tagen Durchfall hast.", "Tengo diarrea desde hace tres días.", [
          "Desde hace tres días tengo diarrea.",
        ], "„Desde hace“ + Zeitraum = seit (drei Tagen)."),
      ],
    },
    {
      id: "u12-p3",
      frame: "¿Tiene algo para ___?",
      meaningDe: "So fragst du in der Apotheke nach einem Mittel.",
      noteDe:
        "„Para“ heißt hier „gegen“: algo para la tos (etwas gegen Husten), algo para el dolor de cabeza. „Farmacia“ und „pastillas“ sagt man überall gleich.",
      dialogueExamples: ["¿Tiene algo para la tos también?"],
      drills: [
        unitItem("u12-p3-d1", "Frag, ob sie etwas gegen Kopfschmerzen haben.", "¿Tiene algo para el dolor de cabeza?", [
          "¿Tienen algo para el dolor de cabeza?",
        ]),
        unitItem("u12-p3-d2", "Frag, ob sie etwas gegen Fieber haben.", "¿Tiene algo para la fiebre?", ["¿Tienen algo para la fiebre?"]),
        unitItem("u12-p3-d3", "Frag, ob sie Sonnencreme haben.", "¿Tiene crema solar?", [
          "¿Tienen crema solar?",
          "¿Tiene protector solar?",
          "¿Tienen protector solar?",
          "¿Tiene bloqueador?",
          "¿Tiene bloqueador solar?",
        ], "„Crema solar“ oder „protector solar“ (Spanien), in vielen Ländern Lateinamerikas „bloqueador“."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist im Urlaub in Málaga und gehst in ein Gesundheitszentrum („centro de salud“). Die Ärztin siezt dich.",
    turns: [
      {
        partnerEs: "Buenos días. Siéntese. ¿Qué le pasa?",
        partnerDe: "Guten Tag. Setzen Sie sich. Was fehlt Ihnen?",
        learner: unitItem("u12-r1", "Sag, dass dir der Rücken sehr wehtut.", "Me duele mucho la espalda.", [
          "Me duele la espalda.",
          "Buenos días. Me duele mucho la espalda.",
          "Tengo dolor de espalda.",
        ]),
      },
      {
        partnerEs: "¿Desde cuándo le duele?",
        partnerDe: "Seit wann tut er weh?",
        learner: unitItem("u12-r2", "Sag: seit Samstag.", "Desde el sábado.", ["Me duele desde el sábado.", "Desde el sábado pasado."]),
      },
      {
        partnerEs: "¿Tiene fiebre?",
        partnerDe: "Haben Sie Fieber?",
        learner: unitItem("u12-r3", "Sag nein, aber du schläfst schlecht.", "No, pero duermo mal.", [
          "No. Pero duermo mal.",
          "No, pero no duermo bien.",
          "No, no tengo fiebre, pero duermo mal.",
        ], "„Dormir“ ändert o zu ue: duermo, duermes, duerme."),
      },
      {
        partnerEs: "Le receto unas pastillas para el dolor. Tome una con cada comida.",
        partnerDe: "Ich verschreibe Ihnen Schmerztabletten. Nehmen Sie zu jeder Mahlzeit eine.",
        learner: unitItem("u12-r4", "Frag, ob du schwimmen gehen kannst.", "¿Puedo ir a nadar?", [
          "¿Puedo nadar?",
          "¿Puedo ir a nadar al mar?",
          "¿Puedo nadar en el mar?",
        ], "„Poder“ ändert o zu ue: puedo, puedes, puede."),
      },
      {
        partnerEs: "Sí, nadar es bueno para la espalda. ¡Que se mejore!",
        partnerDe: "Ja, Schwimmen tut dem Rücken gut. Gute Besserung!",
        learner: unitItem("u12-r5", "Bedank dich bei der Ärztin und verabschiede dich.", "Muchas gracias, doctora. Adiós.", [
          "Gracias, doctora. Adiós.",
          "Muchas gracias, doctora.",
          "Muchas gracias. Adiós, doctora.",
        ], "„¡Que se mejore!“ = Gute Besserung (zu jemandem, den man siezt). Duzt man: „¡Que te mejores!“"),
      },
    ],
  },
  forms: {
    verb: "dormir",
    meaningDe: "schlafen",
    tenseDe: "Präsens",
    forms: ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"],
    noteDe:
      "o → ue außer bei nosotros und vosotros – wie bei doler: me duele.",
    drills: [
      formDrill("u12-f-d1", "dormir", "wir", "___ poco.", "Dormimos poco.", "dormimos", ["Nosotros dormimos poco."]),
      formDrill("u12-f-d2", "dormir", "ihr", "¿___ bien?", "¿Dormís bien?", "dormís", ["¿Vosotros dormís bien?", "¿Duermen bien?", "¿Ustedes duermen bien?"], "In Lateinamerika sagt man „ustedes duermen“ statt „vosotros dormís“ – beides zählt."),
      formDrill("u12-f-d3", "dormir", "sie (Mehrzahl)", "Los niños ___ mal.", "Los niños duermen mal.", "duermen"),
      formDrill("u12-f-d4", "dormir", "er/sie", "Mi padre ___ mucho.", "Mi padre duerme mucho.", "duerme"),
    ],
  },
  freeSpeaking: {
    promptDe: "Du bist erkältet. Erzähl in der Apotheke, was dir wehtut und seit wann, und frag nach einem Mittel.",
    modelEs:
      "Buenos días. No me encuentro bien. Me duele la cabeza y me duele mucho la garganta. Tengo tos desde el lunes. ¿Tiene algo para la tos?",
    modelDe:
      "Guten Tag. Mir geht es nicht gut. Ich habe Kopfschmerzen und starke Halsschmerzen. Ich habe seit Montag Husten. Haben Sie etwas gegen Husten?",
  },
  reviewItemIds: ["u12-r1", "u12-r2", "u12-r3", "u12-r4", "u12-p1-d2", "u12-p2-d1", "u12-p3-d1"],
};
