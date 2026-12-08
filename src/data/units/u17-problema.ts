import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit17: LearningUnit = {
  id: "u17",
  titleDe: "Ein Problem lösen",
  titleEs: "Mi maleta no ha llegado",
  scenarioDe:
    "Flughafen Madrid-Barajas: Dein Koffer ist nicht auf dem Band. Du gehst zum Schalter für verlorenes Gepäck.",
  goalDe:
    "Nach dieser Einheit kannst du ein Problem melden, einen verlorenen Gegenstand beschreiben und sehr höflich um Hilfe bitten.",
  cefrLevel: "A2",
  partnerRoleDe: "Mitarbeiter",
  dialogue: [
    { speaker: "partner", es: "Buenas tardes. ¿En qué puedo ayudarle?", de: "Guten Tag. Wie kann ich Ihnen helfen?" },
    { speaker: "learner", es: "Buenas tardes. Mi maleta no ha llegado.", de: "Guten Tag. Mein Koffer ist nicht angekommen." },
    { speaker: "partner", es: "Vaya, lo siento. ¿De dónde viene usted?", de: "Oh, das tut mir leid. Woher kommen Sie?" },
    { speaker: "learner", es: "Vengo de Fráncfort, en el vuelo de las dos.", de: "Ich komme aus Frankfurt, mit dem Flug um zwei." },
    { speaker: "partner", es: "¿Cómo es la maleta?", de: "Wie sieht der Koffer aus?" },
    { speaker: "learner", es: "Es grande y azul, y tiene una cinta roja.", de: "Er ist groß und blau und hat ein rotes Band." },
    { speaker: "partner", es: "Un momento… Sí, está todavía en Fráncfort. Llega mañana por la mañana.", de: "Einen Moment … Ja, er ist noch in Frankfurt. Er kommt morgen Vormittag an." },
    { speaker: "learner", es: "¿Podría enviarla a mi hotel?", de: "Könnten Sie ihn an mein Hotel schicken?" },
    { speaker: "partner", es: "Claro. ¿Me da la dirección del hotel, por favor?", de: "Natürlich. Geben Sie mir bitte die Adresse des Hotels?" },
    { speaker: "learner", es: "Sí, es el Hotel Sol, en la calle Atocha, número doce.", de: "Ja, es ist das Hotel Sol, Calle Atocha Nummer zwölf." },
  ],
  vocabulary: [
    unitWordA2("u17-w01", "der Flug", "el vuelo"),
    unitWordA2("u17-w02", "das Band (am Koffer)", "la cinta"),
    unitWordA2("u17-w03", "die Adresse", "la dirección"),
    unitWordA2("u17-w04", "das Handy", "el móvil", ["el celular"], "In Lateinamerika sagt man „el celular“."),
    unitWordA2("u17-w05", "die Brieftasche", "la cartera", ["la billetera"], "In Lateinamerika sagt man oft „la billetera“."),
    unitWordA2("u17-w06", "der Aufkleber", "la pegatina", ["la calcomanía"], "In Lateinamerika sagt man „la calcomanía“."),
    unitWordA2("u17-w07", "das Rad, die Rolle", "la rueda"),
    unitWordA2("u17-w08", "das Telefon", "el teléfono"),
    unitWordA2("u17-w09", "ich habe verloren", "he perdido", ["perdí"], "In Lateinamerika eher „perdí“."),
    unitWordA2("u17-w10", "man hat mir … gestohlen", "me han robado", ["me robaron"], "In Lateinamerika eher „me robaron“."),
  ],
  comprehension: [
    {
      questionDe: "Wo ist der Koffer?",
      optionsDe: ["Noch in Frankfurt", "In einem anderen Flugzeug", "Schon im Hotel"],
      correctIndex: 0,
      explanationDe: "„Está todavía en Fráncfort“ = Er ist noch in Frankfurt.",
    },
    {
      questionDe: "Wie sieht der Koffer aus?",
      optionsDe: ["Groß und blau, mit rotem Band", "Klein und rot", "Schwarz, mit blauem Band"],
      correctIndex: 0,
      explanationDe:
        "„Es grande y azul, y tiene una cinta roja.“ Farben stehen hinter dem Nomen: una cinta roja. Und: la maleta ist weiblich – deshalb „enviarla“.",
    },
  ],
  patterns: [
    {
      id: "u17-p1",
      frame: "He perdido ___. / ___ no ha llegado.",
      meaningDe: "So meldest du, was gerade passiert ist.",
      noteDe:
        "Für etwas, das gerade passiert ist, nimmt man in Spanien das Perfekt: He perdido el móvil. Mi maleta no ha llegado. In Lateinamerika sagt man meist: Perdí el celular. Mi maleta no llegó. Beides ist richtig. Handy: „el móvil“ (Spanien), „el celular“ (Lateinamerika).",
      dialogueExamples: ["Mi maleta no ha llegado"],
      drills: [
        item("u17-p1-d1", "Sag, dass du dein Handy verloren hast.", "He perdido el móvil.", [
          "He perdido mi móvil.",
          "Perdí el móvil.",
          "He perdido el celular.",
          "Perdí el celular.",
          "Perdí mi celular.",
        ], "Spanisch sagt oft „el móvil“ statt „mi móvil“, wenn klar ist, wem es gehört."),
        item("u17-p1-d2", "Sag, dass man dir die Geldbörse gestohlen hat.", "Me han robado la cartera.", [
          "Me robaron la cartera.",
          "Me han robado el monedero.",
          "Me han robado la billetera.",
          "Me robaron la billetera.",
        ], "„Me han robado …“ = Man hat mir … gestohlen. Geldbörse: „la cartera“ (Spanien), „la billetera“ (Lateinamerika)."),
        item("u17-p1-d3", "Sag, dass der Zug noch nicht angekommen ist.", "El tren todavía no ha llegado.", [
          "El tren no ha llegado todavía.",
          "Todavía no ha llegado el tren.",
          "El tren aún no ha llegado.",
          "El tren todavía no llegó.",
        ]),
      ],
    },
    {
      id: "u17-p2",
      frame: "Es ___ y ___. / Tiene ___.",
      meaningDe: "So beschreibst du einen Gegenstand.",
      noteDe:
        "Aussehen beschreibst du mit „ser“: es grande, es azul. Adjektive stehen meist hinter dem Nomen und passen sich an: una maleta negra, unos zapatos negros. Azul, verde und gris haben nur eine Form. Achtung: la maleta ist weiblich, auch wenn „der Koffer“ männlich ist.",
      dialogueExamples: ["Es grande y azul", "tiene una cinta roja"],
      drills: [
        item("u17-p2-d1", "Sag, dass die Tasche (la bolsa) klein und schwarz ist.", "Es pequeña y negra.", [
          "La bolsa es pequeña y negra.",
          "Es una bolsa pequeña y negra.",
        ], "La bolsa → pequeña, negra (weiblich)."),
        item("u17-p2-d2", "Sag, dass der Rucksack grün ist und einen Aufkleber hat.", "Es verde y tiene una pegatina.", [
          "La mochila es verde y tiene una pegatina.",
          "Es verde y tiene una calcomanía.",
          "Es verde y tiene un sticker.",
        ], "Aufkleber: „pegatina“ (Spanien), „calcomanía“ oder „sticker“ (Lateinamerika)."),
        item("u17-p2-d3", "Sag, dass der Koffer (la maleta) rot und ziemlich alt ist.", "Es roja y bastante vieja.", [
          "La maleta es roja y bastante vieja.",
        ], "La maleta ist weiblich → roja, vieja."),
      ],
    },
    {
      id: "u17-p3",
      frame: "¿Podría ___?",
      meaningDe: "So bittest du sehr höflich um etwas.",
      noteDe:
        "„¿Podría …?“ (Könnten Sie …?) ist höflicher als „¿Puede …?“. Die kleinen Wörter hängen hinten an der Grundform oder stehen vor „podría“: ¿Podría enviarla? = ¿La podría enviar?",
      dialogueExamples: ["¿Podría enviarla a mi hotel?"],
      drills: [
        item("u17-p3-d1", "Frag sehr höflich, ob man dich anrufen könnte.", "¿Podría llamarme?", [
          "¿Me podría llamar?",
          "¿Podría llamarme, por favor?",
          "¿Me podría llamar, por favor?",
        ]),
        item("u17-p3-d2", "Frag sehr höflich, ob man dir helfen könnte.", "¿Podría ayudarme?", [
          "¿Me podría ayudar?",
          "¿Podría ayudarme, por favor?",
          "¿Me podría ayudar, por favor?",
        ]),
        item("u17-p3-d3", "Frag sehr höflich, ob man dir ein anderes Zimmer geben könnte.", "¿Podría cambiarme de habitación?", [
          "¿Me podría cambiar de habitación?",
          "¿Podría cambiarme la habitación?",
          "¿Me podría cambiar la habitación?",
          "¿Podría cambiarme de cuarto?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du rufst ein Restaurant in San Juan (Puerto Rico) an: Du glaubst, du hast gestern dort dein Handy liegen lassen.",
    turns: [
      {
        partnerEs: "Restaurante La Placita, buenas tardes.",
        partnerDe: "Restaurant La Placita, guten Tag.",
        learner: item("u17-r1", "Grüß und sag, dass du gestern dein Handy im Restaurant vergessen hast.", "Buenas tardes. Ayer olvidé mi móvil en el restaurante.", [
          "Buenas tardes, ayer olvidé mi móvil en el restaurante.",
          "Buenas tardes. Ayer olvidé el móvil en el restaurante.",
          "Buenas tardes. Ayer me dejé el móvil en el restaurante.",
          "Buenas tardes. Ayer dejé mi móvil en el restaurante.",
          "Buenas tardes. Ayer olvidé mi celular en el restaurante.",
          "Buenas tardes, ayer olvidé mi celular en el restaurante.",
          "Buenas tardes. Ayer dejé mi celular en el restaurante.",
        ], "Mit „ayer“ nimmt man auch in Spanien die einfache Vergangenheit: olvidé. In Puerto Rico sagt man „celular“."),
      },
      {
        partnerEs: "Ay, déjeme ver. ¿Cómo es el celular?",
        partnerDe: "Oh, lassen Sie mich nachsehen. Wie sieht das Handy aus?",
        learner: item("u17-r2", "Sag, dass es schwarz ist und eine blaue Hülle hat.", "Es negro y tiene una funda azul.", [
          "Es negro, con una funda azul.",
          "Es negro y tiene una carcasa azul.",
          "Es negro y tiene un estuche azul.",
          "Es negro y tiene un forro azul.",
        ], "Handyhülle: „funda“ oder „carcasa“ (Spanien), in Lateinamerika auch „estuche“ oder „forro“."),
      },
      {
        partnerEs: "Sí, aquí está. Lo tenemos en la caja.",
        partnerDe: "Ja, hier ist es. Wir haben es an der Kasse.",
        learner: item("u17-r3", "Frag höflich, ob sie es bis morgen aufbewahren könnten.", "¿Podría guardarlo hasta mañana?", [
          "¿Me lo podría guardar hasta mañana?",
          "¿Podría guardármelo hasta mañana?",
          "¿Lo podría guardar hasta mañana?",
          "¿Puede guardarlo hasta mañana?",
        ], "El celular / el móvil ist männlich → guardarlo."),
      },
      {
        partnerEs: "Claro que sí. ¿A nombre de quién?",
        partnerDe: "Aber sicher. Auf welchen Namen?",
        learner: item("u17-r4", "Sag: auf den Namen Weber – und bedank dich herzlich.", "A nombre de Weber. ¡Muchísimas gracias!", [
          "A nombre de Weber, muchísimas gracias.",
          "A nombre de Weber. ¡Muchas gracias!",
          "A nombre de Weber, muchas gracias.",
        ]),
      },
    ],
  },
  forms: {
    verb: "perder",
    meaningDe: "verlieren; verpassen",
    tenseDe: "Präsens",
    forms: ["pierdo", "pierdes", "pierde", "perdemos", "perdéis", "pierden"],
    noteDe:
      "e → ie außer bei nosotros und vosotros. Im Perfekt: he perdido.",
    drills: [
      formDrillA2("u17-f-d1", "perder", "ich", "Siempre ___ las llaves.", "Siempre pierdo las llaves.", "pierdo"),
      formDrillA2("u17-f-d2", "perder", "wir", "Nunca ___ el tren.", "Nunca perdemos el tren.", "perdemos"),
      formDrillA2("u17-f-d3", "perder", "ihr", "¿Por qué ___ siempre el autobús?", "¿Por qué perdéis siempre el autobús?", "perdéis", ["¿Por qué pierden siempre el autobús?"], "In Lateinamerika sagt man „ustedes pierden“ statt „vosotros perdéis“ – beides zählt."),
      formDrillA2("u17-f-d4", "perder", "sie (Mehrzahl)", "Los turistas ___ muchas cosas.", "Los turistas pierden muchas cosas.", "pierden"),
    ],
  },
  freeSpeaking: {
    promptDe: "Am Flughafen ist dein Koffer nicht angekommen. Erklär das Problem, beschreib den Koffer und bitte um Hilfe.",
    modelEs:
      "Perdone, mi maleta no ha llegado. He venido en el vuelo de Fráncfort. Es una maleta grande y azul. Tiene ruedas y una cinta roja. ¿Podría llamarme, por favor? Este es mi número de teléfono.",
    modelDe:
      "Entschuldigung, mein Koffer ist nicht angekommen. Ich bin mit dem Flug aus Frankfurt gekommen. Es ist ein großer, blauer Koffer. Er hat Rollen und ein rotes Band. Könnten Sie mich bitte anrufen? Das ist meine Telefonnummer.",
  },
  reviewItemIds: ["u17-r1", "u17-r2", "u17-r3", "u17-r4", "u17-p1-d1", "u17-p2-d1", "u17-p3-d2"],
};
