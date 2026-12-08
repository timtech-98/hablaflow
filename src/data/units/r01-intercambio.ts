import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/** Repaso 1 (REP-001): u01 Presentarse · u07 Mi familia · u02 En el café. */
export const repaso01: LearningUnit = {
  id: "r01",
  kind: "repaso",
  recycles: ["u01", "u07", "u02"],
  titleDe: "Wiederholung: Beim Sprachtandem",
  titleEs: "Repaso · El intercambio",
  scenarioDe:
    "Ein Café in Málaga. Du triffst Marta zum ersten Mal – ihr wollt euch beim Sprachtandem gegenseitig helfen.",
  goalDe:
    "Nach dieser Wiederholung kannst du dich vorstellen, von deiner Familie erzählen und bestellen – alles in einem Gespräch.",
  cefrLevel: "A1",
  partnerRoleDe: "Tandempartnerin",
  dialogue: [
    { speaker: "partner", es: "Hola, ¿eres Jonas? Soy Marta, del intercambio.", de: "Hallo, bist du Jonas? Ich bin Marta, vom Sprachtandem." },
    { speaker: "learner", es: "Sí, hola, Marta. Encantado. Soy de Alemania, de Hamburgo.", de: "Ja, hallo Marta. Freut mich. Ich komme aus Deutschland, aus Hamburg." },
    { speaker: "partner", es: "¿Y vives aquí en Málaga?", de: "Und wohnst du hier in Málaga?" },
    { speaker: "learner", es: "Sí, vivo en Málaga desde marzo. Trabajo en un hotel.", de: "Ja, ich wohne seit März in Málaga. Ich arbeite in einem Hotel." },
    { speaker: "partner", es: "¡Qué bien! ¿Tienes familia aquí?", de: "Wie schön! Hast du Familie hier?" },
    { speaker: "learner", es: "No, mi familia vive en Alemania. Tengo dos hermanos y una sobrina.", de: "Nein, meine Familie wohnt in Deutschland. Ich habe zwei Geschwister und eine Nichte." },
    { speaker: "partner", es: "Yo tengo una hermana. Bueno, ¿pedimos algo? Yo quiero un té.", de: "Ich habe eine Schwester. Na, bestellen wir etwas? Ich möchte einen Tee." },
    { speaker: "learner", es: "Vale. Perdone, ¿me pone un café con leche y un té, por favor?", de: "Okay. Entschuldigung, bringen Sie mir bitte einen Milchkaffee und einen Tee?" },
    { speaker: "partner", es: "Aquí las tostadas son muy buenas.", de: "Hier sind die Toasts sehr gut." },
    { speaker: "learner", es: "Entonces quería también una tostada con tomate.", de: "Dann hätte ich auch gern einen Toast mit Tomate." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Seit wann wohnt Jonas in Málaga?",
      optionsDe: ["Seit März", "Seit Januar", "Seit einem Jahr"],
      correctIndex: 0,
      explanationDe: "„Vivo en Málaga desde marzo“ = Ich wohne seit März in Málaga.",
    },
    {
      questionDe: "Was bestellt Jonas zum Essen?",
      optionsDe: ["Einen Toast mit Tomate", "Ein Croissant", "Nichts"],
      correctIndex: 0,
      explanationDe: "„Quería también una tostada con tomate“ – mit „quería“ bestellt man höflich.",
    },
  ],
  patterns: [
    {
      id: "r01-p1",
      sourceUnitId: "u01",
      frame: "Soy de ___. / Vivo en ___.",
      meaningDe: "Woher du kommst und wo du wohnst.",
      noteDe:
        "„Ser de“ für die Herkunft, „vivir en“ für den Wohnort. Mit „desde“ sagst du, seit wann: vivo aquí desde marzo.",
      dialogueExamples: ["Soy de Alemania", "vivo en Málaga desde marzo"],
      drills: [
        unitItem("r01-p1-d1", "Sag, dass du aus Österreich kommst, aber in Madrid wohnst.", "Soy de Austria, pero vivo en Madrid.", [
          "Soy de Austria pero vivo en Madrid.",
          "Soy austriaco, pero vivo en Madrid.",
          "Soy austriaca, pero vivo en Madrid.",
        ]),
        unitItem("r01-p1-d2", "Sag, dass du seit Januar in Valencia wohnst.", "Vivo en Valencia desde enero.", [
          "Desde enero vivo en Valencia.",
        ]),
        unitItem("r01-p1-d3", "Frag Marta (du), woher sie kommt.", "¿De dónde eres?", [
          "Marta, ¿de dónde eres?",
          "¿Y tú de dónde eres?",
          "¿Tú de dónde eres?",
        ]),
      ],
    },
    {
      id: "r01-p2",
      sourceUnitId: "u07",
      frame: "Tengo ___.",
      meaningDe: "Wer zu deiner Familie gehört.",
      noteDe: "tengo, tienes, tiene – verneint ohne un/una: no tengo hijos.",
      dialogueExamples: ["Tengo dos hermanos y una sobrina", "Yo tengo una hermana"],
      drills: [
        unitItem("r01-p2-d1", "Sag, dass du eine Schwester und zwei Neffen hast.", "Tengo una hermana y dos sobrinos.", [
          "Yo tengo una hermana y dos sobrinos.",
        ]),
        unitItem("r01-p2-d2", "Frag Marta (du), ob sie Kinder hat.", "¿Tienes hijos?", [
          "¿Tú tienes hijos?",
          "Marta, ¿tienes hijos?",
        ]),
        unitItem("r01-p2-d3", "Sag, dass deine Eltern in Hamburg wohnen.", "Mis padres viven en Hamburgo."),
      ],
    },
    {
      id: "r01-p3",
      sourceUnitId: "u02",
      frame: "¿Me pone ___, por favor? / Quería ___.",
      meaningDe: "Höflich bestellen.",
      noteDe:
        "„¿Me pone …?“ ist typisch für Spanien, „quería“ klingt höflich. In Lateinamerika eher „¿Me da …?“ oder „quisiera“.",
      dialogueExamples: ["¿me pone un café con leche y un té, por favor?", "quería también una tostada"],
      drills: [
        unitItem("r01-p3-d1", "Bestell höflich mit „Me pone“ ein stilles Wasser.", "¿Me pone un agua sin gas, por favor?", [
          "¿Me pone agua sin gas, por favor?",
          "¿Me pone un agua sin gas?",
          "¿Me da un agua sin gas, por favor?",
        ]),
        unitItem("r01-p3-d2", "Sag, dass du gern zwei Kaffee hättest.", "Quería dos cafés.", [
          "Quería dos cafés, por favor.",
          "Quisiera dos cafés.",
        ]),
        unitItem("r01-p3-d3", "Bestell mit „Me pone“ einen Orangensaft für deine Freundin.", "¿Me pone un zumo de naranja para mi amiga?", [
          "¿Me pone un zumo de naranja para mi amiga, por favor?",
          "Para mi amiga, ¿me pone un zumo de naranja?",
          "¿Me pone un jugo de naranja para mi amiga?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Sprachtandem in Granada. Dein neuer Tandempartner Diego will dich kennenlernen.",
    turns: [
      {
        partnerEs: "¡Hola! Soy Diego. ¿De dónde eres?",
        partnerDe: "Hallo! Ich bin Diego. Woher kommst du?",
        learner: unitItem("r01-r1", "Sag, dass du aus Deutschland kommst, aber in Granada arbeitest.", "Soy de Alemania, pero trabajo en Granada.", [
          "Soy de Alemania pero trabajo en Granada.",
          "Soy alemán, pero trabajo en Granada.",
          "Soy alemana, pero trabajo en Granada.",
        ]),
      },
      {
        partnerEs: "¿Y desde cuándo vives en Granada?",
        partnerDe: "Und seit wann wohnst du in Granada?",
        learner: unitItem("r01-r2", "Sag, dass du seit Februar hier wohnst.", "Vivo aquí desde febrero.", [
          "Vivo en Granada desde febrero.",
          "Desde febrero.",
        ]),
      },
      {
        partnerEs: "¿Tienes familia en España?",
        partnerDe: "Hast du Familie in Spanien?",
        learner: unitItem("r01-r3", "Sag nein – deine Familie wohnt in Deutschland.", "No, mi familia vive en Alemania.", [
          "No, mi familia vive en Alemania.",
          "No. Mi familia vive en Alemania.",
        ]),
      },
      {
        partnerEs: "Vale. Yo tomo un café. ¿Y tú?",
        partnerDe: "Okay. Ich nehme einen Kaffee. Und du?",
        learner: unitItem("r01-r4", "Bestell beim Kellner mit „Me pone“ einen Tee mit Milch.", "¿Me pone un té con leche, por favor?", [
          "¿Me pone un té con leche?",
          "Un té con leche, por favor.",
          "Para mí, un té con leche, por favor.",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Stell dich bei einem Sprachtandem vor: Woher kommst du, wo und seit wann wohnst du dort, wer gehört zu deiner Familie – und bestell etwas für euch beide.",
    modelEs:
      "Hola, soy Jonas. Soy de Alemania, pero vivo en Sevilla desde enero. Tengo una hermana; vive en Colonia con su marido. Perdone, ¿me pone dos cafés con leche, por favor?",
    modelDe:
      "Hallo, ich bin Jonas. Ich komme aus Deutschland, aber ich wohne seit Januar in Sevilla. Ich habe eine Schwester; sie wohnt mit ihrem Mann in Köln. Entschuldigung, bringen Sie uns bitte zwei Milchkaffee?",
  },
  reviewItemIds: ["r01-r1", "r01-r2", "r01-r3", "r01-r4", "r01-p2-d1", "r01-p3-d3"],
};
