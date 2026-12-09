import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

/** CONT-004: numbers and the time, placed right after r01. */
export const unit25: LearningUnit = {
  id: "u25",
  titleDe: "Zahlen und Uhrzeit",
  titleEs: "¿Qué hora es?",
  scenarioDe:
    "Dein erster Tag in der Sprachschule in Salamanca. Im Sekretariat meldest du dich bei Rocío an – du willst wissen, wie spät es ist, wann der Unterricht läuft und was der Kurs kostet.",
  goalDe:
    "Nach dieser Einheit kannst du sagen und fragen, wie spät es ist, Anfangs- und Öffnungszeiten nennen, deine Telefonnummer sagen und Preise bis über 100 Euro verstehen.",
  cefrLevel: "A1",
  partnerRoleDe: "Sekretärin",
  dialogue: [
    { speaker: "partner", es: "Buenos días. ¿Vienes al curso de español?", de: "Guten Morgen. Kommst du zum Spanischkurs?" },
    { speaker: "learner", es: "Sí. Perdona, ¿qué hora es? ¿Llego tarde?", de: "Ja. Entschuldige, wie spät ist es? Komme ich zu spät?" },
    { speaker: "partner", es: "No, no te preocupes. Son las nueve menos diez. La clase empieza a las nueve y cuarto.", de: "Nein, keine Sorge. Es ist zehn vor neun. Der Unterricht fängt um Viertel nach neun an." },
    { speaker: "learner", es: "¡Qué bien! ¿Y a qué hora termina?", de: "Wie gut! Und um wie viel Uhr endet er?" },
    { speaker: "partner", es: "Termina a la una y media. ¿Me das tu número de teléfono?", de: "Er endet um halb zwei. Gibst du mir deine Telefonnummer?" },
    { speaker: "learner", es: "Claro. Mi número es el seis, cuarenta y ocho, veintidós, treinta y cinco, diecisiete.", de: "Klar. Meine Nummer ist 6 48 22 35 17." },
    { speaker: "partner", es: "Perfecto. Tu clase es en el aula doce, en el primer piso.", de: "Perfekt. Dein Kurs ist in Raum zwölf, im ersten Stock." },
    { speaker: "learner", es: "Gracias. ¿Y cuánto es el curso?", de: "Danke. Und wie viel kostet der Kurs?" },
    { speaker: "partner", es: "Son ciento veinte euros al mes. Puedes pagar aquí: la secretaría está abierta de nueve a dos.", de: "Es sind 120 Euro im Monat. Du kannst hier bezahlen: Das Sekretariat ist von neun bis zwei geöffnet." },
    { speaker: "learner", es: "Vale, entonces pago a la una y media, después de clase.", de: "Okay, dann zahle ich um halb zwei, nach dem Unterricht." },
  ],
  vocabulary: [
    unitWord("u25-w01", "die Uhrzeit, die Stunde", "la hora", [], "„¿Qué hora es?“ = Wie spät ist es?"),
    unitWord("u25-w02", "Viertel nach (bei der Uhrzeit)", "y cuarto", [], "las diez y cuarto = Viertel nach zehn; Viertel vor = menos cuarto: las ocho menos cuarto."),
    unitWord("u25-w03", "halb (nach der vollen Stunde)", "y media", [], "las cuatro y media = halb fünf – man zählt von der Stunde davor."),
    unitWord("u25-w04", "genau, Punkt (bei der Uhrzeit)", "en punto", [], "Son las doce en punto = Es ist genau zwölf."),
    unitWord("u25-w05", "die Telefonnummer", "el número de teléfono", ["el número"]),
    unitWord("u25-w06", "der Unterrichtsraum", "el aula", [], "„El aula“ ist weiblich, hat aber „el“, weil sie mit betontem a beginnt – wie „el agua“."),
    unitWord("u25-w07", "der Unterricht, die Klasse", "la clase"),
    unitWord("u25-w08", "das Sekretariat", "la secretaría", [], "Mit Akzent: la secretaría (das Sekretariat), ohne: la secretaria (die Sekretärin)."),
    unitWord("u25-w09", "der Monat", "el mes"),
    unitWord("u25-w10", "hundert", "cien", [], "Genau 100 = cien; ab 101 „ciento“: ciento uno, ciento veinte."),
  ],
  comprehension: [
    {
      questionDe: "Um wie viel Uhr fängt der Unterricht an?",
      optionsDe: ["Um Viertel nach neun", "Um zehn vor neun", "Um halb zwei"],
      correctIndex: 0,
      explanationDe: "„La clase empieza a las nueve y cuarto“ = Der Unterricht fängt um Viertel nach neun an. Zehn vor neun ist es gerade.",
    },
    {
      questionDe: "Wie viel kostet der Kurs?",
      optionsDe: ["120 Euro im Monat", "20 Euro in der Woche", "102 Euro im Monat"],
      correctIndex: 0,
      explanationDe: "„Son ciento veinte euros al mes“ = Es sind 120 Euro im Monat. Ab 101 sagt man „ciento“: ciento dos = 102.",
    },
  ],
  patterns: [
    {
      id: "u25-p1",
      frame: "Son las ___. / Es la una.",
      meaningDe: "So fragst und sagst du, wie spät es ist.",
      noteDe:
        "Uhrzeit mit „ser“ und „las“ (gemeint sind „las horas“): Son las tres – aber bei eins Einzahl: Es la una. Nach der vollen Stunde „y“, davor „menos“: las diez y cuarto, las ocho menos cuarto. Achtung: „halb fünf“ = las cuatro y media.",
      dialogueExamples: ["¿qué hora es?", "Son las nueve menos diez"],
      drills: [
        unitItem("u25-p1-d1", "Sag, dass es drei Uhr ist.", "Son las tres.", ["Son las tres en punto."]),
        unitItem("u25-p1-d2", "Sag, dass es ein Uhr ist.", "Es la una.", ["Es la una en punto."], "Bei eins steht die Einzahl: Es la una – ab zwei: Son las dos."),
        unitItem("u25-p1-d3", "Frag jemanden (Sie) höflich, wie spät es ist.", "Perdone, ¿qué hora es?", [
          "¿Qué hora es?",
          "Disculpe, ¿qué hora es?",
          "Perdone, ¿qué hora tiene?",
          "¿Qué hora tiene?",
        ], "„¿Qué hora tiene?“ (Wie spät haben Sie?) ist besonders höflich."),
        unitItem("u25-p1-d4", "Sag, dass es halb fünf ist.", "Son las cuatro y media.", [], "Achtung: „halb fünf“ ist las cuatro y media – man zählt von der vollen Stunde davor."),
        unitItem("u25-p1-d5", "Sag, dass es Viertel nach zehn ist.", "Son las diez y cuarto."),
        unitItem("u25-p1-d6", "Sag, dass es Viertel vor acht ist.", "Son las ocho menos cuarto.", [
          "Es un cuarto para las ocho.",
          "Son cuarto para las ocho.",
        ], "In Lateinamerika hört man auch „Son cuarto para las ocho“ – beides zählt."),
        unitItem("u25-p1-d7", "Sag, dass es zehn vor neun ist.", "Son las nueve menos diez.", [
          "Son diez para las nueve.",
          "Faltan diez para las nueve.",
        ], "In Lateinamerika sagt man oft „Faltan diez para las nueve“."),
        unitItem("u25-p1-d8", "Sag, dass es genau zwölf Uhr ist.", "Son las doce en punto.", ["Son las doce."], "„En punto“ = genau, Punkt."),
        unitItem("u25-p1-d9", "Sag, dass es fünf nach eins ist.", "Es la una y cinco."),
        unitItem("u25-p1-d10", "Sag, dass es zwanzig nach sieben am Abend ist.", "Son las siete y veinte de la tarde.", [
          "Son las siete y veinte de la noche.",
          "Son las siete y veinte.",
        ], "„De la tarde“ sagt man in Spanien bis etwa acht oder neun Uhr abends, danach „de la noche“."),
      ],
    },
    {
      id: "u25-p2",
      frame: "Mi número es el ___. / Son ___ euros.",
      meaningDe: "So nennst du Telefonnummern und Preise.",
      noteDe:
        "16 bis 19 und 21 bis 29 schreibt man in einem Wort: dieciséis, veintidós. Ab 31 mit „y“: treinta y cinco. Genau 100 = cien, ab 101 „ciento“: ciento veinte. Telefonnummern liest man meist in Zweiergruppen: seis, cuarenta y ocho, veintidós …",
      dialogueExamples: ["Mi número es el seis", "Son ciento veinte euros al mes"],
      drills: [
        unitItem("u25-p2-d1", "Sag deine Handynummer: 6 – 44 – 18 – 27 – 90.", "Mi número es el seis, cuarenta y cuatro, dieciocho, veintisiete, noventa.", [
          "Mi número es seis, cuarenta y cuatro, dieciocho, veintisiete, noventa.",
          "Es el seis, cuarenta y cuatro, dieciocho, veintisiete, noventa.",
        ]),
        unitItem("u25-p2-d2", "Frag jemanden (du) nach der Telefonnummer.", "¿Cuál es tu número de teléfono?", [
          "¿Cuál es tu número?",
          "¿Me das tu número?",
          "¿Me das tu número de teléfono?",
        ], "„¿Cuál es …?“ fragt nach einer Angabe – nicht „¿Qué es …?“."),
        unitItem("u25-p2-d3", "Sag, dass es zusammen achtzehn Euro sind.", "Son dieciocho euros.", ["Son dieciocho euros en total."]),
        unitItem("u25-p2-d4", "Sag, dass der Kurs 120 Euro im Monat kostet.", "Son ciento veinte euros al mes.", [
          "Cuesta ciento veinte euros al mes.",
          "El curso cuesta ciento veinte euros al mes.",
          "Son ciento veinte euros por mes.",
        ], "100 = cien, ab 101 „ciento“: ciento uno, ciento veinte."),
        unitItem("u25-p2-d5", "Sag, dass es 2,50 Euro sind.", "Son dos euros con cincuenta.", [
          "Son dos con cincuenta.",
          "Son dos euros cincuenta.",
          "Son dos cincuenta.",
        ], "Die Cent hängt man mit „con“ an: dos euros con cincuenta (céntimos)."),
        unitItem("u25-p2-d6", "Sag, dass du in der Hausnummer 37 wohnst.", "Vivo en el número treinta y siete.", ["Yo vivo en el número treinta y siete."], "Ab 31 zählt man mit „y“: treinta y uno, treinta y siete …"),
        unitItem("u25-p2-d7", "Sag, dass es hundert Euro sind.", "Son cien euros.", [], "Genau 100 = cien, nicht „ciento“."),
        unitItem("u25-p2-d8", "Sag, dass dein Kurs in Raum sechzehn ist.", "Mi clase es en el aula dieciséis.", [
          "Mi curso es en el aula dieciséis.",
          "Mi clase está en el aula dieciséis.",
        ], "16 bis 19 in einem Wort: dieciséis, diecisiete … „El aula“ ist weiblich, hat aber „el“ – wie „el agua“."),
        unitItem("u25-p2-d9", "Sag, dass es 66 Euro sind.", "Son sesenta y seis euros.", [], "Sesenta (60) und setenta (70) – leicht zu verwechseln."),
      ],
    },
    {
      id: "u25-p3",
      frame: "Empieza a las ___. / Está abierto de ___ a ___.",
      meaningDe: "So sagst du, wann etwas anfängt, endet oder geöffnet ist.",
      noteDe:
        "„Um“ eine Uhrzeit = a las (a la una). „Von … bis …“ = de … a …: de nueve a dos, de lunes a viernes. Die Tageszeit hängst du an: a las diez de la noche. Frage: ¿A qué hora …? „Abierto“ passt sich an: el banco está abierto, la secretaría está abierta.",
      dialogueExamples: ["La clase empieza a las nueve y cuarto", "está abierta de nueve a dos"],
      drills: [
        unitItem("u25-p3-d1", "Sag, dass der Unterricht um neun anfängt.", "La clase empieza a las nueve.", ["Empieza a las nueve.", "La clase empieza a las nueve en punto."]),
        unitItem("u25-p3-d2", "Frag, um wie viel Uhr der Kurs endet.", "¿A qué hora termina el curso?", [
          "¿A qué hora acaba el curso?",
          "¿Cuándo termina el curso?",
        ]),
        unitItem("u25-p3-d3", "Sag, dass das Sekretariat von neun bis zwei geöffnet ist.", "La secretaría está abierta de nueve a dos.", [
          "Está abierta de nueve a dos.",
          "La secretaría abre de nueve a dos.",
        ]),
        unitItem("u25-p3-d4", "Sag, dass der Film um Viertel nach acht anfängt.", "La película empieza a las ocho y cuarto."),
        unitItem("u25-p3-d5", "Sag, dass der Supermarkt um zehn Uhr abends schließt.", "El supermercado cierra a las diez de la noche.", [
          "El súper cierra a las diez de la noche.",
          "El supermercado cierra a las diez.",
          "El supermercado cierra a las veintidós horas.",
        ], "Im Alltag sagt man meist „a las diez de la noche“; „a las veintidós horas“ hört man eher in Ansagen."),
        unitItem("u25-p3-d6", "Sag, dass du um zwei zu Mittag isst.", "Como a las dos.", ["Yo como a las dos.", "Como a las dos de la tarde."], "In Spanien isst man meist zwischen zwei und drei zu Mittag."),
        unitItem("u25-p3-d7", "Sag, dass die Bank von Montag bis Freitag geöffnet ist.", "El banco está abierto de lunes a viernes.", [
          "El banco abre de lunes a viernes.",
        ]),
        unitItem("u25-p3-d8", "Frag, um wie viel Uhr das Museum öffnet.", "¿A qué hora abre el museo?"),
        unitItem("u25-p3-d9", "Sag, dass die Party um elf Uhr abends anfängt.", "La fiesta empieza a las once de la noche.", ["La fiesta empieza a las once."]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Ciudad de México. Du rufst bei einer Tanzschule an, weil du einen Salsakurs machen willst.",
    turns: [
      {
        partnerEs: "Escuela de baile, buenas tardes. ¿En qué le puedo ayudar?",
        partnerDe: "Tanzschule, guten Tag. Wie kann ich Ihnen helfen?",
        learner: unitItem("u25-r1", "Frag, um wie viel Uhr der Salsakurs anfängt.", "¿A qué hora empieza el curso de salsa?", [
          "¿A qué hora empieza la clase de salsa?",
          "Buenas tardes, ¿a qué hora empieza el curso de salsa?",
          "¿A qué hora es el curso de salsa?",
        ]),
      },
      {
        partnerEs: "Empieza a las siete y media de la noche y termina a las nueve.",
        partnerDe: "Er fängt um halb acht abends an und endet um neun.",
        learner: unitItem("u25-r2", "Frag, wie viel der Kurs kostet.", "¿Cuánto cuesta el curso?", [
          "¿Y cuánto cuesta el curso?",
          "¿Cuánto es el curso?",
          "¿Cuánto cuesta el curso de salsa?",
        ]),
      },
      {
        partnerEs: "Son ochocientos pesos al mes. ¿Me da su número de teléfono?",
        partnerDe: "Es sind 800 Pesos im Monat. Geben Sie mir Ihre Telefonnummer?",
        learner: unitItem("u25-r3", "Gib deine Nummer: 55 – 18 – 32 – 40 – 76.", "Sí, es el cincuenta y cinco, dieciocho, treinta y dos, cuarenta, setenta y seis.", [
          "Es el cincuenta y cinco, dieciocho, treinta y dos, cuarenta, setenta y seis.",
          "Mi número es el cincuenta y cinco, dieciocho, treinta y dos, cuarenta, setenta y seis.",
          "Claro, es el cincuenta y cinco, dieciocho, treinta y dos, cuarenta, setenta y seis.",
        ], "Ochocientos = 800. In Mexiko haben Handynummern zehn Ziffern und beginnen in der Hauptstadt mit 55."),
      },
      {
        partnerEs: "Perfecto. ¿Viene el jueves?",
        partnerDe: "Perfekt. Kommen Sie am Donnerstag?",
        learner: unitItem("u25-r4", "Sag ja, du kommst am Donnerstag um Viertel nach sieben.", "Sí, vengo el jueves a las siete y cuarto.", [
          "Vengo el jueves a las siete y cuarto.",
          "Sí, el jueves a las siete y cuarto.",
          "Sí, vengo el jueves a las siete quince.",
        ], "In Mexiko sagt man oft auch „a las siete quince“ – beides zählt."),
      },
    ],
  },
  forms: {
    verb: "empezar",
    meaningDe: "anfangen",
    tenseDe: "Präsens",
    forms: ["empiezo", "empiezas", "empieza", "empezamos", "empezáis", "empiezan"],
    noteDe:
      "e → ie in allen Formen außer nosotros und vosotros – wie bei „querer“. „Cerrar“ (schließen) geht genauso. „Terminar“ (enden) ist regelmäßig: termino, terminas, termina …",
    paradigms: [
      { verb: "cerrar", meaningDe: "schließen", forms: ["cierro", "cierras", "cierra", "cerramos", "cerráis", "cierran"] },
      { verb: "terminar", meaningDe: "enden, beenden", forms: ["termino", "terminas", "termina", "terminamos", "termináis", "terminan"] },
    ],
    drills: [
      formDrill("u25-f-d1", "empezar", "wir", "___ a las nueve.", "Empezamos a las nueve.", "empezamos", ["Nosotros empezamos a las nueve."]),
      formDrill("u25-f-d2", "empezar", "ihr", "¿A qué hora ___?", "¿A qué hora empezáis?", "empezáis", [
        "¿A qué hora empezáis vosotros?",
        "¿A qué hora empiezan?",
        "¿A qué hora empiezan ustedes?",
      ], "In Lateinamerika sagt man „ustedes empiezan“ statt „vosotros empezáis“ – beides zählt."),
      formDrill("u25-f-d3", "empezar", "sie (Mehrzahl)", "Las clases ___ el lunes.", "Las clases empiezan el lunes.", "empiezan"),
      formDrill("u25-f-d4", "empezar", "ich", "Mañana ___ a las ocho.", "Mañana empiezo a las ocho.", "empiezo", ["Mañana yo empiezo a las ocho.", "Empiezo mañana a las ocho."]),
      formDrill("u25-f-d5", "empezar", "er/sie", "La película ___ a las diez.", "La película empieza a las diez.", "empieza"),
      formDrill("u25-f-d6", "cerrar", "er/sie", "La farmacia ___ a las nueve y media.", "La farmacia cierra a las nueve y media.", "cierra"),
      formDrill("u25-f-d7", "cerrar", "sie (Mehrzahl)", "Las tiendas ___ a las dos.", "Las tiendas cierran a las dos.", "cierran", [], "Viele kleine Läden in Spanien schließen mittags, etwa von zwei bis fünf."),
      formDrill("u25-f-d8", "cerrar", "wir", "Hoy ___ a la una.", "Hoy cerramos a la una.", "cerramos", ["Hoy nosotros cerramos a la una."]),
      formDrill("u25-f-d9", "terminar", "ihr", "¿Cuándo ___ el curso?", "¿Cuándo termináis el curso?", "termináis", [
        "¿Cuándo termináis vosotros el curso?",
        "¿Cuándo terminan el curso?",
        "¿Cuándo terminan ustedes el curso?",
      ], "In Lateinamerika: „ustedes terminan“ – beides zählt."),
      formDrill("u25-f-d10", "terminar", "du", "¿A qué hora ___ hoy?", "¿A qué hora terminas hoy?", "terminas", ["¿A qué hora terminas tú hoy?"]),
      formDrill("u25-f-d11", "terminar", "sie (Mehrzahl)", "Las clases ___ a la una y media.", "Las clases terminan a la una y media.", "terminan"),
      formDrill("u25-f-d12", "abrir", "er/sie", "El museo ___ a las diez.", "El museo abre a las diez.", "abre"),
      formDrill("u25-f-d13", "comer", "wir", "___ a las dos y media.", "Comemos a las dos y media.", "comemos", ["Nosotros comemos a las dos y media."]),
      formDrill("u25-f-d14", "trabajar", "ich", "___ de nueve a cinco.", "Trabajo de nueve a cinco.", "trabajo", ["Yo trabajo de nueve a cinco."]),
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl, wie dein Tag nach der Uhr aussieht: Wie spät ist es gerade, wann fängt deine Arbeit oder dein Kurs an und wann endet sie, wann isst du zu Mittag?",
    modelEs:
      "Ahora son las ocho y media. Mi trabajo empieza a las nueve y termina a las cinco. Como a la una y media. El gimnasio cierra a las diez de la noche.",
    modelDe:
      "Jetzt ist es halb neun. Meine Arbeit fängt um neun an und endet um fünf. Ich esse um halb zwei zu Mittag. Das Fitnessstudio schließt um zehn Uhr abends.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u25-r1", "u25-r2", "u25-r3", "u25-r4", "u25-p1-d4", "u25-p2-d4", "u25-p3-d1"],
};
