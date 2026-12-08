import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 } from "./helpers";

/** Repaso 8 (REP-001): u22 ¿Qué te pasó? · u23 Correos · u24 Me gustaría. */
export const repaso08: LearningUnit = {
  id: "r08",
  kind: "repaso",
  recycles: ["u22", "u23", "u24"],
  titleDe: "Wiederholung: Zurück aus Südamerika",
  titleEs: "Repaso · De vuelta en Madrid",
  scenarioDe:
    "Madrid, Flughafen Barajas: Du kommst aus Lima zurück und triffst am Gepäckband deine Bekannte Elena.",
  goalDe:
    "Nach dieser Wiederholung kannst du eine kleine Geschichte erzählen, sagen, für wen etwas ist, und Wünsche und Einladungen ausdrücken.",
  cefrLevel: "A2",
  partnerRoleDe: "Bekannte",
  dialogue: [
    { speaker: "partner", es: "¡Hola! ¿De dónde vienes?", de: "Hallo! Woher kommst du?" },
    { speaker: "learner", es: "De Lima. Estaba en el avión cuando vi tu mensaje.", de: "Aus Lima. Ich war im Flugzeug, als ich deine Nachricht gesehen habe." },
    { speaker: "partner", es: "¡Qué casualidad! ¿Y qué llevas en esa bolsa?", de: "Was für ein Zufall! Und was hast du in der Tasche da?" },
    { speaker: "learner", es: "Unos regalos. Esta bufanda de alpaca es para mi madre.", de: "Ein paar Geschenke. Dieser Alpaka-Schal ist für meine Mutter." },
    { speaker: "partner", es: "¡Qué bonita! ¿Y qué tal el viaje?", de: "Wie schön! Und wie war die Reise?" },
    { speaker: "learner", es: "Muy bien, pero el último día estaba en el mercado cuando me robaron la cartera.", de: "Sehr gut, aber am letzten Tag war ich auf dem Markt, als mir die Brieftasche gestohlen wurde." },
    { speaker: "partner", es: "¡Qué horror! ¿Y ahora qué vas a hacer?", de: "Wie schrecklich! Und was machst du jetzt?" },
    { speaker: "learner", es: "Ahora me gustaría descansar unos días.", de: "Jetzt würde ich mich gern ein paar Tage ausruhen." },
    { speaker: "partner", es: "Normal. Oye, ¿te gustaría cenar con nosotros el sábado?", de: "Verständlich. Sag mal, würdest du am Samstag gern mit uns zu Abend essen?" },
    { speaker: "learner", es: "¡Me encantaría! Y te traigo un regalo para tu hija.", de: "Sehr gern! Und ich bringe ein Geschenk für deine Tochter mit." },
  ],
  vocabulary: [],
  comprehension: [
    {
      questionDe: "Was ist am letzten Tag in Lima passiert?",
      optionsDe: ["Die Brieftasche wurde gestohlen", "Der Flug wurde verpasst", "Es hat stark geregnet"],
      correctIndex: 0,
      explanationDe: "„Estaba en el mercado cuando me robaron la cartera.“ Hintergrund → Imperfekt, Ereignis → Indefinido.",
    },
    {
      questionDe: "Wozu lädt Elena ein?",
      optionsDe: ["Zum Abendessen am Samstag", "Zu einem Ausflug nach Toledo", "Zum Kaffee am Flughafen"],
      correctIndex: 0,
      explanationDe: "„¿Te gustaría cenar con nosotros el sábado?“",
    },
  ],
  patterns: [
    {
      id: "r08-p1",
      sourceUnitId: "u22",
      frame: "Estaba ___ cuando ___.",
      meaningDe: "Erst der Hintergrund, dann das Ereignis.",
      noteDe: "Hintergrund im Imperfekt (estaba, estábamos), Ereignis im Indefinido (llamó, empezó).",
      dialogueExamples: ["estaba en el mercado cuando me robaron la cartera"],
      drills: [
        unitItemA2("r08-p1-d1", "Sag: Ich war am Flughafen, als mein Bruder anrief.", "Estaba en el aeropuerto cuando llamó mi hermano.", [
          "Estaba en el aeropuerto cuando mi hermano llamó.",
          "Estaba en el aeropuerto cuando me llamó mi hermano.",
          "Estaba en el aeropuerto cuando mi hermano me llamó.",
        ]),
        unitItemA2("r08-p1-d2", "Sag: Wir haben gerade gegessen, als es anfing zu regnen.", "Estábamos comiendo cuando empezó a llover.", [
          "Estábamos comiendo cuando comenzó a llover.",
        ]),
        unitItemA2("r08-p1-d3", "Sag: Ich habe geschlafen, als das Flugzeug gelandet ist.", "Estaba durmiendo cuando aterrizó el avión.", [
          "Estaba durmiendo cuando el avión aterrizó.",
        ]),
      ],
    },
    {
      id: "r08-p2",
      sourceUnitId: "u23",
      frame: "Es para ___.",
      meaningDe: "Sagen, für wen etwas ist.",
      noteDe: "Empfänger → para. Nach „para“: mí, ti.",
      dialogueExamples: ["es para mi madre"],
      drills: [
        unitItemA2("r08-p2-d1", "Sag: Diese Schokolade ist für meine Kollegen.", "Este chocolate es para mis compañeros.", [
          "Este chocolate es para mis compañeros de trabajo.",
          "Este chocolate es para mis colegas.",
        ]),
        unitItemA2("r08-p2-d2", "Sag: Das Geschenk ist für dich.", "El regalo es para ti.", [
          "Este regalo es para ti.",
        ]),
        unitItemA2("r08-p2-d3", "Frag: Ist der Kaffee für mich?", "¿El café es para mí?", [
          "¿Es para mí el café?",
          "¿Este café es para mí?",
        ]),
      ],
    },
    {
      id: "r08-p3",
      sourceUnitId: "u24",
      frame: "Me gustaría ___.",
      meaningDe: "Höflich sagen, was du gern möchtest.",
      noteDe: "Me gustaría + Grundform. Für „wir“: nos gustaría. An „usted“: ¿Le gustaría …?",
      dialogueExamples: ["me gustaría descansar unos días"],
      drills: [
        unitItemA2("r08-p3-d1", "Sag: Ich würde nächstes Jahr gern nach Peru zurückkehren.", "Me gustaría volver a Perú el año que viene.", [
          "Me gustaría volver al Perú el año que viene.",
          "Me gustaría volver a Perú el próximo año.",
          "Me gustaría volver al Perú el próximo año.",
          "El año que viene me gustaría volver a Perú.",
        ]),
        unitItemA2("r08-p3-d2", "Sag: Wir würden gern Machu Picchu sehen.", "Nos gustaría ver Machu Picchu.", [
          "Nos gustaría conocer Machu Picchu.",
        ]),
        unitItemA2("r08-p3-d3", "Frag (Sie): Würden Sie gern einen Kaffee trinken?", "¿Le gustaría tomar un café?", [
          "¿Le gustaría beber un café?",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Rückblende: Santiago de Chile, im Hostal. Die Frau an der Rezeption fragt nach deinem Tag.",
    turns: [
      {
        partnerEs: "¿Y? ¿Qué tal el día?",
        partnerDe: "Und? Wie war der Tag?",
        learner: unitItemA2("r08-r1", "Sag: Ich war im Museum, als es plötzlich ein Erdbeben gab.", "Estaba en el museo cuando de repente hubo un temblor.", [
          "Estaba en el museo cuando hubo un temblor.",
          "Estaba en el museo cuando de repente hubo un terremoto.",
          "Estaba en el museo cuando hubo un terremoto.",
        ], "Ein leichtes Erdbeben heißt in Chile „temblor“, ein starkes „terremoto“. Hubo = es gab (plötzlich)."),
      },
      {
        partnerEs: "¡Ah, sí! Fue pequeño, aquí es normal.",
        partnerDe: "Ach ja! Das war ein kleines, hier ist das normal.",
        learner: unitItemA2("r08-r2", "Sag: Weil ich Angst hatte, bin ich schnell hinausgegangen.", "Como tenía miedo, salí rápido.", [
          "Como tenía miedo, salí muy rápido.",
          "Como tenía miedo, salí rápidamente.",
        ], "Grund (Zustand) → Imperfekt, Handlung → Indefinido."),
      },
      {
        partnerEs: "Te entiendo. ¿Y qué te gustaría hacer mañana?",
        partnerDe: "Verstehe. Und was würdest du morgen gern machen?",
        learner: unitItemA2("r08-r3", "Sag: Ich würde gern auf den Markt gehen, um Geschenke zu kaufen.", "Me gustaría ir al mercado para comprar regalos.", [
          "Me gustaría ir al mercado a comprar regalos.",
        ], "Zweck → para + Grundform."),
      },
      {
        partnerEs: "Yo que tú, iría a La Vega. Es grande y barato.",
        partnerDe: "An deiner Stelle würde ich zur Vega gehen. Er ist groß und günstig.",
        learner: unitItemA2("r08-r4", "Bedank dich herzlich für den Tipp.", "¡Muchas gracias por el consejo!", [
          "Gracias por el consejo.",
          "Mil gracias por el consejo.",
        ], "Danke für … → gracias por."),
      },
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl von deiner Reise nach Südamerika: eine Situation (Hintergrund und Ereignis), ein Geschenk für jemanden und was du gern noch machen würdest.",
    modelEs:
      "Estuve dos semanas en Perú y en Chile. Un día estaba en el mercado de Lima cuando empezó a llover. Allí compré una bufanda de alpaca. Es para mi madre. Me gustaría volver el año que viene.",
    modelDe:
      "Ich war zwei Wochen in Peru und Chile. Eines Tages war ich auf dem Markt in Lima, als es anfing zu regnen. Dort habe ich einen Alpaka-Schal gekauft. Er ist für meine Mutter. Ich würde gern nächstes Jahr zurückkommen.",
  },
  reviewItemIds: ["r08-r1", "r08-r2", "r08-r3", "r08-r4", "r08-p1-d1", "r08-p2-d1"],
};
