import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit05: LearningUnit = {
  id: "u05",
  titleDe: "Im Hotel",
  titleEs: "En el hotel",
  scenarioDe:
    "Alex Weber checkt nachmittags in einem Kolonialhotel in Granada (Nicaragua) ein. Der Rezeptionist siezt den Gast.",
  goalDe:
    "Nach dieser Einheit kannst du einchecken, nach Uhrzeiten fragen und um Erlaubnis bitten.",
  cefrLevel: "A1",
  partnerRoleDe: "Rezeptionist",
  dialogue: [
    { speaker: "partner", es: "Buenas tardes, ¿en qué le puedo ayudar?", de: "Guten Tag, wie kann ich Ihnen helfen?" },
    { speaker: "learner", es: "Hola, buenas tardes. Tengo una reserva para tres noches.", de: "Hallo, guten Tag. Ich habe eine Reservierung für drei Nächte." },
    { speaker: "partner", es: "¿A nombre de quién?", de: "Auf welchen Namen?" },
    { speaker: "learner", es: "A nombre de Alex Weber.", de: "Auf den Namen Alex Weber." },
    { speaker: "partner", es: "Sí, aquí está. Es la habitación doscientos doce, en el segundo piso.", de: "Ja, hier ist sie. Es ist Zimmer 212, im zweiten Stock." },
    { speaker: "learner", es: "¿A qué hora es el desayuno?", de: "Um wie viel Uhr ist das Frühstück?" },
    { speaker: "partner", es: "De siete a diez, en el restaurante.", de: "Von sieben bis zehn, im Restaurant." },
    { speaker: "learner", es: "Perfecto. ¿Puedo dejar la maleta aquí el último día?", de: "Perfekt. Kann ich den Koffer am letzten Tag hier lassen?" },
    { speaker: "partner", es: "Sí, claro, sin problema.", de: "Ja, natürlich, kein Problem." },
    { speaker: "learner", es: "Muchas gracias.", de: "Vielen Dank." },
  ],
  vocabulary: [
    unitWord("u05-w01", "die Reservierung", "la reserva", ["la reservación"], "In Lateinamerika sagt man oft „la reservación“."),
    unitWord("u05-w02", "das Zimmer (im Hotel)", "la habitación", ["el cuarto"], "„El cuarto“ hört man in Lateinamerika oft."),
    unitWord("u05-w03", "das Frühstück", "el desayuno"),
    unitWord("u05-w04", "der Koffer", "la maleta", ["la valija"], "In Argentinien und Uruguay: „la valija“."),
    unitWord("u05-w05", "der zweite Stock", "el segundo piso"),
    unitWord("u05-w06", "der Pool, das Schwimmbad", "la piscina", ["la pileta", "la alberca"], "In Argentinien „la pileta“, in Mexiko „la alberca“."),
    unitWord("u05-w07", "das Abendessen", "la cena"),
    unitWord("u05-w08", "das Passwort", "la clave", ["la contraseña"]),
    unitWord("u05-w09", "auf den Namen", "a nombre de"),
    unitWord("u05-w10", "der Ausflug", "la excursión"),
  ],
  comprehension: [
    {
      questionDe: "Für wie viele Nächte ist die Reservierung?",
      optionsDe: ["Drei", "Zwei", "Vier"],
      correctIndex: 0,
      explanationDe: "„Una reserva para tres noches“ = eine Reservierung für drei Nächte.",
    },
    {
      questionDe: "Wann gibt es Frühstück?",
      optionsDe: ["Von sieben bis zehn", "Von acht bis elf", "Ab sechs Uhr"],
      correctIndex: 0,
      explanationDe: "„De siete a diez“ = von sieben bis zehn.",
    },
  ],
  patterns: [
    {
      id: "u05-p1",
      frame: "Tengo ___.",
      meaningDe: "So sagst du, was du hast – eine Reservierung, eine Frage, ein Problem.",
      noteDe:
        "„Tener“ (haben) ist unregelmäßig: tengo (ich), tienes (du), tiene (er/sie/Sie). Damit sagst du auch: tengo una pregunta, tengo un problema. Statt „reserva“ hörst du in Mexiko und Mittelamerika oft „reservación“ – beides ist richtig.",
      dialogueExamples: ["Tengo una reserva para tres noches"],
      drills: [
        unitItem("u05-p1-d1", "Sag, dass du eine Reservierung für eine Nacht hast.", "Tengo una reserva para una noche.", [
          "Hola, tengo una reserva para una noche.",
        ]),
        unitItem("u05-p1-d2", "Sag, dass du eine Frage hast.", "Tengo una pregunta.", [
          "Tengo una pregunta, por favor.",
        ]),
        unitItem("u05-p1-d3", "Sag, dass du ein Problem mit dem Zimmer hast.", "Tengo un problema con la habitación.", [
          "Tengo un problema con mi habitación.",
        ], "„Habitación“ = Zimmer. Wörter auf -ción sind weiblich: la habitación."),
        unitItem("u05-p1-d4", "Sag, dass du eine Reservierung für zwei Nächte hast.", "Tengo una reserva para dos noches.", [
          "Hola, tengo una reserva para dos noches.",
          "Tengo una reservación para dos noches.",
        ]),
        unitItem("u05-p1-d5", "Sag, dass du keine Handtücher hast.", "No tengo toallas.", ["No tengo toalla.", "No tengo ninguna toalla."]),
        unitItem("u05-p1-d6", "Sag, dass du ein Problem mit der Dusche hast.", "Tengo un problema con la ducha.", [
          "Tengo un problema con la regadera.",
        ], "„Ducha“ = Dusche; in Mexiko sagt man „regadera“."),
        unitItem("u05-p1-d7", "Frag an der Rezeption (Sie-Form), ob sie ein Einzelzimmer haben.", "¿Tiene una habitación individual?", [
          "¿Tienen una habitación individual?",
          "¿Tiene una habitación sencilla?",
          "¿Tienen una habitación sencilla?",
        ], "Sie-Form: tiene. In Lateinamerika sagt man oft „habitación sencilla“."),
        unitItem("u05-p1-d8", "Sag, dass du das WLAN-Passwort nicht hast.", "No tengo la contraseña del wifi.", [
          "No tengo la contraseña de la wifi.",
          "No tengo la clave del wifi.",
          "No tengo la clave de la wifi.",
        ]),
      ],
    },
    {
      id: "u05-p2",
      frame: "¿Puedo ___?",
      meaningDe: "So fragst du, ob du etwas darfst oder kannst.",
      noteDe:
        "„Poder“ + Grundform: ¿Puedo pagar? = Kann/darf ich zahlen? In der ich-Form wird das o zu ue: poder → puedo.",
      dialogueExamples: ["¿Puedo dejar la maleta aquí el último día?"],
      drills: [
        unitItem("u05-p2-d1", "Frag, ob du mit Karte zahlen kannst.", "¿Puedo pagar con tarjeta?", []),
        unitItem("u05-p2-d2", "Frag, ob du den Koffer hier lassen kannst.", "¿Puedo dejar la maleta aquí?", [
          "¿Puedo dejar aquí la maleta?",
          "¿Puedo dejar mi maleta aquí?",
        ]),
        unitItem("u05-p2-d3", "Frag, ob du das Zimmer sehen kannst.", "¿Puedo ver la habitación?", [
          "¿Puedo ver la habitación, por favor?",
        ]),
        unitItem("u05-p2-d4", "Frag, ob du hier frühstücken kannst.", "¿Puedo desayunar aquí?", ["¿Puedo desayunar aquí, por favor?"]),
        unitItem("u05-p2-d5", "Frag, ob du ein Taxi bestellen kannst.", "¿Puedo pedir un taxi?", [
          "¿Puedo pedir un taxi aquí?",
          "¿Puedo llamar a un taxi?",
        ]),
        unitItem("u05-p2-d6", "Frag, ob du das WLAN benutzen kannst.", "¿Puedo usar el wifi?", ["¿Puedo usar la wifi?"],
          "In Spanien sagt man „el wifi“ oder „la wifi“ – beides ist üblich."),
        unitItem("u05-p2-d7", "Frag, ob du morgen bezahlen kannst.", "¿Puedo pagar mañana?", ["¿Puedo pagar la cuenta mañana?"]),
        unitItem("u05-p2-d8", "Frag, ob du das Zimmer wechseln kannst.", "¿Puedo cambiar de habitación?", [
          "¿Puedo cambiar la habitación?",
          "¿Puedo tener otra habitación?",
        ]),
      ],
    },
    {
      id: "u05-p3",
      frame: "¿A qué hora es ___?",
      meaningDe: "So fragst du nach der Uhrzeit von etwas.",
      noteDe:
        "„¿A qué hora…?“ = Um wie viel Uhr…? Bei einem Ereignis steht „es“: ¿A qué hora es el desayuno? Bei Öffnen/Schließen das passende Verb: ¿A qué hora cierra…?",
      dialogueExamples: ["¿A qué hora es el desayuno?"],
      drills: [
        unitItem("u05-p3-d1", "Frag, um wie viel Uhr das Abendessen ist.", "¿A qué hora es la cena?", []),
        unitItem("u05-p3-d2", "Frag, um wie viel Uhr der Ausflug ist.", "¿A qué hora es la excursión?", []),
        unitItem("u05-p3-d3", "Frag, um wie viel Uhr der Pool schließt.", "¿A qué hora cierra la piscina?", [], "„Cerrar“ (schließen): Das e wird zu ie – cierra. „Piscina“ versteht man überall; in Mexiko sagt man „alberca“, in Argentinien „pileta“."),
        unitItem("u05-p3-d4", "Frag, um wie viel Uhr das Mittagessen ist.", "¿A qué hora es la comida?", ["¿A qué hora es el almuerzo?"],
          "In Spanien heißt das Mittagessen „la comida“, in Lateinamerika „el almuerzo“."),
        unitItem("u05-p3-d5", "Frag, um wie viel Uhr der Check-out ist.", "¿A qué hora es la salida?", [
          "¿A qué hora es el check-out?",
          "¿A qué hora hay que dejar la habitación?",
        ]),
        unitItem("u05-p3-d6", "Frag, um wie viel Uhr das Konzert ist.", "¿A qué hora es el concierto?", []),
        unitItem("u05-p3-d7", "Frag, um wie viel Uhr die Rezeption öffnet.", "¿A qué hora abre la recepción?", [], "Öffnen: abrir → abre."),
        unitItem("u05-p3-d8", "Frag, um wie viel Uhr der Bus abfährt.", "¿A qué hora sale el autobús?", ["¿A qué hora sale el bus?"],
          "Abfahren: salir → sale."),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du kommst abends in einem kleinen Hotel in Puerto Viejo an der Karibikküste Costa Ricas an und heißt Weber. Der Rezeptionist siezt dich.",
    turns: [
      {
        partnerEs: "Buenas noches, ¿en qué le puedo ayudar?",
        partnerDe: "Guten Abend, wie kann ich Ihnen helfen?",
        learner: unitItem("u05-r1", "Sag, dass du eine Reservierung auf den Namen Weber hast.", "Tengo una reserva a nombre de Weber.", [
          "Hola, tengo una reserva a nombre de Weber.",
          "Buenas noches, tengo una reserva a nombre de Weber.",
          "Buenas noches. Tengo una reserva a nombre de Weber.",
          "Tengo una reservación a nombre de Weber.",
          "Buenas noches, tengo una reservación a nombre de Weber.",
        ]),
      },
      {
        partnerEs: "Muy bien. Su habitación es la ciento cuatro.",
        partnerDe: "Sehr gut. Ihr Zimmer ist die 104.",
        learner: unitItem("u05-r2", "Frag, um wie viel Uhr das Frühstück ist.", "¿A qué hora es el desayuno?", [
          "¿Y a qué hora es el desayuno?",
          "Gracias. ¿A qué hora es el desayuno?",
        ]),
      },
      {
        partnerEs: "De siete y media a diez y media.",
        partnerDe: "Von halb acht bis halb elf.",
        learner: unitItem("u05-r3", "Sag, dass du eine Frage hast, und frag, ob es im Zimmer WLAN gibt.", "Tengo una pregunta. ¿Hay wifi en la habitación?", [
          "Tengo una pregunta: ¿hay wifi en la habitación?",
          "Una pregunta: ¿hay wifi en la habitación?",
          "¿Hay wifi en la habitación?",
          "Tengo una pregunta. ¿Hay wi-fi en la habitación?",
          "¿Hay wi-fi en la habitación?",
        ]),
      },
      {
        partnerEs: "Sí, la clave está en la tarjeta. ¿Algo más?",
        partnerDe: "Ja, das Passwort steht auf der Karte. Sonst noch etwas?",
        learner: unitItem("u05-r4", "Frag, ob du deinen Koffer morgen hier lassen kannst.", "¿Puedo dejar la maleta aquí mañana?", [
          "¿Puedo dejar mi maleta aquí mañana?",
          "Mañana, ¿puedo dejar la maleta aquí?",
          "¿Puedo dejar la maleta aquí mañana, por favor?",
        ], "„La clave“ = das Passwort – in Lateinamerika üblich, in Spanien eher „la contraseña“."),
      },
    ],
  },
  forms: {
    verb: "poder",
    meaningDe: "können, dürfen",
    tenseDe: "Präsens",
    forms: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
    noteDe:
      "o → ue außer bei nosotros und vosotros – genauso bei dormir und volver. Nach „poder“ folgt der Infinitiv: ¿Puedo pagar con tarjeta?",
    paradigms: [
      { verb: "dormir", meaningDe: "schlafen", forms: ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"] },
      { verb: "volver", meaningDe: "zurückkommen", forms: ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"] },
    ],
    drills: [
      formDrill("u05-f-d1", "poder", "wir", "¿___ dejar las maletas aquí?", "¿Podemos dejar las maletas aquí?", "podemos", ["¿Nosotros podemos dejar las maletas aquí?"]),
      formDrill("u05-f-d2", "poder", "ihr", "___ desayunar hasta las diez.", "Podéis desayunar hasta las diez.", "podéis", ["Vosotros podéis desayunar hasta las diez.", "Pueden desayunar hasta las diez.", "Ustedes pueden desayunar hasta las diez."], "In Lateinamerika sagt man „ustedes pueden“ statt „vosotros podéis“ – beides zählt."),
      formDrill("u05-f-d3", "poder", "sie (Mehrzahl)", "Los clientes ___ usar la piscina.", "Los clientes pueden usar la piscina.", "pueden"),
      formDrill("u05-f-d4", "poder", "Sie", "¿___ repetir, por favor?", "¿Puede repetir, por favor?", "puede"),
      formDrill("u05-f-d5", "dormir", "ich", "Esta noche ___ en el hotel.", "Esta noche duermo en el hotel.", "duermo"),
      formDrill("u05-f-d6", "dormir", "ihr", "¿___ bien aquí?", "¿Dormís bien aquí?", "dormís", ["¿Vosotros dormís bien aquí?", "¿Duermen bien aquí?", "¿Ustedes duermen bien aquí?"], "In Lateinamerika: „ustedes duermen“ – beides zählt."),
      formDrill("u05-f-d7", "volver", "wir", "___ a las diez.", "Volvemos a las diez.", "volvemos", ["Nosotros volvemos a las diez."]),
      formDrill("u05-f-d8", "volver", "sie (Mehrzahl)", "Los clientes ___ mañana.", "Los clientes vuelven mañana.", "vuelven"),
      formDrill("u05-f-d9", "poder", "du", "¿___ abrir la ventana?", "¿Puedes abrir la ventana?", "puedes", ["¿Tú puedes abrir la ventana?"]),
      formDrill("u05-f-d10", "reservar", "wir", "___ una habitación doble.", "Reservamos una habitación doble.", "reservamos", ["Nosotros reservamos una habitación doble."]),
      formDrill("u05-f-d11", "subir", "sie (Mehrzahl)", "Ellos ___ las maletas.", "Ellos suben las maletas.", "suben", [], "„Subir“ = hinaufbringen, hinaufgehen."),
      formDrill("u05-f-d12", "desayunar", "ihr", "¿A qué hora ___?", "¿A qué hora desayunáis?", "desayunáis", ["¿A qué hora desayunáis vosotros?", "¿A qué hora desayunan?", "¿A qué hora desayunan ustedes?"], "In Lateinamerika: „ustedes desayunan“ – beides zählt."),
      formDrill("u05-f-d13", "abrir", "er/sie", "La piscina ___ a las nueve.", "La piscina abre a las nueve.", "abre"),
    ],
  },
  freeSpeaking: {
    promptDe: "Du kommst im Hotel an. Sag, dass du reserviert hast und wie lange du bleibst, frag nach dem Frühstück und ob du etwas darfst – zum Beispiel den Koffer dalassen.",
    modelEs:
      "Buenas tardes. Tengo una reserva a nombre de Weber, para tres noches. ¿A qué hora es el desayuno? ¿Puedo dejar la maleta aquí? Y una pregunta más: ¿la habitación tiene wifi?",
    modelDe:
      "Guten Tag. Ich habe eine Reservierung auf den Namen Weber, für drei Nächte. Um wie viel Uhr ist das Frühstück? Kann ich den Koffer hier lassen? Und noch eine Frage: Hat das Zimmer WLAN?",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u05-r1", "u05-r2", "u05-r3", "u05-r4", "u05-p1-d3", "u05-p2-d3"],
};
