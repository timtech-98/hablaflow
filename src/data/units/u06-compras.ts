import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

export const unit06: LearningUnit = {
  id: "u06",
  titleDe: "Einkaufen",
  scenarioDe:
    "In einem Kleidungsgeschäft in Bilbao: Eine Kundin sucht ein T-Shirt. Die Verkäuferin duzt sie.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, was du suchst, nach Preisen fragen, etwas anprobieren und es kaufen – mit „lo/la“ statt dem Namen der Sache.",
  cefrLevel: "A1",
  partnerRoleDe: "Verkäuferin",
  dialogue: [
    { speaker: "partner", es: "Hola, ¿te puedo ayudar?", de: "Hallo, kann ich dir helfen?" },
    { speaker: "learner", es: "Sí, busco una camiseta.", de: "Ja, ich suche ein T-Shirt." },
    { speaker: "partner", es: "¿De qué color?", de: "In welcher Farbe?" },
    { speaker: "learner", es: "Azul o negra. ¿Cuánto cuesta esta?", de: "Blau oder schwarz. Was kostet dieses hier?" },
    { speaker: "partner", es: "Quince euros. ¿Qué talla tienes?", de: "Fünfzehn Euro. Welche Größe hast du?" },
    { speaker: "learner", es: "La M. ¿Me la puedo probar?", de: "M. Kann ich es anprobieren?" },
    { speaker: "partner", es: "Claro, los probadores están al fondo.", de: "Klar, die Umkleiden sind hinten." },
    { speaker: "learner", es: "Me queda bien. Me la llevo.", de: "Es passt mir gut. Ich nehme es." },
    { speaker: "partner", es: "Perfecto. ¿Algo más?", de: "Perfekt. Noch etwas?" },
    { speaker: "learner", es: "Sí, ¿cuánto cuestan estos calcetines?", de: "Ja, was kosten diese Socken?" },
    { speaker: "partner", es: "Tres euros el par.", de: "Drei Euro das Paar." },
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
        "Das Verb richtet sich nach dem Ding: ein Ding → cuesta, mehrere → cuestan. „Este/esta“ = dieser/diese hier, in der Mehrzahl „estos/estas“.",
      dialogueExamples: ["¿Cuánto cuesta esta?", "¿cuánto cuestan estos calcetines?"],
      drills: [
        unitItem("u06-p1-d1", "Frag, was diese Jacke kostet.", "¿Cuánto cuesta esta chaqueta?", ["¿Cuánto cuesta esa chaqueta?"], "„La chaqueta“ ist weiblich → esta."),
        unitItem("u06-p1-d2", "Frag, was diese Schuhe kosten.", "¿Cuánto cuestan estos zapatos?", ["¿Cuánto cuestan esos zapatos?"], "Mehrere Schuhe → cuestan, estos."),
        unitItem("u06-p1-d3", "Frag, was dieser Pullover kostet.", "¿Cuánto cuesta este jersey?", ["¿Cuánto cuesta ese jersey?"], "„Jersey“ sagt man in Spanien für Pullover."),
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
    introDe: "Du bist in einem Schuhgeschäft in Barcelona. Die Verkäuferin duzt dich.",
    turns: [
      {
        partnerEs: "Hola, ¿qué buscas?",
        partnerDe: "Hallo, was suchst du?",
        learner: unitItem("u06-r1", "Sag, dass du Turnschuhe suchst.", "Busco unas zapatillas.", [
          "Busco zapatillas.",
          "Hola, busco unas zapatillas.",
          "Estoy buscando unas zapatillas.",
          "Busco unas zapatillas de deporte.",
        ], "„Zapatillas“ = Turnschuhe (in Spanien)."),
      },
      {
        partnerEs: "Mira, estas son muy cómodas.",
        partnerDe: "Schau mal, diese hier sind sehr bequem.",
        learner: unitItem("u06-r2", "Frag, was die Turnschuhe kosten.", "¿Cuánto cuestan?", [
          "¿Cuánto cuestan estas?",
          "¿Y cuánto cuestan?",
          "¿Cuánto cuestan las zapatillas?",
          "¿Cuánto cuestan estas zapatillas?",
        ], "Mehrere Schuhe → cuestan."),
      },
      {
        partnerEs: "Sesenta euros.",
        partnerDe: "Sechzig Euro.",
        learner: unitItem("u06-r3", "Frag, ob du die Turnschuhe anprobieren kannst.", "¿Me las puedo probar?", [
          "¿Puedo probármelas?",
          "¿Me las puedo probar, por favor?",
          "¿Puedo probarlas?",
          "¿Me puedo probar las zapatillas?",
          "¿Puedo probarme las zapatillas?",
        ], "Zapatillas ist weiblich und Mehrzahl → las."),
      },
      {
        partnerEs: "Claro. ¿Qué tal te quedan?",
        partnerDe: "Klar. Wie passen sie dir?",
        learner: unitItem("u06-r4", "Sag, dass die Turnschuhe gut passen und du sie nimmst.", "Me quedan bien. Me las llevo.", [
          "Me quedan bien, me las llevo.",
          "Me quedan muy bien. Me las llevo.",
        ], "Mehrere Dinge → quedan, las."),
      },
    ],
  },
  reviewItemIds: ["u06-r1", "u06-r2", "u06-r3", "u06-r4", "u06-p1-d2", "u06-p3-d2"],
};
