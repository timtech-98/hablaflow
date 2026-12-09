import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit13: LearningUnit = {
  id: "u13",
  titleDe: "Über die Arbeit sprechen",
  titleEs: "En la oficina",
  scenarioDe:
    "Deine erste Woche in einem neuen Job in Barcelona. Am Freitag fragt dich deine Kollegin Núria, wie es bisher gelaufen ist.",
  goalDe:
    "Nach dieser Einheit kannst du erzählen, was du heute oder diese Woche gemacht hast, ob etwas schon erledigt ist und welche Erfahrungen du hast.",
  cefrLevel: "A2",
  partnerRoleDe: "Kollegin",
  dialogue: [
    { speaker: "partner", es: "¿Qué tal tu primera semana?", de: "Wie war deine erste Woche?" },
    { speaker: "learner", es: "Muy bien. He conocido a todo el equipo.", de: "Sehr gut. Ich habe das ganze Team kennengelernt." },
    { speaker: "partner", es: "¿Y ya has empezado con el proyecto nuevo?", de: "Und hast du schon mit dem neuen Projekt angefangen?" },
    { speaker: "learner", es: "Sí, esta mañana he tenido la primera reunión.", de: "Ja, heute Morgen hatte ich die erste Besprechung." },
    { speaker: "partner", es: "¿Y qué haces exactamente?", de: "Und was machst du genau?" },
    { speaker: "learner", es: "Trabajo en marketing. Preparo las presentaciones para los clientes.", de: "Ich arbeite im Marketing. Ich bereite die Präsentationen für die Kunden vor." },
    { speaker: "partner", es: "¿Has trabajado antes en una empresa grande?", de: "Hast du vorher schon in einer großen Firma gearbeitet?" },
    { speaker: "learner", es: "No, nunca he trabajado en una empresa tan grande.", de: "Nein, ich habe noch nie in einer so großen Firma gearbeitet." },
    { speaker: "partner", es: "Pues ya verás, aquí siempre hay mucho trabajo.", de: "Na, du wirst sehen, hier gibt es immer viel Arbeit." },
    { speaker: "learner", es: "No pasa nada. Me gusta mucho mi trabajo.", de: "Kein Problem. Meine Arbeit gefällt mir sehr." },
  ],
  vocabulary: [
    unitWordA2("u13-w01", "die Besprechung", "la reunión"),
    unitWordA2("u13-w02", "das Projekt", "el proyecto"),
    unitWordA2("u13-w03", "das Team", "el equipo"),
    unitWordA2("u13-w04", "der Kunde", "el cliente"),
    unitWordA2("u13-w05", "der Chef", "el jefe"),
    unitWordA2("u13-w06", "die E-Mail", "el correo", ["el correo electrónico", "el email"]),
    unitWordA2("u13-w07", "der Bericht", "el informe", ["el reporte"], "In Lateinamerika sagt man oft „el reporte“."),
    unitWordA2("u13-w08", "das Vorstellungsgespräch", "la entrevista", ["la entrevista de trabajo"]),
    unitWordA2("u13-w09", "die Kollegin", "la compañera", ["la colega"]),
    unitWordA2("u13-w10", "im Ausland", "en el extranjero"),
  ],
  comprehension: [
    {
      questionDe: "Was war heute Morgen?",
      optionsDe: ["Die erste Besprechung", "Ein Vorstellungsgespräch", "Ein Kundentermin in der Stadt"],
      correctIndex: 0,
      explanationDe:
        "„Esta mañana he tenido la primera reunión“ = Heute Morgen hatte ich die erste Besprechung. „Esta mañana“ gehört zu heute – deshalb in Spanien das Perfekt.",
    },
    {
      questionDe: "Hat die neue Person schon in einer großen Firma gearbeitet?",
      optionsDe: ["Nein, noch nie", "Ja, schon zweimal", "Ja, in Deutschland"],
      correctIndex: 0,
      explanationDe: "„Nunca he trabajado en una empresa tan grande“ = Ich habe noch nie in einer so großen Firma gearbeitet.",
    },
  ],
  patterns: [
    {
      id: "u13-p1",
      frame: "He ___ (hablado, comido, vivido).",
      meaningDe: "So sagst du, was du heute oder diese Woche gemacht hast.",
      noteDe:
        "Das Perfekt: haber (he, has, ha, hemos, habéis, han) + Partizip. -ar → -ado (hablado), -er/-ir → -ido (comido, vivido). In Spanien nimmt man es für alles, was „heute“, „diese Woche“ oder „heute Morgen“ passiert ist. In Lateinamerika sagt man dafür meist die einfache Vergangenheit: „Esta mañana tuve una reunión.“ Beides ist richtig.",
      dialogueExamples: ["He conocido a todo el equipo", "esta mañana he tenido la primera reunión"],
      drills: [
        item("u13-p1-d1", "Sag, dass du heute viel gearbeitet hast.", "Hoy he trabajado mucho.", [
          "He trabajado mucho hoy.",
          "Hoy trabajé mucho.",
          "Trabajé mucho hoy.",
        ], "In Lateinamerika: „Hoy trabajé mucho.“"),
        item("u13-p1-d2", "Sag, dass du diese Woche drei Besprechungen hattest.", "Esta semana he tenido tres reuniones.", [
          "He tenido tres reuniones esta semana.",
          "Esta semana tuve tres reuniones.",
          "Tuve tres reuniones esta semana.",
        ]),
        item("u13-p1-d3", "Sag, dass du heute Morgen mit dem Chef gesprochen hast.", "Esta mañana he hablado con el jefe.", [
          "He hablado con el jefe esta mañana.",
          "Esta mañana hablé con el jefe.",
          "Hablé con el jefe esta mañana.",
        ]),
        item("u13-p1-d4", "Sag, dass du heute um sechs aufgestanden bist.", "Hoy me he levantado a las seis.", [
          "Me he levantado a las seis hoy.",
          "Hoy me levanté a las seis.",
          "Me levanté a las seis hoy.",
        ], "Das „me“ steht vor „he“: me he levantado."),
        item("u13-p1-d5", "Sag, dass du diese Woche zwanzig E-Mails geschrieben hast.", "Esta semana he escrito veinte correos.", [
          "He escrito veinte correos esta semana.",
          "Esta semana escribí veinte correos.",
          "Escribí veinte correos esta semana.",
        ], "„Escribir“ → escrito (unregelmäßig)."),
        item("u13-p1-d6", "Sag, dass ihr heute ein neues Projekt angefangen habt.", "Hoy hemos empezado un proyecto nuevo.", [
          "Hemos empezado un proyecto nuevo hoy.",
          "Hoy hemos comenzado un proyecto nuevo.",
          "Hoy empezamos un proyecto nuevo.",
          "Hoy comenzamos un proyecto nuevo.",
        ]),
        item("u13-p1-d7", "Sag, dass du heute im Büro zu Mittag gegessen hast.", "Hoy he comido en la oficina.", [
          "He comido en la oficina hoy.",
          "Hoy he almorzado en la oficina.",
          "Hoy comí en la oficina.",
          "Hoy almorcé en la oficina.",
        ], "In Lateinamerika: „Hoy almorcé en la oficina.“"),
        item("u13-p1-d8", "Sag, dass du diese Woche viel gelernt hast.", "Esta semana he aprendido mucho.", [
          "He aprendido mucho esta semana.",
          "Esta semana aprendí mucho.",
          "Aprendí mucho esta semana.",
        ]),
      ],
    },
    {
      id: "u13-p2",
      frame: "¿Ya has ___? – Todavía no.",
      meaningDe: "So fragst du, ob etwas schon erledigt ist – und antwortest.",
      noteDe:
        "„Ya“ = schon, „todavía no“ = noch nicht. ¿Ya has comido? – Sí, ya he comido. / No, todavía no. Einige Partizipien sind unregelmäßig: hecho (hacer), escrito (escribir), visto (ver), puesto (poner), dicho (decir).",
      dialogueExamples: ["¿Y ya has empezado con el proyecto nuevo?"],
      drills: [
        item("u13-p2-d1", "Frag eine Kollegin (du), ob sie schon gegessen hat.", "¿Ya has comido?", [
          "¿Has comido ya?",
          "¿Ya comiste?",
        ], "In Lateinamerika: „¿Ya comiste?“"),
        item("u13-p2-d2", "Sag, dass du die E-Mail noch nicht geschrieben hast.", "Todavía no he escrito el correo.", [
          "No he escrito el correo todavía.",
          "Aún no he escrito el correo.",
          "Todavía no he escrito el email.",
          "Todavía no he escrito el e-mail.",
          "Todavía no escribí el correo.",
        ], "„Escribir“ → escrito (unregelmäßig)."),
        item("u13-p2-d3", "Sag, dass du den Bericht schon gemacht hast.", "Ya he hecho el informe.", [
          "Ya hice el informe.",
        ], "„Hacer“ → hecho (unregelmäßig). In Lateinamerika: „Ya hice el informe.“"),
        item("u13-p2-d4", "Frag einen Kollegen (du), ob er den Bericht schon gelesen hat.", "¿Ya has leído el informe?", [
          "¿Has leído ya el informe?",
          "¿Has leído el informe?",
          "¿Ya leíste el informe?",
        ]),
        item("u13-p2-d5", "Sag, dass du die Kunden noch nicht angerufen hast.", "Todavía no he llamado a los clientes.", [
          "No he llamado a los clientes todavía.",
          "Aún no he llamado a los clientes.",
          "Todavía no llamé a los clientes.",
        ], "Vor Personen steht „a“: llamar a los clientes."),
        item("u13-p2-d6", "Sag, dass du den Film schon gesehen hast.", "Ya he visto la película.", [
          "He visto ya la película.",
          "Ya vi la película.",
        ], "„Ver“ → visto (unregelmäßig)."),
        item("u13-p2-d7", "Frag jemanden (du), ob er oder sie die Katze schon gefüttert hat.", "¿Ya le has dado de comer al gato?", [
          "¿Ya has dado de comer al gato?",
          "¿Le has dado de comer al gato?",
          "¿Ya le diste de comer al gato?",
        ], "„Dar de comer“ = füttern (wörtlich: zu essen geben)."),
        item("u13-p2-d8", "Sag, dass du die Präsentation noch nicht fertig hast.", "Todavía no he terminado la presentación.", [
          "No he terminado la presentación todavía.",
          "Aún no he terminado la presentación.",
          "Todavía no terminé la presentación.",
        ]),
      ],
    },
    {
      id: "u13-p3",
      frame: "Nunca he ___. / ¿Has ___ alguna vez?",
      meaningDe: "So sprichst du über Erfahrungen im Leben.",
      noteDe:
        "Für Lebenserfahrungen nimmt man auch in Lateinamerika oft das Perfekt: ¿Has estado alguna vez en México? – No, nunca he estado allí. „Nunca“ steht vor dem Verb, dann ohne zusätzliches „no“.",
      dialogueExamples: ["¿Has trabajado antes en una empresa grande?", "nunca he trabajado en una empresa tan grande"],
      drills: [
        item("u13-p3-d1", "Sag, dass du noch nie in Mexiko warst.", "Nunca he estado en México.", [
          "No he estado nunca en México.",
          "Nunca estuve en México.",
        ]),
        item("u13-p3-d2", "Frag jemanden (du), ob er oder sie schon mal Paella gegessen hat.", "¿Has comido paella alguna vez?", [
          "¿Alguna vez has comido paella?",
          "¿Has comido alguna vez paella?",
        ]),
        item("u13-p3-d3", "Sag, dass du schon zweimal in Spanien warst.", "He estado dos veces en España.", [
          "He estado en España dos veces.",
          "Ya he estado dos veces en España.",
          "Estuve dos veces en España.",
          "Estuve en España dos veces.",
        ]),
        item("u13-p3-d4", "Frag jemanden (du), ob er oder sie schon mal einen Wal gesehen hat.", "¿Has visto alguna vez una ballena?", [
          "¿Alguna vez has visto una ballena?",
          "¿Has visto una ballena alguna vez?",
          "¿Alguna vez viste una ballena?",
        ], "La ballena = der Wal. Vor Costa Rica und Panamá siehst du von Juli bis Oktober Buckelwale."),
        item("u13-p3-d5", "Sag, dass du noch nie geritten bist.", "Nunca he montado a caballo.", [
          "No he montado nunca a caballo.",
          "Nunca he andado a caballo.",
          "Nunca monté a caballo.",
        ]),
        item("u13-p3-d6", "Sag, dass du schon dreimal in Costa Rica warst.", "He estado tres veces en Costa Rica.", [
          "He estado en Costa Rica tres veces.",
          "Ya he estado tres veces en Costa Rica.",
          "Estuve tres veces en Costa Rica.",
        ]),
        item("u13-p3-d7", "Sag, dass du noch nie ein Faultier gesehen hast.", "Nunca he visto un perezoso.", [
          "No he visto nunca un perezoso.",
          "Nunca vi un perezoso.",
        ], "El perezoso = das Faultier (wörtlich: der Faule) – in Costa Rica sieht man es oft in den Bäumen."),
        item("u13-p3-d8", "Frag jemanden (du), ob er oder sie schon mal in Südamerika gearbeitet hat.", "¿Has trabajado alguna vez en Sudamérica?", [
          "¿Alguna vez has trabajado en Sudamérica?",
          "¿Has trabajado en Sudamérica alguna vez?",
          "¿Has trabajado alguna vez en América del Sur?",
          "¿Alguna vez trabajaste en Sudamérica?",
        ]),
        item("u13-p3-d9", "Sag, dass du noch nie einen Marathon gelaufen bist.", "Nunca he corrido un maratón.", [
          "No he corrido nunca un maratón.",
          "Nunca corrí un maratón.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Vorstellungsgespräch in einem Hotel in Punta Cana (Dominikanische Republik). Die Personalchefin siezt dich.",
    turns: [
      {
        partnerEs: "Buenos días. Cuénteme, ¿a qué se dedica actualmente?",
        partnerDe: "Guten Tag. Erzählen Sie, was machen Sie zurzeit beruflich?",
        learner: item("u13-r1", "Sag, dass du in einem Reisebüro arbeitest.", "Trabajo en una agencia de viajes.", [
          "Ahora trabajo en una agencia de viajes.",
          "Actualmente trabajo en una agencia de viajes.",
        ], "„Actualmente“ = zurzeit – nicht „aktuell“ im Sinne von „neu“."),
      },
      {
        partnerEs: "¿Ha trabajado antes en un hotel?",
        partnerDe: "Haben Sie schon einmal in einem Hotel gearbeitet?",
        learner: item("u13-r2", "Sag ja, du hast zwei Jahre in einem Hotel in Berlin gearbeitet.", "Sí, he trabajado dos años en un hotel en Berlín.", [
          "Sí, he trabajado dos años en un hotel de Berlín.",
          "He trabajado dos años en un hotel en Berlín.",
          "Sí, trabajé dos años en un hotel en Berlín.",
          "Sí, trabajé dos años en un hotel de Berlín.",
        ]),
      },
      {
        partnerEs: "Muy bien. ¿Y qué idiomas habla?",
        partnerDe: "Sehr gut. Und welche Sprachen sprechen Sie?",
        learner: item("u13-r3", "Sag, dass du Deutsch, Englisch und ein bisschen Spanisch sprichst.", "Hablo alemán, inglés y un poco de español.", [
          "Hablo alemán, inglés y algo de español.",
        ]),
      },
      {
        partnerEs: "¿Ha vivido alguna vez en el extranjero?",
        partnerDe: "Haben Sie schon einmal im Ausland gelebt?",
        learner: item("u13-r4", "Sag nein, du hast noch nie im Ausland gelebt, bist aber viel gereist.", "No, nunca he vivido en el extranjero, pero he viajado mucho.", [
          "No, nunca he vivido en el extranjero. Pero he viajado mucho.",
          "No, no he vivido nunca en el extranjero, pero he viajado mucho.",
          "No, nunca he vivido en el extranjero, pero viajé mucho.",
        ]),
      },
      {
        partnerEs: "Perfecto. Le llamamos la próxima semana.",
        partnerDe: "Perfekt. Wir rufen Sie nächste Woche an.",
        learner: item("u13-r5", "Bedank dich für das Gespräch.", "Muchas gracias por la entrevista.", [
          "Gracias por la entrevista.",
          "Muchas gracias por su tiempo.",
          "Gracias por su tiempo.",
        ], "„Le llamamos“ = Wir rufen Sie an – das Präsens steht oft für die nahe Zukunft."),
      },
    ],
  },
  forms: {
    verb: "haber",
    meaningDe: "Hilfsverb des Perfekts",
    tenseDe: "Perfekt",
    forms: ["he", "has", "ha", "hemos", "habéis", "han"],
    noteDe:
      "Perfekt = haber + Partizip: -ar → -ado, -er/-ir → -ido; unregelmäßig sind hecho, escrito, visto. Das Partizip ändert sich nie – nur haber wechselt.",
    paradigms: [
      { verb: "trabajar", meaningDe: "arbeiten", forms: ["he trabajado", "has trabajado", "ha trabajado", "hemos trabajado", "habéis trabajado", "han trabajado"] },
      { verb: "hacer", meaningDe: "machen", forms: ["he hecho", "has hecho", "ha hecho", "hemos hecho", "habéis hecho", "han hecho"] },
    ],
    drills: [
      formDrillA2("u13-f-d1", "haber", "wir", "___ terminado el proyecto.", "Hemos terminado el proyecto.", "hemos", ["Nosotros hemos terminado el proyecto."]),
      formDrillA2("u13-f-d2", "haber", "ihr", "¿___ hablado con el jefe?", "¿Habéis hablado con el jefe?", "habéis", ["¿Vosotros habéis hablado con el jefe?", "¿Han hablado con el jefe?", "¿Ustedes han hablado con el jefe?"], "In Lateinamerika sagt man „ustedes han“ statt „vosotros habéis“ – beides zählt."),
      formDrillA2("u13-f-d3", "haber", "sie (Mehrzahl)", "Los clientes ___ llamado dos veces.", "Los clientes han llamado dos veces.", "han"),
      formDrillA2("u13-f-d4", "haber", "er/sie", "Mi compañera ___ escrito el informe.", "Mi compañera ha escrito el informe.", "ha"),
      formDrillA2("u13-f-d5", "trabajar", "wir", "Esta semana ___ mucho.", "Esta semana hemos trabajado mucho.", "hemos trabajado", ["Esta semana nosotros hemos trabajado mucho."]),
      formDrillA2("u13-f-d6", "hacer", "ihr", "¿Qué ___ hoy?", "¿Qué habéis hecho hoy?", "habéis hecho", ["¿Vosotros qué habéis hecho hoy?", "¿Qué han hecho hoy?", "¿Ustedes qué han hecho hoy?"], "In Lateinamerika: „ustedes han hecho“ – beides zählt."),
      formDrillA2("u13-f-d7", "hacer", "ich", "Ya ___ la presentación.", "Ya he hecho la presentación.", "he hecho"),
      formDrillA2("u13-f-d8", "trabajar", "sie (Mehrzahl)", "Mis compañeros ___ hasta las diez.", "Mis compañeros han trabajado hasta las diez.", "han trabajado"),
      formDrillA2("u13-f-d9", "haber", "du", "¿___ visto el correo del jefe?", "¿Has visto el correo del jefe?", "has", ["¿Tú has visto el correo del jefe?"]),
      formDrillA2("u13-f-d10", "hacer", "sie (Mehrzahl)", "Los niños ___ un dibujo del perro.", "Los niños han hecho un dibujo del perro.", "han hecho"),
      formDrillA2("u13-f-d11", "trabajar", "ihr", "¿___ alguna vez en equipo?", "¿Habéis trabajado alguna vez en equipo?", "habéis trabajado", ["¿Vosotros habéis trabajado alguna vez en equipo?", "¿Han trabajado alguna vez en equipo?", "¿Ustedes han trabajado alguna vez en equipo?"], "In Lateinamerika: „ustedes han trabajado“ – beides zählt."),
      formDrillA2("u13-f-d12", "haber", "wir", "Nunca ___ estado en Perú.", "Nunca hemos estado en Perú.", "hemos", ["Nosotros nunca hemos estado en Perú."]),
      formDrillA2("u13-f-d13", "hacer", "er/sie", "Mi jefa ___ un viaje a Chile.", "Mi jefa ha hecho un viaje a Chile.", "ha hecho"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl, was du diese Woche schon gemacht hast und was noch nicht – und eine Sache, die du noch nie gemacht hast.",
    modelEs:
      "Esta semana he trabajado mucho. He escrito muchos correos y he hablado con dos clientes. Todavía no he terminado el informe. Hoy he comido con una compañera. Nunca he trabajado en otro país.",
    modelDe:
      "Diese Woche habe ich viel gearbeitet. Ich habe viele E-Mails geschrieben und mit zwei Kunden gesprochen. Den Bericht habe ich noch nicht fertig. Heute habe ich mit einer Kollegin zu Mittag gegessen. Ich habe noch nie im Ausland gearbeitet.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u13-r1", "u13-r2", "u13-r3", "u13-r4", "u13-r5", "u13-p1-d1", "u13-p2-d2"],
};
