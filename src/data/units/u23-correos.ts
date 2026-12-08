import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit23: LearningUnit = {
  id: "u23",
  titleDe: "Für wen, wozu, wodurch",
  titleEs: "En Correos",
  scenarioDe: "Madrid, in einer Filiale von Correos: Du schickst ein Paket mit Geschenken nach Deutschland.",
  goalDe:
    "Nach dieser Einheit kannst du mit „para“ sagen, für wen und wozu etwas ist, und mit „por“, wie, für welchen Preis und wofür du dankst.",
  cefrLevel: "A2",
  partnerRoleDe: "Postangestellter",
  dialogue: [
    { speaker: "partner", es: "Buenos días. ¿Qué desea?", de: "Guten Morgen. Was wünschen Sie?" },
    { speaker: "learner", es: "Buenos días. Quiero enviar este paquete a Alemania.", de: "Guten Morgen. Ich möchte dieses Paket nach Deutschland schicken." },
    { speaker: "partner", es: "Muy bien. ¿Qué hay dentro?", de: "Sehr gut. Was ist drin?" },
    { speaker: "learner", es: "Son unos regalos para mi familia.", de: "Ein paar Geschenke für meine Familie." },
    { speaker: "partner", es: "¿Lo quiere enviar por avión o por barco?", de: "Wollen Sie es per Luftpost oder per Schiff schicken?" },
    { speaker: "learner", es: "Por avión. Es para el cumpleaños de mi madre, el viernes.", de: "Per Luftpost. Es ist für den Geburtstag meiner Mutter, am Freitag." },
    { speaker: "partner", es: "Entonces, para llegar a tiempo, le recomiendo el envío urgente.", de: "Damit es rechtzeitig ankommt, empfehle ich Ihnen dann den Expressversand." },
    { speaker: "learner", es: "Vale. ¿Cuánto cuesta?", de: "Okay. Was kostet das?" },
    { speaker: "partner", es: "Son veinticinco euros por el envío urgente.", de: "Das macht fünfundzwanzig Euro für den Expressversand." },
    { speaker: "learner", es: "Perfecto. Muchas gracias por la ayuda.", de: "Perfekt. Vielen Dank für die Hilfe." },
  ],
  vocabulary: [
    unitWordA2("u23-w01", "das Paket", "el paquete"),
    unitWordA2("u23-w02", "der Versand", "el envío"),
    unitWordA2("u23-w03", "eilig, Express-", "urgente"),
    unitWordA2("u23-w04", "der Geburtstag", "el cumpleaños"),
    unitWordA2("u23-w05", "das Flugzeug", "el avión"),
    unitWordA2("u23-w06", "das Schiff", "el barco"),
    unitWordA2("u23-w07", "die Hilfe", "la ayuda"),
    unitWordA2("u23-w08", "die Postkarte", "la postal"),
    unitWordA2("u23-w09", "die Geduld", "la paciencia"),
    unitWordA2("u23-w10", "die Einladung", "la invitación"),
  ],
  comprehension: [
    {
      questionDe: "Für wen sind die Geschenke?",
      optionsDe: ["Für die Familie – zum Geburtstag der Mutter", "Für einen Freund in Madrid", "Für die Kollegen"],
      correctIndex: 0,
      explanationDe: "„Son unos regalos para mi familia.“ „Es para el cumpleaños de mi madre.“ Empfänger und Anlass → para.",
    },
    {
      questionDe: "Wie viel kostet der Expressversand?",
      optionsDe: ["25 Euro", "15 Euro", "35 Euro"],
      correctIndex: 0,
      explanationDe: "„Son veinticinco euros por el envío urgente.“ Preis → por.",
    },
  ],
  patterns: [
    {
      id: "u23-p1",
      frame: "Es para ___.",
      meaningDe: "So sagst du, für wen oder für wann etwas ist.",
      noteDe:
        "„Para“ zeigt Empfänger, Ziel oder Termin: para mi madre, para Alemania, para el viernes. Nach „para“ sagt man „mí“ und „ti“: para mí, para ti.",
      dialogueExamples: ["Es para el cumpleaños de mi madre", "regalos para mi familia"],
      drills: [
        item("u23-p1-d1", "Sag: Das Buch ist für meinen Bruder.", "El libro es para mi hermano.", [
          "Este libro es para mi hermano.",
        ]),
        item("u23-p1-d2", "Sag: Die Blumen sind für dich.", "Las flores son para ti.", [
          "Estas flores son para ti.",
        ], "Nach „para“: ti (ohne Akzent), mí (mit Akzent)."),
        item("u23-p1-d3", "Sag: Ich brauche es für Montag.", "Lo necesito para el lunes.", [
          "La necesito para el lunes.",
        ], "Ein Termin → para."),
      ],
    },
    {
      id: "u23-p2",
      frame: "para + Grundform",
      meaningDe: "So sagst du, wozu du etwas tust (um … zu).",
      noteDe: "„Para“ + Grundform = um … zu: para llegar a tiempo, para aprender español. Ein „zu“ braucht man nicht.",
      dialogueExamples: ["para llegar a tiempo"],
      drills: [
        item("u23-p2-d1", "Sag: Ich bin in Madrid, um Spanisch zu lernen.", "Estoy en Madrid para aprender español.", [
          "Estoy en Madrid para estudiar español.",
        ]),
        item("u23-p2-d2", "Sag: Ich spare, um nach Mexiko zu reisen.", "Ahorro para viajar a México.", [
          "Ahorro dinero para viajar a México.",
          "Estoy ahorrando para viajar a México.",
          "Ahorro para ir a México.",
        ]),
        item("u23-p2-d3", "Sag: Ich rufe an, um einen Tisch zu reservieren.", "Llamo para reservar una mesa.", [
          "Le llamo para reservar una mesa.",
          "Lo llamo para reservar una mesa.",
          "Llamo para hacer una reserva.",
        ]),
      ],
    },
    {
      id: "u23-p3",
      frame: "por ___",
      meaningDe: "So sagst du, wie (per), für welchen Preis oder wofür (danke für …).",
      noteDe:
        "„Por“ für Weg und Mittel (por avión, por teléfono), Preis (por veinte euros) und Grund (gracias por la ayuda). Faustregel: „para“ schaut aufs Ziel, „por“ auf den Weg oder den Grund.",
      dialogueExamples: ["por avión", "gracias por la ayuda"],
      drills: [
        item("u23-p3-d1", "Bedank dich herzlich für die Einladung.", "Muchas gracias por la invitación.", [
          "Gracias por la invitación.",
          "Muchísimas gracias por la invitación.",
        ], "Danke für … → gracias por."),
        item("u23-p3-d2", "Sag: Ich habe das Fahrrad für hundert Euro gekauft.", "Compré la bici por cien euros.", [
          "Compré la bicicleta por cien euros.",
          "He comprado la bici por cien euros.",
          "He comprado la bicicleta por cien euros.",
        ], "Preis → por."),
        item("u23-p3-d3", "Sag: Ich schicke dir die Fotos per E-Mail.", "Te envío las fotos por correo.", [
          "Te mando las fotos por correo.",
          "Te envío las fotos por correo electrónico.",
          "Te mando las fotos por correo electrónico.",
          "Te envío las fotos por email.",
          "Te mando las fotos por email.",
          "Te envío las fotos por mail.",
          "Te mando las fotos por mail.",
        ], "Mittel → por."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Cartagena de Indias (Kolumbien), in einem Laden für Kunsthandwerk: Du suchst ein Geschenk für deine Schwester.",
    turns: [
      {
        partnerEs: "Buenas, ¿le puedo ayudar en algo?",
        partnerDe: "Hallo, kann ich Ihnen irgendwie helfen?",
        learner: item("u23-r1", "Sag: Ich suche ein Geschenk für meine Schwester.", "Busco un regalo para mi hermana.", [
          "Estoy buscando un regalo para mi hermana.",
        ], "Empfänger → para."),
      },
      {
        partnerEs: "Esta mochila es muy bonita. La hacen a mano aquí en Cartagena.",
        partnerDe: "Dieser Rucksack ist sehr schön. Er wird hier in Cartagena von Hand gemacht.",
        learner: item("u23-r2", "Frag, ob sie dir den Rucksack für hunderttausend Pesos lässt.", "¿Me la deja por cien mil pesos?", [
          "¿Me la deja en cien mil pesos?",
          "¿Me la puede dejar por cien mil pesos?",
          "¿Me la puede dejar en cien mil pesos?",
        ], "Preis → por. In Kolumbien sagt man auch „me la deja en …“. La mochila ist weiblich → la."),
      },
      {
        partnerEs: "Bueno, listo. ¿Se la envuelvo para regalo?",
        partnerDe: "Gut, abgemacht. Soll ich ihn Ihnen als Geschenk einpacken?",
        learner: item("u23-r3", "Sag: Ja, bitte – er ist für ihren Geburtstag.", "Sí, por favor. Es para su cumpleaños.", [
          "Sí, por favor, es para su cumpleaños.",
        ], "Anlass → para."),
      },
      {
        partnerEs: "Aquí tiene. ¡Que le guste a su hermana!",
        partnerDe: "Bitte schön. Hoffentlich gefällt er Ihrer Schwester!",
        learner: item("u23-r4", "Bedank dich für die Hilfe und für die Geduld.", "Muchas gracias por la ayuda y por la paciencia.", [
          "Muchas gracias por la ayuda y la paciencia.",
          "Gracias por la ayuda y por la paciencia.",
          "Gracias por la ayuda y la paciencia.",
          "Mil gracias por la ayuda y por la paciencia.",
        ], "Grund des Danks → por."),
      },
    ],
  },
  forms: {
    verb: "enviar",
    meaningDe: "schicken",
    tenseDe: "Präsens",
    forms: ["envío", "envías", "envía", "enviamos", "enviáis", "envían"],
    noteDe: "Akzent auf dem i, außer bei „wir“ und „ihr“: envío, envías. In Lateinamerika sagt man oft „mandar“ – das ist ganz regelmäßig.",
    drills: [
      formDrillA2("u23-f-d1", "enviar", "ich", "Cada mes ___ una carta a mi abuela.", "Cada mes envío una carta a mi abuela.", "envío"),
      formDrillA2("u23-f-d2", "enviar", "wir", "Siempre ___ los paquetes por avión.", "Siempre enviamos los paquetes por avión.", "enviamos"),
      formDrillA2("u23-f-d3", "enviar", "ihr", "¿___ muchas postales?", "¿Enviáis muchas postales?", "enviáis", ["¿Envían muchas postales?"], "In Lateinamerika sagt man „ustedes envían“ statt „vosotros enviáis“ – beides zählt."),
      formDrillA2("u23-f-d4", "enviar", "sie (Mehrzahl)", "Mis padres me ___ un paquete cada Navidad.", "Mis padres me envían un paquete cada Navidad.", "envían"),
    ],
  },
  freeSpeaking: {
    promptDe:
      "Du schickst ein Paket: Sag, was drin ist, für wen es ist, wie du es schickst – und warum es schnell gehen muss.",
    modelEs:
      "Quiero enviar este paquete a Hamburgo. Dentro hay un libro y un poco de turrón. Es para mi abuela. Lo envío por avión para llegar antes del domingo. ¡Es su cumpleaños!",
    modelDe:
      "Ich möchte dieses Paket nach Hamburg schicken. Drin sind ein Buch und ein bisschen Turrón. Es ist für meine Oma. Ich schicke es per Luftpost, damit es vor Sonntag ankommt. Sie hat Geburtstag!",
  },
  reviewItemIds: ["u23-r1", "u23-r2", "u23-r3", "u23-r4", "u23-p1-d2", "u23-p2-d1", "u23-p3-d2"],
};
