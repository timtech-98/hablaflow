import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

export const unit10: LearningUnit = {
  id: "u10",
  titleDe: "Über Freizeit sprechen",
  titleEs: "Tiempo libre",
  scenarioDe:
    "Abends am Strand von Bocas del Toro, an der Karibikküste Panamás. Kevin, der im Hostel arbeitet, fragt dich nach deinen Hobbys.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, was du gern machst und welchen Sport du treibst, und jemanden zu etwas einladen oder eine Einladung annehmen.",
  cefrLevel: "A1",
  partnerRoleDe: "Bekannter",
  dialogue: [
    { speaker: "partner", es: "¿Y qué te gusta hacer en tu tiempo libre?", de: "Und was machst du gern in deiner Freizeit?" },
    { speaker: "learner", es: "Me gusta mucho leer y nadar.", de: "Ich lese und schwimme sehr gern." },
    { speaker: "partner", es: "¿Y practicas algún deporte?", de: "Und treibst du Sport?" },
    { speaker: "learner", es: "Sí, juego al fútbol los domingos.", de: "Ja, ich spiele sonntags Fußball." },
    { speaker: "partner", es: "¡Chévere! Aquí jugamos fútbol en la playa. ¿Te gusta surfear?", de: "Super! Hier spielen wir Fußball am Strand. Surfst du gern?" },
    { speaker: "learner", es: "No sé surfear, pero quiero aprender.", de: "Ich kann nicht surfen, aber ich will es lernen." },
    { speaker: "partner", es: "¿Quieres venir mañana conmigo? Te enseño.", de: "Willst du morgen mitkommen? Ich bring es dir bei." },
    { speaker: "learner", es: "¡Sí, me encantaría! ¿A qué hora?", de: "Ja, sehr gern! Um wie viel Uhr?" },
    { speaker: "partner", es: "A las ocho, antes del calor.", de: "Um acht, bevor es heiß wird." },
    { speaker: "learner", es: "¡Perfecto! Hasta mañana.", de: "Perfekt! Bis morgen." },
  ],
  comprehension: [
    {
      questionDe: "Wann spielt der Gast Fußball?",
      optionsDe: ["Sonntags", "Samstags", "Jeden Tag"],
      correctIndex: 0,
      explanationDe: "„Los domingos“ = sonntags. Mit Artikel in der Mehrzahl heißt ein Wochentag: immer an diesem Tag.",
    },
    {
      questionDe: "Was schlägt Kevin vor?",
      optionsDe: ["Morgen zusammen surfen", "Heute Abend Fußball spielen", "Ins Kino gehen"],
      correctIndex: 0,
      explanationDe:
        "„¿Quieres venir mañana conmigo? Te enseño.“ = Willst du morgen mitkommen? Ich bring es dir bei. „¡Chévere!“ (super) ist typisch für Panamá, Venezuela und Kolumbien.",
    },
  ],
  patterns: [
    {
      id: "u10-p1",
      frame: "Me gusta ___ (leer, nadar …).",
      meaningDe: "So sagst du, was du gern machst.",
      noteDe:
        "Nach „me gusta“ kann ein Verb in der Grundform stehen: me gusta leer, me gusta bailar. Auch bei mehreren Tätigkeiten bleibt es „gusta“: Me gusta leer y nadar. Stärker: me encanta (ich liebe es).",
      dialogueExamples: ["Me gusta mucho leer y nadar", "¿Te gusta surfear?"],
      drills: [
        unitItem("u10-p1-d1", "Sag, dass du gern tanzt.", "Me gusta bailar.", ["Me gusta mucho bailar.", "A mí me gusta bailar."]),
        unitItem("u10-p1-d2", "Sag, dass du es liebst zu kochen.", "Me encanta cocinar.", ["A mí me encanta cocinar."]),
        unitItem("u10-p1-d3", "Frag jemanden (du), ob er oder sie gern liest.", "¿Te gusta leer?", ["¿A ti te gusta leer?"]),
      ],
    },
    {
      id: "u10-p2",
      frame: "Juego al ___. / Toco ___.",
      meaningDe: "So sprichst du über Sport und Musik.",
      noteDe:
        "„Jugar“ (spielen) ändert u zu ue: juego, juegas, juega. In Spanien sagt man „jugar al fútbol“, in Lateinamerika meist „jugar fútbol“ – so wie Kevin. Ein Instrument spielt man mit „tocar“: toco la guitarra.",
      dialogueExamples: ["juego al fútbol los domingos", "Aquí jugamos fútbol en la playa"],
      drills: [
        unitItem("u10-p2-d1", "Sag, dass du samstags Tennis spielst.", "Juego al tenis los sábados.", [
          "Los sábados juego al tenis.",
          "Juego tenis los sábados.",
          "Los sábados juego tenis.",
        ]),
        unitItem("u10-p2-d2", "Sag, dass du Gitarre spielst.", "Toco la guitarra.", ["Yo toco la guitarra."], "Ein Instrument → tocar, nicht jugar."),
        unitItem("u10-p2-d3", "Frag jemanden (du), ob er oder sie Basketball spielt.", "¿Juegas al baloncesto?", [
          "¿Juegas baloncesto?",
          "¿Juegas al básquet?",
          "¿Juegas básquet?",
          "¿Juegas al básquetbol?",
          "¿Juegas básquetbol?",
        ], "Basketball heißt in Spanien „baloncesto“, in Lateinamerika „básquet“ oder „básquetbol“."),
      ],
    },
    {
      id: "u10-p3",
      frame: "¿Quieres ___?",
      meaningDe: "So lädst du jemanden ein – und sagst zu.",
      noteDe:
        "„Querer“ = wollen, mit e → ie: quiero, quieres, quiere. Danach steht die Grundform: ¿Quieres venir? ¿Quieres ir al cine? Zusagen: ¡Sí, me encantaría! oder kurz ¡Vale! (Spanien) – in vielen Ländern Lateinamerikas ¡Dale!",
      dialogueExamples: ["¿Quieres venir mañana conmigo?", "¡Sí, me encantaría!"],
      drills: [
        unitItem("u10-p3-d1", "Frag jemanden (du), ob er oder sie ins Kino gehen will.", "¿Quieres ir al cine?", ["¿Quieres ir al cine conmigo?"]),
        unitItem("u10-p3-d2", "Frag jemanden (du), ob er oder sie mitkommen will.", "¿Quieres venir conmigo?", ["¿Quieres venir?", "¿Vienes conmigo?"]),
        unitItem("u10-p3-d3", "Sag begeistert zu: Ja, sehr gern!", "¡Sí, me encantaría!", ["¡Me encantaría!", "¡Claro, me encantaría!"]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du bist in Bilbao. Deine Kollegin Ane fragt nach deinem Wochenende und lädt dich ein.",
    turns: [
      {
        partnerEs: "¿Qué haces los fines de semana?",
        partnerDe: "Was machst du am Wochenende?",
        learner: unitItem("u10-r1", "Sag, dass du gern wandern gehst.", "Me gusta hacer senderismo.", [
          "Me gusta mucho hacer senderismo.",
          "Me encanta hacer senderismo.",
          "Los fines de semana me gusta hacer senderismo.",
          "Me gusta caminar por la montaña.",
          "Me gusta hacer caminatas.",
        ], "„Hacer senderismo“ = wandern (Spanien). In Lateinamerika sagt man oft „hacer caminatas“."),
      },
      {
        partnerEs: "¡Qué bien! ¿Y practicas algún deporte?",
        partnerDe: "Wie schön! Und treibst du Sport?",
        learner: unitItem("u10-r2", "Sag, dass du mittwochs Fußball spielst.", "Juego al fútbol los miércoles.", [
          "Sí, juego al fútbol los miércoles.",
          "Los miércoles juego al fútbol.",
          "Juego fútbol los miércoles.",
          "Sí, juego fútbol los miércoles.",
          "Los miércoles juego fútbol.",
        ]),
      },
      {
        partnerEs: "Oye, el sábado hay un concierto. ¿Quieres venir?",
        partnerDe: "Hör mal, am Samstag gibt es ein Konzert. Willst du mitkommen?",
        learner: unitItem("u10-r3", "Sag begeistert zu und frag, um wie viel Uhr es ist.", "¡Sí, me encantaría! ¿A qué hora es?", [
          "Sí, me encantaría. ¿A qué hora es?",
          "¡Me encantaría! ¿A qué hora es?",
          "¡Sí, claro! ¿A qué hora es?",
          "¡Vale! ¿A qué hora es?",
          "¡Sí! ¿A qué hora es?",
        ]),
      },
      {
        partnerEs: "A las nueve. ¿Quedamos en la plaza a las ocho y media?",
        partnerDe: "Um neun. Treffen wir uns um halb neun auf dem Platz?",
        learner: unitItem("u10-r4", "Sag zu und verabschiede dich bis Samstag.", "¡Vale! Hasta el sábado.", [
          "Vale, hasta el sábado.",
          "Sí, vale. Hasta el sábado.",
          "¡Perfecto! Hasta el sábado.",
          "Perfecto, hasta el sábado.",
          "¡Dale! Hasta el sábado.",
          "Dale, hasta el sábado.",
        ], "„¡Vale!“ = okay (Spanien). In vielen Ländern Lateinamerikas sagt man „¡Dale!“."),
      },
    ],
  },
  reviewItemIds: ["u10-r1", "u10-r2", "u10-r3", "u10-r4", "u10-p1-d1", "u10-p2-d2", "u10-p3-d1"],
};
