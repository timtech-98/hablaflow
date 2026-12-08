import type { ReviewItem } from "@/lib/types";

export const hotelItems: ReviewItem[] = [
  {
    id: "es-038",
    promptDe: "Du kommst im Hotel an und möchtest einchecken. Du hast eine Reservierung.",
    targetEs: "Tengo una reserva a nombre de...",
    acceptedVariants: ["He reservado una habitación.", "Tengo una reservación a nombre de..."],
    explanation: "'Reserva' = Reservierung (Spanien). 'Reservación' (Lateinamerika). 'A nombre de' = auf den Namen.",
    cefrLevel: "A1",
    tags: ["hotel", "statement"],
  },
  {
    id: "es-039",
    promptDe: "Du möchtest nach dem WLAN-Passwort fragen.",
    targetEs: "¿Cuál es la contraseña del wifi?",
    acceptedVariants: [
      "¿Me puede dar la contraseña del wifi?",
      "¿Cuál es la clave del wifi?",
      "¿Me puede dar la clave del wifi?",
    ],
    explanation:
      "'Contraseña' = Passwort. In Lateinamerika hörst du oft auch 'la clave'. 'Wifi' wird auf Spanisch gleich verwendet.",
    cefrLevel: "A1",
    tags: ["hotel", "question"],
  },
  {
    id: "es-040",
    promptDe: "Die Dusche in deinem Hotelzimmer funktioniert nicht. Du möchtest das an der Rezeption melden.",
    targetEs: "La ducha no funciona.",
    acceptedVariants: ["No funciona la ducha.", "La ducha de mi habitación no funciona."],
    explanation: "'Funcionar' = funktionieren. 'Ducha' = Dusche. Gleiches Muster für: 'El aire acondicionado no funciona' (Klimaanlage).",
    cefrLevel: "A1",
    tags: ["hotel", "statement", "problem"],
  },
  {
    id: "es-041",
    promptDe: "Du möchtest an der Rezeption nach zusätzlichen Handtüchern fragen.",
    targetEs: "¿Me puede traer más toallas, por favor?",
    acceptedVariants: ["Necesito más toallas, por favor.", "¿Podría traerme más toallas?"],
    explanation: "'Toalla' = Handtuch. 'Más' = mehr. 'Traer' = bringen.",
    cefrLevel: "A1",
    tags: ["hotel", "request"],
  },
  {
    id: "es-042",
    promptDe: "Du möchtest wissen, bis wann du auschecken musst.",
    targetEs: "¿A qué hora es el check-out?",
    acceptedVariants: ["¿A qué hora tengo que dejar la habitación?", "¿Hasta qué hora puedo quedarme?"],
    explanation: "'Check-out' wird als Lehnwort verwendet. 'Dejar la habitación' = das Zimmer verlassen.",
    cefrLevel: "A1",
    tags: ["hotel", "question", "time"],
  },
  {
    id: "es-043",
    promptDe: "Du möchtest wissen, ob das Frühstück im Preis inbegriffen ist.",
    targetEs: "¿El desayuno está incluido?",
    acceptedVariants: ["¿Incluye desayuno?", "¿Viene con desayuno?"],
    explanation: "'Desayuno' = Frühstück. 'Incluido' = inbegriffen.",
    cefrLevel: "A1",
    tags: ["hotel", "question", "food"],
  },
];
