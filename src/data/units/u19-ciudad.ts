import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit19: LearningUnit = {
  id: "u19",
  titleDe: "Menschen und Orte beschreiben",
  titleEs: "¿Cómo es tu ciudad?",
  scenarioDe:
    "Videoanruf mit deiner Freundin Ane in Bilbao: Sie ist erkältet und zeigt dir ihre Stadt durch das Handy.",
  goalDe:
    "Nach dieser Einheit kannst du mit „ser“ und „estar“ sagen, wie jemand ist, wie es jemandem gerade geht und wo etwas liegt.",
  cefrLevel: "A2",
  partnerRoleDe: "Freundin",
  dialogue: [
    { speaker: "partner", es: "¡Hola! ¿Qué tal estás?", de: "Hallo! Wie geht's dir?" },
    { speaker: "learner", es: "Estoy un poco cansado, pero bien. ¿Y tú?", de: "Ich bin ein bisschen müde, aber gut. Und du?" },
    { speaker: "partner", es: "Yo estoy resfriada. Mira, esta es mi calle.", de: "Ich bin erkältet. Schau, das ist meine Straße." },
    { speaker: "learner", es: "¡Qué bonita! ¿Cómo es Bilbao?", de: "Wie schön! Wie ist Bilbao?" },
    { speaker: "partner", es: "Es una ciudad moderna y muy verde. Está en el norte, cerca del mar.", de: "Es ist eine moderne und sehr grüne Stadt. Sie liegt im Norden, nah am Meer." },
    { speaker: "learner", es: "¿Y dónde está el museo Guggenheim?", de: "Und wo ist das Guggenheim-Museum?" },
    { speaker: "partner", es: "Está al lado del río, muy cerca de mi casa.", de: "Es liegt am Fluss, ganz nah bei meinem Haus." },
    { speaker: "learner", es: "¿Y cómo es la gente?", de: "Und wie sind die Leute?" },
    { speaker: "partner", es: "Es muy abierta y simpática. ¿Cuándo vienes?", de: "Sie sind sehr offen und sympathisch. Wann kommst du?" },
    { speaker: "learner", es: "En mayo. ¡Estoy muy contento!", de: "Im Mai. Ich freue mich sehr!" },
  ],
  vocabulary: [
    unitWordA2("u19-w01", "der Norden", "el norte"),
    unitWordA2("u19-w02", "der Süden", "el sur"),
    unitWordA2("u19-w03", "das Meer", "el mar"),
    unitWordA2("u19-w04", "der Fluss", "el río"),
    unitWordA2("u19-w05", "die Altstadt", "el centro histórico", ["el casco antiguo", "el casco viejo"], "In Spanien sagt man auch „el casco antiguo“ oder „el casco viejo“."),
    unitWordA2("u19-w06", "neben", "al lado de", ["junto a"]),
    unitWordA2("u19-w07", "müde", "cansado", ["cansada"], "Eine Frau sagt „cansada“."),
    unitWordA2("u19-w08", "nervös", "nervioso", ["nerviosa"], "Eine Frau sagt „nerviosa“."),
    unitWordA2("u19-w09", "froh, zufrieden", "contento", ["contenta"], "Eine Frau sagt „contenta“."),
    unitWordA2("u19-w10", "ruhig (Mensch, Ort)", "tranquilo", ["tranquila"], "Weiblich: „tranquila“ – una ciudad tranquila."),
  ],
  comprehension: [
    {
      questionDe: "Wie geht es Ane?",
      optionsDe: ["Sie ist erkältet", "Sie ist müde", "Sie ist nervös"],
      correctIndex: 0,
      explanationDe: "„Estoy resfriada“ = Ich bin erkältet. Ein Zustand, der vorbeigeht → estar.",
    },
    {
      questionDe: "Wo liegt das Guggenheim-Museum?",
      optionsDe: ["Am Fluss", "Am Meer", "Weit weg von Anes Haus"],
      correctIndex: 0,
      explanationDe: "„Está al lado del río“ – wo etwas liegt, sagt man mit estar.",
    },
  ],
  patterns: [
    {
      id: "u19-p1",
      frame: "Es ___.",
      meaningDe: "So beschreibst du, wie jemand oder etwas ist (ser).",
      noteDe:
        "„Ser“ für Eigenschaften, Herkunft und Beruf: Es moderna. Es de Bilbao. Es profesora (Beruf ohne Artikel). Achtung: „la gente“ ist Einzahl – la gente es simpática.",
      dialogueExamples: ["Es una ciudad moderna y muy verde", "Es muy abierta y simpática"],
      drills: [
        item("u19-p1-d1", "Sag, dass deine Stadt klein und ruhig ist.", "Mi ciudad es pequeña y tranquila.", [
          "Mi ciudad es tranquila y pequeña.",
        ]),
        item("u19-p1-d2", "Sag, dass deine Schwester Lehrerin ist und sehr nett.", "Mi hermana es profesora y es muy simpática.", [
          "Mi hermana es profesora y muy simpática.",
          "Mi hermana es maestra y es muy simpática.",
          "Mi hermana es maestra y muy simpática.",
        ], "Beruf ohne Artikel: es profesora. In Lateinamerika sagt man für Lehrerin oft „maestra“."),
        item("u19-p1-d3", "Sag, dass die Leute in Bilbao sehr offen sind.", "La gente de Bilbao es muy abierta.", [
          "En Bilbao la gente es muy abierta.",
          "La gente en Bilbao es muy abierta.",
        ], "„La gente“ ist Einzahl und weiblich: la gente es abierta."),
        item("u19-p1-d4", "Sag, dass der Hund deines Nachbarn riesig, aber sehr lieb ist.", "El perro de mi vecino es enorme, pero muy cariñoso.", [
          "El perro de mi vecino es enorme pero muy cariñoso.",
          "El perro de mi vecino es enorme, pero es muy cariñoso.",
        ], "Cariñoso = lieb, verschmust."),
        item("u19-p1-d5", "Sag, dass Valencia eine Stadt mit 800.000 Einwohnern ist.", "Valencia es una ciudad de ochocientos mil habitantes.", [
          "Valencia es una ciudad con ochocientos mil habitantes.",
        ], "Tausend = mil, ohne „un“: mil, dos mil, ochocientos mil. Eine Million = un millón."),
        item("u19-p1-d6", "Sag, dass dein Bruder groß und dunkelhaarig ist.", "Mi hermano es alto y moreno.", [
          "Mi hermano es alto y tiene el pelo oscuro.",
        ], "„Moreno“ = dunkelhaarig oder dunkler Teint; „rubio“ = blond."),
        item("u19-p1-d7", "Sag, dass das Viertel sehr lebendig ist.", "El barrio es muy animado.", ["El barrio tiene mucha vida."]),
        item("u19-p1-d8", "Sag, dass deine Katze sehr faul ist.", "Mi gato es muy perezoso.", [
          "Mi gata es muy perezosa.",
          "Mi gato es muy flojo.",
          "Mi gata es muy floja.",
        ], "Perezoso = faul – daher heißt das Faultier „el perezoso“. In Mexiko und Chile sagt man auch „flojo“."),
        item("u19-p1-d9", "Sag, dass deine Großeltern schon sehr alt, aber sehr aktiv sind.", "Mis abuelos son muy mayores, pero muy activos.", [
          "Mis abuelos son muy mayores pero muy activos.",
          "Mis abuelos son muy mayores, pero son muy activos.",
        ], "Für Menschen ist „mayor“ höflicher als „viejo“."),
      ],
    },
    {
      id: "u19-p2",
      frame: "Estoy ___.",
      meaningDe: "So sagst du, wie es dir gerade geht (estar).",
      noteDe:
        "„Estar“ für Zustände, die sich ändern: estoy cansado, está resfriada, estamos contentos. Das Adjektiv passt sich an: cansado (Mann) / cansada (Frau).",
      dialogueExamples: ["Estoy un poco cansado", "estoy resfriada", "Estoy muy contento"],
      drills: [
        item("u19-p2-d1", "Sag, dass du heute sehr müde bist.", "Hoy estoy muy cansado.", [
          "Hoy estoy muy cansada.",
          "Estoy muy cansado hoy.",
          "Estoy muy cansada hoy.",
        ], "Frauen sagen „cansada“."),
        item("u19-p2-d2", "Sag, dass deine Freundin erkältet ist.", "Mi amiga está resfriada.", [
          "Mi amiga está constipada.",
        ], "In Spanien sagt man auch „está constipada“ – das heißt erkältet."),
        item("u19-p2-d3", "Sag: Wir sind sehr zufrieden mit der Wohnung.", "Estamos muy contentos con el piso.", [
          "Estamos muy contentas con el piso.",
          "Estamos muy contentos con el apartamento.",
          "Estamos muy contentas con el apartamento.",
          "Estamos muy contentos con el departamento.",
          "Estamos muy contentas con el departamento.",
        ], "Wohnung: „el piso“ (Spanien), „el apartamento“ oder „el departamento“ (Lateinamerika)."),
        item("u19-p2-d4", "Sag, dass du nervös bist.", "Estoy nervioso.", [
          "Estoy nerviosa.",
          "Estoy un poco nervioso.",
          "Estoy un poco nerviosa.",
        ], "Frauen sagen „nerviosa“."),
        item("u19-p2-d5", "Sag, dass dein Hund krank ist.", "Mi perro está enfermo.", ["Mi perra está enferma."], "Krank sein ist ein Zustand → estar."),
        item("u19-p2-d6", "Frag jemanden (du), wie es ihm oder ihr heute geht.", "¿Cómo estás hoy?", ["¿Qué tal estás hoy?", "¿Cómo estás?"]),
        item("u19-p2-d7", "Sag, dass das Museum heute geschlossen ist.", "Hoy el museo está cerrado.", [
          "El museo está cerrado hoy.",
          "El museo hoy está cerrado.",
        ]),
        item("u19-p2-d8", "Sag, dass deine Eltern im Urlaub sind.", "Mis padres están de vacaciones.", [], "„Estar de vacaciones“ = im Urlaub sein."),
        item("u19-p2-d9", "Sag, dass die Suppe kalt ist.", "La sopa está fría.", [], "Wie das Essen gerade ist → estar."),
      ],
    },
    {
      id: "u19-p3",
      frame: "___ está en ___.",
      meaningDe: "So sagst du, wo etwas liegt (estar).",
      noteDe:
        "Wo etwas ist, sagt man immer mit „estar“ – auch bei Städten und Gebäuden: Bilbao está en el norte. de + el = del: cerca del mar, al lado del río.",
      dialogueExamples: ["Está en el norte, cerca del mar", "Está al lado del río"],
      drills: [
        item("u19-p3-d1", "Sag, dass das Museum neben dem Fluss liegt.", "El museo está al lado del río.", [
          "El museo está junto al río.",
        ]),
        item("u19-p3-d2", "Sag, dass Bilbao im Norden von Spanien liegt.", "Bilbao está en el norte de España."),
        item("u19-p3-d3", "Sag, dass deine Wohnung nah am Bahnhof liegt.", "Mi piso está cerca de la estación.", [
          "Mi apartamento está cerca de la estación.",
          "Mi departamento está cerca de la estación.",
          "Mi piso está cerca de la estación de tren.",
        ], "Wohnung: „el piso“ (Spanien), „el apartamento“ oder „el departamento“ (Lateinamerika)."),
        item("u19-p3-d4", "Sag, dass der Zoo am Stadtrand liegt.", "El zoo está en las afueras de la ciudad.", [
          "El zoológico está en las afueras de la ciudad.",
          "El zoo está en las afueras.",
        ], "„Las afueras“ = der Stadtrand."),
        item("u19-p3-d5", "Frag, wo das Rathaus ist.", "¿Dónde está el ayuntamiento?", [
          "¿Dónde está la alcaldía?",
          "¿Dónde está la municipalidad?",
        ], "Rathaus: „el ayuntamiento“ (Spanien), „la alcaldía“ oder „la municipalidad“ (Lateinamerika)."),
        item("u19-p3-d6", "Sag, dass Panamá zwischen Costa Rica und Kolumbien liegt.", "Panamá está entre Costa Rica y Colombia."),
        item("u19-p3-d7", "Sag, dass der Strand zehn Minuten vom Zentrum entfernt ist.", "La playa está a diez minutos del centro.", [], "Entfernung mit „a“: está a diez minutos, está a dos kilómetros."),
        item("u19-p3-d8", "Sag, dass die Bäckerei gegenüber der Kirche liegt.", "La panadería está enfrente de la iglesia.", [
          "La panadería está frente a la iglesia.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Videoanruf mit deiner Gastfamilie in Quito (Ecuador): Die Gastmutter möchte dich vor deiner Ankunft kennenlernen.",
    turns: [
      {
        partnerEs: "¡Hola! Por fin te conocemos. ¿Cómo estás?",
        partnerDe: "Hallo! Endlich lernen wir dich kennen. Wie geht es dir?",
        learner: item("u19-r1", "Sag, dass es dir sehr gut geht, du aber ein bisschen nervös bist.", "Estoy muy bien, pero un poco nervioso.", [
          "Estoy muy bien, pero un poco nerviosa.",
          "Muy bien, pero estoy un poco nervioso.",
          "Muy bien, pero estoy un poco nerviosa.",
        ], "Nervös sein ist ein Zustand → estar. Frauen sagen „nerviosa“."),
      },
      {
        partnerEs: "No te preocupes. Cuéntanos, ¿cómo eres?",
        partnerDe: "Keine Sorge. Erzähl mal, wie bist du so?",
        learner: item("u19-r2", "Sag, dass du ziemlich ruhig bist, aber sehr gern redest.", "Soy bastante tranquilo, pero me gusta mucho hablar.", [
          "Soy bastante tranquila, pero me gusta mucho hablar.",
        ], "Charakter → ser. Frauen sagen „tranquila“."),
      },
      {
        partnerEs: "¡Qué bien! ¿Y cómo es tu ciudad?",
        partnerDe: "Wie schön! Und wie ist deine Stadt?",
        learner: item("u19-r3", "Sag, dass sie klein ist und im Süden von Deutschland liegt.", "Es pequeña y está en el sur de Alemania.", [
          "Mi ciudad es pequeña y está en el sur de Alemania.",
        ], "Wie sie ist → es pequeña. Wo sie liegt → está en el sur."),
      },
      {
        partnerEs: "Nuestra casa está en el centro histórico. Es antigua, pero muy bonita.",
        partnerDe: "Unser Haus liegt in der Altstadt. Es ist alt, aber sehr schön.",
        learner: item("u19-r4", "Sag, dass du dich sehr freust und große Lust hast, Quito kennenzulernen.", "Estoy muy contento. ¡Tengo muchas ganas de conocer Quito!", [
          "Estoy muy contenta. ¡Tengo muchas ganas de conocer Quito!",
          "Estoy muy contento y tengo muchas ganas de conocer Quito.",
          "Estoy muy contenta y tengo muchas ganas de conocer Quito.",
        ], "„Tener ganas de“ + Grundform = Lust haben, etwas zu tun."),
      },
    ],
  },
  forms: {
    verb: "ser",
    meaningDe: "sein (Eigenschaft, Herkunft, Beruf)",
    tenseDe: "Präsens",
    forms: ["soy", "eres", "es", "somos", "sois", "son"],
    noteDe: "Ganz unregelmäßig. „Ser“ sagt, wie jemand ist; „estar“, wie es ihm gerade geht und wo er ist.",
    paradigms: [
      { verb: "estar", meaningDe: "sein (Zustand, Ort)", forms: ["estoy", "estás", "está", "estamos", "estáis", "están"] },
    ],
    drills: [
      formDrillA2("u19-f-d1", "ser", "ich", "___ bastante tímido.", "Soy bastante tímido.", "soy", ["Soy bastante tímida."]),
      formDrillA2("u19-f-d2", "ser", "wir", "___ de Alemania y de Austria.", "Somos de Alemania y de Austria.", "somos"),
      formDrillA2("u19-f-d3", "ser", "ihr", "¿___ hermanos?", "¿Sois hermanos?", "sois", ["¿Son hermanos?"], "In Lateinamerika sagt man „ustedes son“ statt „vosotros sois“ – beides zählt."),
      formDrillA2("u19-f-d4", "ser", "sie (Mehrzahl)", "Los museos de Bilbao ___ muy famosos.", "Los museos de Bilbao son muy famosos.", "son"),
      formDrillA2("u19-f-d5", "estar", "ich", "Hoy ___ muy contento.", "Hoy estoy muy contento.", "estoy", ["Hoy estoy muy contenta."]),
      formDrillA2("u19-f-d6", "estar", "ihr", "¿Cómo ___?", "¿Cómo estáis?", "estáis", ["¿Cómo estáis vosotros?", "¿Cómo están?", "¿Cómo están ustedes?"], "In Lateinamerika: „¿Cómo están?“ – beides zählt."),
      formDrillA2("u19-f-d7", "ser", "du", "¿De dónde ___?", "¿De dónde eres?", "eres", ["¿Tú de dónde eres?", "¿De dónde eres tú?"]),
      formDrillA2("u19-f-d8", "estar", "sie (Mehrzahl)", "Las llaves ___ en la mesa.", "Las llaves están en la mesa.", "están"),
      formDrillA2("u19-f-d9", "ser", "er/sie", "Mi gata ___ muy cariñosa.", "Mi gata es muy cariñosa.", "es"),
      formDrillA2("u19-f-d10", "estar", "wir", "___ en el centro de Bilbao.", "Estamos en el centro de Bilbao.", "estamos", ["Nosotros estamos en el centro de Bilbao."]),
      formDrillA2("u19-f-d11", "ser", "sie (Mehrzahl)", "Mis vecinos ___ de Colombia.", "Mis vecinos son de Colombia.", "son"),
      formDrillA2("u19-f-d12", "estar", "er/sie", "Mi hermano ___ enfermo.", "Mi hermano está enfermo.", "está"),
      formDrillA2("u19-f-d13", "ser", "wir", "En mi familia ___ cuatro.", "En mi familia somos cuatro.", "somos", ["Somos cuatro en mi familia."], "„Somos cuatro“ = wir sind zu viert."),
    ],
  },
  freeSpeaking: {
    promptDe: "Beschreib deine Stadt: Wie ist sie, wo liegt sie, wie sind die Leute – und wie geht es dir heute?",
    modelEs:
      "Mi ciudad es pequeña, pero muy bonita. Está en el sur de Alemania, cerca de un río. La gente es tranquila y bastante simpática. Hoy estoy un poco cansado, pero estoy contento.",
    modelDe:
      "Meine Stadt ist klein, aber sehr schön. Sie liegt im Süden Deutschlands, nah an einem Fluss. Die Leute sind ruhig und ziemlich sympathisch. Heute bin ich ein bisschen müde, aber ich bin zufrieden.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u19-r1", "u19-r2", "u19-r3", "u19-r4", "u19-p1-d1", "u19-p2-d2", "u19-p3-d1"],
};
