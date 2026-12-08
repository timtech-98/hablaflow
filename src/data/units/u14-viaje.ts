import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item } from "./helpers";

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
  reviewItemIds: ["u14-r1", "u14-r2", "u14-r3", "u14-r4", "u14-r5", "u14-p2-d1", "u14-p3-d2"],
};
