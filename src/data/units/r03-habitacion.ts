import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/** Repaso 3 (REP-001): u05 Hotel · u06 Compras · u09 Piso. */
export const repaso03: LearningUnit = {
  id: "r03",
  kind: "repaso",
  recycles: ["u05", "u06", "u09"],
  titleDe: "Wiederholung: Ein Zimmer in Barcelona",
  titleEs: "Repaso · Una habitación",
  scenarioDe:
    "Du ziehst für einen Monat nach Barcelona. Núria zeigt dir ein Zimmer in ihrer Wohnung.",
  goalDe:
    "Nach dieser Wiederholung kannst du fragen, was etwas kostet, was inbegriffen ist und ob du etwas darfst – beim Wohnen und beim Einkaufen.",
  cefrLevel: "A1",
  partnerRoleDe: "Vermieterin",
  dialogue: [
    { speaker: "partner", es: "Hola, pasa. Esta es la habitación.", de: "Hallo, komm rein. Das ist das Zimmer." },
    { speaker: "learner", es: "¡Qué bonita! Tiene mucha luz. ¿Cuánto cuesta al mes?", de: "Wie schön! Es ist sehr hell. Was kostet es im Monat?" },
    { speaker: "partner", es: "Quinientos euros. Hay un baño para ti, y la cocina es para todos.", de: "Fünfhundert Euro. Es gibt ein Bad für dich, und die Küche ist für alle." },
    { speaker: "learner", es: "¿Está incluido internet?", de: "Ist Internet inbegriffen?" },
    { speaker: "partner", es: "Sí, internet y el agua están incluidos. La luz no.", de: "Ja, Internet und Wasser sind inbegriffen. Der Strom nicht." },
    { speaker: "learner", es: "Vale. ¿Puedo ver la cocina?", de: "Okay. Kann ich die Küche sehen?" },
    { speaker: "partner", es: "Claro. Está al lado del salón.", de: "Klar. Sie ist neben dem Wohnzimmer." },
    { speaker: "learner", es: "¿Y puedo usar la lavadora?", de: "Und darf ich die Waschmaschine benutzen?" },
    { speaker: "partner", es: "Sí, claro. ¿Cuándo quieres entrar?", de: "Ja, natürlich. Wann willst du einziehen?" },
    { speaker: "learner", es: "Mañana por la tarde, si es posible.", de: "Morgen Nachmittag, wenn es geht." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Was kostet das Zimmer im Monat?",
      optionsDe: ["500 Euro", "400 Euro", "600 Euro"],
      correctIndex: 0,
      explanationDe: "„Quinientos euros“ = 500 Euro.",
    },
    {
      questionDe: "Was ist nicht in der Miete inbegriffen?",
      optionsDe: ["Der Strom", "Das Internet", "Das Wasser"],
      correctIndex: 0,
      explanationDe: "„La luz no“ – in Spanien sagt man für Strom oft einfach „la luz“.",
    },
  ],
  patterns: [
    {
      id: "r03-p1",
      sourceUnitId: "u05",
      frame: "¿Puedo ___?",
      meaningDe: "Höflich fragen, ob du etwas darfst.",
      noteDe: "„¿Puedo …?“ + Infinitiv. Für mehrere: ¿Podemos …?",
      dialogueExamples: ["¿Puedo ver la cocina?", "¿Y puedo usar la lavadora?"],
      drills: [
        unitItem("r03-p1-d1", "Frag, ob du das Fenster aufmachen darfst.", "¿Puedo abrir la ventana?"),
        unitItem("r03-p1-d2", "Frag, ob du die Waschmaschine benutzen darfst.", "¿Puedo usar la lavadora?", [
          "¿Puedo usar la lavadora, por favor?",
        ]),
        unitItem("r03-p1-d3", "Frag, ob du das Zimmer sehen kannst.", "¿Puedo ver la habitación?", [
          "¿Puedo ver el cuarto?",
        ]),
      ],
    },
    {
      id: "r03-p2",
      sourceUnitId: "u06",
      frame: "¿Cuánto cuesta ___? / ¿Cuánto cuestan ___?",
      meaningDe: "Nach dem Preis fragen.",
      noteDe: "„Cuesta“ bei einer Sache, „cuestan“ bei mehreren. Für die Miete: ¿Cuánto cuesta al mes?",
      dialogueExamples: ["¿Cuánto cuesta al mes?"],
      drills: [
        unitItem("r03-p2-d1", "Frag, was die Lampe kostet.", "¿Cuánto cuesta la lámpara?"),
        unitItem("r03-p2-d2", "Frag, was die Handtücher kosten.", "¿Cuánto cuestan las toallas?"),
        unitItem("r03-p2-d3", "Frag, was das Zimmer im Monat kostet.", "¿Cuánto cuesta la habitación al mes?", [
          "¿Cuánto cuesta al mes la habitación?",
          "¿Cuánto cuesta el cuarto al mes?",
        ]),
      ],
    },
    {
      id: "r03-p3",
      sourceUnitId: "u09",
      frame: "¿Está incluido ___?",
      meaningDe: "Fragen, was im Preis inbegriffen ist.",
      noteDe: "„Incluido“ passt sich an: ¿Está incluida la luz? ¿Están incluidos los gastos?",
      dialogueExamples: ["¿Está incluido internet?"],
      drills: [
        unitItem("r03-p3-d1", "Frag, ob der Strom inbegriffen ist (in Spanien: la luz).", "¿Está incluida la luz?", [
          "¿La luz está incluida?",
        ]),
        unitItem("r03-p3-d2", "Frag, ob die Nebenkosten inbegriffen sind.", "¿Están incluidos los gastos?", [
          "¿Los gastos están incluidos?",
        ]),
        unitItem("r03-p3-d3", "Sag, dass das Internet inbegriffen ist.", "Internet está incluido.", [
          "El internet está incluido.",
          "Está incluido internet.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Am nächsten Tag kaufst du in einem Laden in Barcelona Sachen für dein neues Zimmer.",
    turns: [
      {
        partnerEs: "Hola, buenas. ¿Te puedo ayudar?",
        partnerDe: "Hallo. Kann ich dir helfen?",
        learner: unitItem("r03-r1", "Sag, dass du eine Lampe für dein Zimmer suchst.", "Busco una lámpara para mi habitación.", [
          "Sí, busco una lámpara para mi habitación.",
          "Busco una lámpara para mi cuarto.",
          "Sí, busco una lámpara para mi cuarto.",
        ]),
      },
      {
        partnerEs: "Tenemos esta, es muy bonita.",
        partnerDe: "Wir haben diese hier, sie ist sehr schön.",
        learner: unitItem("r03-r2", "Frag, was diese Lampe kostet.", "¿Cuánto cuesta esta lámpara?", [
          "¿Y cuánto cuesta esta lámpara?",
        ]),
      },
      {
        partnerEs: "Veinticinco euros.",
        partnerDe: "Fünfundzwanzig Euro.",
        learner: unitItem("r03-r3", "Sag, dass du sie nimmst, und frag, ob du mit Karte zahlen kannst.", "Me la llevo. ¿Puedo pagar con tarjeta?", [
          "Me la llevo, ¿puedo pagar con tarjeta?",
          "Vale, me la llevo. ¿Puedo pagar con tarjeta?",
        ]),
      },
      {
        partnerEs: "Claro. ¿Necesitas algo más?",
        partnerDe: "Klar. Brauchst du noch etwas?",
        learner: unitItem("r03-r4", "Frag, was die Handtücher dort kosten.", "¿Cuánto cuestan esas toallas?", [
          "¿Y cuánto cuestan esas toallas?",
          "Sí, ¿cuánto cuestan esas toallas?",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Du suchst ein WG-Zimmer. Sag, was du suchst, und stell der Vermieterin drei Fragen: zum Preis, zu den Nebenkosten und ob du etwas darfst.",
    modelEs:
      "Busco una habitación con mucha luz, cerca del centro. ¿Cuánto cuesta al mes? ¿Están incluidos los gastos? ¿Puedo usar la cocina y la lavadora? Y una pregunta más: ¿hay balcón?",
    modelDe:
      "Ich suche ein helles Zimmer in der Nähe des Zentrums. Was kostet es im Monat? Sind die Nebenkosten inbegriffen? Darf ich die Küche und die Waschmaschine benutzen? Und noch eine Frage: Gibt es einen Balkon?",
  },
  reviewItemIds: ["r03-r1", "r03-r2", "r03-r3", "r03-r4", "r03-p1-d2", "r03-p2-d2"],
};
