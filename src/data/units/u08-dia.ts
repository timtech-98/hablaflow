import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit08: LearningUnit = {
  id: "u08",
  titleDe: "Den Tagesablauf beschreiben",
  titleEs: "Un día normal",
  scenarioDe:
    "Du arbeitest als Freiwillige oder Freiwilliger in einem Projekt in Managua (Nicaragua). In der Pause fragt dich dein Kollege Ernesto nach deinem Tag – auf Nicaraguanisch, mit „vos“.",
  goalDe:
    "Nach dieser Einheit kannst du erzählen, wann du aufstehst, isst, arbeitest und schlafen gehst, und andere nach ihrem Tag fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Kollege",
  dialogue: [
    { speaker: "partner", es: "¿A qué hora te levantás vos?", de: "Um wie viel Uhr stehst du auf?" },
    { speaker: "learner", es: "Me levanto a las seis y media.", de: "Ich stehe um halb sieben auf." },
    { speaker: "partner", es: "¡Qué temprano! ¿Y desayunás en casa?", de: "So früh! Und frühstückst du zu Hause?" },
    { speaker: "learner", es: "Sí, desayuno en casa y luego voy al trabajo en autobús.", de: "Ja, ich frühstücke zu Hause und fahre dann mit dem Bus zur Arbeit." },
    { speaker: "partner", es: "Aquí todos almuerzan a las doce. ¿Y vos?", de: "Hier essen alle um zwölf zu Mittag. Und du?" },
    { speaker: "learner", es: "Yo como a la una y media.", de: "Ich esse um halb zwei zu Mittag." },
    { speaker: "partner", es: "¿Y qué hacés por la tarde?", de: "Und was machst du am Nachmittag?" },
    { speaker: "learner", es: "Por la tarde trabajo hasta las cinco y después voy al gimnasio.", de: "Nachmittags arbeite ich bis fünf und danach gehe ich ins Fitnessstudio." },
    { speaker: "partner", es: "¿Y a qué hora te acostás?", de: "Und wann gehst du ins Bett?" },
    { speaker: "learner", es: "Normalmente me acuesto a las once.", de: "Normalerweise gehe ich um elf ins Bett." },
  ],
  vocabulary: [
    unitWord("u08-w01", "ich stehe auf", "me levanto"),
    unitWord("u08-w02", "ich dusche (mich)", "me ducho"),
    unitWord("u08-w03", "ich gehe ins Bett", "me acuesto"),
    unitWord("u08-w04", "das Fitnessstudio", "el gimnasio"),
    unitWord("u08-w05", "morgens, vormittags", "por la mañana"),
    unitWord("u08-w06", "nachmittags", "por la tarde"),
    unitWord("u08-w07", "abends, nachts", "por la noche"),
    unitWord("u08-w08", "früh", "temprano"),
    unitWord("u08-w09", "normalerweise", "normalmente"),
    unitWord("u08-w10", "halb sieben", "las seis y media"),
  ],
  comprehension: [
    {
      questionDe: "Wann steht der Gast auf?",
      optionsDe: ["Um halb sieben", "Um sechs", "Um halb acht"],
      correctIndex: 0,
      explanationDe:
        "„A las seis y media“ = um halb sieben (wörtlich: sechs und eine halbe). Spanisch zählt von der vollen Stunde aus weiter.",
    },
    {
      questionDe: "Was macht der Gast nach der Arbeit?",
      optionsDe: ["Ins Fitnessstudio gehen", "Spanisch lernen", "Kochen"],
      correctIndex: 0,
      explanationDe:
        "„Después voy al gimnasio“ = danach gehe ich ins Fitnessstudio. „Te levantás“, „hacés“ und „te acostás“ sind die vos-Formen aus Nicaragua – du antwortest ganz normal mit „yo“.",
    },
  ],
  patterns: [
    {
      id: "u08-p1",
      frame: "Me levanto a las ___.",
      meaningDe: "So erzählst du, wann du aufstehst, duschst und schlafen gehst.",
      noteDe:
        "Manche Verben haben ein „me“ bei sich: me levanto (ich stehe auf), me ducho (ich dusche), me acuesto (ich gehe ins Bett). Bei „du“ wird daraus „te“: te levantas. Uhrzeit: a la una, a las dos, a las seis y media, a las siete y cuarto.",
      dialogueExamples: ["Me levanto a las seis y media", "me acuesto a las once"],
      drills: [
        unitItem("u08-p1-d1", "Sag, dass du um sieben aufstehst.", "Me levanto a las siete.", ["Yo me levanto a las siete."]),
        unitItem("u08-p1-d2", "Sag, dass du morgens duschst.", "Me ducho por la mañana.", [
          "Por la mañana me ducho.",
          "Me baño por la mañana.",
          "Por la mañana me baño.",
        ], "In vielen Ländern Lateinamerikas sagt man fürs Duschen auch „me baño“."),
        unitItem("u08-p1-d3", "Frag jemanden (du), um wie viel Uhr er oder sie ins Bett geht.", "¿A qué hora te acuestas?", [
          "¿A qué hora te vas a dormir?",
        ], "In Nicaragua (vos) hörst du „¿A qué hora te acostás?“."),
        unitItem("u08-p1-d4", "Sag, dass du um Viertel vor sieben aufstehst.", "Me levanto a las siete menos cuarto.", [
          "Yo me levanto a las siete menos cuarto.",
          "Me levanto a un cuarto para las siete.",
          "Me levanto a las seis cuarenta y cinco.",
        ], "„Menos cuarto“ = Viertel vor: a las siete menos cuarto = 6:45. In Lateinamerika hörst du oft „un cuarto para las siete“."),
        unitItem("u08-p1-d5", "Sag, dass du um ein Uhr nachts ins Bett gehst.", "Me acuesto a la una.", [
          "Yo me acuesto a la una.",
          "Me acuesto a la una de la mañana.",
          "Me acuesto a la una de la madrugada.",
          "Me voy a dormir a la una.",
        ], "Ein Uhr steht in der Einzahl: a la una. Alle anderen Stunden: a las dos, a las tres …"),
        unitItem("u08-p1-d6", "Sag, dass du abends duschst.", "Me ducho por la noche.", [
          "Por la noche me ducho.",
          "Me baño por la noche.",
          "Por la noche me baño.",
        ]),
        unitItem("u08-p1-d7", "Frag jemanden (du), um wie viel Uhr er oder sie aufsteht.", "¿A qué hora te levantas?", ["¿Tú a qué hora te levantas?"]),
        unitItem("u08-p1-d8", "Sag, dass du am Wochenende um zehn aufstehst.", "Los fines de semana me levanto a las diez.", [
          "El fin de semana me levanto a las diez.",
          "Me levanto a las diez los fines de semana.",
        ]),
        unitItem("u08-p1-d9", "Sag, dass du um Punkt sechs aufstehst.", "Me levanto a las seis en punto.", ["Yo me levanto a las seis en punto."], "„En punto“ = Punkt, genau zur vollen Stunde."),
      ],
    },
    {
      id: "u08-p2",
      frame: "Por la mañana / por la tarde ___.",
      meaningDe: "So beschreibst du, was du wann am Tag machst.",
      noteDe:
        "Bei „ich“ enden Verben auf -o: trabajo, desayuno, ceno, como. „Comer“ heißt essen – in Spanien auch „zu Mittag essen“. In Lateinamerika sagt man dafür „almorzar“: almuerzo a las doce. Tageszeiten: por la mañana, por la tarde, por la noche.",
      dialogueExamples: ["desayuno en casa", "Por la tarde trabajo hasta las cinco", "Yo como a la una y media"],
      drills: [
        unitItem("u08-p2-d1", "Sag, dass du um zwei zu Mittag isst.", "Como a las dos.", [
          "Yo como a las dos.",
          "Almuerzo a las dos.",
          "Yo almuerzo a las dos.",
        ], "In Spanien: „como“; in Lateinamerika: „almuerzo“ – beides ist richtig."),
        unitItem("u08-p2-d2", "Sag, dass du abends kochst.", "Por la noche cocino.", ["Cocino por la noche.", "Yo cocino por la noche."]),
        unitItem("u08-p2-d3", "Sag, dass du bis sechs arbeitest.", "Trabajo hasta las seis.", ["Yo trabajo hasta las seis."]),
        unitItem("u08-p2-d4", "Sag, dass du morgens mit dem Hund rausgehst.", "Por la mañana saco al perro.", [
          "Saco al perro por la mañana.",
          "Por la mañana paseo al perro.",
          "Paseo al perro por la mañana.",
        ], "„Sacar al perro“ = mit dem Hund rausgehen. Das „a“ steht, weil man das eigene Tier wie eine Person behandelt."),
        unitItem("u08-p2-d5", "Sag, dass du um Viertel nach acht frühstückst.", "Desayuno a las ocho y cuarto.", [
          "Yo desayuno a las ocho y cuarto.",
          "Desayuno a las ocho y quince.",
        ], "„Y cuarto“ = Viertel nach. In Lateinamerika hörst du auch „y quince“."),
        unitItem("u08-p2-d6", "Sag, dass du nachmittags Spanisch lernst.", "Por la tarde estudio español.", [
          "Estudio español por la tarde.",
          "Yo estudio español por la tarde.",
        ]),
        unitItem("u08-p2-d7", "Sag, dass du um halb zehn zu Abend isst.", "Ceno a las nueve y media.", ["Yo ceno a las nueve y media."], "Halb zehn = „las nueve y media“: Spanisch zählt von der vollen Stunde weiter."),
        unitItem("u08-p2-d8", "Sag, dass du von neun bis fünf arbeitest.", "Trabajo de nueve a cinco.", [
          "Yo trabajo de nueve a cinco.",
          "Trabajo de las nueve a las cinco.",
          "Trabajo desde las nueve hasta las cinco.",
        ], "„De … a …“ = von … bis …"),
      ],
    },
    {
      id: "u08-p3",
      frame: "Primero ___, luego ___.",
      meaningDe: "So verbindest du mehrere Schritte zu einer Reihenfolge.",
      noteDe:
        "„Primero“ = zuerst, „luego“ und „después“ = dann, danach. „Ir“ (gehen, fahren) ist unregelmäßig: voy, vas, va. Mit einem Verkehrsmittel steht „en“: en autobús, en metro, en coche – in Lateinamerika meist „en bus“, „en carro“.",
      dialogueExamples: ["luego voy al trabajo en autobús", "después voy al gimnasio"],
      drills: [
        unitItem("u08-p3-d1", "Sag, dass du dann zur Arbeit gehst.", "Luego voy al trabajo.", ["Después voy al trabajo.", "Luego voy a trabajar."]),
        unitItem("u08-p3-d2", "Sag: Zuerst frühstücke ich, dann dusche ich.", "Primero desayuno y luego me ducho.", [
          "Primero desayuno y después me ducho.",
          "Primero desayuno, luego me ducho.",
          "Primero desayuno, después me ducho.",
        ]),
        unitItem("u08-p3-d3", "Sag, dass du mit dem Bus zur Uni fährst.", "Voy a la universidad en autobús.", [
          "Voy a la uni en autobús.",
          "Voy en autobús a la universidad.",
          "Voy a la universidad en bus.",
          "Voy a la uni en bus.",
        ], "In Lateinamerika sagt man meist „en bus“."),
        unitItem("u08-p3-d4", "Sag: Zuerst dusche ich, dann ziehe ich mich an.", "Primero me ducho y luego me visto.", [
          "Primero me ducho y después me visto.",
          "Primero me ducho, luego me visto.",
          "Primero me ducho, después me visto.",
        ], "„Vestirse“ = sich anziehen: me visto (e → i)."),
        unitItem("u08-p3-d5", "Sag: Zuerst gehe ich mit dem Hund raus, dann frühstücke ich.", "Primero saco al perro y luego desayuno.", [
          "Primero saco al perro y después desayuno.",
          "Primero saco al perro, luego desayuno.",
          "Primero saco al perro, después desayuno.",
          "Primero paseo al perro y luego desayuno.",
          "Primero paseo al perro y después desayuno.",
        ]),
        unitItem("u08-p3-d6", "Sag, dass du mit dem Fahrrad zur Arbeit fährst.", "Voy al trabajo en bici.", [
          "Voy en bici al trabajo.",
          "Voy al trabajo en bicicleta.",
          "Voy en bicicleta al trabajo.",
        ], "„La bici“ ist kurz für „la bicicleta“."),
        unitItem("u08-p3-d7", "Sag: Zuerst arbeite ich, danach koche ich.", "Primero trabajo y después cocino.", [
          "Primero trabajo y luego cocino.",
          "Primero trabajo, después cocino.",
          "Primero trabajo, luego cocino.",
        ]),
        unitItem("u08-p3-d8", "Sag, dass du danach mit der U-Bahn nach Hause fährst.", "Después vuelvo a casa en metro.", [
          "Luego vuelvo a casa en metro.",
          "Después voy a casa en metro.",
          "Luego voy a casa en metro.",
        ], "„Volver“ = zurückkommen, zurückfahren: vuelvo (o → ue)."),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du machst in Madrid ein Sprachtandem mit Pablo. Er fragt nach deinem Alltag.",
    turns: [
      {
        partnerEs: "Oye, ¿a qué hora te levantas normalmente?",
        partnerDe: "Sag mal, wann stehst du normalerweise auf?",
        learner: unitItem("u08-r1", "Sag, dass du normalerweise um Viertel nach sieben aufstehst.", "Normalmente me levanto a las siete y cuarto.", [
          "Me levanto a las siete y cuarto.",
          "Me levanto normalmente a las siete y cuarto.",
          "Normalmente me levanto a las siete y quince.",
          "Me levanto a las siete y quince.",
        ], "„Y cuarto“ = Viertel nach, „menos cuarto“ = Viertel vor. In Lateinamerika hörst du auch „y quince“."),
      },
      {
        partnerEs: "¿Y qué haces por la mañana?",
        partnerDe: "Und was machst du vormittags?",
        learner: unitItem("u08-r2", "Sag, dass du vormittags arbeitest.", "Por la mañana trabajo.", [
          "Trabajo por la mañana.",
          "Yo trabajo por la mañana.",
        ]),
      },
      {
        partnerEs: "¿Y a qué hora comes?",
        partnerDe: "Und wann isst du zu Mittag?",
        learner: unitItem("u08-r3", "Sag, dass du um halb drei isst.", "Como a las dos y media.", [
          "Yo como a las dos y media.",
          "A las dos y media.",
          "Almuerzo a las dos y media.",
        ], "In Spanien isst man spät zu Mittag – oft erst zwischen zwei und drei."),
      },
      {
        partnerEs: "¿Y después del trabajo?",
        partnerDe: "Und nach der Arbeit?",
        learner: unitItem("u08-r4", "Sag, dass du danach ins Fitnessstudio gehst.", "Después voy al gimnasio.", [
          "Luego voy al gimnasio.",
          "Voy al gimnasio.",
          "Después del trabajo voy al gimnasio.",
        ]),
      },
      {
        partnerEs: "¡Qué disciplina! ¿Y a qué hora te acuestas?",
        partnerDe: "Wie diszipliniert! Und wann gehst du ins Bett?",
        learner: unitItem("u08-r5", "Sag, dass du um elf ins Bett gehst.", "Me acuesto a las once.", [
          "Normalmente me acuesto a las once.",
          "A las once.",
          "Me voy a dormir a las once.",
        ]),
      },
    ],
  },
  forms: {
    verb: "levantarse",
    meaningDe: "aufstehen",
    tenseDe: "Präsens",
    forms: ["me levanto", "te levantas", "se levanta", "nos levantamos", "os levantáis", "se levantan"],
    noteDe:
      "Reflexiv: das Pronomen me, te, se, nos, os, se steht vor dem Verb. Genauso ducharse; acostarse mit o → ue: me acuesto.",
    paradigms: [
      { verb: "ducharse", meaningDe: "duschen", forms: ["me ducho", "te duchas", "se ducha", "nos duchamos", "os ducháis", "se duchan"] },
      { verb: "acostarse", meaningDe: "ins Bett gehen", forms: ["me acuesto", "te acuestas", "se acuesta", "nos acostamos", "os acostáis", "se acuestan"] },
    ],
    drills: [
      formDrill("u08-f-d1", "levantarse", "wir", "___ a las siete.", "Nos levantamos a las siete.", "nos levantamos", ["Nosotros nos levantamos a las siete."]),
      formDrill("u08-f-d2", "levantarse", "ihr", "¿A qué hora ___?", "¿A qué hora os levantáis?", "os levantáis", ["¿A qué hora se levantan?"], "In Lateinamerika sagt man „ustedes se levantan“ statt „vosotros os levantáis“ – beides zählt."),
      formDrill("u08-f-d3", "levantarse", "sie (Mehrzahl)", "Mis hijos ___ muy temprano.", "Mis hijos se levantan muy temprano.", "se levantan"),
      formDrill("u08-f-d4", "levantarse", "er/sie", "Mi padre ___ a las seis.", "Mi padre se levanta a las seis.", "se levanta"),
      formDrill("u08-f-d5", "ducharse", "wir", "___ por la mañana.", "Nos duchamos por la mañana.", "nos duchamos", ["Nosotros nos duchamos por la mañana."]),
      formDrill("u08-f-d6", "ducharse", "du", "¿___ por la noche?", "¿Te duchas por la noche?", "te duchas", ["¿Tú te duchas por la noche?"]),
      formDrill("u08-f-d7", "acostarse", "sie (Mehrzahl)", "Los niños ___ a las ocho.", "Los niños se acuestan a las ocho.", "se acuestan"),
      formDrill("u08-f-d8", "acostarse", "ihr", "¿A qué hora ___?", "¿A qué hora os acostáis?", "os acostáis", ["¿A qué hora se acuestan?"], "In Lateinamerika: „ustedes se acuestan“ – beides zählt."),
      formDrill("u08-f-d9", "acostarse", "ich", "___ a las once y media.", "Me acuesto a las once y media.", "me acuesto", ["Yo me acuesto a las once y media."]),
      formDrill("u08-f-d10", "desayunar", "sie (Mehrzahl)", "Mis padres ___ a las siete y cuarto.", "Mis padres desayunan a las siete y cuarto.", "desayunan"),
      formDrill("u08-f-d11", "cenar", "ihr", "¿A qué hora ___?", "¿A qué hora cenáis?", "cenáis", ["¿A qué hora cenan?"], "In Lateinamerika: „ustedes cenan“ – beides zählt."),
      formDrill("u08-f-d12", "trabajar", "wir", "___ hasta las cinco.", "Trabajamos hasta las cinco.", "trabajamos", ["Nosotros trabajamos hasta las cinco."]),
      formDrill("u08-f-d13", "levantarse", "ich", "Los domingos ___ tarde.", "Los domingos me levanto tarde.", "me levanto", ["Los domingos yo me levanto tarde."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Beschreib einen normalen Tag: Wann stehst du auf, und was machst du morgens, nachmittags und abends?",
    modelEs:
      "Me levanto a las siete. Primero me ducho, luego desayuno un café y una tostada. Por la mañana trabajo en casa. Por la tarde voy al gimnasio o paseo. Por la noche ceno en casa y me acuesto a las once.",
    modelDe:
      "Ich stehe um sieben auf. Zuerst dusche ich, dann frühstücke ich einen Kaffee und einen Toast. Vormittags arbeite ich zu Hause. Nachmittags gehe ich ins Fitnessstudio oder spazieren. Abends esse ich zu Hause und gehe um elf ins Bett.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u08-r1", "u08-r2", "u08-r3", "u08-r4", "u08-r5", "u08-p1-d2", "u08-p3-d2"],
};
