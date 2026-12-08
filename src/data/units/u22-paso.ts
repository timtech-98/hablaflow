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
    drills: [
      formDrillA2("u22-f-d1", "tener", "ich", "El lunes ___ un examen muy difícil.", "El lunes tuve un examen muy difícil.", "tuve"),
      formDrillA2("u22-f-d2", "tener", "wir", "El año pasado ___ mucha suerte.", "El año pasado tuvimos mucha suerte.", "tuvimos"),
      formDrillA2("u22-f-d3", "tener", "ihr", "¿___ problemas en el aeropuerto?", "¿Tuvisteis problemas en el aeropuerto?", "tuvisteis", ["¿Tuvieron problemas en el aeropuerto?"], "In Lateinamerika sagt man „ustedes tuvieron“ statt „vosotros tuvisteis“ – beides zählt."),
      formDrillA2("u22-f-d4", "tener", "sie (Mehrzahl)", "Mis padres ___ que esperar dos horas.", "Mis padres tuvieron que esperar dos horas.", "tuvieron"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl eine kleine Geschichte: Wo warst du, wie war die Situation – und was ist dann plötzlich passiert?",
    modelEs:
      "El sábado pasado estaba en el centro con una amiga. Hacía sol y había mucha gente en la calle. Como teníamos hambre, entramos en un restaurante. De repente vi a mi antiguo profesor de español. ¡Fue una sorpresa muy bonita!",
    modelDe:
      "Letzten Samstag war ich mit einer Freundin in der Innenstadt. Die Sonne schien, und es waren viele Leute auf der Straße. Weil wir Hunger hatten, sind wir in ein Restaurant gegangen. Plötzlich habe ich meinen alten Spanischlehrer gesehen. Das war eine sehr schöne Überraschung!",
  },
  reviewItemIds: ["u22-r1", "u22-r2", "u22-r3", "u22-r4", "u22-p1-d1", "u22-p2-d2", "u22-p3-d1"],
};
