import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit16: LearningUnit = {
  id: "u16",
  titleDe: "Auf dem Markt einkaufen",
  titleEs: "En el mercado",
  scenarioDe:
    "Auf dem Markt von Masaya (Nicaragua) kaufst du Obst. Die Händlerin, Doña Mercedes, siezt dich – und nennt dich trotzdem „mi amor“, wie dort üblich.",
  goalDe:
    "Nach dieser Einheit kannst du auf dem Markt nach Preisen fragen, Mengen bestellen, Waren vergleichen und dich entscheiden.",
  cefrLevel: "A2",
  partnerRoleDe: "Händlerin",
  dialogue: [
    { speaker: "partner", es: "¿Qué va a llevar, mi amor?", de: "Was nehmen Sie, mein Schatz?" },
    { speaker: "learner", es: "Hola. ¿A cuánto están los aguacates?", de: "Hallo. Was kosten die Avocados?" },
    { speaker: "partner", es: "A diez córdobas cada uno. Están bien maduros.", de: "Zehn Córdobas das Stück. Sie sind schön reif." },
    { speaker: "learner", es: "Pues deme tres, por favor. ¿Y los mangos?", de: "Dann geben Sie mir drei, bitte. Und die Mangos?" },
    { speaker: "partner", es: "Los mangos están a cincuenta la libra.", de: "Die Mangos kosten fünfzig das Pfund." },
    { speaker: "learner", es: "Son un poco caros. ¿No tiene unos más baratos?", de: "Die sind etwas teuer. Haben Sie keine billigeren?" },
    { speaker: "partner", es: "Estos son más pequeños, pero más dulces. Y más baratos: treinta.", de: "Diese sind kleiner, aber süßer. Und billiger: dreißig." },
    { speaker: "learner", es: "Vale, me llevo dos libras de esos.", de: "Okay, ich nehme zwei Pfund davon." },
    { speaker: "partner", es: "Aquí tiene. ¿Algo más?", de: "Bitte schön. Noch etwas?" },
    { speaker: "learner", es: "No, eso es todo. ¿Cuánto le debo?", de: "Nein, das ist alles. Was schulde ich Ihnen?" },
  ],
  vocabulary: [
    unitWordA2("u16-w01", "die Avocado", "el aguacate", ["la palta"], "In Chile, Argentinien und Peru: „la palta“."),
    unitWordA2("u16-w02", "die Mango", "el mango"),
    unitWordA2("u16-w03", "die Tomate", "el tomate"),
    unitWordA2("u16-w04", "die Erdbeere", "la fresa", ["la frutilla"], "In Argentinien und Chile: „la frutilla“."),
    unitWordA2("u16-w05", "die Banane", "el plátano", ["la banana", "el banano"], "In vielen Ländern Lateinamerikas: „la banana“ oder „el banano“."),
    unitWordA2("u16-w06", "das Ei", "el huevo"),
    unitWordA2("u16-w07", "der Kopfsalat", "la lechuga"),
    unitWordA2("u16-w08", "ein halbes Kilo", "medio kilo"),
    unitWordA2("u16-w09", "teuer", "caro"),
    unitWordA2("u16-w10", "billig", "barato"),
  ],
  comprehension: [
    {
      questionDe: "Wie viele Avocados kauft der Gast?",
      optionsDe: ["Drei", "Eine", "Zehn"],
      correctIndex: 0,
      explanationDe:
        "„Deme tres“ = Geben Sie mir drei. Avocado heißt in Spanien und Mittelamerika „aguacate“, in Peru, Chile und Argentinien „palta“.",
    },
    {
      questionDe: "Warum nimmt der Gast die kleineren Mangos?",
      optionsDe: ["Sie sind süßer und billiger", "Sie sind reifer", "Die großen sind ausverkauft"],
      correctIndex: 0,
      explanationDe:
        "„Más pequeños, pero más dulces. Y más baratos.“ In Nicaragua wiegt man oft in „libras“ (Pfund), in Spanien in Kilo.",
    },
  ],
  patterns: [
    {
      id: "u16-p1",
      frame: "¿A cuánto está(n) ___?",
      meaningDe: "So fragst du auf dem Markt nach dem Preis – der ändert sich ja täglich.",
      noteDe:
        "„¿A cuánto están los tomates?“ fragt nach dem Tagespreis; „¿Cuánto cuestan?“ geht auch. Antwort: Están a dos euros el kilo. Mengen: un kilo de, medio kilo de, un cuarto de kilo, una docena de (zwölf).",
      dialogueExamples: ["¿A cuánto están los aguacates?", "Los mangos están a cincuenta la libra"],
      drills: [
        item("u16-p1-d1", "Frag, was die Tomaten heute kosten.", "¿A cuánto están los tomates?", [
          "¿A cuánto están hoy los tomates?",
          "¿Cuánto cuestan los tomates?",
        ]),
        item("u16-p1-d2", "Frag, was die Erdbeeren kosten.", "¿A cuánto están las fresas?", [
          "¿Cuánto cuestan las fresas?",
          "¿A cuánto están las frutillas?",
        ], "„Fresas“ (Spanien, Mittelamerika), „frutillas“ (Chile, Argentinien)."),
        item("u16-p1-d3", "Bestell ein halbes Kilo Bananen.", "Medio kilo de plátanos, por favor.", [
          "¿Me pone medio kilo de plátanos?",
          "¿Me da medio kilo de plátanos?",
          "Medio kilo de bananos, por favor.",
          "¿Me da medio kilo de bananos?",
          "Medio kilo de bananas, por favor.",
        ], "Banane: „plátano“ (Spanien), „banano“ (Mittelamerika, Kolumbien), „banana“ (Südamerika), „guineo“ (Karibik). In Lateinamerika ist „plátano“ oft die Kochbanane."),
        item("u16-p1-d4", "Frag, was der Seehecht kostet.", "¿A cuánto está la merluza?", ["¿A cómo está la merluza?"], "La merluza (Seehecht) ist in Spanien einer der beliebtesten Fische. Ein Ding → está."),
        item("u16-p1-d5", "Frag, was die Garnelen kosten.", "¿A cuánto están las gambas?", [
          "¿A cuánto están los camarones?",
          "¿A cómo están las gambas?",
          "¿A cómo están los camarones?",
        ], "Garnelen: „gambas“ (Spanien), „camarones“ (Lateinamerika)."),
        item("u16-p1-d6", "Bestell zweihundert Gramm Schinken.", "Doscientos gramos de jamón, por favor.", [
          "Póngame doscientos gramos de jamón.",
          "¿Me pone doscientos gramos de jamón?",
          "Deme doscientos gramos de jamón.",
        ], "Doscientos, trescientos … passen sich an: doscientos gramos, doscientas personas."),
        item("u16-p1-d7", "Bestell ein Dutzend Eier.", "Una docena de huevos, por favor.", [
          "Póngame una docena de huevos.",
          "¿Me pone una docena de huevos?",
          "Deme una docena de huevos.",
        ]),
        item("u16-p1-d8", "Bestell ein ganzes Hähnchen.", "Un pollo entero, por favor.", [
          "Póngame un pollo entero.",
          "¿Me pone un pollo entero?",
          "Deme un pollo entero.",
        ], "El pollo = das Hähnchen (als Essen), la gallina = das Huhn."),
        item("u16-p1-d9", "Frag, was die Kartoffeln kosten.", "¿A cuánto están las patatas?", [
          "¿A cuánto están las papas?",
          "¿A cómo están las patatas?",
          "¿A cómo están las papas?",
        ], "Kartoffeln: „patatas“ (Spanien), „papas“ (Lateinamerika, Kanaren)."),
      ],
    },
    {
      id: "u16-p2",
      frame: "más ___ (que)",
      meaningDe: "So vergleichst du – billiger, kleiner, süßer.",
      noteDe:
        "Vergleichen: más + Adjektiv (+ que): más barato, más dulces que esos. Weniger: menos caro. Unregelmäßig: mejor (besser), peor (schlechter). Das Adjektiv passt sich an: los mangos más baratos, las fresas más baratas.",
      dialogueExamples: ["¿No tiene unos más baratos?", "más pequeños, pero más dulces"],
      drills: [
        item("u16-p2-d1", "Frag, ob sie billigere Tomaten hat.", "¿Tiene tomates más baratos?", [
          "¿No tiene tomates más baratos?",
          "¿Tiene unos tomates más baratos?",
        ]),
        item("u16-p2-d2", "Sag, dass diese Mangos süßer sind als die da.", "Estos mangos son más dulces que esos.", [
          "Estos mangos son más dulces que aquellos.",
          "Estos son más dulces que esos.",
        ]),
        item("u16-p2-d3", "Sag, dass die Avocados hier besser sind.", "Aquí los aguacates son mejores.", [
          "Los aguacates aquí son mejores.",
          "Los aguacates de aquí son mejores.",
          "Aquí las paltas son mejores.",
        ], "Besser heißt „mejor/mejores“ – „más bueno“ hört man zwar, ist aber seltener."),
        item("u16-p2-d4", "Sag, dass die Erdbeeren heute teurer sind als gestern.", "Hoy las fresas están más caras que ayer.", [
          "Las fresas están más caras que ayer.",
          "Hoy las fresas son más caras que ayer.",
        ], "Der Preis von heute → estar: hoy están más caras."),
        item("u16-p2-d5", "Frag, ob sie größere Eier hat.", "¿Tiene huevos más grandes?", ["¿Tienen huevos más grandes?"]),
        item("u16-p2-d6", "Sag, dass dieser Fisch frischer ist.", "Este pescado es más fresco.", ["Este pescado está más fresco."]),
        item("u16-p2-d7", "Sag, dass die Orangen aus Valencia besser sind.", "Las naranjas de Valencia son mejores."),
        item("u16-p2-d8", "Sag, dass der Markt billiger ist als der Supermarkt.", "El mercado es más barato que el supermercado.", [
          "El mercado es más barato que el súper.",
        ]),
        item("u16-p2-d9", "Sag, dass diese Melone kleiner ist als die da.", "Este melón es más pequeño que ese.", [
          "Este melón es más chico que ese.",
        ], "Klein: „pequeño“ überall, „chico“ oft in Lateinamerika."),
      ],
    },
    {
      id: "u16-p3",
      frame: "Me llevo ___. / Póngame ___.",
      meaningDe: "So entscheidest du dich und sagst, was du nimmst.",
      noteDe:
        "„Me llevo“ = ich nehme. Höfliche Aufforderung (usted): póngame (Spanien, wörtlich: stellen Sie mir hin), deme (geben Sie mir – überall). Unter Freunden oder wenn man dich duzt: ponme, dame. „Eso es todo“ = das ist alles.",
      dialogueExamples: ["Pues deme tres, por favor", "me llevo dos libras de esos", "eso es todo"],
      drills: [
        item("u16-p3-d1", "Sag, dass du ein Kilo Orangen nimmst.", "Me llevo un kilo de naranjas.", [
          "Póngame un kilo de naranjas.",
          "Deme un kilo de naranjas.",
          "Un kilo de naranjas, por favor.",
        ]),
        item("u16-p3-d2", "Bitte höflich (Sie) um sechs Eier.", "Póngame seis huevos, por favor.", [
          "Deme seis huevos, por favor.",
          "¿Me pone seis huevos?",
          "¿Me da seis huevos?",
          "Seis huevos, por favor.",
          "Póngame media docena de huevos, por favor.",
          "Deme media docena de huevos, por favor.",
          "Media docena de huevos, por favor.",
        ], "In Spanien „póngame“, in Lateinamerika „deme“ oder „regáleme“ (Kolumbien, Costa Rica). Sechs Eier = media docena."),
        item("u16-p3-d3", "Sag, dass das alles ist.", "Eso es todo.", ["Eso es todo, gracias.", "Nada más, eso es todo.", "Es todo."]),
        item("u16-p3-d4", "Sag, dass du drei Avocados nimmst.", "Me llevo tres aguacates.", [
          "Póngame tres aguacates.",
          "Deme tres aguacates.",
          "Me llevo tres paltas.",
        ], "Avocado: „aguacate“ (Spanien, Mexiko, Mittelamerika), „palta“ (Peru, Chile, Argentinien)."),
        item("u16-p3-d5", "Bitte höflich (Sie) um ein Viertelkilo Käse.", "Póngame un cuarto de queso, por favor.", [
          "Póngame un cuarto de kilo de queso.",
          "Un cuarto de queso, por favor.",
          "Deme un cuarto de queso.",
          "Deme un cuarto de kilo de queso.",
        ], "Un cuarto (de kilo) = 250 Gramm, medio kilo = 500 Gramm."),
        item("u16-p3-d6", "Sag, dass du anderthalb Kilo Tomaten nimmst.", "Me llevo un kilo y medio de tomates.", [
          "Póngame un kilo y medio de tomates.",
          "Deme un kilo y medio de tomates.",
          "Un kilo y medio de tomates, por favor.",
        ]),
        item("u16-p3-d7", "Bitte höflich (Sie) um vier Hähnchenschenkel.", "Póngame cuatro muslos de pollo.", [
          "Póngame cuatro muslos de pollo, por favor.",
          "Deme cuatro muslos de pollo.",
          "Me llevo cuatro muslos de pollo.",
        ], "El muslo = der Schenkel."),
        item("u16-p3-d8", "Sag, dass du die großen (Melonen) nimmst.", "Me llevo los grandes.", ["Me llevo los más grandes."], "El melón ist männlich → los grandes."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist auf dem Mercado Central in Valencia. Der Obsthändler duzt dich – auf spanischen Märkten ganz normal.",
    turns: [
      {
        partnerEs: "¡Buenos días! ¿Qué te pongo?",
        partnerDe: "Guten Morgen! Was darf's sein?",
        learner: item("u16-r1", "Frag, was die Orangen kosten.", "¿A cuánto están las naranjas?", [
          "Buenos días. ¿A cuánto están las naranjas?",
          "¿Cuánto cuestan las naranjas?",
        ]),
      },
      {
        partnerEs: "A un euro con cincuenta el kilo. Son de aquí, de Valencia.",
        partnerDe: "Ein Euro fünfzig das Kilo. Die sind von hier, aus Valencia.",
        learner: item("u16-r2", "Sag, dass du zwei Kilo nimmst.", "Me llevo dos kilos.", [
          "Pues me llevo dos kilos.",
          "Ponme dos kilos.",
          "Póngame dos kilos.",
          "Dos kilos, por favor.",
          "Deme dos kilos.",
        ], "Er duzt dich – du kannst „ponme“ sagen oder höflich „póngame“."),
      },
      {
        partnerEs: "Muy bien. ¿Algo más?",
        partnerDe: "Sehr gut. Noch etwas?",
        learner: item("u16-r3", "Frag ihn (du), ob er reifere Avocados hat.", "¿Tienes aguacates más maduros?", [
          "¿Tienes unos aguacates más maduros?",
          "¿No tienes aguacates más maduros?",
          "¿Tiene aguacates más maduros?",
        ], "„Maduro“ = reif."),
      },
      {
        partnerEs: "Sí, mira, estos están perfectos para hoy.",
        partnerDe: "Ja, schau, die sind perfekt für heute.",
        learner: item("u16-r4", "Sag, dass du zwei nimmst und das alles ist.", "Me llevo dos. Eso es todo.", [
          "Me llevo dos, eso es todo.",
          "Pues me llevo dos. Eso es todo.",
          "Ponme dos. Eso es todo.",
          "Dos, por favor. Eso es todo.",
        ]),
      },
    ],
  },
  forms: {
    verb: "poner",
    meaningDe: "stellen, legen; geben (beim Einkaufen)",
    tenseDe: "Präsens",
    forms: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
    noteDe:
      "Nur „pongo“ ist unregelmäßig. Auf dem Markt: „¿Qué le pongo?“ = Was darf es sein? – „Póngame …“ = Geben Sie mir … Genauso unregelmäßig: traer (bringen) → traigo. Pesar (wiegen) ist regelmäßig.",
    paradigms: [
      { verb: "traer", meaningDe: "bringen", forms: ["traigo", "traes", "trae", "traemos", "traéis", "traen"] },
      { verb: "pesar", meaningDe: "wiegen", forms: ["peso", "pesas", "pesa", "pesamos", "pesáis", "pesan"] },
    ],
    drills: [
      formDrillA2("u16-f-d1", "poner", "ich", "¿Le ___ algo más?", "¿Le pongo algo más?", "pongo"),
      formDrillA2("u16-f-d2", "poner", "wir", "___ la mesa.", "Ponemos la mesa.", "ponemos", ["Nosotros ponemos la mesa."]),
      formDrillA2("u16-f-d3", "poner", "ihr", "¿Dónde ___ la fruta?", "¿Dónde ponéis la fruta?", "ponéis", ["¿Dónde ponen la fruta?"], "In Lateinamerika sagt man „ustedes ponen“ statt „vosotros ponéis“ – beides zählt."),
      formDrillA2("u16-f-d4", "poner", "sie (Mehrzahl)", "Ellos ___ los tomates aquí.", "Ellos ponen los tomates aquí.", "ponen"),
      formDrillA2("u16-f-d5", "traer", "ich", "Te ___ unas naranjas.", "Te traigo unas naranjas.", "traigo", ["Yo te traigo unas naranjas."]),
      formDrillA2("u16-f-d6", "traer", "wir", "___ el vino.", "Traemos el vino.", "traemos", ["Nosotros traemos el vino."]),
      formDrillA2("u16-f-d7", "pesar", "er/sie", "La sandía ___ cinco kilos.", "La sandía pesa cinco kilos.", "pesa"),
      formDrillA2("u16-f-d8", "traer", "ihr", "¿___ algo para la cena?", "¿Traéis algo para la cena?", "traéis", ["¿Vosotros traéis algo para la cena?", "¿Traen algo para la cena?", "¿Ustedes traen algo para la cena?"], "In Lateinamerika: „ustedes traen“ – beides zählt."),
      formDrillA2("u16-f-d9", "pesar", "sie (Mehrzahl)", "Estas patatas ___ dos kilos.", "Estas patatas pesan dos kilos.", "pesan", ["Estas papas pesan dos kilos."]),
      formDrillA2("u16-f-d10", "poner", "du", "¿Dónde ___ las bolsas?", "¿Dónde pones las bolsas?", "pones", ["¿Tú dónde pones las bolsas?"]),
      formDrillA2("u16-f-d11", "traer", "sie (Mehrzahl)", "Los pescadores ___ el pescado por la mañana.", "Los pescadores traen el pescado por la mañana.", "traen"),
      formDrillA2("u16-f-d12", "poner", "er/sie", "La frutera ___ las fresas en una bolsa.", "La frutera pone las fresas en una bolsa.", "pone"),
      formDrillA2("u16-f-d13", "pesar", "ich", "___ setenta kilos.", "Peso setenta kilos.", "peso", ["Yo peso setenta kilos."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Du kaufst auf dem Markt für ein Abendessen ein. Frag nach Preisen, vergleiche zwei Sachen und kauf ein.",
    modelEs:
      "Buenos días. ¿A cuánto están los tomates? Estas fresas son más dulces que las otras, ¿verdad? Póngame un kilo de tomates y medio kilo de fresas. Y me llevo también esta lechuga.",
    modelDe:
      "Guten Morgen. Was kosten die Tomaten? Diese Erdbeeren sind süßer als die anderen, oder? Geben Sie mir ein Kilo Tomaten und ein halbes Kilo Erdbeeren. Und ich nehme auch diesen Salat.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u16-r1", "u16-r2", "u16-r3", "u16-r4", "u16-p1-d3", "u16-p2-d1", "u16-p3-d2"],
};
