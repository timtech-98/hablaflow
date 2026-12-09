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
        item("u23-p1-d4", "Sag: Das Spielzeug ist für meinen Hund.", "El juguete es para mi perro."),
        item("u23-p1-d5", "Sag: Das Paket ist für Frau García.", "El paquete es para la señora García.", [], "Über jemanden sprechen: la señora García – mit Artikel."),
        item("u23-p1-d6", "Sag: Die Hausaufgaben sind für Donnerstag.", "Los deberes son para el jueves.", [
          "La tarea es para el jueves.",
          "Las tareas son para el jueves.",
        ], "Hausaufgaben: „los deberes“ (Spanien), „la tarea“ (Lateinamerika)."),
        item("u23-p1-d7", "Frag: Ist das für mich?", "¿Es para mí?", ["¿Esto es para mí?"], "„Mí“ mit Akzent = mich, mir; „mi“ ohne = mein."),
        item("u23-p1-d8", "Sag: Der Tisch ist für vier Personen.", "La mesa es para cuatro personas."),
        item("u23-p1-d9", "Sag: Ich brauche das Zimmer für drei Nächte.", "Necesito la habitación para tres noches.", [
          "Necesito el cuarto para tres noches.",
        ]),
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
        item("u23-p2-d4", "Sag: Ich gehe in den Park, um mit dem Hund zu spielen.", "Voy al parque para jugar con el perro.", [
          "Voy al parque a jugar con el perro.",
        ], "Nach „ir“ geht auch „a“: voy al parque a jugar."),
        item("u23-p2-d5", "Sag: Ich stehe um fünf auf, um die Vögel zu sehen.", "Me levanto a las cinco para ver los pájaros.", [
          "Me levanto a las cinco para ver pájaros.",
          "Me levanto a las cinco para ver las aves.",
        ], "El pájaro = der (kleine) Vogel, el ave = Vogel allgemein."),
        item("u23-p2-d6", "Sag: Ich brauche eine Briefmarke, um die Postkarte zu schicken.", "Necesito un sello para enviar la postal.", [
          "Necesito un sello para mandar la postal.",
          "Necesito una estampilla para enviar la postal.",
          "Necesito una estampilla para mandar la postal.",
          "Necesito un timbre para enviar la postal.",
        ], "Briefmarke: „el sello“ (Spanien), „la estampilla“ (viele Länder Lateinamerikas), „el timbre“ (Mexiko)."),
        item("u23-p2-d7", "Sag: Wir sparen, um ein Auto zu kaufen.", "Ahorramos para comprar un coche.", [
          "Ahorramos para comprar un carro.",
          "Ahorramos para comprar un auto.",
        ]),
        item("u23-p2-d8", "Sag: Ich lerne Spanisch, um mit meinen Freunden in Costa Rica zu sprechen.", "Aprendo español para hablar con mis amigos de Costa Rica.", [
          "Aprendo español para hablar con mis amigos en Costa Rica.",
          "Estudio español para hablar con mis amigos de Costa Rica.",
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
        item("u23-p3-d4", "Sag: Ich habe den Laptop für fünfhundert Euro gekauft.", "Compré el portátil por quinientos euros.", [
          "Compré el ordenador portátil por quinientos euros.",
          "Compré la laptop por quinientos euros.",
          "Compré la portátil por quinientos euros.",
        ], "Preis → por. Achtung: 500 = quinientos, nicht „cincocientos“."),
        item("u23-p3-d5", "Bedank dich für die Hilfe.", "Gracias por la ayuda.", [
          "Muchas gracias por la ayuda.",
          "Gracias por tu ayuda.",
          "Muchas gracias por tu ayuda.",
        ]),
        item("u23-p3-d6", "Sag: Wir sind durch den Park spaziert.", "Paseamos por el parque.", [
          "Caminamos por el parque.",
          "Dimos un paseo por el parque.",
        ], "Durch einen Ort → por."),
        item("u23-p3-d7", "Sag: Ich arbeite nur vormittags.", "Solo trabajo por la mañana.", [
          "Trabajo solo por la mañana.",
          "Solo trabajo en la mañana.",
        ], "Tageszeit → por la mañana; in Lateinamerika auch „en la mañana“."),
        item("u23-p3-d8", "Sag: Ich schicke dir das Paket mit der Post.", "Te envío el paquete por correo.", [
          "Te mando el paquete por correo.",
        ], "Mittel → por correo."),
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
    paradigms: [
      { verb: "mandar", meaningDe: "schicken", forms: ["mando", "mandas", "manda", "mandamos", "mandáis", "mandan"] },
      { verb: "recibir", meaningDe: "bekommen, erhalten", forms: ["recibo", "recibes", "recibe", "recibimos", "recibís", "reciben"] },
    ],
    drills: [
      formDrillA2("u23-f-d1", "enviar", "ich", "Cada mes ___ una carta a mi abuela.", "Cada mes envío una carta a mi abuela.", "envío"),
      formDrillA2("u23-f-d2", "enviar", "wir", "Siempre ___ los paquetes por avión.", "Siempre enviamos los paquetes por avión.", "enviamos"),
      formDrillA2("u23-f-d3", "enviar", "ihr", "¿___ muchas postales?", "¿Enviáis muchas postales?", "enviáis", ["¿Envían muchas postales?"], "In Lateinamerika sagt man „ustedes envían“ statt „vosotros enviáis“ – beides zählt."),
      formDrillA2("u23-f-d4", "enviar", "sie (Mehrzahl)", "Mis padres me ___ un paquete cada Navidad.", "Mis padres me envían un paquete cada Navidad.", "envían"),
      formDrillA2("u23-f-d5", "mandar", "ich", "Te ___ un mensaje.", "Te mando un mensaje.", "mando", ["Yo te mando un mensaje."]),
      formDrillA2("u23-f-d6", "recibir", "wir", "___ muchas cartas.", "Recibimos muchas cartas.", "recibimos", ["Nosotros recibimos muchas cartas."]),
      formDrillA2("u23-f-d7", "recibir", "ihr", "¿Dónde ___ los paquetes?", "¿Dónde recibís los paquetes?", "recibís", ["¿Dónde recibís vosotros los paquetes?", "¿Dónde reciben los paquetes?", "¿Dónde reciben ustedes los paquetes?"], "In Lateinamerika: „ustedes reciben“ – beides zählt."),
      formDrillA2("u23-f-d8", "mandar", "sie (Mehrzahl)", "Mis abuelos me ___ fotos de su perro.", "Mis abuelos me mandan fotos de su perro.", "mandan"),
      formDrillA2("u23-f-d9", "enviar", "du", "¿___ el paquete hoy?", "¿Envías el paquete hoy?", "envías", ["¿Tú envías el paquete hoy?"]),
      formDrillA2("u23-f-d10", "recibir", "er/sie", "Mi hermana ___ un paquete cada mes.", "Mi hermana recibe un paquete cada mes.", "recibe"),
      formDrillA2("u23-f-d11", "mandar", "ihr", "¿Le ___ una postal a la abuela?", "¿Le mandáis una postal a la abuela?", "mandáis", ["¿Le mandan una postal a la abuela?"], "In Lateinamerika: „ustedes mandan“ – beides zählt."),
      formDrillA2("u23-f-d12", "enviar", "er/sie", "La empresa ___ los pedidos en veinticuatro horas.", "La empresa envía los pedidos en veinticuatro horas.", "envía"),
      formDrillA2("u23-f-d13", "recibir", "ich", "Siempre ___ correos del banco.", "Siempre recibo correos del banco.", "recibo", ["Yo siempre recibo correos del banco."]),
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
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u23-r1", "u23-r2", "u23-r3", "u23-r4", "u23-p1-d2", "u23-p2-d1", "u23-p3-d2"],
};
