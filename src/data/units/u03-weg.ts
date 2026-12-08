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
      "Für Ort und Lage: wo etwas ist. Akzent auf estás, está, estáis, están.",
    drills: [
      formDrill("u03-f-d1", "estar", "wir", "___ en la estación.", "Estamos en la estación.", "estamos", ["Nosotros estamos en la estación."]),
      formDrill("u03-f-d2", "estar", "ihr", "¿Dónde ___?", "¿Dónde estáis?", "estáis", ["¿Dónde están?"], "In Lateinamerika sagt man „ustedes están“ statt „vosotros estáis“ – beides zählt."),
      formDrill("u03-f-d3", "estar", "sie (Mehrzahl)", "Las farmacias ___ cerca.", "Las farmacias están cerca.", "están"),
      formDrill("u03-f-d4", "estar", "ich", "___ en la calle Mayor.", "Estoy en la calle Mayor.", "estoy"),
    ],
  },
  freeSpeaking: {
    promptDe: "Beschreib die Straße, in der du wohnst: Was gibt es in der Nähe, und wo ist es? Nenne mindestens drei Dinge.",
    modelEs:
      "En mi calle hay un supermercado y una farmacia. El supermercado está muy cerca, a la derecha. La farmacia está a la izquierda. La estación está un poco lejos, a quince minutos.",
    modelDe:
      "In meiner Straße gibt es einen Supermarkt und eine Apotheke. Der Supermarkt ist ganz nah, rechts. Die Apotheke ist links. Der Bahnhof ist etwas weiter weg, fünfzehn Minuten entfernt.",
  },
  reviewItemIds: ["u03-r1", "u03-r2", "u03-r3", "u03-r4", "u03-p1-d1", "u03-p2-d1", "u03-p3-d2"],
};
