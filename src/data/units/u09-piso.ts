import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit09: LearningUnit = {
  id: "u09",
  titleDe: "Eine Wohnung anschauen",
  titleEs: "Se alquila habitación",
  scenarioDe:
    "Du suchst in Valencia ein Zimmer in einer WG („piso compartido“). Marta zeigt dir die Wohnung.",
  goalDe:
    "Nach dieser Einheit kannst du fragen, was es in einer Wohnung gibt, wo die Räume liegen und was die Miete kostet.",
  cefrLevel: "A1",
  partnerRoleDe: "Mitbewohnerin",
  dialogue: [
    { speaker: "partner", es: "Hola, pasa, pasa. Este es el piso.", de: "Hallo, komm rein. Das ist die Wohnung." },
    { speaker: "learner", es: "¡Qué bonito! ¿Cuántas habitaciones hay?", de: "Wie schön! Wie viele Zimmer gibt es?" },
    { speaker: "partner", es: "Hay tres habitaciones, un baño y una cocina grande.", de: "Es gibt drei Zimmer, ein Bad und eine große Küche." },
    { speaker: "learner", es: "¿Y dónde está mi habitación?", de: "Und wo ist mein Zimmer?" },
    { speaker: "partner", es: "Está al final del pasillo, al lado del baño.", de: "Am Ende des Flurs, neben dem Bad." },
    { speaker: "learner", es: "¿Tiene balcón?", de: "Hat es einen Balkon?" },
    { speaker: "partner", es: "No, pero tiene una ventana muy grande. Hay mucha luz.", de: "Nein, aber es hat ein sehr großes Fenster. Es ist sehr hell." },
    { speaker: "learner", es: "¿Cuánto es el alquiler?", de: "Wie hoch ist die Miete?" },
    { speaker: "partner", es: "Cuatrocientos euros al mes, con gastos incluidos.", de: "Vierhundert Euro im Monat, Nebenkosten inklusive." },
    { speaker: "learner", es: "Perfecto. Me gusta mucho.", de: "Perfekt. Es gefällt mir sehr." },
  ],
  vocabulary: [
    unitWord("u09-w01", "die Wohnung", "el piso", ["el apartamento", "el departamento"], "In Lateinamerika sagt man „el apartamento“ oder „el departamento“."),
    unitWord("u09-w02", "das Bad", "el baño"),
    unitWord("u09-w03", "die Küche", "la cocina"),
    unitWord("u09-w04", "der Flur", "el pasillo"),
    unitWord("u09-w05", "der Balkon", "el balcón"),
    unitWord("u09-w06", "das Fenster", "la ventana"),
    unitWord("u09-w07", "die Miete", "el alquiler", ["la renta"], "In Mexiko „la renta“."),
    unitWord("u09-w08", "die Waschmaschine", "la lavadora"),
    unitWord("u09-w09", "das Wohnzimmer", "el salón", ["la sala"], "In Lateinamerika sagt man „la sala“."),
    unitWord("u09-w10", "die Nebenkosten", "los gastos"),
  ],
  comprehension: [
    {
      questionDe: "Wo liegt das Zimmer?",
      optionsDe: ["Am Ende des Flurs, neben dem Bad", "Neben der Küche", "Im ersten Stock"],
      correctIndex: 0,
      explanationDe: "„Al final del pasillo, al lado del baño“ = am Ende des Flurs, neben dem Bad.",
    },
    {
      questionDe: "Was kostet das Zimmer?",
      optionsDe: ["400 Euro mit Nebenkosten", "400 Euro ohne Nebenkosten", "300 Euro"],
      correctIndex: 0,
      explanationDe:
        "„Con gastos incluidos“ = Nebenkosten inklusive. Die Wohnung heißt in Spanien „el piso“, in Lateinamerika „el apartamento“ (in Mexiko und Peru „el departamento“).",
    },
  ],
  patterns: [
    {
      id: "u09-p1",
      frame: "Hay ___.",
      meaningDe: "So sagst und fragst du, was es in einer Wohnung gibt.",
      noteDe:
        "„Hay“ (es gibt) kennst du schon. „Cuántos/cuántas“ passt sich an: ¿Cuántos baños hay? ¿Cuántas habitaciones hay? Zimmer heißt „habitación“; in Lateinamerika sagt man oft „cuarto“, in Mexiko „recámara“.",
      dialogueExamples: ["¿Cuántas habitaciones hay?", "Hay tres habitaciones, un baño y una cocina grande"],
      drills: [
        unitItem("u09-p1-d1", "Sag, dass es zwei Bäder gibt.", "Hay dos baños."),
        unitItem("u09-p1-d2", "Frag, wie viele Bäder es gibt.", "¿Cuántos baños hay?", [], "„El baño“ ist männlich → cuántos."),
        unitItem("u09-p1-d3", "Sag, dass es in der Wohnung eine Waschmaschine gibt.", "En el piso hay una lavadora.", [
          "Hay una lavadora en el piso.",
          "Hay una lavadora.",
          "En el apartamento hay una lavadora.",
          "Hay una lavadora en el apartamento.",
        ], "In Lateinamerika sagt man „apartamento“ statt „piso“."),
        unitItem("u09-p1-d4", "Frag, wie viele Zimmer es gibt.", "¿Cuántas habitaciones hay?", ["¿Cuántos cuartos hay?"], "„La habitación“ ist weiblich → cuántas."),
        unitItem("u09-p1-d5", "Sag, dass es einen Balkon gibt.", "Hay un balcón.", ["Hay balcón.", "Tiene un balcón.", "Tiene balcón."]),
        unitItem("u09-p1-d6", "Sag, dass es keinen Aufzug gibt.", "No hay ascensor.", ["No hay elevador."], "Verneint ohne „un“. Aufzug: el ascensor (Spanien), el elevador (Lateinamerika)."),
        unitItem("u09-p1-d7", "Sag, dass es in der Wohnung eine Katze gibt.", "En el piso hay un gato.", [
          "Hay un gato en el piso.",
          "Hay un gato.",
          "En el apartamento hay un gato.",
          "Hay un gato en el apartamento.",
        ]),
        unitItem("u09-p1-d8", "Sag, dass es vier Zimmer und zwei Bäder gibt.", "Hay cuatro habitaciones y dos baños.", ["Hay cuatro cuartos y dos baños."]),
        unitItem("u09-p1-d9", "Frag, ob es in der Nähe einen Supermarkt gibt.", "¿Hay un supermercado cerca?", [
          "¿Hay algún supermercado cerca?",
          "¿Hay supermercado cerca?",
          "¿Hay un súper cerca?",
        ]),
      ],
    },
    {
      id: "u09-p2",
      frame: "Está al lado de ___.",
      meaningDe: "So beschreibst du, wo etwas in der Wohnung liegt.",
      noteDe:
        "Für die Lage nimmst du „estar“. Wichtige Ortsangaben: al lado de (neben), enfrente de (gegenüber), al final de (am Ende von), entre (zwischen). de + el → del: al lado del baño.",
      dialogueExamples: ["al lado del baño", "¿Y dónde está mi habitación?"],
      drills: [
        unitItem("u09-p2-d1", "Sag, dass die Küche neben dem Wohnzimmer ist.", "La cocina está al lado del salón.", [
          "La cocina está junto al salón.",
          "La cocina está al lado de la sala.",
          "La cocina está junto a la sala.",
        ], "Wohnzimmer: „el salón“ (Spanien), „la sala“ (Lateinamerika)."),
        unitItem("u09-p2-d2", "Sag, dass das Bad gegenüber von deinem Zimmer ist.", "El baño está enfrente de mi habitación.", [
          "El baño está frente a mi habitación.",
          "El baño está enfrente de mi cuarto.",
          "El baño está frente a mi cuarto.",
        ]),
        unitItem("u09-p2-d3", "Frag, wo die Küche ist.", "¿Dónde está la cocina?"),
        unitItem("u09-p2-d4", "Sag, dass dein Zimmer am Ende des Flurs ist.", "Mi habitación está al final del pasillo.", ["Mi cuarto está al final del pasillo."], "de + el → del: al final del pasillo."),
        unitItem("u09-p2-d5", "Sag, dass das Bad zwischen der Küche und deinem Zimmer ist.", "El baño está entre la cocina y mi habitación.", [
          "El baño está entre la cocina y mi cuarto.",
        ]),
        unitItem("u09-p2-d6", "Frag, wo das Bad ist.", "¿Dónde está el baño?"),
        unitItem("u09-p2-d7", "Sag, dass die Wohnung im dritten Stock ist.", "El piso está en la tercera planta.", [
          "Está en la tercera planta.",
          "El piso está en el tercer piso.",
          "Está en el tercer piso.",
          "El apartamento está en el tercer piso.",
        ], "Stock: la planta (Spanien), el piso (Lateinamerika). Ordnungszahlen: primero, segundo, tercero – vor einem männlichen Wort: el primer piso, el tercer piso."),
        unitItem("u09-p2-d8", "Sag, dass der Supermarkt neben der Bäckerei ist.", "El supermercado está al lado de la panadería.", [
          "El supermercado está junto a la panadería.",
          "El súper está al lado de la panadería.",
        ]),
      ],
    },
    {
      id: "u09-p3",
      frame: "¿Está incluido ___?",
      meaningDe: "So fragst du nach Miete und Nebenkosten.",
      noteDe:
        "„El alquiler“ = die Miete (Spanien); in Mexiko und Mittelamerika sagt man „la renta“, in Kolumbien „el arriendo“. „Incluido“ passt sich an: ¿Está incluido el wifi? – ¿Están incluidos los gastos? – ¿Está incluida la luz?",
      dialogueExamples: ["¿Cuánto es el alquiler?", "con gastos incluidos"],
      drills: [
        unitItem("u09-p3-d1", "Frag, ob das Internet inklusive ist.", "¿Está incluido internet?", [
          "¿Está incluido el internet?",
          "¿Internet está incluido?",
          "¿El internet está incluido?",
          "¿Está incluido el wifi?",
          "¿El wifi está incluido?",
        ]),
        unitItem("u09-p3-d2", "Frag, ob die Nebenkosten inklusive sind.", "¿Están incluidos los gastos?", [
          "¿Los gastos están incluidos?",
        ], "Mehrere → están incluidos."),
        unitItem("u09-p3-d3", "Frag, wie hoch die Miete ist.", "¿Cuánto es el alquiler?", [
          "¿Cuánto cuesta el alquiler?",
          "¿Cuánto es la renta?",
          "¿Cuánto cuesta la renta?",
          "¿Cuánto es el arriendo?",
        ]),
        unitItem("u09-p3-d4", "Frag, ob der Strom inklusive ist.", "¿Está incluida la luz?", [
          "¿La luz está incluida?",
          "¿Está incluida la electricidad?",
          "¿La electricidad está incluida?",
        ], "Im Alltag heißt Strom „la luz“ – weiblich → incluida."),
        unitItem("u09-p3-d5", "Sag, dass die Miete 450 Euro beträgt.", "El alquiler es de cuatrocientos cincuenta euros.", [
          "El alquiler son cuatrocientos cincuenta euros.",
          "Son cuatrocientos cincuenta euros.",
          "La renta es de cuatrocientos cincuenta euros.",
        ], "Hunderter: doscientos, trescientos, cuatrocientos, quinientos (!), seiscientos, setecientos, ochocientos, novecientos."),
        unitItem("u09-p3-d6", "Frag, ob das Wasser inklusive ist.", "¿Está incluida el agua?", ["¿El agua está incluida?"], "„El agua“ ist weiblich – „el“ steht nur wegen der Betonung auf dem ersten a. Darum: incluida."),
        unitItem("u09-p3-d7", "Frag, ob die Möbel inklusive sind.", "¿Están incluidos los muebles?", ["¿Los muebles están incluidos?"]),
        unitItem("u09-p3-d8", "Sag, dass die Nebenkosten nicht inklusive sind.", "Los gastos no están incluidos.", ["No están incluidos los gastos."]),
        unitItem("u09-p3-d9", "Frag, ob die Heizung inklusive ist.", "¿Está incluida la calefacción?", ["¿La calefacción está incluida?"]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du willst in San Juan del Sur (Nicaragua) für einen Monat ein Apartment mieten. Der Vermieter, Don Óscar, siezt dich.",
    turns: [
      {
        partnerEs: "Buenas. Este es el apartamento. ¿Qué le parece?",
        partnerDe: "Guten Tag. Das ist das Apartment. Wie finden Sie es?",
        learner: unitItem("u09-r1", "Sag, dass es dir sehr gefällt, und frag, wie viele Zimmer es gibt.", "Me gusta mucho. ¿Cuántas habitaciones hay?", [
          "Me gusta mucho, ¿cuántas habitaciones hay?",
          "Me gusta mucho. ¿Cuántos cuartos hay?",
          "Me gusta mucho, ¿cuántos cuartos hay?",
        ], "Don Óscar sagt „apartamento“ – in Spanien hieße es „piso“."),
      },
      {
        partnerEs: "Hay dos cuartos y una sala con vista al mar.",
        partnerDe: "Es gibt zwei Zimmer und ein Wohnzimmer mit Meerblick.",
        learner: unitItem("u09-r2", "Frag, ob es eine Klimaanlage gibt.", "¿Hay aire acondicionado?", [
          "¿Tiene aire acondicionado?",
          "¿Hay aire?",
        ], "In Nicaragua ist es heiß – „el aire acondicionado“, oft kurz „el aire“, ist wichtig."),
      },
      {
        partnerEs: "Sí, en los dos cuartos.",
        partnerDe: "Ja, in beiden Zimmern.",
        learner: unitItem("u09-r3", "Frag, was es im Monat kostet.", "¿Cuánto cuesta al mes?", [
          "¿Cuánto es al mes?",
          "¿Cuánto cuesta por mes?",
          "¿Cuánto es el alquiler al mes?",
          "¿Cuánto cuesta el alquiler al mes?",
          "¿Cuánto es la renta al mes?",
        ]),
      },
      {
        partnerEs: "Son seiscientos dólares al mes.",
        partnerDe: "Das sind sechshundert Dollar im Monat.",
        learner: unitItem("u09-r4", "Frag, ob der Strom inklusive ist.", "¿Está incluida la luz?", [
          "¿La luz está incluida?",
          "¿Está incluida la electricidad?",
          "¿La electricidad está incluida?",
        ], "„La luz“ = der Strom (wörtlich: das Licht). Weiblich → incluida."),
      },
      {
        partnerEs: "No, la luz se paga aparte.",
        partnerDe: "Nein, der Strom wird extra bezahlt.",
        learner: unitItem("u09-r5", "Sag, dass das in Ordnung ist und du es nimmst.", "Vale, me lo quedo.", [
          "Vale. Me lo quedo.",
          "Está bien, me lo quedo.",
          "Bueno, me lo quedo.",
          "Perfecto, me lo quedo.",
          "Vale, lo alquilo.",
          "Está bien, lo alquilo.",
        ], "„Me lo quedo“ = ich nehme es. Statt „vale“ (Spanien) hörst du in Nicaragua eher „está bien“ oder „dale“."),
      },
    ],
  },
  forms: {
    verb: "vivir",
    meaningDe: "wohnen, leben",
    tenseDe: "Präsens",
    forms: ["vivo", "vives", "vive", "vivimos", "vivís", "viven"],
    noteDe:
      "Regelmäßiges Verb auf -ir: wie die -er-Verben, nur nosotros -imos und vosotros -ís. Daneben alquilar (-ar) und compartir (-ir) – wichtig für jede WG.",
    paradigms: [
      { verb: "alquilar", meaningDe: "mieten, vermieten", forms: ["alquilo", "alquilas", "alquila", "alquilamos", "alquiláis", "alquilan"] },
      { verb: "compartir", meaningDe: "teilen", forms: ["comparto", "compartes", "comparte", "compartimos", "compartís", "comparten"] },
    ],
    drills: [
      formDrill("u09-f-d1", "vivir", "wir", "___ en un piso pequeño.", "Vivimos en un piso pequeño.", "vivimos", ["Vivimos en un apartamento pequeño.", "Nosotros vivimos en un piso pequeño."]),
      formDrill("u09-f-d2", "vivir", "ihr", "¿Dónde ___?", "¿Dónde vivís?", "vivís", ["¿Dónde viven?"], "In Lateinamerika sagt man „ustedes viven“ statt „vosotros vivís“ – beides zählt."),
      formDrill("u09-f-d3", "vivir", "sie (Mehrzahl)", "Mis amigos ___ en el centro.", "Mis amigos viven en el centro.", "viven"),
      formDrill("u09-f-d4", "vivir", "er/sie", "Mi hermano ___ solo.", "Mi hermano vive solo.", "vive"),
      formDrill("u09-f-d5", "compartir", "wir", "___ la cocina y el baño.", "Compartimos la cocina y el baño.", "compartimos", ["Nosotros compartimos la cocina y el baño."]),
      formDrill("u09-f-d6", "compartir", "ihr", "¿___ piso?", "¿Compartís piso?", "compartís", ["¿Vosotros compartís piso?", "¿Comparten piso?", "¿Comparten apartamento?", "¿Ustedes comparten apartamento?"], "In Lateinamerika: „ustedes comparten apartamento“ – beides zählt."),
      formDrill("u09-f-d7", "alquilar", "sie (Mehrzahl)", "Mis vecinos ___ una habitación.", "Mis vecinos alquilan una habitación.", "alquilan", ["Mis vecinos alquilan un cuarto."]),
      formDrill("u09-f-d8", "alquilar", "ich", "___ un piso en el centro.", "Alquilo un piso en el centro.", "alquilo", ["Yo alquilo un piso en el centro.", "Alquilo un apartamento en el centro."]),
      formDrill("u09-f-d9", "vivir", "du", "¿___ cerca de aquí?", "¿Vives cerca de aquí?", "vives", ["¿Tú vives cerca de aquí?"]),
      formDrill("u09-f-d10", "compartir", "sie (Mehrzahl)", "Ana y Luis ___ un piso de tres habitaciones.", "Ana y Luis comparten un piso de tres habitaciones.", "comparten", ["Ana y Luis comparten un apartamento de tres habitaciones."]),
      formDrill("u09-f-d11", "alquilar", "wir", "___ el piso por un año.", "Alquilamos el piso por un año.", "alquilamos", ["Nosotros alquilamos el piso por un año.", "Alquilamos el apartamento por un año."]),
      formDrill("u09-f-d12", "vivir", "ihr", "¿___ en el tercer piso?", "¿Vivís en el tercer piso?", "vivís", ["¿Vosotros vivís en el tercer piso?", "¿Vivís en la tercera planta?", "¿Viven en el tercer piso?", "¿Ustedes viven en el tercer piso?"], "In Lateinamerika: „ustedes viven“ – beides zählt."),
      formDrill("u09-f-d13", "limpiar", "wir", "Los sábados ___ la casa.", "Los sábados limpiamos la casa.", "limpiamos", ["Los sábados nosotros limpiamos la casa."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Beschreib deine Wohnung: Welche Zimmer gibt es, was liegt wo, und was ist in der Miete inbegriffen?",
    modelEs:
      "Mi piso es pequeño pero bonito. Hay dos habitaciones, un salón, una cocina y un baño. La cocina está al lado del salón. El agua está incluida en el alquiler, pero la luz no.",
    modelDe:
      "Meine Wohnung ist klein, aber schön. Es gibt zwei Schlafzimmer, ein Wohnzimmer, eine Küche und ein Bad. Die Küche liegt neben dem Wohnzimmer. Das Wasser ist in der Miete inbegriffen, der Strom nicht.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u09-r1", "u09-r2", "u09-r3", "u09-r4", "u09-r5", "u09-p2-d1", "u09-p3-d2"],
};
