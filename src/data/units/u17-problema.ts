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
        item("u17-p1-d4", "Sag, dass du deine Schlüssel verloren hast.", "He perdido las llaves.", [
          "He perdido mis llaves.",
          "Perdí las llaves.",
          "Perdí mis llaves.",
        ]),
        item("u17-p1-d5", "Sag, dass dein Paket noch nicht angekommen ist.", "Mi paquete todavía no ha llegado.", [
          "Mi paquete aún no ha llegado.",
          "Todavía no ha llegado mi paquete.",
          "Mi paquete todavía no llegó.",
        ]),
        item("u17-p1-d6", "Sag, dass du den Bus um Viertel nach acht verpasst hast.", "He perdido el autobús de las ocho y cuarto.", [
          "He perdido el bus de las ocho y cuarto.",
          "Perdí el autobús de las ocho y cuarto.",
          "Perdí el bus de las ocho y cuarto.",
        ], "„Perder“ heißt auch „verpassen“: perder el autobús."),
        item("u17-p1-d7", "Sag, dass man dir das Fahrrad gestohlen hat.", "Me han robado la bici.", [
          "Me han robado la bicicleta.",
          "Me robaron la bici.",
          "Me robaron la bicicleta.",
        ]),
        item("u17-p1-d8", "Sag, dass deine Katze nicht nach Hause zurückgekommen ist.", "Mi gato no ha vuelto a casa.", [
          "Mi gata no ha vuelto a casa.",
          "Mi gato no volvió a casa.",
          "Mi gata no volvió a casa.",
        ], "„Volver“ → vuelto (unregelmäßig)."),
        item("u17-p1-d9", "Sag, dass du deinen Pass verloren hast.", "He perdido el pasaporte.", [
          "He perdido mi pasaporte.",
          "Perdí el pasaporte.",
          "Perdí mi pasaporte.",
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
        item("u17-p2-d4", "Sag, dass der Koffer (la maleta) blau und groß ist.", "Es azul y grande.", ["La maleta es azul y grande."], "Azul und grande bleiben bei männlich und weiblich gleich."),
        item("u17-p2-d5", "Beschreib deinen Hund: Er ist klein und braun.", "Es pequeño y marrón.", [
          "Mi perro es pequeño y marrón.",
          "Es pequeño y café.",
          "Es chiquito y café.",
        ], "Braun: „marrón“ (Spanien), „café“ (viele Länder Lateinamerikas)."),
        item("u17-p2-d6", "Sag, dass die Jacke (la chaqueta) schwarz ist und zwei Taschen hat.", "Es negra y tiene dos bolsillos.", [
          "La chaqueta es negra y tiene dos bolsillos.",
        ], "El bolsillo = die Tasche an der Kleidung."),
        item("u17-p2-d7", "Beschreib deine Katze (la gata): Sie ist weiß und hat ein rotes Halsband.", "Es blanca y tiene un collar rojo.", [
          "Mi gata es blanca y tiene un collar rojo.",
        ], "El collar = das Halsband (auch: die Halskette)."),
        item("u17-p2-d8", "Sag, dass der Rucksack (la mochila) grau und ziemlich neu ist.", "Es gris y bastante nueva.", [
          "La mochila es gris y bastante nueva.",
        ], "La mochila ist weiblich → nueva."),
        item("u17-p2-d9", "Sag, dass das Handy (el móvil) schwarz ist und eine rosa Hülle hat.", "Es negro y tiene una funda rosa.", [
          "El móvil es negro y tiene una funda rosa.",
          "Es negro y tiene una funda rosada.",
          "El celular es negro y tiene una funda rosada.",
        ], "La funda = die Hülle. Rosa (Spanien), rosado (viele Länder Lateinamerikas)."),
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
        item("u17-p3-d4", "Frag sehr höflich, ob man es wiederholen könnte.", "¿Podría repetirlo?", [
          "¿Podría repetirlo, por favor?",
          "¿Podría repetir, por favor?",
        ]),
        item("u17-p3-d5", "Frag sehr höflich, ob man langsamer sprechen könnte.", "¿Podría hablar más despacio?", [
          "¿Podría hablar más despacio, por favor?",
          "¿Podría hablar más lento?",
        ], "„Más lento“ hörst du oft in Lateinamerika."),
        item("u17-p3-d6", "Frag sehr höflich, ob man dir die Nummer der Polizei geben könnte.", "¿Podría darme el número de la policía?", [
          "¿Me podría dar el número de la policía?",
        ]),
        item("u17-p3-d7", "Frag sehr höflich, ob man dir ein Taxi für sieben Uhr bestellen könnte.", "¿Podría pedirme un taxi para las siete?", [
          "¿Me podría pedir un taxi para las siete?",
          "¿Podría llamarme un taxi para las siete?",
          "¿Me podría llamar un taxi para las siete?",
        ]),
        item("u17-p3-d8", "Frag sehr höflich, ob man den Koffer ins Hotel schicken könnte.", "¿Podría enviar la maleta al hotel?", [
          "¿Podría mandar la maleta al hotel?",
          "¿Podrían enviar la maleta al hotel?",
          "¿Podrían mandar la maleta al hotel?",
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
      "e → ie außer bei nosotros und vosotros. Im Perfekt: he perdido. Encontrar (finden) wechselt o → ue: no encuentro. Olvidar (vergessen) ist regelmäßig.",
    paradigms: [
      { verb: "encontrar", meaningDe: "finden", forms: ["encuentro", "encuentras", "encuentra", "encontramos", "encontráis", "encuentran"] },
      { verb: "olvidar", meaningDe: "vergessen", forms: ["olvido", "olvidas", "olvida", "olvidamos", "olvidáis", "olvidan"] },
    ],
    drills: [
      formDrillA2("u17-f-d1", "perder", "ich", "Siempre ___ las llaves.", "Siempre pierdo las llaves.", "pierdo"),
      formDrillA2("u17-f-d2", "perder", "wir", "Nunca ___ el tren.", "Nunca perdemos el tren.", "perdemos"),
      formDrillA2("u17-f-d3", "perder", "ihr", "¿Por qué ___ siempre el autobús?", "¿Por qué perdéis siempre el autobús?", "perdéis", ["¿Por qué pierden siempre el autobús?"], "In Lateinamerika sagt man „ustedes pierden“ statt „vosotros perdéis“ – beides zählt."),
      formDrillA2("u17-f-d4", "perder", "sie (Mehrzahl)", "Los turistas ___ muchas cosas.", "Los turistas pierden muchas cosas.", "pierden"),
      formDrillA2("u17-f-d5", "encontrar", "ich", "No ___ mi pasaporte.", "No encuentro mi pasaporte.", "encuentro", ["Yo no encuentro mi pasaporte.", "No encuentro el pasaporte."]),
      formDrillA2("u17-f-d6", "encontrar", "ihr", "¿___ las llaves?", "¿Encontráis las llaves?", "encontráis", ["¿Vosotros encontráis las llaves?", "¿Encuentran las llaves?", "¿Ustedes encuentran las llaves?"], "In Lateinamerika: „ustedes encuentran“ – beides zählt."),
      formDrillA2("u17-f-d7", "olvidar", "sie (Mehrzahl)", "Los niños siempre ___ la mochila.", "Los niños siempre olvidan la mochila.", "olvidan"),
      formDrillA2("u17-f-d8", "olvidar", "wir", "Nunca ___ el pasaporte.", "Nunca olvidamos el pasaporte.", "olvidamos", ["Nosotros nunca olvidamos el pasaporte."]),
      formDrillA2("u17-f-d9", "perder", "du", "¿Siempre ___ el móvil?", "¿Siempre pierdes el móvil?", "pierdes", ["¿Tú siempre pierdes el móvil?", "¿Siempre pierdes el celular?"]),
      formDrillA2("u17-f-d10", "encontrar", "er/sie", "Mi perro siempre ___ la pelota.", "Mi perro siempre encuentra la pelota.", "encuentra"),
      formDrillA2("u17-f-d11", "encontrar", "wir", "No ___ la estación.", "No encontramos la estación.", "encontramos", ["Nosotros no encontramos la estación."]),
      formDrillA2("u17-f-d12", "olvidar", "ich", "Siempre ___ el nombre de la calle.", "Siempre olvido el nombre de la calle.", "olvido", ["Yo siempre olvido el nombre de la calle."], "Ganz natürlich klingt auch: „Siempre se me olvida …“"),
      formDrillA2("u17-f-d13", "perder", "er/sie", "Mi equipo siempre ___ los partidos.", "Mi equipo siempre pierde los partidos.", "pierde"),
    ],
  },
  freeSpeaking: {
    promptDe: "Am Flughafen ist dein Koffer nicht angekommen. Erklär das Problem, beschreib den Koffer und bitte um Hilfe.",
    modelEs:
      "Perdone, mi maleta no ha llegado. He venido en el vuelo de Fráncfort. Es una maleta grande y azul. Tiene ruedas y una cinta roja. ¿Podría llamarme, por favor? Este es mi número de teléfono.",
    modelDe:
      "Entschuldigung, mein Koffer ist nicht angekommen. Ich bin mit dem Flug aus Frankfurt gekommen. Es ist ein großer, blauer Koffer. Er hat Rollen und ein rotes Band. Könnten Sie mich bitte anrufen? Das ist meine Telefonnummer.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u17-r1", "u17-r2", "u17-r3", "u17-r4", "u17-p1-d1", "u17-p2-d1", "u17-p3-d2"],
};
