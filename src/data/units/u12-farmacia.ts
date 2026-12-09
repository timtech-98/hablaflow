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
        unitItem("u12-p1-d4", "Sag, dass dir der Rücken wehtut.", "Me duele la espalda.", ["Me duele mucho la espalda."]),
        unitItem("u12-p1-d5", "Sag, dass dir die Augen wehtun.", "Me duelen los ojos.", ["Me duelen mucho los ojos."], "Mehrere → duelen."),
        unitItem("u12-p1-d6", "Sag, dass dir der Hals wehtut.", "Me duele la garganta.", ["Me duele mucho la garganta."], "„La garganta“ = Hals innen (Halsschmerzen); „el cuello“ = Hals außen, Nacken."),
        unitItem("u12-p1-d7", "Frag jemanden (du), was ihm oder ihr wehtut.", "¿Qué te duele?", ["¿Dónde te duele?"]),
        unitItem("u12-p1-d8", "Sag, dass dir das Knie wehtut.", "Me duele la rodilla.", ["Me duele mucho la rodilla."]),
        unitItem("u12-p1-d9", "Sag, dass dir die Zähne wehtun.", "Me duelen los dientes.", ["Me duelen las muelas.", "Me duelen mucho los dientes."], "„Las muelas“ = Backenzähne; Zahnschmerzen heißen oft „dolor de muelas“."),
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
        unitItem("u12-p2-d4", "Sag, dass du 38 Grad Fieber hast.", "Tengo treinta y ocho de fiebre.", [
          "Tengo treinta y ocho grados de fiebre.",
          "Tengo fiebre de treinta y ocho.",
        ], "Fieber nennt man meist ohne „grados“: tengo treinta y ocho (de fiebre)."),
        unitItem("u12-p2-d5", "Sag, dass du eine Katzenallergie hast.", "Tengo alergia a los gatos.", [
          "Soy alérgico a los gatos.",
          "Soy alérgica a los gatos.",
        ], "„Tener alergia a …“ oder „ser alérgico/alérgica a …“: a los gatos, a los perros, al polen."),
        unitItem("u12-p2-d6", "Sag, dass du seit gestern Halsschmerzen hast.", "Tengo dolor de garganta desde ayer.", [
          "Desde ayer tengo dolor de garganta.",
          "Me duele la garganta desde ayer.",
          "Desde ayer me duele la garganta.",
        ]),
        unitItem("u12-p2-d7", "Sag, dass du seit einer Woche Husten hast.", "Tengo tos desde hace una semana.", [
          "Desde hace una semana tengo tos.",
        ]),
        unitItem("u12-p2-d8", "Sag, dass du seit Sonntag erkältet bist.", "Tengo un resfriado desde el domingo.", [
          "Desde el domingo tengo un resfriado.",
          "Estoy resfriado desde el domingo.",
          "Estoy resfriada desde el domingo.",
          "Tengo catarro desde el domingo.",
        ], "„El resfriado“ = die Erkältung, in Spanien auch „el catarro“. Oder: estoy resfriado/resfriada."),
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
        unitItem("u12-p3-d4", "Frag, ob sie etwas gegen Husten haben.", "¿Tiene algo para la tos?", ["¿Tienen algo para la tos?"]),
        unitItem("u12-p3-d5", "Frag, ob sie etwas gegen Mückenstiche haben.", "¿Tiene algo para las picaduras de mosquito?", [
          "¿Tienen algo para las picaduras de mosquito?",
          "¿Tiene algo para las picaduras de zancudo?",
          "¿Tiene algo para las picaduras?",
        ], "„La picadura“ = der Stich. Die Mücke: el mosquito – in Mittelamerika und Kolumbien „el zancudo“."),
        unitItem("u12-p3-d6", "Frag, ob sie etwas gegen Halsschmerzen haben.", "¿Tiene algo para el dolor de garganta?", [
          "¿Tienen algo para el dolor de garganta?",
          "¿Tiene algo para la garganta?",
        ]),
        unitItem("u12-p3-d7", "Frag, ob sie etwas gegen Durchfall haben.", "¿Tiene algo para la diarrea?", ["¿Tienen algo para la diarrea?"]),
        unitItem("u12-p3-d8", "Frag, ob sie etwas gegen Allergie haben.", "¿Tiene algo para la alergia?", ["¿Tienen algo para la alergia?"]),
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
      "o → ue außer bei nosotros und vosotros – wie bei doler: me duele. Sentirse (sich fühlen) wechselt e → ie: me siento mal. Toser (husten) ist regelmäßig.",
    paradigms: [
      { verb: "sentirse", meaningDe: "sich fühlen", forms: ["me siento", "te sientes", "se siente", "nos sentimos", "os sentís", "se sienten"] },
      { verb: "toser", meaningDe: "husten", forms: ["toso", "toses", "tose", "tosemos", "toséis", "tosen"] },
    ],
    drills: [
      formDrill("u12-f-d1", "dormir", "wir", "___ poco.", "Dormimos poco.", "dormimos", ["Nosotros dormimos poco."]),
      formDrill("u12-f-d2", "dormir", "ihr", "¿___ bien?", "¿Dormís bien?", "dormís", ["¿Vosotros dormís bien?", "¿Duermen bien?", "¿Ustedes duermen bien?"], "In Lateinamerika sagt man „ustedes duermen“ statt „vosotros dormís“ – beides zählt."),
      formDrill("u12-f-d3", "dormir", "sie (Mehrzahl)", "Los niños ___ mal.", "Los niños duermen mal.", "duermen"),
      formDrill("u12-f-d4", "dormir", "er/sie", "Mi padre ___ mucho.", "Mi padre duerme mucho.", "duerme"),
      formDrill("u12-f-d5", "sentirse", "ich", "Hoy ___ mal.", "Hoy me siento mal.", "me siento", ["Hoy yo me siento mal.", "Me siento mal hoy."]),
      formDrill("u12-f-d6", "sentirse", "du", "¿Cómo ___?", "¿Cómo te sientes?", "te sientes", ["¿Tú cómo te sientes?"]),
      formDrill("u12-f-d7", "sentirse", "wir", "___ mucho mejor.", "Nos sentimos mucho mejor.", "nos sentimos", ["Nosotros nos sentimos mucho mejor."]),
      formDrill("u12-f-d8", "toser", "sie (Mehrzahl)", "Los niños ___ por la noche.", "Los niños tosen por la noche.", "tosen"),
      formDrill("u12-f-d9", "toser", "er/sie", "Mi abuelo ___ mucho.", "Mi abuelo tose mucho.", "tose"),
      formDrill("u12-f-d10", "dormir", "ich", "___ ocho horas.", "Duermo ocho horas.", "duermo", ["Yo duermo ocho horas."]),
      formDrill("u12-f-d11", "sentirse", "ihr", "¿___ bien?", "¿Os sentís bien?", "os sentís", ["¿Vosotros os sentís bien?", "¿Se sienten bien?", "¿Ustedes se sienten bien?"], "In Lateinamerika: „ustedes se sienten“ – beides zählt."),
      formDrill("u12-f-d12", "tomar", "ich", "___ dos pastillas al día.", "Tomo dos pastillas al día.", "tomo", ["Yo tomo dos pastillas al día."]),
      formDrill("u12-f-d13", "dormir", "sie (Mehrzahl)", "Mis gatos ___ todo el día.", "Mis gatos duermen todo el día.", "duermen"),
      formDrill("u12-f-d14", "descansar", "wir", "Hoy ___ en casa.", "Hoy descansamos en casa.", "descansamos", ["Hoy nosotros descansamos en casa."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Du bist erkältet. Erzähl in der Apotheke, was dir wehtut und seit wann, und frag nach einem Mittel.",
    modelEs:
      "Buenos días. No me encuentro bien. Me duele la cabeza y me duele mucho la garganta. Tengo tos desde el lunes. ¿Tiene algo para la tos?",
    modelDe:
      "Guten Tag. Mir geht es nicht gut. Ich habe Kopfschmerzen und starke Halsschmerzen. Ich habe seit Montag Husten. Haben Sie etwas gegen Husten?",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u12-r1", "u12-r2", "u12-r3", "u12-r4", "u12-p1-d2", "u12-p2-d1", "u12-p3-d1"],
};
