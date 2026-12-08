import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit07: LearningUnit = {
  id: "u07",
  titleDe: "Über die Familie sprechen",
  titleEs: "Mi familia",
  scenarioDe:
    "Du wohnst für ein paar Wochen bei einer Gastfamilie in Sevilla. Abends zeigt dir Carmen, die Gastmutter, Fotos und fragt nach deiner Familie.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, wer zu deiner Familie gehört, wie alle heißen und wie alt sie sind – und andere nach ihrer Familie fragen.",
  cefrLevel: "A1",
  partnerRoleDe: "Gastmutter",
  dialogue: [
    { speaker: "partner", es: "Mira, esta es mi familia. ¿Tú tienes hermanos?", de: "Schau, das ist meine Familie. Hast du Geschwister?" },
    { speaker: "learner", es: "Sí, tengo un hermano y una hermana.", de: "Ja, ich habe einen Bruder und eine Schwester." },
    { speaker: "partner", es: "¿Y cómo se llaman?", de: "Und wie heißen sie?" },
    { speaker: "learner", es: "Mi hermano se llama Felix y mi hermana se llama Lena.", de: "Mein Bruder heißt Felix und meine Schwester heißt Lena." },
    { speaker: "partner", es: "¿Cuántos años tienen?", de: "Wie alt sind sie?" },
    { speaker: "learner", es: "Felix tiene veinticinco años y Lena tiene diecinueve.", de: "Felix ist fünfundzwanzig und Lena neunzehn." },
    { speaker: "partner", es: "Yo tengo una hija, Lucía. Vive en Madrid con su marido.", de: "Ich habe eine Tochter, Lucía. Sie wohnt mit ihrem Mann in Madrid." },
    { speaker: "learner", es: "¿Y tienes nietos?", de: "Und hast du Enkel?" },
    { speaker: "partner", es: "Sí, dos. Mis nietos son mi alegría.", de: "Ja, zwei. Meine Enkel sind meine ganze Freude." },
    { speaker: "learner", es: "¡Qué bonito!", de: "Wie schön!" },
  ],
  vocabulary: [
    unitWord("u07-w01", "die Familie", "la familia"),
    unitWord("u07-w02", "der Bruder", "el hermano"),
    unitWord("u07-w03", "die Schwester", "la hermana"),
    unitWord("u07-w04", "die Geschwister", "los hermanos", [], "„Hermanos“ = Brüder oder Geschwister."),
    unitWord("u07-w05", "die Mutter", "la madre", ["la mamá"], "In Lateinamerika sagt man im Alltag oft „la mamá“."),
    unitWord("u07-w06", "der Vater", "el padre", ["el papá"], "In Lateinamerika sagt man im Alltag oft „el papá“."),
    unitWord("u07-w07", "die Eltern", "los padres"),
    unitWord("u07-w08", "die Tochter", "la hija"),
    unitWord("u07-w09", "der Ehemann", "el marido", ["el esposo"], "In Lateinamerika sagt man eher „el esposo“."),
    unitWord("u07-w10", "der Enkel", "el nieto"),
  ],
  comprehension: [
    {
      questionDe: "Wie viele Geschwister hat der Gast?",
      optionsDe: ["Einen Bruder und eine Schwester", "Zwei Brüder", "Keine"],
      correctIndex: 0,
      explanationDe: "„Tengo un hermano y una hermana“ = Ich habe einen Bruder und eine Schwester.",
    },
    {
      questionDe: "Wo wohnt Carmens Tochter?",
      optionsDe: ["In Madrid", "In Sevilla", "In Deutschland"],
      correctIndex: 0,
      explanationDe:
        "„Vive en Madrid con su marido“ = Sie wohnt mit ihrem Mann in Madrid. In Spanien sagt man „marido“, in vielen Ländern Lateinamerikas eher „esposo“.",
    },
  ],
  patterns: [
    {
      id: "u07-p1",
      frame: "Tengo ___.",
      meaningDe: "So sagst du, wer zu deiner Familie gehört.",
      noteDe:
        "„Tener“ = haben: tengo (ich), tienes (du), tiene (er/sie/Sie). „Hermanos“ heißt Brüder – oder Geschwister, wenn Brüder und Schwestern gemischt sind. Genauso: hijos = Kinder, padres = Eltern. Verneint steht kein „un/una“: No tengo hijos.",
      dialogueExamples: ["tengo un hermano y una hermana", "¿Y tienes nietos?"],
      drills: [
        unitItem("u07-p1-d1", "Sag, dass du zwei Schwestern hast.", "Tengo dos hermanas.", ["Yo tengo dos hermanas."]),
        unitItem("u07-p1-d2", "Sag, dass du keine Kinder hast.", "No tengo hijos.", ["Yo no tengo hijos."], "Verneint steht kein „un/una“: no tengo hijos."),
        unitItem("u07-p1-d3", "Frag jemanden (du), ob er oder sie Geschwister hat.", "¿Tienes hermanos?", ["¿Tú tienes hermanos?"], "„Hermanos“ = Geschwister, auch wenn Brüder und Schwestern gemischt sind."),
      ],
    },
    {
      id: "u07-p2",
      frame: "Mi ___ se llama ___.",
      meaningDe: "So sprichst du über deine Familie: mein, meine – und in der Mehrzahl „mis“.",
      noteDe:
        "„Mi“ = mein/meine, vor der Mehrzahl „mis“: mi hermano, mis padres. „Tu/tus“ = dein, „su/sus“ = sein, ihr, Ihr. Anders als im Deutschen bleibt „mi“ bei männlich und weiblich gleich: mi padre, mi madre.",
      dialogueExamples: ["Mi hermano se llama Felix", "Mis nietos son mi alegría"],
      drills: [
        unitItem("u07-p2-d1", "Sag, dass deine Mutter Petra heißt.", "Mi madre se llama Petra.", [
          "Mi mamá se llama Petra.",
        ], "Im Alltag sagt man in Lateinamerika oft „mi mamá“ und „mi papá“, in Spanien eher „mi madre“ und „mi padre“ – beides ist richtig."),
        unitItem("u07-p2-d2", "Sag, dass deine Eltern in Köln wohnen.", "Mis padres viven en Colonia.", [
          "Mis padres viven en Köln.",
        ], "Mehrere → mis, und das Verb steht in der Mehrzahl: viven. Köln heißt auf Spanisch „Colonia“."),
        unitItem("u07-p2-d3", "Frag jemanden (du), wie sein oder ihr Bruder heißt.", "¿Cómo se llama tu hermano?", [], "„Tu“ (dein) ohne Akzent – „tú“ mit Akzent heißt „du“."),
      ],
    },
    {
      id: "u07-p3",
      frame: "Tiene ___ años.",
      meaningDe: "So sagst und fragst du, wie alt jemand ist.",
      noteDe:
        "Das Alter „hat“ man auf Spanisch: Tengo treinta años = Ich bin dreißig. Die Frage: ¿Cuántos años tienes? (du) oder ¿Cuántos años tiene? (Sie, er, sie). Achtung: „años“ immer mit ñ.",
      dialogueExamples: ["¿Cuántos años tienen?", "Felix tiene veinticinco años"],
      drills: [
        unitItem("u07-p3-d1", "Sag, dass deine Schwester zwanzig ist.", "Mi hermana tiene veinte años."),
        unitItem("u07-p3-d2", "Frag ein Kind (du), wie alt es ist.", "¿Cuántos años tienes?"),
        unitItem("u07-p3-d3", "Sag, dass dein Vater sechzig ist.", "Mi padre tiene sesenta años.", ["Mi papá tiene sesenta años."]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Mittagspause in Ciudad de Panamá. Deine Kollegin Yariela fragt nach deiner Familie.",
    turns: [
      {
        partnerEs: "Oye, ¿tienes hermanos?",
        partnerDe: "Hör mal, hast du Geschwister?",
        learner: unitItem("u07-r1", "Sag ja, du hast einen Bruder.", "Sí, tengo un hermano.", [
          "Tengo un hermano.",
          "Sí, solo tengo un hermano.",
          "Sí, un hermano.",
        ]),
      },
      {
        partnerEs: "¿Y cómo se llama?",
        partnerDe: "Und wie heißt er?",
        learner: unitItem("u07-r2", "Sag, dass er Max heißt.", "Se llama Max.", [
          "Mi hermano se llama Max.",
          "Él se llama Max.",
        ]),
      },
      {
        partnerEs: "¿Y cuántos años tiene?",
        partnerDe: "Und wie alt ist er?",
        learner: unitItem("u07-r3", "Sag, dass er zweiunddreißig ist.", "Tiene treinta y dos años.", [
          "Mi hermano tiene treinta y dos años.",
          "Tiene treinta y dos.",
        ]),
      },
      {
        partnerEs: "¡Qué chévere! Yo tengo tres hermanos y dos sobrinos.",
        partnerDe: "Wie cool! Ich habe drei Geschwister und zwei Neffen.",
        learner: unitItem("u07-r4", "Frag, ob ihre Eltern auch in Panamá wohnen.", "¿Tus padres también viven en Panamá?", [
          "¿Y tus padres también viven en Panamá?",
          "¿Tus padres viven también en Panamá?",
          "¿Tus padres viven en Panamá?",
        ], "„Sobrinos“ = Neffen (oder Neffen und Nichten). „¡Qué chévere!“ sagt man in Panamá, Venezuela und Kolumbien – in Spanien eher „¡Qué guay!“."),
      },
    ],
  },
  forms: {
    verb: "tener",
    meaningDe: "haben",
    tenseDe: "Präsens",
    forms: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
    noteDe:
      "Unregelmäßig: tengo – und e → ie bei tienes, tiene, tienen. Nosotros und vosotros bleiben regelmäßig.",
    drills: [
      formDrill("u07-f-d1", "tener", "wir", "___ dos hijos.", "Tenemos dos hijos.", "tenemos", ["Nosotros tenemos dos hijos."]),
      formDrill("u07-f-d2", "tener", "ihr", "¿___ hermanos?", "¿Tenéis hermanos?", "tenéis", ["¿Vosotros tenéis hermanos?", "¿Tienen hermanos?", "¿Ustedes tienen hermanos?"], "In Lateinamerika sagt man „ustedes tienen“ statt „vosotros tenéis“ – beides zählt."),
      formDrill("u07-f-d3", "tener", "sie (Mehrzahl)", "Mis abuelos ___ ochenta años.", "Mis abuelos tienen ochenta años.", "tienen"),
      formDrill("u07-f-d4", "tener", "er/sie", "Mi hermana ___ dos hijas.", "Mi hermana tiene dos hijas.", "tiene"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl von deiner Familie: Wer gehört dazu, wie heißen alle, wie alt sind sie und wo wohnen sie?",
    modelEs:
      "Tengo una familia pequeña. Mi madre se llama Petra y tiene cincuenta y ocho años. Mi padre se llama Thomas. Tengo una hermana, Lena; tiene veintiséis años y vive en Múnich. No tengo hijos.",
    modelDe:
      "Ich habe eine kleine Familie. Meine Mutter heißt Petra und ist achtundfünfzig. Mein Vater heißt Thomas. Ich habe eine Schwester, Lena; sie ist sechsundzwanzig und wohnt in München. Ich habe keine Kinder.",
  },
  reviewItemIds: ["u07-r1", "u07-r2", "u07-r3", "u07-r4", "u07-p1-d2", "u07-p2-d2"],
};
