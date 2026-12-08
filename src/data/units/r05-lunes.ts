import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 } from "./helpers";

/** Repaso 5 (REP-001): u13 Oficina · u14 Viaje · u15 Planes. */
export const repaso05: LearningUnit = {
  id: "r05",
  kind: "repaso",
  recycles: ["u13", "u14", "u15"],
  titleDe: "Wiederholung: Montag im Büro",
  titleEs: "Repaso · Lunes en la oficina",
  scenarioDe:
    "Montagmorgen in einem Büro in Madrid. Deine Kollegin Laura will wissen, wie dein Wochenende war und was diese Woche ansteht.",
  goalDe:
    "Nach dieser Wiederholung kannst du Perfekt, Indefinido und „ir a“ in einem Gespräch mischen: was war, was schon passiert ist und was kommt.",
  cefrLevel: "A2",
  partnerRoleDe: "Kollegin",
  dialogue: [
    { speaker: "partner", es: "¡Buenos días! ¿Qué tal el fin de semana?", de: "Guten Morgen! Wie war das Wochenende?" },
    { speaker: "learner", es: "Muy bien. El sábado fui a Toledo con unos amigos.", de: "Sehr gut. Am Samstag bin ich mit Freunden nach Toledo gefahren." },
    { speaker: "partner", es: "¡Qué bien! ¿Y qué tal?", de: "Wie schön! Und, wie war's?" },
    { speaker: "learner", es: "Fue precioso. Visitamos la catedral y comimos en un restaurante pequeño.", de: "Es war wunderschön. Wir haben die Kathedrale besichtigt und in einem kleinen Restaurant gegessen." },
    { speaker: "partner", es: "Oye, ¿ya has leído el correo del jefe?", de: "Sag mal, hast du die E-Mail vom Chef schon gelesen?" },
    { speaker: "learner", es: "Todavía no. ¿Es importante?", de: "Noch nicht. Ist sie wichtig?" },
    { speaker: "partner", es: "Sí, esta semana vamos a tener una reunión con los clientes de México.", de: "Ja, diese Woche haben wir ein Meeting mit den Kunden aus Mexiko." },
    { speaker: "learner", es: "¿Ah, sí? Nunca he trabajado con clientes de México.", de: "Ach ja? Ich habe noch nie mit Kunden aus Mexiko gearbeitet." },
    { speaker: "partner", es: "Son muy simpáticos. ¿Qué vas a hacer esta tarde?", de: "Sie sind sehr nett. Was machst du heute Nachmittag?" },
    { speaker: "learner", es: "Voy a preparar la presentación. Te voy a mandar el informe mañana.", de: "Ich bereite die Präsentation vor. Den Bericht schicke ich dir morgen." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Was hat der Gast am Samstag gemacht?",
      optionsDe: ["Er war in Toledo", "Er hat gearbeitet", "Er war im Kino"],
      correctIndex: 0,
      explanationDe: "„El sábado fui a Toledo“ – abgeschlossene Zeit (el sábado) → Indefinido.",
    },
    {
      questionDe: "Was steht diese Woche an?",
      optionsDe: ["Ein Meeting mit Kunden aus Mexiko", "Eine Reise nach Mexiko", "Ein Fest im Büro"],
      correctIndex: 0,
      explanationDe: "„Vamos a tener una reunión“ – ir a + Infinitiv für das, was geplant ist.",
    },
  ],
  patterns: [
    {
      id: "r05-p1",
      sourceUnitId: "u13",
      frame: "¿Ya has ___? – Todavía no.",
      meaningDe: "Fragen und sagen, was bis jetzt (schon / noch nicht) passiert ist.",
      noteDe:
        "Perfekt für heute, diese Woche, schon, noch nicht – so in Spanien. In Lateinamerika hört man hier oft das Indefinido: ¿Ya leíste …?",
      dialogueExamples: ["¿ya has leído el correo del jefe?", "Todavía no"],
      drills: [
        unitItemA2("r05-p1-d1", "Frag Laura (du), ob sie den Bericht schon geschrieben hat.", "¿Ya has escrito el informe?", [
          "Laura, ¿ya has escrito el informe?",
          "¿Has escrito ya el informe?",
          "¿Ya escribiste el informe?",
        ]),
        unitItemA2("r05-p1-d2", "Sag, dass du noch nicht gegessen hast.", "Todavía no he comido.", [
          "Aún no he comido.",
          "Todavía no comí.",
        ]),
        unitItemA2("r05-p1-d3", "Sag, dass du schon mit dem Chef gesprochen hast.", "Ya he hablado con el jefe.", [
          "He hablado ya con el jefe.",
          "Ya hablé con el jefe.",
        ]),
      ],
    },
    {
      id: "r05-p2",
      sourceUnitId: "u14",
      frame: "Fui a ___. / Fue ___.",
      meaningDe: "Von abgeschlossenen Ereignissen erzählen.",
      noteDe: "„Fui“ (ich ging, fuhr) und „fue“ (es war) – Indefinido für ayer, el sábado, el verano pasado.",
      dialogueExamples: ["fui a Toledo", "Fue precioso"],
      drills: [
        unitItemA2("r05-p2-d1", "Sag, dass du am Sonntag ins Museum gegangen bist.", "El domingo fui al museo.", [
          "Fui al museo el domingo.",
        ]),
        unitItemA2("r05-p2-d2", "Sag, dass das Konzert fantastisch war.", "El concierto fue fantástico.", [
          "Fue fantástico el concierto.",
        ]),
        unitItemA2("r05-p2-d3", "Frag Laura (du), wohin sie im Sommer gefahren ist.", "¿Adónde fuiste en verano?", [
          "Laura, ¿adónde fuiste en verano?",
          "¿Adónde fuiste el verano pasado?",
        ]),
      ],
    },
    {
      id: "r05-p3",
      sourceUnitId: "u15",
      frame: "Voy a ___.",
      meaningDe: "Sagen, was du vorhast.",
      noteDe: "„Ir a“ + Infinitiv: voy a, vas a, vamos a. Mit Pronomen: te voy a mandar … oder voy a mandarte …",
      dialogueExamples: ["vamos a tener una reunión", "Voy a preparar la presentación"],
      drills: [
        unitItemA2("r05-p3-d1", "Sag, dass du heute Nachmittag die Präsentation vorbereitest.", "Esta tarde voy a preparar la presentación.", [
          "Voy a preparar la presentación esta tarde.",
        ]),
        unitItemA2("r05-p3-d2", "Sag, dass ihr (wir) morgen eine Besprechung habt.", "Mañana vamos a tener una reunión.", [
          "Vamos a tener una reunión mañana.",
        ]),
        unitItemA2("r05-p3-d3", "Sag Laura (du), dass du ihr den Bericht schickst.", "Te voy a mandar el informe.", [
          "Voy a mandarte el informe.",
          "Te voy a enviar el informe.",
          "Voy a enviarte el informe.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Videocall mit Daniel, einem Kunden aus Ciudad de México. Er spricht dich mit „usted“ an.",
    turns: [
      {
        partnerEs: "Buenos días. ¿Ya ha recibido nuestro correo?",
        partnerDe: "Guten Morgen. Haben Sie unsere E-Mail schon bekommen?",
        learner: unitItemA2("r05-r1", "Sag ja – du hast sie heute gelesen.", "Sí, lo he leído hoy.", [
          "Sí, hoy lo he leído.",
          "Sí, lo leí hoy.",
        ], "„El correo“ ist männlich – deshalb „lo“."),
      },
      {
        partnerEs: "Perfecto. ¿Y qué tal su viaje a Barcelona la semana pasada?",
        partnerDe: "Perfekt. Und wie war Ihre Reise nach Barcelona letzte Woche?",
        learner: unitItemA2("r05-r2", "Sag, dass die Reise sehr gut war.", "El viaje fue muy bueno.", [
          "Fue un viaje muy bueno.",
          "Fue muy bueno.",
        ]),
      },
      {
        partnerEs: "Me alegro. ¿Ha estado usted alguna vez en México?",
        partnerDe: "Das freut mich. Waren Sie schon einmal in Mexiko?",
        learner: unitItemA2("r05-r3", "Sag, dass du noch nie in Mexiko warst.", "No, nunca he estado en México.", [
          "Nunca he estado en México.",
          "No, nunca estuve en México.",
        ]),
      },
      {
        partnerEs: "Pues tiene que venir. ¿Y qué planes tienen para el proyecto?",
        partnerDe: "Dann müssen Sie kommen. Und welche Pläne haben Sie für das Projekt?",
        learner: unitItemA2("r05-r4", "Sag, dass ihr (wir) nächste Woche einen neuen Plan vorstellt.", "La semana que viene vamos a presentar un plan nuevo.", [
          "Vamos a presentar un plan nuevo la semana que viene.",
          "La próxima semana vamos a presentar un plan nuevo.",
          "La semana que viene vamos a presentar un nuevo plan.",
          "Vamos a presentar un nuevo plan la semana que viene.",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Freitag im Büro: Erzähl, was du letztes Wochenende gemacht hast, was du diese Woche schon (oder noch nicht) erledigt hast und was du nächste Woche vorhast.",
    modelEs:
      "El fin de semana pasado fui a Toledo con unos amigos. Fue precioso. Esta semana he hablado con dos clientes, pero todavía no he terminado el informe. La semana que viene voy a preparar la presentación.",
    modelDe:
      "Letztes Wochenende bin ich mit Freunden nach Toledo gefahren. Es war wunderschön. Diese Woche habe ich mit zwei Kunden gesprochen, aber den Bericht habe ich noch nicht fertig. Nächste Woche bereite ich die Präsentation vor.",
  },
  reviewItemIds: ["r05-r1", "r05-r2", "r05-r3", "r05-r4", "r05-p1-d2", "r05-p2-d1"],
};
