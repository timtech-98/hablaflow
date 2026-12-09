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
        item("u14-p1-d4", "Sag, dass ihr gestern am Strand Schildkröten gesehen habt.", "Ayer vimos tortugas en la playa.", [
          "Vimos tortugas en la playa ayer.",
          "Ayer vimos unas tortugas en la playa.",
        ], "La tortuga = die Schildkröte. „Ver“ ist hier ohne Akzent: vi, viste, vio, vimos."),
        item("u14-p1-d5", "Sag, dass du am Montag um sieben aufgestanden bist.", "El lunes me levanté a las siete.", ["Me levanté a las siete el lunes."]),
        item("u14-p1-d6", "Sag, dass ihr am Sonntag im Meer geschwommen seid.", "El domingo nadamos en el mar.", ["Nadamos en el mar el domingo."]),
        item("u14-p1-d7", "Sag, dass du letzte Woche viele Fotos gemacht hast.", "La semana pasada saqué muchas fotos.", [
          "Saqué muchas fotos la semana pasada.",
          "La semana pasada hice muchas fotos.",
          "La semana pasada tomé muchas fotos.",
        ], "„Sacar“ → saqué: c wird qu, damit es wie „k“ klingt."),
        item("u14-p1-d8", "Sag, dass du gestern um elf Uhr abends gegessen hast.", "Anoche cené a las once.", ["Cené a las once anoche."], "„Cenar“ = zu Abend essen. In Spanien isst man oft erst um zehn oder elf."),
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
        item("u14-p2-d4", "Sag, dass ihr im August nach Panamá gefahren seid.", "En agosto fuimos a Panamá.", ["Fuimos a Panamá en agosto."]),
        item("u14-p2-d5", "Sag, dass es ein toller Urlaub war.", "Fueron unas vacaciones estupendas.", [
          "Fueron unas vacaciones geniales.",
          "Fueron unas vacaciones muy bonitas.",
        ], "„Las vacaciones“ ist Mehrzahl → fueron."),
        item("u14-p2-d6", "Frag jemanden (du), wie die Reise war.", "¿Qué tal fue el viaje?", ["¿Cómo fue el viaje?"]),
        item("u14-p2-d7", "Sag, dass du mit deiner Schwester in den Zoo gegangen bist.", "Fui al zoo con mi hermana.", [
          "Fui con mi hermana al zoo.",
          "Fui al zoológico con mi hermana.",
        ]),
        item("u14-p2-d8", "Sag, dass es sehr anstrengend war.", "Fue muy cansado.", ["Fue agotador.", "Fue muy agotador."], "„Cansado“ = anstrengend (für eine Sache) oder müde (für eine Person)."),
        item("u14-p2-d9", "Sag, dass du um fünf Uhr morgens zum Flughafen gefahren bist.", "Fui al aeropuerto a las cinco de la mañana.", [
          "A las cinco de la mañana fui al aeropuerto.",
        ], "„De la mañana“ = morgens, „de la tarde“ = nachmittags, „de la noche“ = abends."),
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
        item("u14-p3-d4", "Sag, dass dir die Tiere im Nationalpark sehr gefallen haben.", "Me gustaron mucho los animales del parque nacional.", [
          "Los animales del parque nacional me gustaron mucho.",
        ], "Mehrere → gustaron."),
        item("u14-p3-d5", "Sag, dass dir das Hotel nicht gefallen hat.", "No me gustó el hotel.", ["El hotel no me gustó."]),
        item("u14-p3-d6", "Frag jemanden (du), ob ihm oder ihr die Museen gefallen haben.", "¿Te gustaron los museos?"),
        item("u14-p3-d7", "Sag, dass dir die Affen sehr gefallen haben.", "Me gustaron mucho los monos.", ["Los monos me gustaron mucho."], "El mono = der Affe. In Costa Rica hörst du morgens die Brüllaffen: los monos aulladores."),
        item("u14-p3-d8", "Sag, dass dir das Konzert sehr gefallen hat.", "Me gustó mucho el concierto.", ["El concierto me gustó mucho.", "Me encantó el concierto."]),
        item("u14-p3-d9", "Frag eine Frau (Sie), ob ihr das Essen geschmeckt hat.", "¿Le gustó la comida?", ["¿Le ha gustado la comida?"], "Sie (usted) → le gustó."),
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
      "Dieselben Formen hat „ser“ im Indefinido: fue = er ging oder es war. Ohne Akzent. Regelmäßige Verben: -ar → -é, -aste, -ó …, -er/-ir → -í, -iste, -ió … Achte auf den Akzent: visitó = er besuchte, visito = ich besuche.",
    paradigms: [
      { verb: "visitar", meaningDe: "besuchen", forms: ["visité", "visitaste", "visitó", "visitamos", "visitasteis", "visitaron"] },
      { verb: "comer", meaningDe: "essen", forms: ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"] },
    ],
    drills: [
      formDrillA2("u14-f-d1", "ir", "wir", "___ a la playa.", "Fuimos a la playa.", "fuimos", ["Nosotros fuimos a la playa."]),
      formDrillA2("u14-f-d2", "ir", "ihr", "¿Adónde ___ de vacaciones?", "¿Adónde fuisteis de vacaciones?", "fuisteis", ["¿Adónde fueron de vacaciones?"], "In Lateinamerika sagt man „ustedes fueron“ statt „vosotros fuisteis“ – beides zählt."),
      formDrillA2("u14-f-d3", "ir", "sie (Mehrzahl)", "Mis padres ___ a Cuba.", "Mis padres fueron a Cuba.", "fueron"),
      formDrillA2("u14-f-d4", "ir", "er/sie", "Mi hermana ___ a Granada.", "Mi hermana fue a Granada.", "fue"),
      formDrillA2("u14-f-d5", "visitar", "wir", "Ayer ___ el museo.", "Ayer visitamos el museo.", "visitamos", ["Ayer nosotros visitamos el museo."]),
      formDrillA2("u14-f-d6", "comer", "ihr", "¿Qué ___ anoche?", "¿Qué comisteis anoche?", "comisteis", ["¿Vosotros qué comisteis anoche?", "¿Qué comieron anoche?", "¿Ustedes qué comieron anoche?"], "In Lateinamerika: „ustedes comieron“ – beides zählt."),
      formDrillA2("u14-f-d7", "visitar", "sie (Mehrzahl)", "Mis padres ___ Machu Picchu.", "Mis padres visitaron Machu Picchu.", "visitaron"),
      formDrillA2("u14-f-d8", "comer", "ich", "El viernes ___ en un restaurante cubano.", "El viernes comí en un restaurante cubano.", "comí", ["El viernes yo comí en un restaurante cubano."]),
      formDrillA2("u14-f-d9", "visitar", "du", "¿___ la catedral?", "¿Visitaste la catedral?", "visitaste", ["¿Tú visitaste la catedral?"]),
      formDrillA2("u14-f-d10", "comer", "er/sie", "Mi hermana ___ tres helados.", "Mi hermana comió tres helados.", "comió"),
      formDrillA2("u14-f-d11", "ir", "ich", "El año pasado ___ a Nicaragua.", "El año pasado fui a Nicaragua.", "fui", ["El año pasado yo fui a Nicaragua."]),
      formDrillA2("u14-f-d12", "comer", "wir", "___ a las tres.", "Comimos a las tres.", "comimos", ["Nosotros comimos a las tres."]),
      formDrillA2("u14-f-d13", "visitar", "ihr", "¿___ a vuestros abuelos?", "¿Visitasteis a vuestros abuelos?", "visitasteis", ["¿Vosotros visitasteis a vuestros abuelos?", "¿Visitaron a sus abuelos?", "¿Ustedes visitaron a sus abuelos?"], "In Lateinamerika: „ustedes visitaron a sus abuelos“ – beides zählt."),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl von deiner letzten Reise: Wohin bist du gefahren, was hast du gemacht, und wie war es?",
    modelEs:
      "El verano pasado fui a Portugal con unos amigos. Primero visitamos Lisboa y luego fuimos a la playa. Un día comimos un pescado buenísimo en un restaurante pequeño. Fue un viaje muy bonito. Me gustó mucho.",
    modelDe:
      "Letzten Sommer bin ich mit Freunden nach Portugal gefahren. Zuerst haben wir Lissabon besichtigt, dann sind wir an den Strand gefahren. Eines Tages haben wir in einem kleinen Restaurant super leckeren Fisch gegessen. Es war eine sehr schöne Reise. Sie hat mir sehr gefallen.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u14-r1", "u14-r2", "u14-r3", "u14-r4", "u14-r5", "u14-p2-d1", "u14-p3-d2"],
};
