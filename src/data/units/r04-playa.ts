import type { LearningUnit } from "@/lib/units/types";
import { unitItem } from "./helpers";

/** Repaso 4 (REP-001): u10 Tiempo libre · u11 Transporte · u12 Farmacia. */
export const repaso04: LearningUnit = {
  id: "r04",
  kind: "repaso",
  recycles: ["u10", "u11", "u12"],
  titleDe: "Wiederholung: Ein Wochenende am Meer",
  titleEs: "Repaso · Fin de semana en la playa",
  scenarioDe:
    "Deine Freundin Sofía aus Managua lädt dich an den Strand von San Juan del Sur ein – mit dem Bus, zum Surfen.",
  goalDe:
    "Nach dieser Wiederholung kannst du jemanden einladen, sagen, was ihr tun müsst, und erklären, was dir wehtut.",
  cefrLevel: "A1",
  partnerRoleDe: "Freundin",
  dialogue: [
    { speaker: "partner", es: "Oye, ¿quieres ir a la playa el sábado? Voy a San Juan del Sur.", de: "Hör mal, willst du am Samstag an den Strand? Ich fahre nach San Juan del Sur." },
    { speaker: "learner", es: "¡Sí, me encanta! Me gusta mucho nadar.", de: "Ja, sehr gern! Ich schwimme sehr gern." },
    { speaker: "partner", es: "Yo quiero surfear. ¿Tú surfeas?", de: "Ich will surfen. Surfst du?" },
    { speaker: "learner", es: "No, pero quiero aprender. ¿Cómo vamos?", de: "Nein, aber ich will es lernen. Wie fahren wir hin?" },
    { speaker: "partner", es: "En bus. Tenemos que salir a las seis de la mañana.", de: "Mit dem Bus. Wir müssen um sechs Uhr morgens los." },
    { speaker: "learner", es: "¡Qué temprano! ¿Se puede comprar el billete en el autobús?", de: "So früh! Kann man die Fahrkarte im Bus kaufen?" },
    { speaker: "partner", es: "Sí, se paga en el bus. Es barato.", de: "Ja, man zahlt im Bus. Es ist billig." },
    { speaker: "learner", es: "Ay, Sofía, me duele la espalda. Y me duelen los brazos.", de: "Au, Sofía, mir tut der Rücken weh. Und die Arme tun mir weh." },
    { speaker: "partner", es: "¡Es el surf! Hay una farmacia al lado de la parada.", de: "Das ist das Surfen! Neben der Haltestelle gibt es eine Apotheke." },
    { speaker: "learner", es: "Bueno, tengo que comprar una crema.", de: "Gut, ich muss eine Creme kaufen." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Wie fahren die beiden an den Strand?",
      optionsDe: ["Mit dem Bus", "Mit dem Taxi", "Mit dem Auto"],
      correctIndex: 0,
      explanationDe: "„En bus“ – in Mittelamerika sagt man meist „bus“, in Spanien „autobús“.",
    },
    {
      questionDe: "Was tut dem Gast nach dem Surfen weh?",
      optionsDe: ["Rücken und Arme", "Kopf und Hals", "Die Füße"],
      correctIndex: 0,
      explanationDe: "„Me duele la espalda“ (eine Sache → duele), „me duelen los brazos“ (mehrere → duelen).",
    },
  ],
  patterns: [
    {
      id: "r04-p1",
      sourceUnitId: "u10",
      frame: "¿Quieres ___?",
      meaningDe: "Jemanden einladen.",
      noteDe: "„¿Quieres …?“ + Infinitiv. Antwort: ¡Me encantaría! oder Lo siento, no puedo.",
      dialogueExamples: ["¿quieres ir a la playa el sábado?"],
      drills: [
        unitItem("r04-p1-d1", "Frag Sofía (du), ob sie heute Abend tanzen gehen will.", "¿Quieres ir a bailar esta noche?", [
          "Sofía, ¿quieres ir a bailar esta noche?",
          "¿Quieres bailar esta noche?",
        ]),
        unitItem("r04-p1-d2", "Frag, ob sie mit dir ins Kino kommen will.", "¿Quieres venir al cine conmigo?", [
          "¿Quieres ir al cine conmigo?",
        ]),
        unitItem("r04-p1-d3", "Frag, ob sie Fußball spielen will.", "¿Quieres jugar al fútbol?", [
          "¿Quieres jugar fútbol?",
        ]),
      ],
    },
    {
      id: "r04-p2",
      sourceUnitId: "u11",
      frame: "Tengo que ___.",
      meaningDe: "Sagen, was du tun musst.",
      noteDe: "„Tener que“ + Infinitiv = müssen. Für wir: tenemos que.",
      dialogueExamples: ["Tenemos que salir a las seis", "tengo que comprar una crema"],
      drills: [
        unitItem("r04-p2-d1", "Sag, dass du in Granada umsteigen musst.", "Tengo que cambiar en Granada.", [
          "Tengo que hacer transbordo en Granada.",
        ]),
        unitItem("r04-p2-d2", "Sag, dass ihr beide (wir) um sieben losmüsst.", "Tenemos que salir a las siete."),
        unitItem("r04-p2-d3", "Sag, dass du eine Fahrkarte kaufen musst.", "Tengo que comprar un billete.", [
          "Tengo que comprar un boleto.",
          "Tengo que comprar un pasaje.",
        ], "In Lateinamerika sagt man „el boleto“ oder „el pasaje“."),
      ],
    },
    {
      id: "r04-p3",
      sourceUnitId: "u12",
      frame: "Me duele ___. / Me duelen ___.",
      meaningDe: "Sagen, was dir wehtut.",
      noteDe: "„Duele“ bei einer Sache, „duelen“ bei mehreren – wie gusta/gustan.",
      dialogueExamples: ["me duele la espalda", "me duelen los brazos"],
      drills: [
        unitItem("r04-p3-d1", "Sag, dass dir die Beine wehtun.", "Me duelen las piernas."),
        unitItem("r04-p3-d2", "Sag, dass dir der Bauch wehtut.", "Me duele la barriga.", [
          "Me duele el estómago.",
          "Me duele la panza.",
        ]),
        unitItem("r04-p3-d3", "Frag Sofía (du), ob ihr der Kopf wehtut.", "¿Te duele la cabeza?", [
          "Sofía, ¿te duele la cabeza?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Auf der Rückfahrt nach Managua. Am Busbahnhof sprichst du mit einer älteren Frau.",
    turns: [
      {
        partnerEs: "Buenas, ¿adónde va usted?",
        partnerDe: "Guten Tag, wohin fahren Sie?",
        learner: unitItem("r04-r1", "Frag, ob dieser Bus nach Managua fährt.", "¿Este autobús va a Managua?", [
          "Perdone, ¿este autobús va a Managua?",
          "¿Este bus va a Managua?",
          "Perdone, ¿este bus va a Managua?",
        ]),
      },
      {
        partnerEs: "Sí, pero sale en una hora.",
        partnerDe: "Ja, aber er fährt erst in einer Stunde.",
        learner: unitItem("r04-r2", "Sag, dass du vorher etwas in der Apotheke kaufen musst.", "Tengo que comprar algo en la farmacia.", [
          "Antes tengo que comprar algo en la farmacia.",
          "Primero tengo que comprar algo en la farmacia.",
        ]),
      },
      {
        partnerEs: "¿Está enfermo? ¿Qué le pasa?",
        partnerDe: "Sind Sie krank? Was haben Sie?",
        learner: unitItem("r04-r3", "Sag, dass dir der Rücken und die Arme wehtun.", "Me duelen la espalda y los brazos.", [
          "Me duele la espalda y me duelen los brazos.",
        ], "Zwei Dinge tun weh → „duelen“."),
      },
      {
        partnerEs: "Ay, pobre. La farmacia está ahí, al lado.",
        partnerDe: "Oh, Sie Armer. Die Apotheke ist da drüben, gleich daneben.",
        learner: unitItem("r04-r4", "Bedank dich und frag, ob man im Bus essen darf.", "Gracias. ¿Se puede comer en el autobús?", [
          "Muchas gracias. ¿Se puede comer en el autobús?",
          "Gracias. ¿Se puede comer en el bus?",
          "Muchas gracias. ¿Se puede comer en el bus?",
        ]),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Plan einen Ausflug: Lade jemanden ein, sag, was ihr tun müsst, um hinzukommen – und erzähl, was dir nach dem Sport immer wehtut.",
    modelEs:
      "¿Quieres ir a la playa el domingo? Me gusta mucho nadar y quiero aprender a surfear. Tenemos que coger el autobús de las siete. Tengo que comprar crema solar. Después del surf siempre me duelen los brazos.",
    modelDe:
      "Willst du am Sonntag an den Strand? Ich schwimme sehr gern und will surfen lernen. Wir müssen den Bus um sieben nehmen. Ich muss Sonnencreme kaufen. Nach dem Surfen tun mir immer die Arme weh.",
  },
  reviewItemIds: ["r04-r1", "r04-r2", "r04-r3", "r04-r4", "r04-p1-d1", "r04-p3-d1"],
};
