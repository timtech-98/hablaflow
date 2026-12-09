import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

/**
 * "¿Hay …?" → polite openers: „Perdone/Perdona“ (Spain, model per ADR-010),
 * „Disculpe/Disculpa“ (Latin America, also correct) and „Hola“.
 */
function politeVariants(question: string): string[] {
  const lowered = `¿${question.charAt(1).toLowerCase()}${question.slice(2)}`;
  const withCerca = question.includes("por aquí?") ? [question.replace("por aquí?", "por aquí cerca?")] : [];
  return [
    ...withCerca,
    ...["Disculpe", "Disculpa", "Perdone", "Perdona", "Hola"].flatMap((prefix) =>
      [lowered, ...withCerca.map((q) => `¿${q.charAt(1).toLowerCase()}${q.slice(2)}`)].map((q) => `${prefix}, ${q}`),
    ),
  ];
}

export const unit03: LearningUnit = {
  id: "u03",
  titleDe: "Nach dem Weg fragen",
  titleEs: "¿Por dónde se va?",
  scenarioDe:
    "Eine Touristin sucht in der Altstadt von Santo Domingo (Dominikanische Republik) eine Apotheke und fragt einen älteren Herrn.",
  goalDe:
    "Nach dieser Einheit kannst du fragen, ob es etwas in der Nähe gibt, wo ein bestimmter Ort ist und ob er weit weg ist – und du verstehst einfache Wegbeschreibungen.",
  cefrLevel: "A1",
  partnerRoleDe: "Passant",
  dialogue: [
    { speaker: "learner", es: "Perdone, ¿hay una farmacia por aquí?", de: "Entschuldigen Sie, gibt es hier in der Nähe eine Apotheke?" },
    { speaker: "partner", es: "Sí, hay una en la calle El Conde.", de: "Ja, es gibt eine in der Calle El Conde." },
    { speaker: "learner", es: "¿Y dónde está la calle El Conde?", de: "Und wo ist die Calle El Conde?" },
    { speaker: "partner", es: "Siga derecho y luego doble a la derecha.", de: "Gehen Sie geradeaus und biegen Sie dann rechts ab." },
    { speaker: "learner", es: "¿Está lejos?", de: "Ist es weit?" },
    { speaker: "partner", es: "No, está muy cerca. A cinco minutos caminando.", de: "Nein, es ist ganz nah. Fünf Minuten zu Fuß." },
    { speaker: "learner", es: "¿Hay también un supermercado cerca?", de: "Gibt es auch einen Supermarkt in der Nähe?" },
    { speaker: "partner", es: "Sí, al lado de la farmacia.", de: "Ja, neben der Apotheke." },
    { speaker: "learner", es: "Muchas gracias.", de: "Vielen Dank." },
    { speaker: "partner", es: "A la orden. ¡Que le vaya bien!", de: "Gern geschehen. Alles Gute!" },
  ],
  vocabulary: [
    unitWord("u03-w01", "die Straße", "la calle"),
    unitWord("u03-w02", "die Apotheke", "la farmacia"),
    unitWord("u03-w03", "der Supermarkt", "el supermercado"),
    unitWord("u03-w04", "der Geldautomat", "el cajero", ["el cajero automático"]),
    unitWord("u03-w05", "die Haltestelle", "la parada"),
    unitWord("u03-w06", "der Bahnhof", "la estación"),
    unitWord("u03-w07", "in der Nähe, nah", "cerca"),
    unitWord("u03-w08", "weit weg", "lejos"),
    unitWord("u03-w09", "rechts", "a la derecha"),
    unitWord("u03-w10", "links", "a la izquierda"),
  ],
  comprehension: [
    {
      questionDe: "Wo ist die Apotheke?",
      optionsDe: ["In der Calle El Conde", "Am Busbahnhof", "Neben der Kathedrale"],
      correctIndex: 0,
      explanationDe: "„Hay una en la calle El Conde“ = Es gibt eine in der Calle El Conde.",
    },
    {
      questionDe: "Wie weit ist es?",
      optionsDe: ["Fünf Minuten zu Fuß", "Zehn Minuten mit dem Bus", "Ziemlich weit"],
      correctIndex: 0,
      explanationDe:
        "„A cinco minutos caminando“ = fünf Minuten zu Fuß. In Spanien sagt man eher „andando“. „A la orden“ (gern geschehen) hörst du in der Karibik, Kolumbien und Panamá ständig.",
    },
  ],
  patterns: [
    {
      id: "u03-p1",
      frame: "¿Hay ___ por aquí?",
      meaningDe: "So fragst du, ob es (irgend)ein Geschäft oder einen Ort in der Nähe gibt.",
      noteDe:
        "„Hay“ = es gibt. Es bleibt immer gleich – egal ob eins oder mehrere. Danach steht „un/una“ oder gar kein Artikel, aber nie „el/la“. Zum Ansprechen: „Perdone“ (Sie) oder „Perdona“ (du). In Lateinamerika sagt man eher „Disculpe/Disculpa“ – beides ist richtig.",
      dialogueExamples: ["¿hay una farmacia por aquí?", "¿Hay también un supermercado cerca?"],
      drills: [
        unitItem("u03-p1-d1", "Frag, ob es hier in der Nähe einen Geldautomaten gibt.", "¿Hay un cajero por aquí?", [
          ...politeVariants("¿Hay un cajero por aquí?"),
          "¿Hay un cajero automático por aquí?",
          "¿Hay un cajero cerca?",
        ], "„Cajero (automático)“ = Geldautomat."),
        unitItem("u03-p1-d2", "Frag, ob es hier in der Nähe ein Restaurant gibt.", "¿Hay un restaurante por aquí?", [
          ...politeVariants("¿Hay un restaurante por aquí?"),
          "¿Hay un restaurante cerca?",
        ]),
        unitItem("u03-p1-d3", "Frag, ob es hier eine Bushaltestelle gibt.", "¿Hay una parada de autobús por aquí?", [
          ...politeVariants("¿Hay una parada de autobús por aquí?"),
          "¿Hay una parada de autobús cerca?",
          "¿Hay una parada de bus por aquí?",
          ...politeVariants("¿Hay una parada de bus por aquí?"),
          "¿Hay una parada de bus cerca?",
          "¿Hay una parada de guagua por aquí?",
          "¿Hay un paradero por aquí?",
        ], "In Spanien sagt man „autobús“. In Lateinamerika fast überall „bus“, in der Karibik (Kuba, Dominikanische Republik, Puerto Rico) „guagua“, und in Peru heißt die Haltestelle „paradero“."),
        unitItem("u03-p1-d4", "Frag, ob es hier in der Nähe eine Apotheke gibt.", "¿Hay una farmacia por aquí?", [
          ...politeVariants("¿Hay una farmacia por aquí?"),
          "¿Hay una farmacia cerca?",
        ]),
        unitItem("u03-p1-d5", "Frag, ob es hier einen Supermarkt gibt.", "¿Hay un supermercado por aquí?", [
          ...politeVariants("¿Hay un supermercado por aquí?"),
          "¿Hay un supermercado cerca?",
        ]),
        unitItem("u03-p1-d6", "Frag, ob es hier ein Hotel gibt.", "¿Hay un hotel por aquí?", [
          ...politeVariants("¿Hay un hotel por aquí?"),
          "¿Hay un hotel cerca?",
        ]),
        unitItem("u03-p1-d7", "Frag, ob es hier eine Toilette gibt.", "¿Hay un baño por aquí?", [
          ...politeVariants("¿Hay un baño por aquí?"),
          "¿Hay un servicio por aquí?",
          "¿Hay un aseo por aquí?",
        ], "In Lokalen in Spanien sagt man oft „los servicios“ oder „el aseo“, in Lateinamerika „el baño“ – alles zählt."),
        unitItem("u03-p1-d8", "Frag, ob es hier Taxis gibt.", "¿Hay taxis por aquí?", [
          ...politeVariants("¿Hay taxis por aquí?"),
          "¿Hay taxis cerca?",
        ], "„Hay“ bleibt gleich, auch bei mehreren: hay taxis."),
      ],
    },
    {
      id: "u03-p2",
      frame: "¿Dónde está ___?",
      meaningDe: "So fragst du nach einem bestimmten, bekannten Ort.",
      noteDe:
        "Für einen bestimmten Ort nimmst du „estar“: ¿Dónde está la catedral? Für „gibt es (irgendein)…?“ nimmst du „hay“: ¿Hay una farmacia? Faustregel: el/la → está, un/una → hay.",
      dialogueExamples: ["¿Y dónde está la calle El Conde?"],
      drills: [
        unitItem("u03-p2-d1", "Frag, wo der Parque Colón ist.", "¿Dónde está el Parque Colón?", [
          ...politeVariants("¿Dónde está el Parque Colón?"),
        ]),
        unitItem("u03-p2-d2", "Frag, wo die Kathedrale ist.", "¿Dónde está la catedral?", [
          ...politeVariants("¿Dónde está la catedral?"),
        ], "Viele Altstädte in Lateinamerika haben ihre Kathedrale direkt am Hauptplatz, der „Plaza de Armas“ oder „Parque Central“ heißt."),
        unitItem("u03-p2-d3", "Achtung, Kontrast: Frag, ob es hier eine Bank gibt.", "¿Hay un banco por aquí?", [
          ...politeVariants("¿Hay un banco por aquí?"),
          "¿Hay un banco cerca?",
        ], "Irgendeine Bank → „hay un banco“, nicht „está“."),
        unitItem("u03-p2-d4", "Frag, wo der Bahnhof ist.", "¿Dónde está la estación?", [
          ...politeVariants("¿Dónde está la estación?"),
          "¿Dónde está la estación de tren?",
        ]),
        unitItem("u03-p2-d5", "Frag, wo das Hotel Colón ist.", "¿Dónde está el hotel Colón?", [
          ...politeVariants("¿Dónde está el hotel Colón?"),
        ]),
        unitItem("u03-p2-d6", "Frag, wo die Toiletten sind.", "¿Dónde están los servicios?", [
          ...politeVariants("¿Dónde están los servicios?"),
          "¿Dónde está el baño?",
          "¿Dónde están los baños?",
          "¿Dónde está el servicio?",
        ], "Mehrere → están. In Lateinamerika fragt man meist „¿Dónde está el baño?“."),
        unitItem("u03-p2-d7", "Achtung, Kontrast: Frag, ob es hier einen Park gibt.", "¿Hay un parque por aquí?", [
          ...politeVariants("¿Hay un parque por aquí?"),
          "¿Hay un parque cerca?",
        ], "Irgendein Park → „hay un parque“."),
        unitItem("u03-p2-d8", "Frag, wo das Museum ist.", "¿Dónde está el museo?", [
          ...politeVariants("¿Dónde está el museo?"),
        ]),
      ],
    },
    {
      id: "u03-p3",
      frame: "Está cerca / lejos / a la derecha.",
      meaningDe: "So beschreibst und erfragst du, wo etwas liegt.",
      noteDe:
        "Die Lage beschreibst du mit „estar“: está cerca (nah), está lejos (weit), está a la derecha / a la izquierda (rechts/links). Geradeaus heißt in Spanien „todo recto“ (siga todo recto), in Lateinamerika „derecho“ – so wie hier in Santo Domingo. Achtung: derecho = geradeaus, a la derecha = rechts. Abbiegen: „girar“ (Spanien) oder „doblar“ (Lateinamerika).",
      dialogueExamples: ["¿Está lejos?", "está muy cerca"],
      drills: [
        unitItem("u03-p3-d1", "Frag, ob es weit ist.", "¿Está lejos?", ["¿Está muy lejos?"]),
        unitItem("u03-p3-d2", "Sag, dass es links ist.", "Está a la izquierda.", []),
        unitItem("u03-p3-d3", "Sag, dass es sehr nah ist.", "Está muy cerca.", ["Está cerca."]),
        unitItem("u03-p3-d4", "Sag, dass es rechts ist.", "Está a la derecha.", [],
          "Rechts = a la derecha. Geradeaus = todo recto (Spanien) oder derecho (Lateinamerika)."),
        unitItem("u03-p3-d5", "Sag, dass es nicht weit ist.", "No está lejos.", ["No está muy lejos."]),
        unitItem("u03-p3-d6", "Frag, ob es nah ist.", "¿Está cerca?", ["¿Está muy cerca?", "¿Está cerca de aquí?"]),
        unitItem("u03-p3-d7", "Sag, dass die Apotheke links ist.", "La farmacia está a la izquierda.", []),
        unitItem("u03-p3-d8", "Sag, dass der Bahnhof weit weg ist.", "La estación está lejos.", ["La estación está muy lejos."]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist in León (Nicaragua) und suchst eine Apotheke. Eine junge Frau spricht dich an. In Nicaragua duzt man mit „vos“: ¿buscás? statt ¿buscas? – du selbst kannst ganz normal antworten.",
    turns: [
      {
        partnerEs: "Hola, ¿buscás algo?",
        partnerDe: "Hallo, suchst du etwas?",
        learner: unitItem("u03-r1", "Frag, ob es hier in der Nähe eine Apotheke gibt.", "¿Hay una farmacia por aquí?", [
          ...politeVariants("¿Hay una farmacia por aquí?"),
          "Sí, ¿hay una farmacia por aquí?",
          "¿Hay una farmacia cerca?",
          "Sí, ¿hay una farmacia cerca?",
        ]),
      },
      {
        partnerEs: "Sí, hay una en el parque central.",
        partnerDe: "Ja, es gibt eine am zentralen Platz.",
        learner: unitItem("u03-r2", "Frag, wo der zentrale Platz (el parque central) ist.", "¿Dónde está el parque central?", [
          "¿Y dónde está el parque central?",
        ], "In Mittelamerika heißt der Hauptplatz oft „parque central“."),
      },
      {
        partnerEs: "Seguí derecho y doblá a la izquierda.",
        partnerDe: "Geh geradeaus und bieg links ab.",
        learner: unitItem("u03-r3", "Frag, ob es weit ist.", "¿Está lejos?", [
          "¿Y está lejos?",
          "¿Está muy lejos?",
        ], "„Seguí“ und „doblá“ sind die vos-Formen von „sigue“ und „dobla“."),
      },
      {
        partnerEs: "No, está a dos cuadras.",
        partnerDe: "Nein, es ist zwei Blocks entfernt.",
        learner: unitItem("u03-r4", "Bedank dich und verabschiede dich.", "Muchas gracias. ¡Hasta luego!", [
          "Muchas gracias, ¡hasta luego!",
          "Gracias. ¡Hasta luego!",
          "Gracias, ¡hasta luego!",
          "Muchas gracias. Adiós.",
          "Gracias, adiós.",
          "Muchas gracias. ¡Chao!",
          "Gracias, chao.",
        ], "„Cuadra“ = Häuserblock – in Lateinamerika die übliche Wegangabe."),
      },
    ],
  },
  forms: {
    verb: "estar",
    meaningDe: "sein, sich befinden",
    tenseDe: "Präsens",
    forms: ["estoy", "estás", "está", "estamos", "estáis", "están"],
    noteDe:
      "Für Ort und Lage: wo etwas ist. Akzent auf estás, está, estáis, están. Daneben „ser“ für Herkunft und was etwas ist: soy de Alemania. Faustregel: wo → estar, woher → ser.",
    paradigms: [
      { verb: "ser", meaningDe: "sein (wer, woher)", forms: ["soy", "eres", "es", "somos", "sois", "son"] },
    ],
    drills: [
      formDrill("u03-f-d1", "estar", "wir", "___ en la estación.", "Estamos en la estación.", "estamos", ["Nosotros estamos en la estación."]),
      formDrill("u03-f-d2", "estar", "ihr", "¿Dónde ___?", "¿Dónde estáis?", "estáis", ["¿Dónde están?"], "In Lateinamerika sagt man „ustedes están“ statt „vosotros estáis“ – beides zählt."),
      formDrill("u03-f-d3", "estar", "sie (Mehrzahl)", "Las farmacias ___ cerca.", "Las farmacias están cerca.", "están"),
      formDrill("u03-f-d4", "estar", "ich", "___ en la calle Mayor.", "Estoy en la calle Mayor.", "estoy"),
      formDrill("u03-f-d5", "ser", "wir", "___ de Alemania.", "Somos de Alemania.", "somos", ["Nosotros somos de Alemania."]),
      formDrill("u03-f-d6", "ser", "ihr", "¿De dónde ___?", "¿De dónde sois?", "sois", ["¿Vosotros de dónde sois?", "¿De dónde son?", "¿Ustedes de dónde son?"], "In Lateinamerika: „ustedes son“ – beides zählt."),
      formDrill("u03-f-d7", "ser", "sie (Mehrzahl)", "Ellos ___ de Santo Domingo.", "Ellos son de Santo Domingo.", "son"),
      formDrill("u03-f-d8", "estar", "du", "¿Dónde ___?", "¿Dónde estás?", "estás", ["¿Tú dónde estás?"]),
      formDrill("u03-f-d9", "estar", "er/sie", "El museo ___ cerca.", "El museo está cerca.", "está"),
      formDrill("u03-f-d10", "vivir", "wir", "___ cerca del parque.", "Vivimos cerca del parque.", "vivimos", ["Nosotros vivimos cerca del parque."]),
      formDrill("u03-f-d11", "tomar", "ihr", "¿___ el autobús?", "¿Tomáis el autobús?", "tomáis", ["¿Vosotros tomáis el autobús?", "¿Toman el autobús?", "¿Ustedes toman el autobús?", "¿Toman el bus?"], "In Spanien sagt man auch „coger el autobús“, in Lateinamerika „tomar el bus“."),
      formDrill("u03-f-d12", "llegar", "sie (Mehrzahl)", "Los turistas ___ a la plaza.", "Los turistas llegan a la plaza.", "llegan"),
    ],
  },
  freeSpeaking: {
    promptDe: "Beschreib die Straße, in der du wohnst: Was gibt es in der Nähe, und wo ist es? Nenne mindestens drei Dinge.",
    modelEs:
      "En mi calle hay un supermercado y una farmacia. El supermercado está muy cerca, a la derecha. La farmacia está a la izquierda. La estación está un poco lejos, a quince minutos.",
    modelDe:
      "In meiner Straße gibt es einen Supermarkt und eine Apotheke. Der Supermarkt ist ganz nah, rechts. Die Apotheke ist links. Der Bahnhof ist etwas weiter weg, fünfzehn Minuten entfernt.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u03-r1", "u03-r2", "u03-r3", "u03-r4", "u03-p1-d1", "u03-p2-d1", "u03-p3-d2"],
};
