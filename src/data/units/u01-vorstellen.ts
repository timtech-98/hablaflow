import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit01: LearningUnit = {
  id: "u01",
  titleDe: "Sich vorstellen",
  titleEs: "Presentarse",
  scenarioDe:
    "Jonas ist zum ersten Mal bei einem Sprachaustausch in San José (Costa Rica) und lernt Lucía kennen.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, wie du heißt, woher du kommst, wo du wohnst und welche Sprachen du sprichst – und dasselbe andere fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Lucía",
  dialogue: [
    { speaker: "partner", es: "¡Hola! ¿Es tu primera vez aquí?", de: "Hallo! Bist du zum ersten Mal hier?" },
    { speaker: "learner", es: "Sí, es mi primera vez. Me llamo Jonas. ¿Y tú?", de: "Ja, zum ersten Mal. Ich heiße Jonas. Und du?" },
    { speaker: "partner", es: "Yo me llamo Lucía. Encantada. ¿De dónde eres?", de: "Ich heiße Lucía. Freut mich. Woher kommst du?" },
    { speaker: "learner", es: "Soy de Alemania, de Hamburgo.", de: "Ich komme aus Deutschland, aus Hamburg." },
    { speaker: "partner", es: "¡Qué bien! ¿Y vives aquí en San José?", de: "Wie schön! Und wohnst du hier in San José?" },
    { speaker: "learner", es: "Sí, vivo aquí desde enero.", de: "Ja, ich wohne seit Januar hier." },
    { speaker: "partner", es: "¿Y por qué aprendes español?", de: "Und warum lernst du Spanisch?" },
    { speaker: "learner", es: "Porque quiero hablar con la gente aquí.", de: "Weil ich mit den Leuten hier sprechen will." },
    { speaker: "partner", es: "¡Pero hablas muy bien!", de: "Du sprichst aber sehr gut!" },
    { speaker: "learner", es: "Gracias, pero hablo solo un poco.", de: "Danke, aber ich spreche nur ein bisschen." },
  ],
  vocabulary: [
    unitWord("u01-w01", "die Leute", "la gente", [], "„La gente“ ist Einzahl: la gente es simpática."),
    unitWord("u01-w02", "die Firma", "la empresa"),
    unitWord("u01-w03", "Deutsch (die Sprache)", "el alemán"),
    unitWord("u01-w04", "Englisch (die Sprache)", "el inglés"),
    unitWord("u01-w05", "Spanisch (die Sprache)", "el español", [], "In Lateinamerika sagt man oft auch „el castellano“."),
    unitWord("u01-w06", "sprechen", "hablar"),
    unitWord("u01-w07", "ein bisschen", "un poco"),
    unitWord("u01-w08", "Freut mich! (als Mann gesagt)", "encantado", ["encantada", "mucho gusto"], "Eine Frau sagt „encantada“. „Mucho gusto“ passt für alle."),
    unitWord("u01-w09", "das erste Mal", "la primera vez"),
    unitWord("u01-w10", "Deutschland", "Alemania"),
  ],
  comprehension: [
    {
      questionDe: "Woher kommt Jonas?",
      optionsDe: ["Aus Hamburg", "Aus San José", "Aus München"],
      correctIndex: 0,
      explanationDe: "„Soy de Alemania, de Hamburgo“ = Ich komme aus Deutschland, aus Hamburg.",
    },
    {
      questionDe: "Warum lernt Jonas Spanisch?",
      optionsDe: [
        "Weil er mit den Leuten in San José sprechen will",
        "Weil er für die Arbeit einen Kurs machen muss",
        "Weil Lucía es ihm empfohlen hat",
      ],
      correctIndex: 0,
      explanationDe: "„Porque quiero hablar con la gente aquí“ = Weil ich mit den Leuten hier sprechen will.",
    },
  ],
  patterns: [
    {
      id: "u01-p1",
      frame: "Me llamo ___.",
      meaningDe: "So sagst du, wie du heißt – und fragst andere nach ihrem Namen.",
      noteDe:
        "„Llamarse“ heißt wörtlich „sich nennen“: me llamo = ich nenne mich. Die Frage dazu lautet ¿Cómo te llamas? (du) oder ¿Cómo se llama? (Sie). In Costa Rica siezen sich viele Leute auch unter Freunden mit „usted“ – das ist dort freundlich, nicht distanziert.",
      dialogueExamples: ["Me llamo Jonas", "Yo me llamo Lucía"],
      drills: [
        unitItem("u01-p1-d1", "Stell dich als Anna vor: Sag, dass du Anna heißt.", "Me llamo Anna.", [
          "Yo me llamo Anna.",
          "Soy Anna.",
        ]),
        unitItem("u01-p1-d2", "Frag eine gleichaltrige Person, wie sie heißt.", "¿Cómo te llamas?", [
          "¿Y tú cómo te llamas?",
          "¿Tú cómo te llamas?",
        ], "„Te“ gehört zu „tú“ (du). Bei „usted“ (Sie) heißt es „se“: ¿Cómo se llama?"),
        unitItem("u01-p1-d3", "Frag einen älteren Herrn höflich nach seinem Namen.", "¿Cómo se llama usted?", [
          "¿Cómo se llama?",
          "Perdone, ¿cómo se llama?",
          "Perdone, ¿cómo se llama usted?",
        ]),
        unitItem("u01-p1-d4", "Sag, dass du Laura heißt, und frag zurück: Und du?", "Me llamo Laura. ¿Y tú?", [
          "Yo me llamo Laura. ¿Y tú?",
          "Soy Laura. ¿Y tú?",
        ]),
        unitItem("u01-p1-d5", "Stell deine Freundin vor: Sag, dass sie Marta heißt.", "Mi amiga se llama Marta.", [
          "Ella se llama Marta.",
          "Se llama Marta.",
        ], "Für er oder sie heißt es „se llama“: Mi amiga se llama Marta."),
        unitItem("u01-p1-d6", "Sag über einen Kollegen: Er heißt Daniel.", "Se llama Daniel.", [
          "Él se llama Daniel.",
        ]),
        unitItem("u01-p1-d7", "Sag „Hallo“ und dass du Sara heißt.", "Hola, me llamo Sara.", [
          "Hola, soy Sara.",
          "Hola, yo me llamo Sara.",
        ]),
        unitItem("u01-p1-d8", "Frag deine Nachbarin (du), ob sie Lucía heißt.", "¿Te llamas Lucía?", [
          "¿Tú te llamas Lucía?",
        ]),
      ],
    },
    {
      id: "u01-p2",
      frame: "Soy de ___. / Vivo en ___.",
      meaningDe: "So sagst du, woher du kommst und wo du wohnst.",
      noteDe:
        "Herkunft drückst du mit „ser de“ aus: soy de Alemania. Den Wohnort mit „vivir en“: vivo en Panamá. Bei fast allen Verben endet die ich-Form auf -o: vivo, hablo, trabajo.",
      dialogueExamples: ["Soy de Alemania, de Hamburgo", "vivo aquí desde enero"],
      drills: [
        unitItem("u01-p2-d1", "Sag, dass du aus Österreich kommst.", "Soy de Austria.", ["Yo soy de Austria."]),
        unitItem("u01-p2-d2", "Sag, dass du in Berlin wohnst.", "Vivo en Berlín.", ["Yo vivo en Berlín."],
          "Berlín schreibt man auf Spanisch mit Akzent auf dem i."),
        unitItem("u01-p2-d3", "Frag jemanden (du), woher er oder sie kommt.", "¿De dónde eres?", [
          "¿Y tú de dónde eres?",
          "¿Tú de dónde eres?",
          "¿Y de dónde eres?",
        ], "„Eres“ ist die du-Form von „ser“. Fragewörter wie „dónde“ tragen immer einen Akzent. In Costa Rica, Nicaragua oder Argentinien hörst du oft „vos“: ¿De dónde sos? – „tú“ versteht aber jeder."),
        unitItem("u01-p2-d4", "Frag jemanden (du), wo er oder sie wohnt.", "¿Dónde vives?", [
          "¿Y tú dónde vives?",
          "¿Tú dónde vives?",
          "¿Y dónde vives?",
        ]),
        unitItem("u01-p2-d5", "Sag, dass du aus der Schweiz kommst.", "Soy de Suiza.", ["Yo soy de Suiza."],
          "Die Schweiz heißt auf Spanisch „Suiza“ – ohne Artikel."),
        unitItem("u01-p2-d6", "Sag, dass du in Wien wohnst.", "Vivo en Viena.", ["Yo vivo en Viena."],
          "Wien heißt auf Spanisch „Viena“."),
        unitItem("u01-p2-d7", "Sag, dass du aus Deutschland kommst, aber in Madrid wohnst.", "Soy de Alemania, pero vivo en Madrid.", [
          "Yo soy de Alemania, pero vivo en Madrid.",
          "Soy alemán, pero vivo en Madrid.",
          "Soy alemana, pero vivo en Madrid.",
        ]),
        unitItem("u01-p2-d8", "Frag eine ältere Dame höflich (Sie), woher sie kommt.", "¿De dónde es usted?", [
          "¿De dónde es?",
          "¿Usted de dónde es?",
          "Perdone, ¿de dónde es usted?",
        ], "Bei „usted“ steht das Verb in der er/sie-Form: es, vive, habla."),
        unitItem("u01-p2-d9", "Sag: Lucía kommt aus Costa Rica.", "Lucía es de Costa Rica.", [
          "Ella es de Costa Rica.",
        ]),
      ],
    },
    {
      id: "u01-p3",
      frame: "Hablo ___. / Trabajo en ___.",
      meaningDe: "So erzählst du, welche Sprachen du sprichst und wo du arbeitest.",
      noteDe:
        "Regelmäßige Verben auf -ar: hablar → hablo (ich), hablas (du), habla (er/sie/Sie). Vor einem i-Laut wird „y“ (und) zu „e“: alemán e inglés.",
      dialogueExamples: ["hablo solo un poco", "hablas muy bien"],
      drills: [
        unitItem("u01-p3-d1", "Sag, dass du Deutsch und Englisch sprichst.", "Hablo alemán e inglés.", [
          "Yo hablo alemán e inglés.",
          "Hablo inglés y alemán.",
          "Yo hablo inglés y alemán.",
        ], "Vor einem i-Laut wird „y“ zu „e“: alemán e inglés."),
        unitItem("u01-p3-d2", "Frag jemanden (du), ob er oder sie Englisch spricht.", "¿Hablas inglés?", [
          "¿Tú hablas inglés?",
        ]),
        unitItem("u01-p3-d3", "Sag, dass du in einem Hotel arbeitest.", "Trabajo en un hotel.", [
          "Yo trabajo en un hotel.",
        ]),
        unitItem("u01-p3-d4", "Sag, dass du ein bisschen Spanisch sprichst.", "Hablo un poco de español.", [
          "Yo hablo un poco de español.",
          "Hablo un poquito de español.",
        ]),
        unitItem("u01-p3-d5", "Sag, dass du in einer Bank arbeitest.", "Trabajo en un banco.", [
          "Yo trabajo en un banco.",
        ]),
        unitItem("u01-p3-d6", "Frag jemanden (du), wo er oder sie arbeitet.", "¿Dónde trabajas?", [
          "¿Y tú dónde trabajas?",
          "¿Tú dónde trabajas?",
          "¿Y dónde trabajas?",
        ]),
        unitItem("u01-p3-d7", "Sag, dass du Französisch sprichst.", "Hablo francés.", ["Yo hablo francés."],
          "Sprachen schreibt man auf Spanisch klein: francés, alemán, inglés."),
        unitItem("u01-p3-d8", "Sag, dass du in einer Firma in Hamburg arbeitest.", "Trabajo en una empresa en Hamburgo.", [
          "Yo trabajo en una empresa en Hamburgo.",
          "Trabajo en una empresa de Hamburgo.",
        ]),
        unitItem("u01-p3-d9", "Frag eine Kollegin höflich (Sie), ob sie Deutsch spricht.", "¿Habla usted alemán?", [
          "¿Habla alemán?",
          "¿Usted habla alemán?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du bist bei einem Sprachaustausch in Ciudad de Panamá. Du spielst Alex aus München und wohnst seit März in Panamá. Pablo spricht dich an.",
    turns: [
      {
        partnerEs: "¡Hola! Soy Pablo. ¿Cómo te llamas?",
        partnerDe: "Hallo! Ich bin Pablo. Wie heißt du?",
        learner: unitItem("u01-r1", "Sag, dass du Alex heißt.", "Me llamo Alex.", [
          "Yo me llamo Alex.",
          "Soy Alex.",
          "Hola, me llamo Alex.",
          "Hola, soy Alex.",
          "Me llamo Alex. Encantado.",
          "Me llamo Alex. Encantada.",
        ]),
      },
      {
        partnerEs: "Encantado, Alex. ¿De dónde eres?",
        partnerDe: "Freut mich, Alex. Woher kommst du?",
        learner: unitItem("u01-r2", "Sag, dass du aus Deutschland kommst, aus München.", "Soy de Alemania, de Múnich.", [
          "Soy de Alemania.",
          "Soy de Múnich.",
          "Soy de Múnich, en Alemania.",
          "Yo soy de Alemania, de Múnich.",
          "Soy alemán, de Múnich.",
          "Soy alemana, de Múnich.",
        ], "München heißt auf Spanisch „Múnich“."),
      },
      {
        partnerEs: "¿Y vives aquí en Panamá?",
        partnerDe: "Und wohnst du hier in Panamá?",
        learner: unitItem("u01-r3", "Sag ja, du wohnst seit März hier.", "Sí, vivo aquí desde marzo.", [
          "Sí, vivo en Panamá desde marzo.",
          "Vivo aquí desde marzo.",
          "Sí, desde marzo.",
        ], "„Desde“ = seit. Monatsnamen schreibt man klein: marzo."),
      },
      {
        partnerEs: "¡Qué chévere! Hablas muy bien español.",
        partnerDe: "Wie cool! Du sprichst sehr gut Spanisch.",
        learner: unitItem("u01-r4", "Bedank dich und sag, dass du nur ein bisschen sprichst.", "Gracias, pero hablo solo un poco.", [
          "Gracias, hablo solo un poco.",
          "Gracias, pero solo hablo un poco.",
          "Gracias, solo hablo un poco.",
          "Muchas gracias, pero hablo solo un poco.",
        ], "„¡Qué chévere!“ = Wie cool! – so sagt man in Panamá, Venezuela, Kolumbien und der Karibik."),
      },
    ],
  },
  forms: {
    verb: "hablar",
    meaningDe: "sprechen",
    tenseDe: "Präsens",
    forms: ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"],
    noteDe:
      "Regelmäßige Verben gibt es mit drei Endungen: -ar, -er, -ir. Stamm + Endung: habl-o, com-o, viv-o. -er und -ir unterscheiden sich nur bei wir und ihr: comemos – vivimos, coméis – vivís.",
    paradigms: [
      { verb: "comer", meaningDe: "essen", forms: ["como", "comes", "come", "comemos", "coméis", "comen"] },
      { verb: "vivir", meaningDe: "wohnen, leben", forms: ["vivo", "vives", "vive", "vivimos", "vivís", "viven"] },
    ],
    drills: [
      formDrill("u01-f-d1", "hablar", "wir", "___ alemán en casa.", "Hablamos alemán en casa.", "hablamos", ["Nosotros hablamos alemán en casa."]),
      formDrill("u01-f-d2", "hablar", "ihr", "¿___ español?", "¿Habláis español?", "habláis", ["¿Vosotros habláis español?", "¿Hablan español?", "¿Ustedes hablan español?"], "In Lateinamerika sagt man „ustedes hablan“ statt „vosotros habláis“ – beides zählt."),
      formDrill("u01-f-d3", "hablar", "sie (Mehrzahl)", "Mis padres ___ inglés.", "Mis padres hablan inglés.", "hablan"),
      formDrill("u01-f-d4", "hablar", "er/sie", "Lucía ___ tres idiomas.", "Lucía habla tres idiomas.", "habla"),
      formDrill("u01-f-d5", "trabajar", "wir", "___ en un hotel.", "Trabajamos en un hotel.", "trabajamos", ["Nosotros trabajamos en un hotel."]),
      formDrill("u01-f-d6", "comer", "ihr", "¿___ en casa hoy?", "¿Coméis en casa hoy?", "coméis", ["¿Vosotros coméis en casa hoy?", "¿Comen en casa hoy?", "¿Ustedes comen en casa hoy?"], "In Lateinamerika: „ustedes comen“ – beides zählt."),
      formDrill("u01-f-d7", "vivir", "sie (Mehrzahl)", "Ana y Luis ___ en Sevilla.", "Ana y Luis viven en Sevilla.", "viven"),
      formDrill("u01-f-d8", "estudiar", "ich", "___ español por la tarde.", "Estudio español por la tarde.", "estudio", ["Yo estudio español por la tarde."]),
      formDrill("u01-f-d9", "escribir", "du", "¿___ muchos correos?", "¿Escribes muchos correos?", "escribes", ["¿Tú escribes muchos correos?"]),
      formDrill("u01-f-d10", "leer", "er/sie", "Lucía ___ el periódico.", "Lucía lee el periódico.", "lee"),
      formDrill("u01-f-d11", "vivir", "wir", "___ cerca del centro.", "Vivimos cerca del centro.", "vivimos", ["Nosotros vivimos cerca del centro."]),
      formDrill("u01-f-d12", "beber", "ihr", "¿___ café o té?", "¿Bebéis café o té?", "bebéis", ["¿Vosotros bebéis café o té?", "¿Beben café o té?", "¿Ustedes beben café o té?"], "In Lateinamerika: „ustedes beben“ – beides zählt. Dort sagt man oft auch „tomar“: ¿Toman café?"),
      formDrill("u01-f-d13", "cocinar", "sie (Mehrzahl)", "Mis amigos ___ muy bien.", "Mis amigos cocinan muy bien.", "cocinan"),
      formDrill("u01-f-d14", "trabajar", "ihr", "¿___ los sábados?", "¿Trabajáis los sábados?", "trabajáis", ["¿Vosotros trabajáis los sábados?", "¿Trabajan los sábados?", "¿Ustedes trabajan los sábados?"], "In Lateinamerika: „ustedes trabajan“ – beides zählt."),
      formDrill("u01-f-d15", "escribir", "sie (Mehrzahl)", "Ellos ___ en español.", "Ellos escriben en español.", "escriben"),
      formDrill("u01-f-d16", "comer", "wir", "___ a las dos.", "Comemos a las dos.", "comemos", ["Nosotros comemos a las dos."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Stell dich vor: Wie heißt du, woher kommst du, wo wohnst du, welche Sprachen sprichst du und wo arbeitest du?",
    modelEs:
      "Hola, me llamo Jonas. Soy de Alemania, de Colonia, pero vivo en Berlín. Hablo alemán, inglés y un poco de español. Trabajo en una empresa de software.",
    modelDe:
      "Hallo, ich heiße Jonas. Ich komme aus Deutschland, aus Köln, aber ich wohne in Berlin. Ich spreche Deutsch, Englisch und ein bisschen Spanisch. Ich arbeite in einer Softwarefirma.",
  },
  // VAR-003 pilot: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u01-r2", "u01-r3", "u01-r4", "u01-p2-d2", "u01-p2-d3", "u01-p3-d1"],
};
