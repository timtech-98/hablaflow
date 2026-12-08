import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit06: LearningUnit = {
  id: "u06",
  titleDe: "Einkaufen",
  titleEs: "De compras",
  scenarioDe:
    "In einem Kleidungsgeschäft in San Juan (Puerto Rico), wo man mit US-Dollar zahlt: Eine Kundin sucht ein T-Shirt. Die Verkäuferin duzt sie.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, was du suchst, nach Preisen fragen, etwas anprobieren und es kaufen – mit „lo/la“ statt dem Namen der Sache.",
  cefrLevel: "A1",
  partnerRoleDe: "Verkäuferin",
  dialogue: [
    { speaker: "partner", es: "Hola, ¿te puedo ayudar?", de: "Hallo, kann ich dir helfen?" },
    { speaker: "learner", es: "Sí, busco una camiseta.", de: "Ja, ich suche ein T-Shirt." },
    { speaker: "partner", es: "¿De qué color?", de: "In welcher Farbe?" },
    { speaker: "learner", es: "Azul o negra. ¿Cuánto cuesta esta?", de: "Blau oder schwarz. Was kostet dieses hier?" },
    { speaker: "partner", es: "Quince dólares. ¿Qué talla tienes?", de: "Fünfzehn Dollar. Welche Größe hast du?" },
    { speaker: "learner", es: "La M. ¿Me la puedo probar?", de: "M. Kann ich es anprobieren?" },
    { speaker: "partner", es: "Claro, los probadores están al fondo.", de: "Klar, die Umkleiden sind hinten." },
    { speaker: "learner", es: "Me queda bien. Me la llevo.", de: "Es passt mir gut. Ich nehme es." },
    { speaker: "partner", es: "Perfecto. ¿Algo más?", de: "Perfekt. Noch etwas?" },
    { speaker: "learner", es: "Sí, ¿cuánto cuestan estos calcetines?", de: "Ja, was kosten diese Socken?" },
    { speaker: "partner", es: "Tres dólares el par.", de: "Drei Dollar das Paar." },
  ],
  vocabulary: [
    unitWord("u06-w01", "das T-Shirt", "la camiseta", ["la playera", "la remera"], "In Mexiko „la playera“, in Argentinien „la remera“."),
    unitWord("u06-w02", "die Größe (Kleidung)", "la talla"),
    unitWord("u06-w03", "die Socken", "los calcetines", ["las medias"], "In vielen Ländern Lateinamerikas: „las medias“."),
    unitWord("u06-w04", "die Jacke", "la chaqueta"),
    unitWord("u06-w05", "die Schuhe", "los zapatos"),
    unitWord("u06-w06", "der Pullover", "el jersey", ["el suéter"], "In Lateinamerika sagt man „el suéter“."),
    unitWord("u06-w07", "die Hose", "los pantalones", ["el pantalón"], "Meist in der Mehrzahl: los pantalones."),
    unitWord("u06-w08", "das Geschenk", "el regalo"),
    unitWord("u06-w09", "die Umkleidekabine", "el probador"),
    unitWord("u06-w10", "blau", "azul"),
  ],
  comprehension: [
    {
      questionDe: "Welche Farbe soll das T-Shirt haben?",
      optionsDe: ["Blau oder schwarz", "Rot oder weiß", "Grün"],
      correctIndex: 0,
      explanationDe: "„Azul o negra“ = blau oder schwarz.",
    },
    {
      questionDe: "Was macht die Kundin am Ende mit dem T-Shirt?",
      optionsDe: ["Sie kauft es", "Sie lässt es zurücklegen", "Sie tauscht es um"],
      correctIndex: 0,
      explanationDe: "„Me la llevo“ = Ich nehme es (wörtlich: ich nehme es mir mit). „La“ steht für „la camiseta“.",
    },
  ],
  patterns: [
    {
      id: "u06-p1",
      frame: "¿Cuánto cuesta ___? / ¿Cuánto cuestan ___?",
      meaningDe: "So fragst du nach dem Preis – für ein Ding oder mehrere.",
      noteDe:
        "Das Verb richtet sich nach dem Ding: ein Ding → cuesta, mehrere → cuestan. „Este/esta“ = dieser/diese hier, in der Mehrzahl „estos/estas“. Socken heißen in Spanien „calcetines“, in der Karibik und vielen Ländern Lateinamerikas „medias“ (Vorsicht: in Spanien sind „medias“ Strumpfhosen).",
      dialogueExamples: ["¿Cuánto cuesta esta?", "¿cuánto cuestan estos calcetines?"],
      drills: [
        unitItem("u06-p1-d1", "Frag, was diese Jacke kostet.", "¿Cuánto cuesta esta chaqueta?", ["¿Cuánto cuesta esa chaqueta?"], "„La chaqueta“ ist weiblich → esta. Je nach Land hörst du auch „chamarra“ (Mexiko) oder „casaca“ (Peru)."),
        unitItem("u06-p1-d2", "Frag, was diese Schuhe kosten.", "¿Cuánto cuestan estos zapatos?", ["¿Cuánto cuestan esos zapatos?"], "Mehrere Schuhe → cuestan, estos."),
        unitItem("u06-p1-d3", "Frag, was dieser Pullover kostet.", "¿Cuánto cuesta este jersey?", [
          "¿Cuánto cuesta ese jersey?",
          "¿Cuánto cuesta este suéter?",
          "¿Cuánto cuesta ese suéter?",
        ], "„Jersey“ sagt man in Spanien, in Lateinamerika „suéter“ – beides ist richtig."),
      ],
    },
    {
      id: "u06-p2",
      frame: "Busco ___.",
      meaningDe: "So sagst du, was oder wen du suchst.",
      noteDe:
        "„Buscar“ (suchen) ist regelmäßig: busco = ich suche. Sucht man eine bestimmte Person, steht ein „a“ davor: Busco a mi amiga.",
      dialogueExamples: ["busco una camiseta"],
      drills: [
        unitItem("u06-p2-d1", "Sag, dass du ein Geschenk suchst.", "Busco un regalo.", ["Estoy buscando un regalo."]),
        unitItem("u06-p2-d2", "Sag, dass du eine Hose suchst.", "Busco unos pantalones.", [
          "Busco un pantalón.",
          "Busco pantalones.",
          "Estoy buscando unos pantalones.",
          "Estoy buscando un pantalón.",
        ], "Hose heißt meist „los pantalones“ (Mehrzahl), „el pantalón“ geht auch."),
        unitItem("u06-p2-d3", "Sag, dass du deine Freundin suchst (eine Freundin, nicht Partnerin).", "Busco a mi amiga.", [
          "Estoy buscando a mi amiga.",
        ], "Bei bestimmten Personen steht „a“ vor dem Objekt: busco a…"),
      ],
    },
    {
      id: "u06-p3",
      frame: "Me lo llevo. / Me la llevo.",
      meaningDe: "So sagst du, dass du etwas nimmst – ohne das Ding noch einmal zu nennen.",
      noteDe:
        "„Lo“ ersetzt ein männliches Ding, „la“ ein weibliches, „los/las“ mehrere: la camiseta → me la llevo. Die kleinen Wörter stehen vor dem Verb. Achtung: „la“ ist hier das Ding, nicht die Person, die handelt.",
      dialogueExamples: ["¿Me la puedo probar?", "Me la llevo"],
      drills: [
        unitItem("u06-p3-d1", "Du hältst einen Pullover (el jersey) in der Hand. Sag, dass du ihn nimmst.", "Me lo llevo.", ["Lo compro."], "El jersey ist männlich → lo."),
        unitItem("u06-p3-d2", "Du hältst eine Tasche (la bolsa) in der Hand. Sag, dass du sie nimmst.", "Me la llevo.", ["La compro."], "La bolsa ist weiblich → la."),
        unitItem("u06-p3-d3", "Frag, ob du die Jacke (la chaqueta) anprobieren kannst – ohne „chaqueta“ zu wiederholen.", "¿Me la puedo probar?", [
          "¿Puedo probármela?",
          "¿Puedo probarla?",
          "¿Me puedo probar la chaqueta?",
          "¿Puedo probarme la chaqueta?",
        ], "Das Pronomen kann vor „puedo“ stehen oder an den Infinitiv angehängt werden: probármela."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist in einem Schuhgeschäft in San José (Costa Rica). Die Verkäuferin siezt dich – in Costa Rica ist „usted“ sehr verbreitet.",
    turns: [
      {
        partnerEs: "Hola, ¿qué anda buscando?",
        partnerDe: "Hallo, was suchen Sie?",
        learner: unitItem("u06-r1", "Sag, dass du Schuhe suchst.", "Busco unos zapatos.", [
          "Busco zapatos.",
          "Hola, busco unos zapatos.",
          "Estoy buscando unos zapatos.",
          "Busco unos tenis.",
          "Busco tenis.",
          "Hola, busco unos tenis.",
          "Estoy buscando unos tenis.",
          "Busco unas zapatillas.",
          "Busco zapatillas.",
          "Hola, busco unas zapatillas.",
          "Estoy buscando unas zapatillas.",
          "Busco unas zapatillas de deporte.",
        ], "„Zapatos“ versteht man überall. Turnschuhe heißen in Spanien „zapatillas“, in Mittelamerika und Mexiko „tenis“ – auch das zählt hier."),
      },
      {
        partnerEs: "Mire, estos son muy cómodos.",
        partnerDe: "Schauen Sie, diese hier sind sehr bequem.",
        learner: unitItem("u06-r2", "Frag, was die Schuhe kosten.", "¿Cuánto cuestan?", [
          "¿Cuánto cuestan estos?",
          "¿Y cuánto cuestan?",
          "¿Cuánto cuestan los zapatos?",
          "¿Cuánto cuestan los tenis?",
          "¿Cuánto cuestan estos tenis?",
          "¿Cuánto cuestan las zapatillas?",
          "¿Cuánto cuestan estas zapatillas?",
          "¿Cuánto cuestan estas?",
        ], "Mehrere Schuhe → cuestan."),
      },
      {
        partnerEs: "Treinta mil colones.",
        partnerDe: "Dreißigtausend Colones (rund 55 Euro).",
        learner: unitItem("u06-r3", "Frag, ob du die Schuhe (los zapatos) anprobieren kannst.", "¿Me los puedo probar?", [
          "¿Puedo probármelos?",
          "¿Me los puedo probar, por favor?",
          "¿Puedo probarlos?",
          "¿Me puedo probar los zapatos?",
          "¿Puedo probarme los zapatos?",
          "¿Me puedo probar los tenis?",
          "¿Puedo probarme los tenis?",
        ], "Los zapatos ist männlich und Mehrzahl → los. Der Colón ist die Währung Costa Ricas."),
      },
      {
        partnerEs: "Claro. ¿Qué tal le quedan?",
        partnerDe: "Natürlich. Wie passen sie Ihnen?",
        learner: unitItem("u06-r4", "Sag, dass die Schuhe gut passen und du sie nimmst.", "Me quedan bien. Me los llevo.", [
          "Me quedan bien, me los llevo.",
          "Me quedan muy bien. Me los llevo.",
          "Me quedan bien. Los compro.",
        ], "Mehrere Dinge, männlich → quedan, los. In Costa Rica hörst du dazu oft „¡Pura vida!“ – Klasse, alles gut."),
      },
    ],
  },
  forms: {
    verb: "buscar",
    meaningDe: "suchen",
    tenseDe: "Präsens",
    forms: ["busco", "buscas", "busca", "buscamos", "buscáis", "buscan"],
    noteDe:
      "Regelmäßig auf -ar. Bei Dingen ohne „a“: busco una chaqueta – bei Personen mit „a“: busco a mi amiga.",
    drills: [
      formDrill("u06-f-d1", "buscar", "wir", "___ un regalo.", "Buscamos un regalo.", "buscamos", ["Nosotros buscamos un regalo."]),
      formDrill("u06-f-d2", "buscar", "ihr", "¿Qué ___?", "¿Qué buscáis?", "buscáis", ["¿Qué buscan?"], "In Lateinamerika sagt man „ustedes buscan“ statt „vosotros buscáis“ – beides zählt."),
      formDrill("u06-f-d3", "buscar", "sie (Mehrzahl)", "Mis padres ___ zapatos.", "Mis padres buscan zapatos.", "buscan"),
      formDrill("u06-f-d4", "buscar", "er/sie", "Mi amiga ___ una chaqueta.", "Mi amiga busca una chaqueta.", "busca"),
    ],
  },
  freeSpeaking: {
    promptDe: "Du suchst in einem Laden etwas zum Anziehen. Sag, was du suchst, frag nach den Preisen und entscheide dich.",
    modelEs:
      "Hola, busco una chaqueta negra, de la talla M. ¿Cuánto cuesta esta? ¿Y cuánto cuestan los pantalones azules? Vale, la chaqueta me gusta mucho. Me la llevo.",
    modelDe:
      "Hallo, ich suche eine schwarze Jacke in Größe M. Wie viel kostet diese hier? Und wie viel kosten die blauen Hosen? Gut, die Jacke gefällt mir sehr. Ich nehme sie.",
  },
  reviewItemIds: ["u06-r1", "u06-r2", "u06-r3", "u06-r4", "u06-p1-d2", "u06-p3-d2"],
};
