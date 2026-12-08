import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit14: LearningUnit = {
  id: "u14",
  titleDe: "Von einer Reise erzählen",
  titleEs: "¿Qué tal el viaje?",
  scenarioDe:
    "Montagmorgen in Ciudad de Panamá. Deine Freundin Yariela will wissen, wie dein Wochenende auf den San-Blas-Inseln war.",
  goalDe:
    "Nach dieser Einheit kannst du erzählen, wohin du gefahren bist, was du gemacht hast und wie es dir gefallen hat.",
  cefrLevel: "A2",
  partnerRoleDe: "Freundin",
  dialogue: [
    { speaker: "partner", es: "¡Hola! ¿Qué tal el fin de semana en San Blas?", de: "Hallo! Wie war das Wochenende auf San Blas?" },
    { speaker: "learner", es: "¡Increíble! Fui con dos amigos.", de: "Unglaublich! Ich war mit zwei Freunden dort." },
    { speaker: "partner", es: "¿Y qué hicieron?", de: "Und was habt ihr gemacht?" },
    { speaker: "learner", es: "El sábado nadamos mucho y comimos pescado en la playa.", de: "Am Samstag sind wir viel geschwommen und haben am Strand Fisch gegessen." },
    { speaker: "partner", es: "¿Dónde durmieron?", de: "Wo habt ihr geschlafen?" },
    { speaker: "learner", es: "Dormimos en una cabaña muy sencilla, sin wifi.", de: "Wir haben in einer ganz einfachen Hütte geschlafen, ohne WLAN." },
    { speaker: "partner", es: "¿Y el domingo?", de: "Und am Sonntag?" },
    { speaker: "learner", es: "El domingo visitamos otra isla y volvimos por la tarde.", de: "Am Sonntag haben wir eine andere Insel besucht und sind am Nachmittag zurückgefahren." },
    { speaker: "partner", es: "¡Qué envidia! ¿Te gustó?", de: "Wie beneidenswert! Hat es dir gefallen?" },
    { speaker: "learner", es: "Sí, me gustó muchísimo. Fue el mejor viaje del año.", de: "Ja, sehr. Es war die beste Reise des Jahres." },
  ],
  vocabulary: [
    unitWordA2("u14-w01", "die Reise", "el viaje"),
    unitWordA2("u14-w02", "der Strand", "la playa"),
    unitWordA2("u14-w03", "die Insel", "la isla"),
    unitWordA2("u14-w04", "das Museum", "el museo"),
    unitWordA2("u14-w05", "das Wochenende", "el fin de semana"),
    unitWordA2("u14-w06", "die Ferien, der Urlaub", "las vacaciones"),
    unitWordA2("u14-w07", "der Sommer", "el verano"),
    unitWordA2("u14-w08", "gestern Abend", "anoche"),
    unitWordA2("u14-w09", "gestern", "ayer"),
    unitWordA2("u14-w10", "die Stadt", "la ciudad"),
  ],
  comprehension: [
    {
      questionDe: "Mit wem war der Gast auf San Blas?",
      optionsDe: ["Mit zwei Freunden", "Allein", "Mit der Familie"],
      correctIndex: 0,
      explanationDe:
        "„Fui con dos amigos“ = Ich war mit zwei Freunden dort. „Fui“ ist die Vergangenheit von „ir“ (fahren) – und zugleich von „ser“.",
    },
    {
      questionDe: "Wo haben sie geschlafen?",
      optionsDe: ["In einer einfachen Hütte", "In einem Hotel", "Im Zelt am Strand"],
      correctIndex: 0,
      explanationDe:
        "„Dormimos en una cabaña muy sencilla.“ Yariela fragt „¿Qué hicieron? ¿Dónde durmieron?“ – in Lateinamerika sagt man auch zu Freunden „ustedes“. In Spanien hieße es „¿Qué hicisteis?“ (vosotros).",
    },
  ],
  patterns: [
    {
      id: "u14-p1",
      frame: "Ayer visité ___. / El sábado comimos ___.",
      meaningDe: "So erzählst du, was du (oder ihr) an einem bestimmten Tag gemacht habt.",
      noteDe:
        "Die einfache Vergangenheit (pretérito indefinido) steht bei abgeschlossener Zeit: ayer, anoche, el sábado, el año pasado. Ich: -ar → -é (visité), -er/-ir → -í (comí). Wir: -amos / -imos (visitamos, comimos) – genau wie im Präsens; die Zeitangabe macht den Unterschied. So erzählt man in Spanien und Lateinamerika gleich.",
      dialogueExamples: ["nadamos mucho y comimos pescado en la playa", "visitamos otra isla"],
      drills: [
        item("u14-p1-d1", "Sag, dass du gestern das Museum besucht hast.", "Ayer visité el museo.", ["Visité el museo ayer."], "Achte auf den Akzent: visité = ich besuchte, visite = (dass) er besuche."),
        item("u14-p1-d2", "Sag, dass ihr am Samstag viel getanzt habt.", "El sábado bailamos mucho.", ["Bailamos mucho el sábado."]),
        item("u14-p1-d3", "Sag, dass du gestern Abend Fisch gegessen hast.", "Anoche comí pescado.", [
          "Comí pescado anoche.",
          "Ayer por la noche comí pescado.",
        ], "„Anoche“ = gestern Abend."),
      ],
    },
    {
      id: "u14-p2",
      frame: "Fui a ___. / Fue ___.",
      meaningDe: "So erzählst du, wohin du gefahren bist und wie es war.",
      noteDe:
        "„Ir“ und „ser“ haben in dieser Vergangenheit dieselben Formen: fui, fuiste, fue, fuimos. Fui a Panamá = Ich bin nach Panamá gefahren. Fue increíble = Es war unglaublich. Der Zusammenhang zeigt, was gemeint ist.",
      dialogueExamples: ["Fui con dos amigos", "Fue el mejor viaje del año"],
      drills: [
        item("u14-p2-d1", "Sag, dass du letztes Jahr nach Kuba gefahren bist.", "El año pasado fui a Cuba.", ["Fui a Cuba el año pasado."]),
        item("u14-p2-d2", "Sag, dass es sehr schön war.", "Fue muy bonito.", ["Fue precioso.", "Fue muy lindo."], "„Lindo“ hörst du in Lateinamerika sehr oft, in Spanien eher „bonito“."),
        item("u14-p2-d3", "Frag jemanden (du), wohin er oder sie im Urlaub gefahren ist.", "¿Adónde fuiste de vacaciones?", [
          "¿A dónde fuiste de vacaciones?",
        ]),
      ],
    },
    {
      id: "u14-p3",
      frame: "¿Te gustó? – Me gustó mucho.",
      meaningDe: "So fragst und sagst du, wie dir etwas gefallen hat.",
      noteDe:
        "„Gustar“ in der Vergangenheit: me gustó (ein Ding), me gustaron (mehrere). ¿Te gustó Panamá? – Sí, me gustó muchísimo. Me gustaron mucho las islas.",
      dialogueExamples: ["¿Te gustó?", "me gustó muchísimo"],
      drills: [
        item("u14-p3-d1", "Sag, dass dir das Essen sehr gut geschmeckt hat.", "Me gustó mucho la comida.", ["La comida me gustó mucho."]),
        item("u14-p3-d2", "Sag, dass dir die Strände sehr gefallen haben.", "Me gustaron mucho las playas.", ["Las playas me gustaron mucho."], "Mehrere → gustaron."),
        item("u14-p3-d3", "Frag jemanden (du), ob ihm oder ihr die Stadt gefallen hat.", "¿Te gustó la ciudad?"),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Du kommst zurück zu deiner Gastfamilie in Sevilla. Carmen fragt nach deinem Wochenendausflug nach Granada.",
    turns: [
      {
        partnerEs: "¡Ya estás aquí! ¿Qué tal por Granada?",
        partnerDe: "Da bist du ja! Wie war's in Granada?",
        learner: item("u14-r1", "Sag, dass es fantastisch war.", "¡Fue fantástico!", [
          "Muy bien, fue fantástico.",
          "¡Fue increíble!",
        ]),
      },
      {
        partnerEs: "¿Y qué visitaste?",
        partnerDe: "Und was hast du besichtigt?",
        learner: item("u14-r2", "Sag, dass du am Samstag die Alhambra besucht hast.", "El sábado visité la Alhambra.", [
          "Visité la Alhambra el sábado.",
          "El sábado fui a la Alhambra.",
        ]),
      },
      {
        partnerEs: "¡Qué bonita! ¿Y dónde comiste?",
        partnerDe: "Wie schön! Und wo hast du gegessen?",
        learner: item("u14-r3", "Sag, dass du in einer kleinen Bar Tapas gegessen hast.", "Comí tapas en un bar pequeño.", [
          "Comí unas tapas en un bar pequeño.",
          "Comí tapas en un pequeño bar.",
        ], "In Granada bekommst du zu jedem Getränk eine Tapa gratis."),
      },
      {
        partnerEs: "¿Y cuándo volviste?",
        partnerDe: "Und wann bist du zurückgekommen?",
        learner: item("u14-r4", "Sag, dass du gestern Abend mit dem Bus zurückgekommen bist.", "Volví anoche en autobús.", [
          "Anoche volví en autobús.",
          "Volví ayer por la noche en autobús.",
          "Volví anoche en bus.",
        ]),
      },
      {
        partnerEs: "¿Te gustó la ciudad?",
        partnerDe: "Hat dir die Stadt gefallen?",
        learner: item("u14-r5", "Sag, dass sie dir sehr gefallen hat und du wiederkommen willst.", "Me gustó muchísimo. Quiero volver.", [
          "Sí, me gustó muchísimo. Quiero volver.",
          "Me gustó mucho. Quiero volver.",
          "Sí, me gustó mucho. Quiero volver.",
        ]),
      },
    ],
  },
  forms: {
    verb: "ir",
    meaningDe: "gehen, fahren",
    tenseDe: "Indefinido",
    forms: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
    noteDe:
      "Dieselben Formen hat „ser“ im Indefinido: fue = er ging oder es war. Ohne Akzent.",
    drills: [
      formDrillA2("u14-f-d1", "ir", "wir", "___ a la playa.", "Fuimos a la playa.", "fuimos", ["Nosotros fuimos a la playa."]),
      formDrillA2("u14-f-d2", "ir", "ihr", "¿Adónde ___ de vacaciones?", "¿Adónde fuisteis de vacaciones?", "fuisteis", ["¿Adónde fueron de vacaciones?"], "In Lateinamerika sagt man „ustedes fueron“ statt „vosotros fuisteis“ – beides zählt."),
      formDrillA2("u14-f-d3", "ir", "sie (Mehrzahl)", "Mis padres ___ a Cuba.", "Mis padres fueron a Cuba.", "fueron"),
      formDrillA2("u14-f-d4", "ir", "er/sie", "Mi hermana ___ a Granada.", "Mi hermana fue a Granada.", "fue"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl von deiner letzten Reise: Wohin bist du gefahren, was hast du gemacht, und wie war es?",
    modelEs:
      "El verano pasado fui a Portugal con unos amigos. Primero visitamos Lisboa y luego fuimos a la playa. Un día comimos un pescado buenísimo en un restaurante pequeño. Fue un viaje muy bonito. Me gustó mucho.",
    modelDe:
      "Letzten Sommer bin ich mit Freunden nach Portugal gefahren. Zuerst haben wir Lissabon besichtigt, dann sind wir an den Strand gefahren. Eines Tages haben wir in einem kleinen Restaurant super leckeren Fisch gegessen. Es war eine sehr schöne Reise. Sie hat mir sehr gefallen.",
  },
  reviewItemIds: ["u14-r1", "u14-r2", "u14-r3", "u14-r4", "u14-r5", "u14-p2-d1", "u14-p3-d2"],
};
