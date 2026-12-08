import type { LearningUnit } from "@/lib/units/types";
import { unitItem, unitWord, formDrill } from "./helpers";

export const unit11: LearningUnit = {
  id: "u11",
  titleDe: "Mit Bus und Taxi unterwegs",
  titleEs: "En la parada",
  scenarioDe:
    "An einer Bushaltestelle in Madrid: Du willst zum Retiro-Park und fragst eine Frau, welcher Bus dorthin fährt.",
  goalDe:
    "Nach dieser Einheit kannst du fragen, wohin ein Bus fährt, wo du aussteigen musst und was erlaubt ist – und im Taxi sagen, wohin du willst.",
  cefrLevel: "A1",
  partnerRoleDe: "Passantin",
  dialogue: [
    { speaker: "learner", es: "Perdone, ¿este autobús va al Retiro?", de: "Entschuldigung, fährt dieser Bus zum Retiro?" },
    { speaker: "partner", es: "No, para el Retiro tiene que coger el veinte.", de: "Nein, zum Retiro müssen Sie die Zwanzig nehmen." },
    { speaker: "learner", es: "¿Y dónde para el veinte?", de: "Und wo hält die Zwanzig?" },
    { speaker: "partner", es: "Ahí enfrente, en la otra parada.", de: "Da drüben, an der anderen Haltestelle." },
    { speaker: "learner", es: "¿Se puede pagar en el autobús?", de: "Kann man im Bus bezahlen?" },
    { speaker: "partner", es: "Sí, con tarjeta o en efectivo.", de: "Ja, mit Karte oder bar." },
    { speaker: "learner", es: "¿Y dónde tengo que bajarme?", de: "Und wo muss ich aussteigen?" },
    { speaker: "partner", es: "En la Puerta de Alcalá. Son cuatro paradas.", de: "An der Puerta de Alcalá. Das sind vier Haltestellen." },
    { speaker: "learner", es: "Muchas gracias, muy amable.", de: "Vielen Dank, sehr nett." },
    { speaker: "partner", es: "De nada. ¡Mire, ahí viene el veinte!", de: "Gern. Schauen Sie, da kommt die Zwanzig!" },
  ],
  vocabulary: [
    unitWord("u11-w01", "der Bus", "el autobús", ["el bus"], "In Lateinamerika oft „el bus“, in der Karibik „la guagua“."),
    unitWord("u11-w02", "die Fahrkarte", "el billete", ["el boleto", "el pasaje"], "In Lateinamerika sagt man „el boleto“ oder „el pasaje“."),
    unitWord("u11-w03", "der Zug", "el tren"),
    unitWord("u11-w04", "die U-Bahn", "el metro"),
    unitWord("u11-w05", "das Fahrrad (kurz)", "la bici", ["la bicicleta"]),
    unitWord("u11-w06", "der Flughafen", "el aeropuerto"),
    unitWord("u11-w07", "die Linie (Bus, U-Bahn)", "la línea"),
    unitWord("u11-w08", "umsteigen", "cambiar"),
    unitWord("u11-w09", "bar (bezahlen)", "en efectivo"),
    unitWord("u11-w10", "das Zentrum", "el centro"),
  ],
  comprehension: [
    {
      questionDe: "Welchen Bus muss der Gast nehmen?",
      optionsDe: ["Die 20", "Die 2", "Die 12"],
      correctIndex: 0,
      explanationDe:
        "„Tiene que coger el veinte“ = Sie müssen die Zwanzig nehmen. „Coger“ (nehmen) sagt man in Spanien. In Lateinamerika sag lieber „tomar“ – „coger“ ist dort in vielen Ländern vulgär.",
    },
    {
      questionDe: "Wo muss der Gast aussteigen?",
      optionsDe: ["An der Puerta de Alcalá", "Am Bahnhof", "An der nächsten Haltestelle"],
      correctIndex: 0,
      explanationDe: "„En la Puerta de Alcalá. Son cuatro paradas.“ = An der Puerta de Alcalá, nach vier Haltestellen.",
    },
  ],
  patterns: [
    {
      id: "u11-p1",
      frame: "¿Este autobús va a ___?",
      meaningDe: "So fragst du, wohin ein Bus oder eine Linie fährt.",
      noteDe:
        "„Va“ = er/sie/es fährt (von „ir“). a + el → al: va al centro; aber: va a la estación. Bus heißt in Spanien „autobús“, in vielen Ländern Lateinamerikas „bus“, in der Karibik „guagua“ und in Mexiko „camión“.",
      dialogueExamples: ["¿este autobús va al Retiro?"],
      drills: [
        unitItem("u11-p1-d1", "Frag, ob dieser Bus zum Bahnhof fährt.", "¿Este autobús va a la estación?", [
          "Perdone, ¿este autobús va a la estación?",
          "Disculpe, ¿este autobús va a la estación?",
          "¿Va a la estación este autobús?",
          "¿Este bus va a la estación?",
        ]),
        unitItem("u11-p1-d2", "Frag, ob dieser Bus ins Zentrum fährt.", "¿Este autobús va al centro?", [
          "Perdone, ¿este autobús va al centro?",
          "Disculpe, ¿este autobús va al centro?",
          "¿Va al centro este autobús?",
          "¿Este bus va al centro?",
        ], "a + el → al."),
        unitItem("u11-p1-d3", "Frag, ob diese U-Bahn-Linie zum Flughafen fährt.", "¿Esta línea va al aeropuerto?", [
          "¿Esta línea de metro va al aeropuerto?",
          "Perdone, ¿esta línea va al aeropuerto?",
          "¿Este metro va al aeropuerto?",
        ], "„La línea“ ist weiblich → esta."),
      ],
    },
    {
      id: "u11-p2",
      frame: "Tengo que ___.",
      meaningDe: "So sagst du, was du tun musst.",
      noteDe:
        "„Tener que“ + Grundform = müssen: tengo que bajarme (ich muss aussteigen), tiene que coger el veinte (Sie müssen die Zwanzig nehmen). Einen Bus „nehmen“: in Spanien „coger“, in Lateinamerika „tomar“. „Tomar“ verstehen alle – in vielen Ländern Lateinamerikas ist „coger“ vulgär.",
      dialogueExamples: ["tiene que coger el veinte", "¿Y dónde tengo que bajarme?"],
      drills: [
        unitItem("u11-p2-d1", "Sag, dass du die Linie 5 nehmen musst.", "Tengo que coger el cinco.", [
          "Tengo que tomar el cinco.",
          "Tengo que coger el autobús cinco.",
          "Tengo que tomar el autobús cinco.",
          "Tengo que tomar el bus cinco.",
        ], "In Lateinamerika: „Tengo que tomar el cinco.“"),
        unitItem("u11-p2-d2", "Frag, wo du aussteigen musst.", "¿Dónde tengo que bajarme?", [
          "¿Dónde me tengo que bajar?",
          "¿Dónde me bajo?",
        ]),
        unitItem("u11-p2-d3", "Sag, dass du umsteigen musst.", "Tengo que cambiar de autobús.", [
          "Tengo que hacer transbordo.",
          "Tengo que cambiar de bus.",
        ]),
      ],
    },
    {
      id: "u11-p3",
      frame: "¿Se puede ___?",
      meaningDe: "So fragst du, ob etwas möglich oder erlaubt ist.",
      noteDe:
        "„Se puede“ + Grundform = kann man / darf man: ¿Se puede pagar en el autobús? Die Antwort: Sí, se puede. – No, no se puede.",
      dialogueExamples: ["¿Se puede pagar en el autobús?"],
      drills: [
        unitItem("u11-p3-d1", "Frag, ob man hier rauchen darf.", "¿Se puede fumar aquí?"),
        unitItem("u11-p3-d2", "Frag, ob man das Fahrrad im Zug mitnehmen kann.", "¿Se puede llevar la bici en el tren?", [
          "¿Se puede llevar la bicicleta en el tren?",
        ]),
        unitItem("u11-p3-d3", "Frag, ob man die Fahrkarte im Bus kaufen kann.", "¿Se puede comprar el billete en el autobús?", [
          "¿Se puede comprar el billete en el bus?",
          "¿Se puede comprar el boleto en el autobús?",
          "¿Se puede comprar el boleto en el bus?",
          "¿Se puede comprar el tiquete en el bus?",
        ], "Fahrkarte: „billete“ (Spanien), „boleto“ (viele Länder Lateinamerikas), „tiquete“ (Costa Rica)."),
      ],
    },
  ],
  rolePlay: {
    introDe: "Du steigst in San José (Costa Rica) in ein rotes Taxi. Der Fahrer siezt dich.",
    turns: [
      {
        partnerEs: "Buenas, ¿para dónde va?",
        partnerDe: "Hallo, wohin soll es gehen?",
        learner: unitItem("u11-r1", "Sag, dass du zum Nationaltheater willst.", "Al Teatro Nacional, por favor.", [
          "Buenas, al Teatro Nacional, por favor.",
          "Al Teatro Nacional.",
          "Voy al Teatro Nacional.",
          "Quiero ir al Teatro Nacional.",
        ]),
      },
      {
        partnerEs: "Con mucho gusto.",
        partnerDe: "Sehr gern.",
        learner: unitItem("u11-r2", "Bitte ihn, das Taxameter einzuschalten.", "¿Puede poner el taxímetro, por favor?", [
          "¿Puede poner el taxímetro?",
          "¿Pone el taxímetro, por favor?",
          "¿Puede poner la maría, por favor?",
          "¿Pone la maría, por favor?",
        ], "In Costa Rica nennt man das Taxameter umgangssprachlich „la maría“."),
      },
      {
        partnerEs: "Claro, ya está. ¿Es la primera vez que viene a Costa Rica?",
        partnerDe: "Klar, läuft schon. Sind Sie zum ersten Mal in Costa Rica?",
        learner: unitItem("u11-r3", "Sag ja, und dass du morgen den Bus nach Puerto Viejo nehmen musst.", "Sí, y mañana tengo que tomar el autobús a Puerto Viejo.", [
          "Sí. Mañana tengo que tomar el autobús a Puerto Viejo.",
          "Sí, y mañana tengo que tomar el bus a Puerto Viejo.",
          "Sí. Mañana tengo que tomar el bus a Puerto Viejo.",
          "Sí, y mañana tengo que tomar el bus para Puerto Viejo.",
          "Sí, y mañana tengo que coger el autobús a Puerto Viejo.",
        ], "Hier in Costa Rica sag „tomar“: „coger“ ist in Mittelamerika vulgär. „Tomar el autobús“ ist auch in Spanien richtig."),
      },
      {
        partnerEs: "Bueno, ya llegamos. Son tres mil colones.",
        partnerDe: "So, wir sind da. Das macht dreitausend Colones.",
        learner: unitItem("u11-r4", "Gib ihm das Geld und bedank dich.", "Aquí tiene. Muchas gracias.", [
          "Aquí tiene, muchas gracias.",
          "Aquí tiene. Gracias.",
          "Aquí tiene, gracias.",
        ], "„Aquí tiene“ = bitte schön (beim Geben). Auf „gracias“ antwortet man in Costa Rica oft „con mucho gusto“."),
      },
    ],
  },
  forms: {
    verb: "ir",
    meaningDe: "gehen, fahren",
    tenseDe: "Präsens",
    forms: ["voy", "vas", "va", "vamos", "vais", "van"],
    noteDe:
      "Ganz unregelmäßig. Mit „a“: voy a la estación – „a + el“ wird „al“: vamos al aeropuerto.",
    drills: [
      formDrill("u11-f-d1", "ir", "wir", "___ al aeropuerto.", "Vamos al aeropuerto.", "vamos", ["Nosotros vamos al aeropuerto."]),
      formDrill("u11-f-d2", "ir", "ihr", "¿Adónde ___?", "¿Adónde vais?", "vais", ["¿Adónde van?"], "In Lateinamerika sagt man „ustedes van“ statt „vosotros vais“ – beides zählt."),
      formDrill("u11-f-d3", "ir", "sie (Mehrzahl)", "Estos autobuses ___ al centro.", "Estos autobuses van al centro.", "van"),
      formDrill("u11-f-d4", "ir", "er/sie", "Mi compañera ___ en metro.", "Mi compañera va en metro.", "va"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl, wie du zur Arbeit oder in die Stadt kommst: Welches Verkehrsmittel, wo musst du umsteigen, was darf man mitnehmen?",
    modelEs:
      "Para ir al trabajo cojo el autobús número doce. Tengo que cambiar en la estación central. A veces voy en bici. En el metro se puede llevar la bici, pero en el autobús no. Tengo que salir de casa a las ocho.",
    modelDe:
      "Zur Arbeit nehme ich den Bus Nummer zwölf. Am Hauptbahnhof muss ich umsteigen. Manchmal fahre ich mit dem Fahrrad. In der U-Bahn darf man das Fahrrad mitnehmen, im Bus nicht. Ich muss um acht von zu Hause los.",
  },
  reviewItemIds: ["u11-r1", "u11-r2", "u11-r3", "u11-r4", "u11-p1-d2", "u11-p2-d2", "u11-p3-d3"],
};
