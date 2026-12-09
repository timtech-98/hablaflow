import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit15: LearningUnit = {
  id: "u15",
  titleDe: "Pläne machen",
  titleEs: "¿Qué vas a hacer?",
  scenarioDe:
    "Letzter Tag deines Sprachkurses in Salamanca. Deine Lehrerin Lucía fragt, was du jetzt vorhast.",
  goalDe:
    "Nach dieser Einheit kannst du sagen, was du vorhast und wann, und jemandem versprechen, dass du dich meldest.",
  cefrLevel: "A2",
  partnerRoleDe: "Lehrerin",
  dialogue: [
    { speaker: "partner", es: "Bueno, es el último día del curso. ¿Qué vas a hacer ahora?", de: "So, letzter Kurstag. Was machst du jetzt?" },
    { speaker: "learner", es: "Voy a viajar por el norte de España.", de: "Ich reise durch den Norden Spaniens." },
    { speaker: "partner", es: "¡Qué bien! ¿Adónde vas a ir primero?", de: "Wie schön! Wohin fährst du zuerst?" },
    { speaker: "learner", es: "Primero voy a ir a Bilbao y luego a Santiago.", de: "Zuerst fahre ich nach Bilbao und dann nach Santiago." },
    { speaker: "partner", es: "¿Y cuándo vuelves a Alemania?", de: "Und wann fährst du zurück nach Deutschland?" },
    { speaker: "learner", es: "Pienso volver a finales de agosto.", de: "Ich habe vor, Ende August zurückzufahren." },
    { speaker: "partner", es: "¿Vas a seguir estudiando español?", de: "Lernst du weiter Spanisch?" },
    { speaker: "learner", es: "Sí, quiero hacer el nivel B1 el año que viene.", de: "Ja, nächstes Jahr will ich das Niveau B1 machen." },
    { speaker: "partner", es: "Me parece una idea estupenda. ¡Escríbeme!", de: "Das finde ich eine super Idee. Schreib mir!" },
    { speaker: "learner", es: "¡Claro! Te voy a mandar fotos.", de: "Klar! Ich schicke dir Fotos." },
  ],
  vocabulary: [
    unitWordA2("u15-w01", "der Plan", "el plan"),
    unitWordA2("u15-w02", "der Kurs", "el curso"),
    unitWordA2("u15-w03", "nächstes Jahr", "el año que viene", ["el próximo año", "el año próximo"]),
    unitWordA2("u15-w04", "die Großeltern", "los abuelos"),
    unitWordA2("u15-w05", "das Auto", "el coche", ["el carro", "el auto"], "In Lateinamerika sagt man „el carro“ oder „el auto“."),
    unitWordA2("u15-w06", "die Nachricht", "el mensaje"),
    unitWordA2("u15-w07", "die Idee", "la idea"),
    unitWordA2("u15-w08", "das Niveau", "el nivel"),
    unitWordA2("u15-w09", "morgen", "mañana"),
    unitWordA2("u15-w10", "zusammen", "juntos"),
  ],
  comprehension: [
    {
      questionDe: "Wohin fährt die Person zuerst?",
      optionsDe: ["Nach Bilbao", "Nach Santiago", "Nach Hause"],
      correctIndex: 0,
      explanationDe: "„Primero voy a ir a Bilbao y luego a Santiago.“ = Zuerst nach Bilbao, dann nach Santiago.",
    },
    {
      questionDe: "Wann will sie zurück nach Deutschland?",
      optionsDe: ["Ende August", "Anfang August", "Im September"],
      correctIndex: 0,
      explanationDe: "„A finales de agosto“ = Ende August. Anfang August hieße „a principios de agosto“.",
    },
  ],
  patterns: [
    {
      id: "u15-p1",
      frame: "Voy a ___.",
      meaningDe: "So sagst du, was du vorhast – die häufigste Zukunft im Alltag.",
      noteDe:
        "ir (voy, vas, va, vamos, van) + a + Grundform: Voy a viajar. ¿Qué vas a hacer? So spricht man in Spanien und Lateinamerika über Pläne.",
      dialogueExamples: ["Voy a viajar por el norte de España", "¿Qué vas a hacer ahora?"],
      drills: [
        item("u15-p1-d1", "Sag, dass du morgen deine Großeltern besuchst.", "Mañana voy a visitar a mis abuelos.", [
          "Voy a visitar a mis abuelos mañana.",
        ], "Vor Personen steht „a“: visitar a mis abuelos."),
        item("u15-p1-d2", "Frag jemanden (du), was er oder sie am Wochenende macht.", "¿Qué vas a hacer el fin de semana?", [
          "¿Qué vas a hacer este fin de semana?",
          "¿Qué haces el fin de semana?",
          "¿Qué haces este fin de semana?",
        ]),
        item("u15-p1-d3", "Sag, dass ihr heute Abend Paella kocht.", "Esta noche vamos a cocinar paella.", [
          "Vamos a cocinar paella esta noche.",
          "Esta noche vamos a hacer paella.",
          "Vamos a hacer paella esta noche.",
        ]),
        item("u15-p1-d4", "Sag, dass du um neun den Zug nimmst.", "Voy a coger el tren a las nueve.", [
          "A las nueve voy a coger el tren.",
          "Voy a tomar el tren a las nueve.",
          "A las nueve voy a tomar el tren.",
        ], "In Lateinamerika: „tomar el tren“."),
        item("u15-p1-d5", "Sag, dass ihr im Sommer einen Hund adoptieren werdet.", "En verano vamos a adoptar un perro.", [
          "Vamos a adoptar un perro en verano.",
        ]),
        item("u15-p1-d6", "Frag jemanden (du), wann er oder sie zurückkommt.", "¿Cuándo vas a volver?", ["¿Cuándo vas a regresar?"], "„Regresar“ hörst du in Lateinamerika öfter als „volver“."),
        item("u15-p1-d7", "Sag, dass du nächste Woche tauchen lernst.", "La semana que viene voy a aprender a bucear.", [
          "Voy a aprender a bucear la semana que viene.",
          "La próxima semana voy a aprender a bucear.",
          "Voy a aprender a bucear la próxima semana.",
        ], "„Aprender a“ + Grundform: aprender a bucear."),
        item("u15-p1-d8", "Sag, dass es morgen regnet.", "Mañana va a llover.", ["Va a llover mañana."]),
        item("u15-p1-d9", "Sag, dass du drei Wochen bleibst.", "Voy a quedarme tres semanas.", ["Me voy a quedar tres semanas."], "Das „me“ von „quedarse“ steht vorn oder hängt an der Grundform."),
      ],
    },
    {
      id: "u15-p2",
      frame: "Pienso ___. / Quiero ___.",
      meaningDe: "So sprichst du über Absichten und Wünsche.",
      noteDe:
        "„Pensar“ + Grundform = vorhaben (e → ie: pienso, piensas). „Querer“ + Grundform = wollen. Zeitangaben: mañana, la semana que viene, el año que viene, a finales de agosto. In Lateinamerika hört man öfter „el próximo año“ – beides ist richtig.",
      dialogueExamples: ["Pienso volver a finales de agosto", "quiero hacer el nivel B1 el año que viene"],
      drills: [
        item("u15-p2-d1", "Sag, dass du vorhast, nächstes Jahr in Spanien zu leben.", "Pienso vivir en España el año que viene.", [
          "El año que viene pienso vivir en España.",
          "Pienso vivir en España el próximo año.",
          "El próximo año pienso vivir en España.",
        ]),
        item("u15-p2-d2", "Sag, dass du nächste Woche einen Kurs machen willst.", "Quiero hacer un curso la semana que viene.", [
          "La semana que viene quiero hacer un curso.",
          "Quiero hacer un curso la próxima semana.",
          "La próxima semana quiero hacer un curso.",
        ]),
        item("u15-p2-d3", "Sag, dass du nicht vorhast, mit dem Auto zu fahren.", "No pienso ir en coche.", [
          "No pienso ir en carro.",
          "No pienso ir en auto.",
        ], "In Lateinamerika sagt man „carro“ oder „auto“ statt „coche“."),
        item("u15-p2-d4", "Sag, dass du vorhast, im Juli nach Costa Rica zu fliegen.", "Pienso volar a Costa Rica en julio.", [
          "En julio pienso volar a Costa Rica.",
          "Pienso ir a Costa Rica en julio.",
          "En julio pienso ir a Costa Rica.",
        ]),
        item("u15-p2-d5", "Sag, dass du Wale sehen willst.", "Quiero ver ballenas.", ["Quiero ver las ballenas."], "La ballena = der Wal."),
        item("u15-p2-d6", "Frag jemanden (du), was er oder sie vorhat.", "¿Qué piensas hacer?"),
        item("u15-p2-d7", "Sag, dass du nicht vorhast, früh aufzustehen.", "No pienso levantarme temprano.", [
          "No pienso levantarme pronto.",
          "No me pienso levantar temprano.",
        ]),
        item("u15-p2-d8", "Sag, dass ihr ein Haus mit Garten kaufen wollt.", "Queremos comprar una casa con jardín."),
        item("u15-p2-d9", "Sag, dass du zwei Monate durch Lateinamerika reisen willst.", "Quiero viajar dos meses por Latinoamérica.", [
          "Quiero viajar por Latinoamérica dos meses.",
          "Quiero viajar dos meses por América Latina.",
          "Quiero viajar por América Latina dos meses.",
        ]),
      ],
    },
    {
      id: "u15-p3",
      frame: "Te voy a ___.",
      meaningDe: "So sagst du, was du für jemanden tun wirst.",
      noteDe:
        "Die kleinen Wörter me, te, le, nos stehen vor dem konjugierten Verb – oder hängen an der Grundform: Te voy a mandar fotos = Voy a mandarte fotos. Beides ist richtig. Bei der Aufforderung hängen sie hinten: ¡Escríbeme!",
      dialogueExamples: ["Te voy a mandar fotos", "¡Escríbeme!"],
      drills: [
        item("u15-p3-d1", "Sag zu einem Freund, dass du ihn morgen anrufst.", "Te voy a llamar mañana.", [
          "Mañana te voy a llamar.",
          "Voy a llamarte mañana.",
          "Mañana voy a llamarte.",
          "Te llamo mañana.",
          "Mañana te llamo.",
        ]),
        item("u15-p3-d2", "Sag zu einer Freundin, dass du ihr eine Nachricht schreibst.", "Te voy a escribir un mensaje.", [
          "Voy a escribirte un mensaje.",
          "Te escribo un mensaje.",
        ]),
        item("u15-p3-d3", "Frag eine Freundin, ob sie dir die Fotos schickt.", "¿Me vas a mandar las fotos?", [
          "¿Vas a mandarme las fotos?",
          "¿Me mandas las fotos?",
          "¿Me vas a enviar las fotos?",
          "¿Vas a enviarme las fotos?",
        ]),
        item("u15-p3-d4", "Sag zu einer Freundin, dass du sie um acht abholst.", "Te voy a recoger a las ocho.", [
          "Voy a recogerte a las ocho.",
          "Te recojo a las ocho.",
          "Te voy a buscar a las ocho.",
          "Voy a buscarte a las ocho.",
        ], "Abholen: „recoger“ (Spanien), in Lateinamerika oft „buscar“."),
        item("u15-p3-d5", "Sag zu einem Freund, dass du ihm ein Foto von deiner Katze schickst.", "Te voy a mandar una foto de mi gato.", [
          "Voy a mandarte una foto de mi gato.",
          "Te voy a enviar una foto de mi gato.",
          "Te voy a mandar una foto de mi gata.",
          "Voy a mandarte una foto de mi gata.",
        ]),
        item("u15-p3-d6", "Sag zu einer Freundin, dass du ihr hilfst.", "Te voy a ayudar.", ["Voy a ayudarte.", "Te ayudo."]),
        item("u15-p3-d7", "Frag einen Freund, ob er dich morgen anruft.", "¿Me vas a llamar mañana?", [
          "¿Vas a llamarme mañana?",
          "¿Mañana me vas a llamar?",
          "¿Me llamas mañana?",
        ]),
        item("u15-p3-d8", "Sag zu einem Freund, dass du ihm die Stadt zeigst.", "Te voy a enseñar la ciudad.", [
          "Voy a enseñarte la ciudad.",
          "Te voy a mostrar la ciudad.",
          "Voy a mostrarte la ciudad.",
        ], "Zeigen: „enseñar“ (Spanien) oder „mostrar“ (überall)."),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du bist in La Habana (Kuba). Deine Bekannte Dayana fragt nach deinen Plänen.",
    turns: [
      {
        partnerEs: "Oye, ¿qué vas a hacer mañana?",
        partnerDe: "Sag mal, was machst du morgen?",
        learner: item("u15-r1", "Sag, dass du ins Revolutionsmuseum gehst.", "Voy a ir al Museo de la Revolución.", [
          "Mañana voy a ir al Museo de la Revolución.",
          "Voy a visitar el Museo de la Revolución.",
          "Mañana voy a visitar el Museo de la Revolución.",
        ]),
      },
      {
        partnerEs: "¿Y el fin de semana? Yo voy a Viñales con unos amigos.",
        partnerDe: "Und am Wochenende? Ich fahre mit ein paar Freunden nach Viñales.",
        learner: item("u15-r2", "Sag, dass du noch keine Pläne hast.", "Todavía no tengo planes.", [
          "No tengo planes todavía.",
          "Aún no tengo planes.",
        ]),
      },
      {
        partnerEs: "¿Quieres venir con nosotros? Vamos en guagua el sábado temprano.",
        partnerDe: "Willst du mitkommen? Wir fahren Samstag früh mit dem Bus.",
        learner: item("u15-r3", "Sag begeistert zu und frag, wann ihr zurückkommt.", "¡Sí, me encantaría! ¿Cuándo volvemos?", [
          "Sí, me encantaría. ¿Cuándo volvemos?",
          "¡Me encantaría! ¿Cuándo volvemos?",
          "¡Sí, claro! ¿Cuándo volvemos?",
          "¡Sí, me encantaría! ¿Cuándo vamos a volver?",
          "¡Sí, me encantaría! ¿Cuándo vais a volver?",
          "¡Sí, me encantaría! ¿Cuándo van a volver?",
        ], "„Guagua“ = Bus in Kuba. Für „ihr“ sagt man in Spanien „vosotros“ (¿Cuándo vais a volver?), in Lateinamerika „ustedes“ (¿Cuándo van a volver?). Mit „volvemos“ (wir) umgehst du das elegant."),
      },
      {
        partnerEs: "El domingo por la noche.",
        partnerDe: "Am Sonntagabend.",
        learner: item("u15-r4", "Sag, dass das passt und du ihr morgen schreibst.", "Perfecto. Te escribo mañana.", [
          "Perfecto, te escribo mañana.",
          "Perfecto. Mañana te escribo.",
          "Perfecto, mañana te escribo.",
          "Perfecto. Te voy a escribir mañana.",
          "Vale, te escribo mañana.",
        ]),
      },
    ],
  },
  forms: {
    verb: "pensar",
    meaningDe: "denken; vorhaben",
    tenseDe: "Präsens",
    forms: ["pienso", "piensas", "piensa", "pensamos", "pensáis", "piensan"],
    noteDe:
      "e → ie außer bei nosotros und vosotros. „Pensar“ + Infinitiv = vorhaben. Genauso querer (wollen) und empezar (anfangen).",
    paradigms: [
      { verb: "querer", meaningDe: "wollen", forms: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"] },
      { verb: "empezar", meaningDe: "anfangen", forms: ["empiezo", "empiezas", "empieza", "empezamos", "empezáis", "empiezan"] },
    ],
    drills: [
      formDrillA2("u15-f-d1", "pensar", "wir", "___ viajar en agosto.", "Pensamos viajar en agosto.", "pensamos", ["Nosotros pensamos viajar en agosto."]),
      formDrillA2("u15-f-d2", "pensar", "ihr", "¿Qué ___ hacer?", "¿Qué pensáis hacer?", "pensáis", ["¿Qué piensan hacer?"], "In Lateinamerika sagt man „ustedes piensan“ statt „vosotros pensáis“ – beides zählt."),
      formDrillA2("u15-f-d3", "pensar", "sie (Mehrzahl)", "Mis amigos ___ venir el sábado.", "Mis amigos piensan venir el sábado.", "piensan"),
      formDrillA2("u15-f-d4", "pensar", "er/sie", "Mi hermana ___ estudiar en Madrid.", "Mi hermana piensa estudiar en Madrid.", "piensa"),
      formDrillA2("u15-f-d5", "querer", "wir", "___ ir a la playa.", "Queremos ir a la playa.", "queremos", ["Nosotros queremos ir a la playa."]),
      formDrillA2("u15-f-d6", "empezar", "ihr", "¿Cuándo ___ el curso?", "¿Cuándo empezáis el curso?", "empezáis", ["¿Cuándo empezáis vosotros el curso?", "¿Cuándo empiezan el curso?", "¿Cuándo empiezan ustedes el curso?"], "In Lateinamerika: „ustedes empiezan“ – beides zählt."),
      formDrillA2("u15-f-d7", "empezar", "sie (Mehrzahl)", "Las clases ___ a las nueve.", "Las clases empiezan a las nueve.", "empiezan"),
      formDrillA2("u15-f-d8", "querer", "du", "¿___ venir con nosotros?", "¿Quieres venir con nosotros?", "quieres", ["¿Tú quieres venir con nosotros?"]),
      formDrillA2("u15-f-d9", "pensar", "ich", "___ quedarme dos semanas.", "Pienso quedarme dos semanas.", "pienso", ["Yo pienso quedarme dos semanas."]),
      formDrillA2("u15-f-d10", "querer", "ihr", "¿___ ver las tortugas?", "¿Queréis ver las tortugas?", "queréis", ["¿Vosotros queréis ver las tortugas?", "¿Quieren ver las tortugas?", "¿Ustedes quieren ver las tortugas?"], "In Lateinamerika: „ustedes quieren“ – beides zählt."),
      formDrillA2("u15-f-d11", "empezar", "ich", "Mañana ___ un trabajo nuevo.", "Mañana empiezo un trabajo nuevo.", "empiezo", ["Mañana yo empiezo un trabajo nuevo."]),
      formDrillA2("u15-f-d12", "querer", "sie (Mehrzahl)", "Mis hijos ___ un gato.", "Mis hijos quieren un gato.", "quieren"),
      formDrillA2("u15-f-d13", "empezar", "er/sie", "La película ___ a las ocho y media.", "La película empieza a las ocho y media.", "empieza"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl von deinen Plänen fürs Wochenende und fürs nächste Jahr.",
    modelEs:
      "Este fin de semana voy a visitar a mis padres. El sábado vamos a comer juntos. El año que viene pienso hacer un curso de español en Valencia. Quiero hablar mejor y conocer gente nueva.",
    modelDe:
      "Dieses Wochenende besuche ich meine Eltern. Am Samstag essen wir zusammen. Nächstes Jahr habe ich vor, einen Spanischkurs in Valencia zu machen. Ich will besser sprechen und neue Leute kennenlernen.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u15-r1", "u15-r2", "u15-r3", "u15-r4", "u15-p1-d1", "u15-p2-d1", "u15-p3-d1"],
};
