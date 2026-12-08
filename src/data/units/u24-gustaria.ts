import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit24: LearningUnit = {
  id: "u24",
  titleDe: "Wünsche und Ratschläge",
  titleEs: "Me gustaría…",
  scenarioDe:
    "Santiago de Chile, in einem kleinen Reisebüro: Du hast zehn Tage frei und lässt dich beraten – Wüste oder Patagonien?",
  goalDe:
    "Nach dieser Einheit kannst du höflich sagen, was du gern möchtest, jemanden einladen und einen Rat geben („Yo que tú …“).",
  cefrLevel: "A2",
  partnerRoleDe: "Reiseberaterin",
  dialogue: [
    { speaker: "partner", es: "Buenas tardes. ¿En qué le puedo ayudar?", de: "Guten Tag. Wie kann ich Ihnen helfen?" },
    { speaker: "learner", es: "Tengo diez días libres y me gustaría conocer el sur de Chile.", de: "Ich habe zehn Tage frei und würde gern den Süden Chiles kennenlernen." },
    { speaker: "partner", es: "¡Qué bien! ¿Le gustaría ver los glaciares de la Patagonia?", de: "Wie schön! Würden Sie gern die Gletscher Patagoniens sehen?" },
    { speaker: "learner", es: "Sí, me encantaría. Pero no quiero gastar demasiado.", de: "Ja, sehr gern. Aber ich will nicht zu viel ausgeben." },
    { speaker: "partner", es: "Entonces, yo que usted, viajaría en bus. Es más barato que el avión.", de: "Dann würde ich an Ihrer Stelle mit dem Bus fahren. Das ist billiger als das Flugzeug." },
    { speaker: "learner", es: "¿Cuánto tiempo se tarda?", de: "Wie lange dauert das?" },
    { speaker: "partner", es: "Unas dieciocho horas hasta Puerto Montt.", de: "Ungefähr achtzehn Stunden bis Puerto Montt." },
    { speaker: "learner", es: "¡Uf, es mucho! Preferiría ir en avión y dormir en un hostal barato.", de: "Puh, das ist viel! Ich würde lieber fliegen und in einem günstigen Hostel schlafen." },
    { speaker: "partner", es: "Buena idea. ¿Le gustaría reservar ya?", de: "Gute Idee. Möchten Sie gleich buchen?" },
    { speaker: "learner", es: "Todavía no. Primero me gustaría hablar con mi novia.", de: "Noch nicht. Zuerst würde ich gern mit meiner Freundin sprechen." },
  ],
  vocabulary: [
    unitWordA2("u24-w01", "der Gletscher", "el glaciar"),
    unitWordA2("u24-w02", "frei (nicht arbeiten)", "libre"),
    unitWordA2("u24-w03", "(Geld) ausgeben", "gastar"),
    unitWordA2("u24-w04", "die Wüste", "el desierto"),
    unitWordA2("u24-w05", "buchen, reservieren", "reservar"),
    unitWordA2("u24-w06", "die (feste) Freundin", "la novia"),
    unitWordA2("u24-w07", "das Hostel", "el hostal"),
    unitWordA2("u24-w08", "die Aussicht", "las vistas", ["la vista"], "„Las vistas“ (Spanien), „la vista“ (Lateinamerika)."),
    unitWordA2("u24-w09", "der Frühling", "la primavera"),
    unitWordA2("u24-w10", "schnell", "rápido"),
  ],
  comprehension: [
    {
      questionDe: "Wohin möchte der Gast reisen?",
      optionsDe: ["In den Süden Chiles", "In die Atacama-Wüste", "Nach Santiago"],
      correctIndex: 0,
      explanationDe: "„Me gustaría conocer el sur de Chile.“ Me gustaría = ich würde gern.",
    },
    {
      questionDe: "Was rät die Beraterin?",
      optionsDe: ["Mit dem Bus zu fahren, weil es billiger ist", "Zu fliegen, weil es schneller ist", "Ein teures Hotel zu buchen"],
      correctIndex: 0,
      explanationDe: "„Yo que usted, viajaría en bus. Es más barato que el avión.“",
    },
  ],
  patterns: [
    {
      id: "u24-p1",
      frame: "Me gustaría ___.",
      meaningDe: "So sagst du höflich, was du gern möchtest.",
      noteDe:
        "„Me gustaría“ (ich würde gern) + Grundform klingt höflicher als „quiero“. Für „wir“: nos gustaría. Noch stärker: me encantaría.",
      dialogueExamples: ["me gustaría conocer el sur de Chile", "me gustaría hablar con mi novia"],
      drills: [
        item("u24-p1-d1", "Sag: Ich würde gern ein Zimmer mit Meerblick buchen.", "Me gustaría reservar una habitación con vistas al mar.", [
          "Me gustaría reservar una habitación con vista al mar.",
          "Me gustaría reservar un cuarto con vista al mar.",
        ], "„Con vistas al mar“ (Spanien), „con vista al mar“ (Lateinamerika)."),
        item("u24-p1-d2", "Sag: Ich würde gern Patagonien kennenlernen.", "Me gustaría conocer la Patagonia.", [
          "Me gustaría conocer Patagonia.",
        ]),
        item("u24-p1-d3", "Sag: Wir hätten gern mehr Zeit.", "Nos gustaría tener más tiempo.", [], "Für „wir“: nos gustaría."),
      ],
    },
    {
      id: "u24-p2",
      frame: "¿Te gustaría ___? / ¿Le gustaría ___?",
      meaningDe: "So lädst du jemanden ein oder machst einen Vorschlag.",
      noteDe:
        "Klingt freundlicher als „¿Quieres …?“. ¿Te gustaría …? (du), ¿Le gustaría …? (Sie). Antworten: Sí, me encantaría. / Me gustaría, pero no puedo.",
      dialogueExamples: ["¿Le gustaría ver los glaciares de la Patagonia?", "¿Le gustaría reservar ya?"],
      drills: [
        item("u24-p2-d1", "Frag eine Freundin (du), ob sie heute Abend gern ins Kino gehen würde.", "¿Te gustaría ir al cine esta noche?", [
          "¿Te gustaría ir al cine conmigo esta noche?",
          "¿Te gustaría ir conmigo al cine esta noche?",
          "¿Esta noche te gustaría ir al cine?",
        ]),
        item("u24-p2-d2", "Frag deinen Gastgeber (Sie), ob er gern etwas trinken würde.", "¿Le gustaría tomar algo?", [
          "¿Le gustaría beber algo?",
        ]),
        item("u24-p2-d3", "Frag einen Freund (du), ob er gern mit dir nach Patagonien reisen würde.", "¿Te gustaría viajar conmigo a la Patagonia?", [
          "¿Te gustaría viajar a la Patagonia conmigo?",
          "¿Te gustaría viajar conmigo a Patagonia?",
          "¿Te gustaría viajar a Patagonia conmigo?",
        ]),
      ],
    },
    {
      id: "u24-p3",
      frame: "Yo que tú, ___ía.",
      meaningDe: "So gibst du einen Rat: Ich an deiner Stelle würde …",
      noteDe:
        "Konditional = Grundform + -ía: viajaría, iría, llevaría. Unregelmäßig sind u. a. haría, tendría, podría, saldría. Bei „usted“: Yo que usted, …",
      dialogueExamples: ["yo que usted, viajaría en bus"],
      drills: [
        item("u24-p3-d1", "Gib einem Freund einen Rat: An deiner Stelle würde ich mit dem Zug fahren.", "Yo que tú, iría en tren.", [
          "Yo que tú, viajaría en tren.",
          "Yo en tu lugar, iría en tren.",
          "Yo en tu lugar, viajaría en tren.",
        ]),
        item("u24-p3-d2", "Gib einer Freundin einen Rat: An deiner Stelle würde ich eine Jacke mitnehmen.", "Yo que tú, llevaría una chaqueta.", [
          "Yo que tú, me llevaría una chaqueta.",
          "Yo en tu lugar, llevaría una chaqueta.",
          "Yo que tú, llevaría una chamarra.",
          "Yo que tú, llevaría una campera.",
          "Yo que tú, llevaría una casaca.",
        ], "Jacke: „chaqueta“ (Spanien), in Lateinamerika je nach Land „chamarra“, „campera“ oder „casaca“."),
        item("u24-p3-d3", "Gib einem Freund einen Rat: An deiner Stelle würde ich früher buchen.", "Yo que tú, reservaría antes.", [
          "Yo que tú, reservaría con tiempo.",
          "Yo en tu lugar, reservaría antes.",
          "Yo que tú, haría la reserva antes.",
        ]),
      ],
    },
  ],
  rolePlay: {
    introDe: "Santander, an einem Freitag: Deine Freundin Lucía fragt, was ihr am Wochenende machen könnt.",
    turns: [
      {
        partnerEs: "¿Qué te gustaría hacer este fin de semana?",
        partnerDe: "Was würdest du dieses Wochenende gern machen?",
        learner: item("u24-r1", "Sag: Ich würde gern an den Strand gehen und Fisch essen.", "Me gustaría ir a la playa y comer pescado.", [
          "Me gustaría ir a la playa y comer pescado fresco.",
        ]),
      },
      {
        partnerEs: "Vale, pero el sábado va a llover.",
        partnerDe: "Okay, aber am Samstag soll es regnen.",
        learner: item("u24-r2", "Frag sie, ob sie dann gern ins Museum gehen würde.", "Entonces, ¿te gustaría ir al museo?", [
          "Entonces, ¿te gustaría visitar el museo?",
          "¿Te gustaría ir al museo entonces?",
        ]),
      },
      {
        partnerEs: "¡Sí! Y el domingo, ¿vamos a Comillas en coche o en tren?",
        partnerDe: "Ja! Und am Sonntag – fahren wir mit dem Auto oder mit dem Zug nach Comillas?",
        learner: item("u24-r3", "Sag: Ich würde lieber mit dem Auto fahren – das ist schneller.", "Preferiría ir en coche. Es más rápido.", [
          "Yo preferiría ir en coche. Es más rápido.",
          "Preferiría ir en coche porque es más rápido.",
          "Preferiría ir en carro. Es más rápido.",
          "Preferiría ir en auto. Es más rápido.",
        ], "preferir → preferiría (ich würde lieber). Auto: „coche“ (Spanien), „carro“ oder „auto“ (Lateinamerika)."),
      },
      {
        partnerEs: "Perfecto. ¿Y te gustaría invitar a Marcos?",
        partnerDe: "Perfekt. Und würdest du gern Marcos einladen?",
        learner: item("u24-r4", "Sag: Ja, sehr gern – ich rufe ihn heute an.", "Sí, me encantaría. Lo llamo hoy.", [
          "Sí, me encantaría. Le llamo hoy.",
          "Sí, me encantaría. Hoy lo llamo.",
          "Sí, me encantaría. Hoy le llamo.",
        ], "In Spanien hört man bei Männern auch „le llamo“."),
      },
    ],
  },
  forms: {
    verb: "viajar",
    meaningDe: "reisen",
    tenseDe: "Konditional",
    forms: ["viajaría", "viajarías", "viajaría", "viajaríamos", "viajaríais", "viajarían"],
    noteDe: "Regelmäßig: Grundform + -ía, immer mit Akzent auf dem í. Dieselben Endungen haben gustaría, preferiría, podría.",
    drills: [
      formDrillA2("u24-f-d1", "viajar", "ich", "Con más dinero, ___ por todo el mundo.", "Con más dinero, viajaría por todo el mundo.", "viajaría"),
      formDrillA2("u24-f-d2", "viajar", "wir", "Mi novia y yo ___ en tren, pero es muy caro.", "Mi novia y yo viajaríamos en tren, pero es muy caro.", "viajaríamos"),
      formDrillA2("u24-f-d3", "viajar", "ihr", "¿___ dieciocho horas en autobús?", "¿Viajaríais dieciocho horas en autobús?", "viajaríais", ["¿Viajarían dieciocho horas en autobús?", "¿Viajarían dieciocho horas en bus?"], "In Lateinamerika sagt man „ustedes viajarían“ statt „vosotros viajaríais“ – beides zählt."),
      formDrillA2("u24-f-d4", "viajar", "sie (Mehrzahl)", "Mis padres nunca ___ en barco.", "Mis padres nunca viajarían en barco.", "viajarían"),
    ],
  },
  freeSpeaking: {
    promptDe:
      "Erzähl von deiner Traumreise: Wohin würdest du gern fahren, was würdest du dort machen – und gib einem Freund einen Rat.",
    modelEs:
      "Me gustaría viajar a Chile en primavera. Primero me gustaría ver el desierto de Atacama. Luego viajaría al sur para conocer los glaciares. Dormiría en hostales baratos. Yo que tú, iría también: ¡es un país precioso!",
    modelDe:
      "Ich würde gern im Frühling nach Chile reisen. Zuerst würde ich gern die Atacama-Wüste sehen. Dann würde ich in den Süden fahren, um die Gletscher kennenzulernen. Ich würde in günstigen Hostels schlafen. An deiner Stelle würde ich auch hinfahren: Es ist ein wunderschönes Land!",
  },
  reviewItemIds: ["u24-r1", "u24-r2", "u24-r3", "u24-r4", "u24-p1-d1", "u24-p2-d1", "u24-p3-d1"],
};
