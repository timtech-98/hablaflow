import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit22: LearningUnit = {
  id: "u22",
  titleDe: "Eine Geschichte erzählen",
  titleEs: "¿Qué te pasó?",
  scenarioDe:
    "Lima, in einem Café in Miraflores: Dein Freund Diego sieht deinen verbundenen Fuß und will wissen, was passiert ist.",
  goalDe:
    "Nach dieser Einheit kannst du eine kleine Geschichte erzählen: den Hintergrund im Imperfekt, die Ereignisse im Indefinido.",
  cefrLevel: "A2",
  partnerRoleDe: "Freund",
  dialogue: [
    { speaker: "partner", es: "¡Oye! ¿Qué te pasó en el pie?", de: "Hey! Was ist mit deinem Fuß passiert?" },
    { speaker: "learner", es: "Ayer tuve un pequeño accidente.", de: "Gestern hatte ich einen kleinen Unfall." },
    { speaker: "partner", es: "¿En serio? ¿Qué pasó?", de: "Echt? Was ist passiert?" },
    { speaker: "learner", es: "Estaba en la playa cuando empezó a llover.", de: "Ich war am Strand, als es anfing zu regnen." },
    { speaker: "partner", es: "¿Y entonces?", de: "Und dann?" },
    { speaker: "learner", es: "Como llovía mucho, corrí hacia el coche.", de: "Weil es stark regnete, bin ich zum Auto gerannt." },
    { speaker: "partner", es: "¡Uy! ¿Y te caíste?", de: "Oh! Und bist du hingefallen?" },
    { speaker: "learner", es: "Sí. El suelo estaba mojado y de repente me caí.", de: "Ja. Der Boden war nass, und plötzlich bin ich gestürzt." },
    { speaker: "partner", es: "¡Pobre! ¿Fuiste al médico?", de: "Du Armer! Bist du zum Arzt gegangen?" },
    { speaker: "learner", es: "Sí, pero no es grave. Solo tengo que descansar.", de: "Ja, aber es ist nicht schlimm. Ich muss mich nur ausruhen." },
  ],
  vocabulary: [
    unitWordA2("u22-w01", "der Unfall", "el accidente"),
    unitWordA2("u22-w02", "der Fuß", "el pie"),
    unitWordA2("u22-w03", "der Boden", "el suelo"),
    unitWordA2("u22-w04", "plötzlich", "de repente"),
    unitWordA2("u22-w05", "nass", "mojado", ["mojada"]),
    unitWordA2("u22-w06", "der Knöchel", "el tobillo"),
    unitWordA2("u22-w07", "das Licht, der Strom", "la luz"),
    unitWordA2("u22-w08", "die Salbe", "la pomada"),
    unitWordA2("u22-w09", "die Überraschung", "la sorpresa"),
    unitWordA2("u22-w10", "sich ausruhen", "descansar"),
  ],
  comprehension: [
    {
      questionDe: "Wo war der Gast, als es anfing zu regnen?",
      optionsDe: ["Am Strand", "Im Café", "Im Auto"],
      correctIndex: 0,
      explanationDe: "„Estaba en la playa cuando empezó a llover“ – Hintergrund im Imperfekt, das Ereignis im Indefinido.",
    },
    {
      questionDe: "Warum ist er gestürzt?",
      optionsDe: ["Der Boden war nass", "Er ist zu schnell gefahren", "Er hat telefoniert"],
      correctIndex: 0,
      explanationDe: "„El suelo estaba mojado y de repente me caí.“",
    },
  ],
  patterns: [
    {
      id: "u22-p1",
      frame: "Estaba ___ cuando ___.",
      meaningDe: "So erzählst du: erst der Hintergrund, dann ein Ereignis.",
      noteDe:
        "Was gerade lief (Hintergrund), steht im Imperfekt: estaba, llovía. Was dann passierte, im Indefinido: empezó, llamó. Wie im Deutschen: Ich war gerade …, als …",
      dialogueExamples: ["Estaba en la playa cuando empezó a llover"],
      drills: [
        item("u22-p1-d1", "Sag: Ich war zu Hause, als meine Mutter anrief.", "Estaba en casa cuando llamó mi madre.", [
          "Estaba en casa cuando mi madre llamó.",
          "Estaba en casa cuando me llamó mi madre.",
          "Estaba en casa cuando mi madre me llamó.",
          "Estaba en casa cuando llamó mi mamá.",
          "Estaba en casa cuando mi mamá llamó.",
          "Estaba en casa cuando me llamó mi mamá.",
          "Estaba en casa cuando mi mamá me llamó.",
        ], "In Lateinamerika sagt man meist „mi mamá“."),
        item("u22-p1-d2", "Sag: Wir waren im Restaurant, als der Strom ausfiel.", "Estábamos en el restaurante cuando se fue la luz.", [
          "Estábamos en el restaurante cuando se cortó la luz.",
        ], "„Se fue la luz“ = der Strom ist ausgefallen."),
        item("u22-p1-d3", "Sag: Ich habe gerade gekocht, als es an der Tür klingelte.", "Estaba cocinando cuando llamaron a la puerta.", [
          "Estaba cocinando cuando tocaron la puerta.",
          "Estaba cocinando cuando tocaron a la puerta.",
        ], "„Llamar a la puerta“ (Spanien), „tocar la puerta“ (Lateinamerika). Was gerade lief: estaba + -ando."),
        item("u22-p1-d4", "Sag: Ich war im Park, als ich einen Fuchs gesehen habe.", "Estaba en el parque cuando vi un zorro.", [], "El zorro = der Fuchs."),
        item("u22-p1-d5", "Sag: Ich habe gerade geduscht, als das Telefon klingelte.", "Estaba duchándome cuando sonó el teléfono.", [
          "Me estaba duchando cuando sonó el teléfono.",
          "Estaba en la ducha cuando sonó el teléfono.",
        ], "Das „me“ hängt an oder steht vorn: estaba duchándome = me estaba duchando."),
        item("u22-p1-d6", "Sag: Wir haben gerade zu Abend gegessen, als unsere Freunde kamen.", "Estábamos cenando cuando llegaron nuestros amigos.", [
          "Estábamos cenando cuando vinieron nuestros amigos.",
        ]),
        item("u22-p1-d7", "Sag: Es war acht Uhr morgens, als der Unfall passierte.", "Eran las ocho de la mañana cuando pasó el accidente.", [
          "Eran las ocho de la mañana cuando ocurrió el accidente.",
        ], "Uhrzeit in der Vergangenheit im Imperfekt: era la una, eran las ocho."),
        item("u22-p1-d8", "Sag: Ich war gerade spazieren, als mich ein Hund gebissen hat.", "Estaba paseando cuando me mordió un perro.", [
          "Estaba caminando cuando me mordió un perro.",
          "Estaba dando un paseo cuando me mordió un perro.",
        ], "„Morder“ = beißen: me mordió."),
        item("u22-p1-d9", "Sag: Ich war im Bus, als ich meine Geldbörse verloren habe.", "Estaba en el autobús cuando perdí la cartera.", [
          "Estaba en el bus cuando perdí la cartera.",
          "Estaba en el autobús cuando perdí la billetera.",
          "Estaba en el bus cuando perdí la billetera.",
        ]),
      ],
    },
    {
      id: "u22-p2",
      frame: "Como ___, ___.",
      meaningDe: "So erzählst du einen Grund und was du deshalb gemacht hast.",
      noteDe:
        "„Como“ am Satzanfang = da, weil. Der Grund (eine Situation) steht oft im Imperfekt, die Handlung im Indefinido: Como llovía, corrí al coche.",
      dialogueExamples: ["Como llovía mucho, corrí hacia el coche"],
      drills: [
        item("u22-p2-d1", "Sag: Weil ich müde war, bin ich früh ins Bett gegangen.", "Como estaba cansado, me acosté pronto.", [
          "Como estaba cansada, me acosté pronto.",
          "Como estaba cansado, me acosté temprano.",
          "Como estaba cansada, me acosté temprano.",
          "Como estaba cansado, me fui a la cama pronto.",
          "Como estaba cansada, me fui a la cama pronto.",
          "Como estaba cansado, me fui a la cama temprano.",
          "Como estaba cansada, me fui a la cama temprano.",
        ], "Früh: „pronto“ (Spanien), „temprano“ überall."),
        item("u22-p2-d2", "Sag: Weil es kalt war, habe ich einen Pullover gekauft.", "Como hacía frío, me compré un jersey.", [
          "Como hacía frío, compré un jersey.",
          "Como hacía frío, me compré un suéter.",
          "Como hacía frío, compré un suéter.",
          "Como hacía frío, me compré una chompa.",
        ], "Pullover: „jersey“ (Spanien), „suéter“ (Lateinamerika), in Peru auch „chompa“."),
        item("u22-p2-d3", "Sag: Weil der Bus nicht kam, habe ich ein Taxi genommen.", "Como el autobús no venía, tomé un taxi.", [
          "Como no venía el autobús, tomé un taxi.",
          "Como el autobús no venía, cogí un taxi.",
          "Como no venía el autobús, cogí un taxi.",
          "Como el bus no venía, tomé un taxi.",
        ], "„Coger un taxi“ sagt man nur in Spanien – „tomar un taxi“ versteht man überall."),
        item("u22-p2-d4", "Sag: Weil es spät war, haben wir ein Taxi genommen.", "Como era tarde, tomamos un taxi.", ["Como era tarde, cogimos un taxi."]),
        item("u22-p2-d5", "Sag: Weil ich Hunger hatte, habe ich ein Sandwich gegessen.", "Como tenía hambre, me comí un bocadillo.", [
          "Como tenía hambre, comí un bocadillo.",
          "Como tenía hambre, me comí un sándwich.",
          "Como tenía hambre, comí un sándwich.",
        ], "„Bocadillo“ (Spanien), „sándwich“ überall."),
        item("u22-p2-d6", "Sag: Weil der Hund bellte, konnte ich nicht schlafen.", "Como el perro ladraba, no pude dormir.", [], "„Ladrar“ = bellen. Was andauerte: ladraba; was dabei herauskam: no pude."),
        item("u22-p2-d7", "Sag: Weil es regnete, sind wir zu Hause geblieben.", "Como llovía, nos quedamos en casa.", [
          "Como estaba lloviendo, nos quedamos en casa.",
        ]),
        item("u22-p2-d8", "Sag: Weil das Museum geschlossen war, sind wir an den Strand gegangen.", "Como el museo estaba cerrado, fuimos a la playa."),
      ],
    },
    {
      id: "u22-p3",
      frame: "De repente ___.",
      meaningDe: "So bringst du Spannung in eine Geschichte.",
      noteDe:
        "„De repente“ (plötzlich) leitet ein Ereignis ein – danach steht das Indefinido: De repente me caí (caerse = hinfallen).",
      dialogueExamples: ["de repente me caí"],
      drills: [
        item("u22-p3-d1", "Sag: Plötzlich hat es angefangen zu regnen.", "De repente empezó a llover.", [
          "De repente comenzó a llover.",
        ]),
        item("u22-p3-d2", "Sag: Plötzlich habe ich meinen alten Lehrer gesehen.", "De repente vi a mi antiguo profesor.", [
          "De repente vi a mi viejo profesor.",
          "De repente vi a mi antiguo maestro.",
        ], "Personen als Objekt bekommen ein „a“: vi a mi profesor."),
        item("u22-p3-d3", "Sag: Plötzlich hat mein Handy geklingelt.", "De repente sonó mi móvil.", [
          "De repente sonó el móvil.",
          "De repente sonó mi celular.",
          "De repente sonó el celular.",
        ], "Handy: „el móvil“ (Spanien), „el celular“ (Lateinamerika)."),
        item("u22-p3-d4", "Sag: Plötzlich ist eine Katze über die Straße gelaufen.", "De repente un gato cruzó la calle.", [
          "De repente cruzó un gato la calle.",
          "De repente un gato cruzó la carretera.",
        ]),
        item("u22-p3-d5", "Sag: Plötzlich ist der Strom ausgefallen.", "De repente se fue la luz.", ["De repente se cortó la luz."]),
        item("u22-p3-d6", "Sag: Plötzlich haben wir einen Affen gesehen.", "De repente vimos un mono."),
        item("u22-p3-d7", "Sag: Plötzlich konnte ich nichts sehen.", "De repente no pude ver nada.", [], "Doppelte Verneinung ist im Spanischen normal: no … nada."),
        item("u22-p3-d8", "Sag: Um drei Uhr nachts hat plötzlich jemand an die Tür geklopft.", "A las tres de la madrugada, de repente alguien llamó a la puerta.", [
          "De repente, a las tres de la madrugada, alguien llamó a la puerta.",
          "A las tres de la mañana, de repente alguien llamó a la puerta.",
          "A las tres de la madrugada, de repente alguien tocó la puerta.",
        ], "„La madrugada“ = die Stunden nach Mitternacht."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Málaga, in der Apotheke: Du hast dir beim Joggen den Knöchel verletzt und erzählst der Apothekerin, was passiert ist.",
    turns: [
      {
        partnerEs: "Buenos días. ¿Qué le ha pasado?",
        partnerDe: "Guten Morgen. Was ist Ihnen passiert?",
        learner: item("u22-r1", "Sag: Gestern bin ich beim Joggen hingefallen.", "Ayer me caí cuando estaba corriendo.", [
          "Ayer me caí mientras corría.",
          "Ayer me caí cuando corría.",
          "Ayer me caí corriendo.",
          "Ayer me caí mientras estaba corriendo.",
        ], "Mit „ayer“ nimmt man das Indefinido: me caí."),
      },
      {
        partnerEs: "Vaya. ¿Y cómo fue?",
        partnerDe: "Oje. Und wie ist das passiert?",
        learner: item("u22-r2", "Sag: Ich war im Park, und der Boden war sehr nass.", "Estaba en el parque y el suelo estaba muy mojado.", [
          "Estaba en el parque y el piso estaba muy mojado.",
        ], "Hintergrund → Imperfekt: estaba."),
      },
      {
        partnerEs: "¿Le duele mucho el tobillo?",
        partnerDe: "Tut der Knöchel sehr weh?",
        learner: item("u22-r3", "Sag: Ja, ziemlich. Letzte Nacht konnte ich nicht schlafen.", "Sí, bastante. Anoche no pude dormir.", [
          "Sí, bastante. Esta noche no he podido dormir.",
        ], "poder → pude (Indefinido). In Spanien sagt man für die letzte Nacht auch „esta noche no he podido dormir“."),
      },
      {
        partnerEs: "Póngase esta pomada tres veces al día y descanse.",
        partnerDe: "Tragen Sie diese Salbe dreimal am Tag auf und ruhen Sie sich aus.",
        learner: item("u22-r4", "Frag, ob du morgen wieder laufen kannst.", "¿Puedo correr otra vez mañana?", [
          "¿Mañana puedo correr otra vez?",
          "¿Puedo volver a correr mañana?",
          "¿Mañana puedo volver a correr?",
        ]),
      },
    ],
  },
  forms: {
    verb: "tener",
    meaningDe: "haben",
    tenseDe: "Indefinido",
    forms: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
    noteDe: "Ganz unregelmäßig und ohne Akzent: tuve, tuvo. Genauso gehen estar (estuve) und poder (pude).",
    paradigms: [
      { verb: "estar", meaningDe: "sein (Ort, Zustand)", forms: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"] },
      { verb: "poder", meaningDe: "können", forms: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"] },
    ],
    drills: [
      formDrillA2("u22-f-d1", "tener", "ich", "El lunes ___ un examen muy difícil.", "El lunes tuve un examen muy difícil.", "tuve"),
      formDrillA2("u22-f-d2", "tener", "wir", "El año pasado ___ mucha suerte.", "El año pasado tuvimos mucha suerte.", "tuvimos"),
      formDrillA2("u22-f-d3", "tener", "ihr", "¿___ problemas en el aeropuerto?", "¿Tuvisteis problemas en el aeropuerto?", "tuvisteis", ["¿Tuvieron problemas en el aeropuerto?"], "In Lateinamerika sagt man „ustedes tuvieron“ statt „vosotros tuvisteis“ – beides zählt."),
      formDrillA2("u22-f-d4", "tener", "sie (Mehrzahl)", "Mis padres ___ que esperar dos horas.", "Mis padres tuvieron que esperar dos horas.", "tuvieron"),
      formDrillA2("u22-f-d5", "estar", "ich", "El verano pasado ___ en Cuba.", "El verano pasado estuve en Cuba.", "estuve", ["El verano pasado yo estuve en Cuba."]),
      formDrillA2("u22-f-d6", "poder", "wir", "No ___ dormir por el ruido.", "No pudimos dormir por el ruido.", "pudimos", ["Nosotros no pudimos dormir por el ruido."]),
      formDrillA2("u22-f-d7", "estar", "sie (Mehrzahl)", "Mis amigos ___ tres semanas en Perú.", "Mis amigos estuvieron tres semanas en Perú.", "estuvieron"),
      formDrillA2("u22-f-d8", "poder", "ihr", "¿___ ver las tortugas?", "¿Pudisteis ver las tortugas?", "pudisteis", ["¿Vosotros pudisteis ver las tortugas?", "¿Pudieron ver las tortugas?", "¿Ustedes pudieron ver las tortugas?"], "In Lateinamerika: „ustedes pudieron“ – beides zählt."),
      formDrillA2("u22-f-d9", "poder", "ich", "Ayer no ___ ir a clase.", "Ayer no pude ir a clase.", "pude", ["Ayer yo no pude ir a clase."]),
      formDrillA2("u22-f-d10", "tener", "du", "¿___ que esperar mucho?", "¿Tuviste que esperar mucho?", "tuviste", ["¿Tú tuviste que esperar mucho?"]),
      formDrillA2("u22-f-d11", "estar", "ihr", "¿Dónde ___ ayer?", "¿Dónde estuvisteis ayer?", "estuvisteis", ["¿Dónde estuvisteis vosotros ayer?", "¿Dónde estuvieron ayer?", "¿Dónde estuvieron ustedes ayer?"], "In Lateinamerika: „ustedes estuvieron“ – beides zählt."),
      formDrillA2("u22-f-d12", "poder", "sie (Mehrzahl)", "Los turistas no ___ entrar en el museo.", "Los turistas no pudieron entrar en el museo.", "pudieron", ["Los turistas no pudieron entrar al museo."]),
      formDrillA2("u22-f-d13", "tener", "er/sie", "Mi perra ___ cuatro cachorros.", "Mi perra tuvo cuatro cachorros.", "tuvo", [], "El cachorro = der Welpe."),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl eine kleine Geschichte: Wo warst du, wie war die Situation – und was ist dann plötzlich passiert?",
    modelEs:
      "El sábado pasado estaba en el centro con una amiga. Hacía sol y había mucha gente en la calle. Como teníamos hambre, entramos en un restaurante. De repente vi a mi antiguo profesor de español. ¡Fue una sorpresa muy bonita!",
    modelDe:
      "Letzten Samstag war ich mit einer Freundin in der Innenstadt. Die Sonne schien, und es waren viele Leute auf der Straße. Weil wir Hunger hatten, sind wir in ein Restaurant gegangen. Plötzlich habe ich meinen alten Spanischlehrer gesehen. Das war eine sehr schöne Überraschung!",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u22-r1", "u22-r2", "u22-r3", "u22-r4", "u22-p1-d1", "u22-p2-d2", "u22-p3-d1"],
};
