import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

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
  vocabulary: [
    unitWord("u10-w01", "die Freizeit", "el tiempo libre"),
    unitWord("u10-w02", "lesen", "leer"),
    unitWord("u10-w03", "schwimmen", "nadar"),
    unitWord("u10-w04", "der Sport", "el deporte"),
    unitWord("u10-w05", "der Fußball", "el fútbol"),
    unitWord("u10-w06", "tanzen", "bailar"),
    unitWord("u10-w07", "kochen", "cocinar"),
    unitWord("u10-w08", "die Gitarre", "la guitarra"),
    unitWord("u10-w09", "das Kino", "el cine"),
    unitWord("u10-w10", "das Konzert", "el concierto"),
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
        unitItem("u10-p1-d4", "Sag, dass du gern reitest.", "Me gusta montar a caballo.", [
          "A mí me gusta montar a caballo.",
          "Me gusta andar a caballo.",
          "Me gusta cabalgar.",
        ], "„Montar a caballo“ sagt man in Spanien, in vielen Ländern Lateinamerikas „andar a caballo“. El caballo = das Pferd."),
        unitItem("u10-p1-d5", "Sag, dass du es liebst, mit deinem Hund spazieren zu gehen.", "Me encanta pasear con mi perro.", [
          "A mí me encanta pasear con mi perro.",
          "Me encanta caminar con mi perro.",
          "Me encanta salir con mi perro.",
        ]),
        unitItem("u10-p1-d6", "Sag, dass du nicht gern früh aufstehst.", "No me gusta levantarme temprano.", [
          "No me gusta levantarme pronto.",
          "A mí no me gusta levantarme temprano.",
        ], "Verneint steht „no“ vor „me gusta“. Das „me“ von „levantarse“ hängt an der Grundform: levantarme."),
        unitItem("u10-p1-d7", "Sag, dass du gern wanderst.", "Me gusta hacer senderismo.", [
          "Me gusta ir de excursión.",
          "Me gusta caminar por la montaña.",
          "Me gusta hacer caminatas.",
        ], "„Hacer senderismo“ ist das Wandern als Sport; in Lateinamerika hörst du oft „hacer caminatas“."),
        unitItem("u10-p1-d8", "Frag jemanden (du), ob er oder sie gern fotografiert.", "¿Te gusta hacer fotos?", [
          "¿Te gusta sacar fotos?",
          "¿Te gusta tomar fotos?",
          "¿A ti te gusta hacer fotos?",
        ], "„Hacer fotos“ (Spanien), „sacar fotos“ oder „tomar fotos“ (Lateinamerika)."),
        unitItem("u10-p1-d9", "Sag, dass du Tiere liebst.", "Me encantan los animales.", ["A mí me encantan los animales."], "Bei mehreren Dingen (nicht Tätigkeiten) steht die Mehrzahl: me encantan los animales, me gustan los gatos."),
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
        unitItem("u10-p2-d4", "Sag, dass du Klavier spielst.", "Toco el piano.", ["Yo toco el piano."]),
        unitItem("u10-p2-d5", "Sag, dass du freitags Volleyball spielst.", "Juego al voleibol los viernes.", [
          "Los viernes juego al voleibol.",
          "Juego voleibol los viernes.",
          "Los viernes juego voleibol.",
          "Juego al vóley los viernes.",
          "Los viernes juego al vóley.",
        ]),
        unitItem("u10-p2-d6", "Frag jemanden (du), ob er oder sie ein Instrument spielt.", "¿Tocas algún instrumento?", ["¿Tocas un instrumento?"]),
        unitItem("u10-p2-d7", "Sag, dass du nicht gut Schach spielst.", "No juego bien al ajedrez.", ["No juego bien ajedrez.", "Juego mal al ajedrez."]),
        unitItem("u10-p2-d8", "Sag, dass du mit deinen Kindern Karten spielst.", "Juego a las cartas con mis hijos.", [
          "Con mis hijos juego a las cartas.",
          "Juego cartas con mis hijos.",
        ], "a + las cartas: juego a las cartas."),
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
        unitItem("u10-p3-d4", "Frag jemanden (du), ob er oder sie am Samstag Tennis spielen will.", "¿Quieres jugar al tenis el sábado?", [
          "¿Quieres jugar tenis el sábado?",
          "¿El sábado quieres jugar al tenis?",
        ]),
        unitItem("u10-p3-d5", "Frag jemanden (du), ob er oder sie mit dir in den Zoo gehen will.", "¿Quieres ir al zoo conmigo?", [
          "¿Quieres venir al zoo conmigo?",
          "¿Quieres ir al zoológico conmigo?",
          "¿Quieres ir conmigo al zoo?",
        ], "„El zoo“ ist kurz für „el zoológico“. a + el → al."),
        unitItem("u10-p3-d6", "Frag jemanden (du), ob er oder sie um acht etwas trinken gehen will.", "¿Quieres tomar algo a las ocho?", [
          "¿Quieres ir a tomar algo a las ocho?",
          "¿Quieres tomar algo conmigo a las ocho?",
        ], "„Tomar algo“ = etwas trinken gehen."),
        unitItem("u10-p3-d7", "Sag kurz zu: Okay, abgemacht!", "¡Vale, de acuerdo!", ["¡Vale!", "¡De acuerdo!", "¡Dale!"], "„¡Vale!“ sagt man in Spanien, „¡Dale!“ in vielen Ländern Lateinamerikas."),
        unitItem("u10-p3-d8", "Sag höflich ab: Tut mir leid, ich kann nicht.", "Lo siento, no puedo.", ["Lo siento, pero no puedo.", "Perdona, no puedo."]),
        unitItem("u10-p3-d9", "Frag zwei Freunde (ihr), ob sie mitkommen wollen.", "¿Queréis venir?", [
          "¿Queréis venir conmigo?",
          "¿Quieren venir?",
          "¿Quieren venir conmigo?",
        ], "In Lateinamerika: „¿Quieren venir?“ (ustedes) – beides zählt."),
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
  forms: {
    verb: "jugar",
    meaningDe: "spielen",
    tenseDe: "Präsens",
    forms: ["juego", "juegas", "juega", "jugamos", "jugáis", "juegan"],
    noteDe:
      "u → ue – das einzige Verb mit diesem Wechsel. Spiele mit „a“: juego al tenis. In Lateinamerika oft ohne: juego tenis. Hacer und salir haben nur bei „yo“ ein -g: hago, salgo.",
    paradigms: [
      { verb: "hacer", meaningDe: "machen", forms: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"] },
      { verb: "salir", meaningDe: "ausgehen, hinausgehen", forms: ["salgo", "sales", "sale", "salimos", "salís", "salen"] },
    ],
    drills: [
      formDrill("u10-f-d1", "jugar", "wir", "___ al tenis los sábados.", "Jugamos al tenis los sábados.", "jugamos", ["Jugamos tenis los sábados.", "Nosotros jugamos al tenis los sábados."]),
      formDrill("u10-f-d2", "jugar", "ihr", "¿___ al fútbol?", "¿Jugáis al fútbol?", "jugáis", ["¿Jugáis fútbol?", "¿Vosotros jugáis al fútbol?", "¿Juegan al fútbol?", "¿Juegan fútbol?", "¿Ustedes juegan al fútbol?"], "In Lateinamerika sagt man „ustedes juegan“ statt „vosotros jugáis“ – beides zählt."),
      formDrill("u10-f-d3", "jugar", "sie (Mehrzahl)", "Mis hijos ___ al baloncesto.", "Mis hijos juegan al baloncesto.", "juegan", ["Mis hijos juegan baloncesto."]),
      formDrill("u10-f-d4", "jugar", "er/sie", "Mi hermana ___ al fútbol.", "Mi hermana juega al fútbol.", "juega", ["Mi hermana juega fútbol."]),
      formDrill("u10-f-d5", "hacer", "du", "¿Qué ___ los fines de semana?", "¿Qué haces los fines de semana?", "haces", ["¿Tú qué haces los fines de semana?"]),
      formDrill("u10-f-d6", "hacer", "ich", "Los domingos ___ deporte.", "Los domingos hago deporte.", "hago", ["Los domingos yo hago deporte."]),
      formDrill("u10-f-d7", "salir", "wir", "___ los viernes por la noche.", "Salimos los viernes por la noche.", "salimos", ["Nosotros salimos los viernes por la noche."]),
      formDrill("u10-f-d8", "salir", "ihr", "¿___ esta noche?", "¿Salís esta noche?", "salís", ["¿Vosotros salís esta noche?", "¿Salen esta noche?", "¿Ustedes salen esta noche?"], "In Lateinamerika: „ustedes salen“ – beides zählt."),
      formDrill("u10-f-d9", "hacer", "sie (Mehrzahl)", "Mis amigos ___ yoga.", "Mis amigos hacen yoga.", "hacen"),
      formDrill("u10-f-d10", "salir", "ich", "___ con el perro a las siete.", "Salgo con el perro a las siete.", "salgo", ["Yo salgo con el perro a las siete."]),
      formDrill("u10-f-d11", "jugar", "du", "¿___ al ajedrez?", "¿Juegas al ajedrez?", "juegas", ["¿Juegas ajedrez?", "¿Tú juegas al ajedrez?"]),
      formDrill("u10-f-d12", "hacer", "ihr", "¿Qué ___ hoy?", "¿Qué hacéis hoy?", "hacéis", ["¿Vosotros qué hacéis hoy?", "¿Qué hacen hoy?", "¿Ustedes qué hacen hoy?"], "In Lateinamerika: „ustedes hacen“ – beides zählt."),
      formDrill("u10-f-d13", "bailar", "sie (Mehrzahl)", "Mis padres ___ salsa.", "Mis padres bailan salsa.", "bailan"),
      formDrill("u10-f-d14", "nadar", "wir", "___ en el mar.", "Nadamos en el mar.", "nadamos", ["Nosotros nadamos en el mar."]),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl, was du in deiner Freizeit machst – und lade jemanden zu etwas ein.",
    modelEs:
      "En mi tiempo libre me gusta leer y nadar. Los domingos juego al fútbol con unos amigos. También toco un poco la guitarra. ¿Quieres venir al cine conmigo el sábado?",
    modelDe:
      "In meiner Freizeit lese und schwimme ich gern. Sonntags spiele ich mit Freunden Fußball. Außerdem spiele ich ein bisschen Gitarre. Willst du am Samstag mit mir ins Kino gehen?",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u10-r1", "u10-r2", "u10-r3", "u10-r4", "u10-p1-d1", "u10-p2-d2", "u10-p3-d1"],
};
