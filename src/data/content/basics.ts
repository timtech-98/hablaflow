import type { ReviewItem } from "@/lib/types";

export const basicsItems: ReviewItem[] = [
  {
    id: "voc-001-01",
    promptDe:
      "Du verstehst nicht, was jemand gesagt hat, und möchtest das höflich sagen.",
    targetEs: "No entiendo. ¿Puede repetir, por favor?",
    acceptedVariants: [
      "No he entendido. ¿Puede repetir?",
      "No entiendo. ¿Puedes repetir, por favor?",
    ],
    explanation:
      "'No entiendo' = Ich verstehe nicht. 'Repetir' = wiederholen.",
    cefrLevel: "A1",
    tags: ["communication", "request", "comprehension"],
  },
  {
    id: "voc-001-06",
    promptDe:
      "Du triffst jemanden zum ersten Mal und möchtest dich höflich vorstellen.",
    targetEs: "Hola, mucho gusto. Me llamo...",
    acceptedVariants: ["Hola, me llamo... Encantado."],
    explanation:
      "'Mucho gusto' = Freut mich. 'Me llamo' = Ich heiße.",
    cefrLevel: "A1",
    tags: ["greeting", "introduction"],
  },
  {
    id: "voc-001-08",
    promptDe:
      "Jemand spricht zu schnell. Du möchtest höflich bitten, langsamer zu sprechen.",
    targetEs: "¿Puede hablar más despacio, por favor?",
    acceptedVariants: [
      "Más despacio, por favor.",
      "¿Puedes hablar más despacio, por favor?",
    ],
    explanation:
      "'Más despacio' = langsamer. 'Hablar' = sprechen.",
    cefrLevel: "A1",
    tags: ["communication", "request", "comprehension"],
  },
  {
    id: "voc-001-10",
    promptDe: "Du brauchst Hilfe und möchtest jemanden höflich darum bitten.",
    targetEs: "¿Me puede ayudar, por favor?",
    acceptedVariants: [
      "Necesito ayuda, por favor.",
      "¿Me puedes ayudar, por favor?",
    ],
    explanation:
      "'Ayudar' = helfen. '¿Me puede ...?' = höfliche Form von 'Können Sie mir ...?'. 'Por favor' = bitte.",
    cefrLevel: "A1",
    tags: ["request", "communication"],
  },
];
