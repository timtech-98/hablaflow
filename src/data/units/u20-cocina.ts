import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

export const unit20: LearningUnit = {
  id: "u20",
  titleDe: "Anweisungen geben",
  titleEs: "Clase de cocina",
  scenarioDe:
    "Kochkurs in Oaxaca (Mexiko): Die junge Köchin Lupe zeigt dir, wie man Guacamole macht – und duzt dich natürlich.",
  goalDe:
    "Nach dieser Einheit kannst du jemandem (du) sagen, was er tun soll, und am Tisch um etwas bitten.",
  cefrLevel: "A2",
  partnerRoleDe: "Köchin",
  dialogue: [
    { speaker: "partner", es: "Bienvenido. Hoy vamos a hacer guacamole. Primero, lava los tomates.", de: "Willkommen. Heute machen wir Guacamole. Wasch zuerst die Tomaten." },
    { speaker: "learner", es: "Vale. ¿Y luego?", de: "Okay. Und dann?" },
    { speaker: "partner", es: "Corta la cebolla y el chile en trozos pequeños.", de: "Schneide die Zwiebel und die Chili in kleine Stücke." },
    { speaker: "learner", es: "¿Así está bien?", de: "Ist es so gut?" },
    { speaker: "partner", es: "Perfecto. Ahora pon los aguacates en un tazón.", de: "Perfekt. Jetzt gib die Avocados in eine Schüssel." },
    { speaker: "learner", es: "¿Me pasas la sal, por favor?", de: "Gibst du mir bitte das Salz?" },
    { speaker: "partner", es: "Toma. Añade un poco de sal y el jugo de un limón.", de: "Hier. Gib ein bisschen Salz und den Saft einer Limette dazu." },
    { speaker: "learner", es: "¿Lo mezclo todo?", de: "Soll ich alles vermischen?" },
    { speaker: "partner", es: "Sí, mézclalo bien. Y ven, prueba.", de: "Ja, misch es gut. Und komm, probier." },
    { speaker: "learner", es: "¡Mmm, está buenísimo! Pásame las tortillas, por favor.", de: "Mmm, das ist super lecker! Gib mir bitte die Tortillas." },
  ],
  vocabulary: [
    unitWordA2("u20-w01", "die Zwiebel", "la cebolla"),
    unitWordA2("u20-w02", "das Öl", "el aceite"),
    unitWordA2("u20-w03", "das Salz", "la sal"),
    unitWordA2("u20-w04", "die Pfanne", "la sartén"),
    unitWordA2("u20-w05", "die Schüssel", "el tazón", ["el bol"], "In Spanien sagt man meist „el bol“, in Mexiko „el tazón“."),
    unitWordA2("u20-w06", "die Zitrone, die Limette", "el limón"),
    unitWordA2("u20-w07", "die Kartoffel", "la patata", ["la papa"], "In Lateinamerika (und auf den Kanaren) sagt man „la papa“."),
    unitWordA2("u20-w08", "das Stück", "el trozo", ["el pedazo"], "„El pedazo“ ist in Lateinamerika häufiger."),
    unitWordA2("u20-w09", "das Rezept", "la receta"),
    unitWordA2("u20-w10", "zuerst", "primero"),
  ],
  comprehension: [
    {
      questionDe: "Was soll der Gast zuerst tun?",
      optionsDe: ["Die Tomaten waschen", "Die Avocados schneiden", "Die Tortillas warm machen"],
      correctIndex: 0,
      explanationDe: "„Primero, lava los tomates.“ Lava = wasch! (du-Imperativ von lavar).",
    },
    {
      questionDe: "Was kommt zu den Avocados dazu?",
      optionsDe: ["Salz und Limettensaft", "Öl und Zucker", "Nur Zwiebeln"],
      correctIndex: 0,
      explanationDe:
        "„Añade un poco de sal y el jugo de un limón.“ Saft heißt in Lateinamerika „jugo“, in Spanien „zumo“.",
    },
  ],
  patterns: [
    {
      id: "u20-p1",
      frame: "Corta ___. / Añade ___.",
      meaningDe: "So sagst du jemandem (du), was er tun soll.",
      noteDe:
        "Der du-Imperativ sieht aus wie die er/sie-Form im Präsens: corta, añade, lava, mezcla, prueba. Bei „usted“ wechselt der Vokal: corte, añada – wie „póngame“ auf dem Markt.",
      dialogueExamples: ["Corta la cebolla", "Añade un poco de sal"],
      drills: [
        item("u20-p1-d1", "Sag einem Freund (du), dass er die Tomaten waschen soll.", "Lava los tomates.", [
          "Lava los tomates, por favor.",
          "Lava los jitomates.",
        ], "In Mexiko sagt man oft „jitomate“."),
        item("u20-p1-d2", "Sag einem Freund (du), dass er ein bisschen Öl dazugeben soll.", "Añade un poco de aceite.", [
          "Echa un poco de aceite.",
          "Agrega un poco de aceite.",
          "Pon un poco de aceite.",
        ], "In Lateinamerika sagt man oft „agrega“, in Spanien auch „echa“."),
        item("u20-p1-d3", "Sag einer Freundin (du), dass sie die Suppe probieren soll.", "Prueba la sopa.", [
          "Prueba la sopa, por favor.",
        ], "probar → pruebo → prueba (o → ue)."),
        item("u20-p1-d4", "Sag einem Freund (du), dass er die Zwiebel klein schneiden soll.", "Pica la cebolla.", ["Corta la cebolla."], "„Picar“ = klein schneiden, hacken."),
        item("u20-p1-d5", "Sag einer Freundin (du), dass sie 200 Gramm Mehl dazugeben soll.", "Añade doscientos gramos de harina.", [
          "Agrega doscientos gramos de harina.",
          "Echa doscientos gramos de harina.",
        ]),
        item("u20-p1-d6", "Sag einem Freund (du), dass er das Hähnchen 45 Minuten im Ofen backen soll.", "Hornea el pollo cuarenta y cinco minutos.", [
          "Hornea el pollo durante cuarenta y cinco minutos.",
          "Mete el pollo al horno cuarenta y cinco minutos.",
          "Mete el pollo en el horno cuarenta y cinco minutos.",
        ], "„Hornear“ = im Ofen backen (el horno = der Ofen)."),
        item("u20-p1-d7", "Sag einer Freundin (du), dass sie Salz und Pfeffer dazugeben soll.", "Añade sal y pimienta.", [
          "Agrega sal y pimienta.",
          "Echa sal y pimienta.",
        ]),
        item("u20-p1-d8", "Sag einem Freund (du), dass er die Garnelen zwei Minuten braten soll.", "Fríe las gambas dos minutos.", [
          "Fríe las gambas durante dos minutos.",
          "Fríe los camarones dos minutos.",
          "Fríe los camarones durante dos minutos.",
        ], "freír → fríe (mit Akzent)."),
        item("u20-p1-d9", "Sag einer Freundin (du), dass sie die Kartoffeln kochen soll.", "Cuece las patatas.", [
          "Cuece las papas.",
          "Hierve las patatas.",
          "Hierve las papas.",
          "Cocina las papas.",
        ], "cocer → cuece (o → ue). In Lateinamerika eher „hervir“ oder „cocinar“."),
      ],
    },
    {
      id: "u20-p2",
      frame: "Pon ___. / Haz ___. / Ven ___.",
      meaningDe: "Kurze, unregelmäßige du-Befehle.",
      noteDe:
        "Einige häufige Verben haben einen kurzen du-Imperativ: poner → pon, hacer → haz, venir → ven, tener → ten, salir → sal, decir → di.",
      dialogueExamples: ["pon los aguacates", "ven, prueba"],
      drills: [
        item("u20-p2-d1", "Sag einem Freund (du), dass er den Tisch decken soll.", "Pon la mesa.", [
          "Pon la mesa, por favor.",
        ], "„Poner la mesa“ = den Tisch decken."),
        item("u20-p2-d2", "Sag einer Freundin (du), dass sie heute Abend zum Essen kommen soll.", "Ven a cenar esta noche.", [
          "Ven a cenar esta noche, por favor.",
          "Esta noche ven a cenar.",
        ]),
        item("u20-p2-d3", "Sag einem Freund (du), dass er einen Kaffee machen soll.", "Haz un café.", [
          "Haz un café, por favor.",
          "Haz café.",
        ]),
        item("u20-p2-d4", "Sag einem Freund (du), dass er um acht kommen soll.", "Ven a las ocho.", ["Ven a las ocho, por favor."]),
        item("u20-p2-d5", "Sag einer Freundin (du), dass sie den Fisch in den Kühlschrank legen soll.", "Pon el pescado en la nevera.", [
          "Pon el pescado en el frigorífico.",
          "Pon el pescado en el refrigerador.",
          "Pon el pescado en la heladera.",
        ], "Kühlschrank: „la nevera“ (Spanien, Karibik), „el refrigerador“ (Mittelamerika), „la heladera“ (Argentinien)."),
        item("u20-p2-d6", "Sag einem Freund (du), dass er einen Salat machen soll.", "Haz una ensalada.", ["Haz una ensalada, por favor."]),
        item("u20-p2-d7", "Sag einer Freundin (du), dass sie herkommen soll.", "Ven aquí.", ["Ven acá."], "„Acá“ ist in Lateinamerika sehr üblich."),
        item("u20-p2-d8", "Sag einem Freund (du), dass er den Ofen auf 180 Grad stellen soll.", "Pon el horno a ciento ochenta grados.", [], "100 = cien, aber 101 bis 199: ciento uno … ciento ochenta."),
        item("u20-p2-d9", "Sag einer Freundin (du), dass sie mit ihrem Hund kommen soll.", "Ven con tu perro.", ["Ven con tu perra."]),
      ],
    },
    {
      id: "u20-p3",
      frame: "¿Me pasas ___? / Pásame ___.",
      meaningDe: "So bittest du am Tisch um etwas.",
      noteDe:
        "Als Frage klingt es weicher: ¿Me pasas la sal? Als Befehl hängt „me“ hinten an, und ein Akzent kommt dazu: pásame, mándame. Nur „dame“ bleibt kurz.",
      dialogueExamples: ["¿Me pasas la sal", "Pásame las tortillas"],
      drills: [
        item("u20-p3-d1", "Bitte einen Freund (du) als Frage, dir das Brot zu geben.", "¿Me pasas el pan?", [
          "¿Me pasas el pan, por favor?",
        ]),
        item("u20-p3-d2", "Bitte eine Freundin (du) als Befehl, dir das Wasser zu geben.", "Pásame el agua.", [
          "Pásame el agua, por favor.",
          "Dame el agua.",
          "Dame el agua, por favor.",
        ]),
        item("u20-p3-d3", "Bitte einen Freund (du), dir das Rezept zu schicken.", "Mándame la receta.", [
          "Mándame la receta, por favor.",
          "Envíame la receta.",
          "Envíame la receta, por favor.",
          "¿Me mandas la receta?",
          "¿Me envías la receta?",
        ]),
        item("u20-p3-d4", "Bitte eine Freundin (du) als Frage, dir das Salz zu geben.", "¿Me pasas la sal?"),
        item("u20-p3-d5", "Bitte einen Freund (du) als Befehl, dir das Messer zu geben.", "Pásame el cuchillo.", ["Pásame el cuchillo, por favor."]),
        item("u20-p3-d6", "Bitte einen Freund (du) als Befehl, dir zu helfen.", "Ayúdame.", ["Ayúdame, por favor."], "Hängt „me“ hinten an, bekommt der Befehl einen Akzent: ayuda → ayúdame."),
        item("u20-p3-d7", "Bitte eine Freundin (du) als Frage, dir den Teller zu geben.", "¿Me pasas el plato?"),
        item("u20-p3-d8", "Bitte einen Freund (du) als Befehl, dich um sieben anzurufen.", "Llámame a las siete.", ["Llámame a las siete, por favor."], "llama → llámame (mit Akzent)."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Zaragoza, in deiner WG: Dein Mitbewohner Jorge will zum ersten Mal eine Tortilla de patatas machen. Du erklärst es ihm.",
    turns: [
      {
        partnerEs: "Oye, ¿cómo se hace la tortilla de patatas?",
        partnerDe: "Sag mal, wie macht man eine Tortilla de patatas?",
        learner: item("u20-r1", "Sag ihm, dass er zuerst die Kartoffeln schälen soll.", "Primero pela las patatas.", [
          "Pela las patatas primero.",
          "Pela primero las patatas.",
          "Primero pela las papas.",
          "Pela las papas primero.",
        ], "Kartoffeln: „patatas“ (Spanien), „papas“ (Lateinamerika). pelar = schälen."),
      },
      {
        partnerEs: "Vale. ¿Y luego?",
        partnerDe: "Okay. Und dann?",
        learner: item("u20-r2", "Sag ihm, dass er die Kartoffeln und die Zwiebel in die Pfanne geben soll.", "Pon las patatas y la cebolla en la sartén.", [
          "Echa las patatas y la cebolla en la sartén.",
          "Pon las papas y la cebolla en la sartén.",
        ], "poner → pon (unregelmäßig)."),
      },
      {
        partnerEs: "¿Y los huevos? ¿Cuándo los pongo?",
        partnerDe: "Und die Eier? Wann gebe ich sie dazu?",
        learner: item("u20-r3", "Sag ihm, dass er am Ende die Eier dazugeben und alles gut vermischen soll.", "Al final añade los huevos y mézclalo todo bien.", [
          "Al final añade los huevos y mezcla todo bien.",
          "Al final añade los huevos y mézclalo bien.",
          "Añade los huevos al final y mézclalo todo bien.",
          "Al final agrega los huevos y mezcla todo bien.",
        ], "Mit „lo“ hinten bekommt der Befehl einen Akzent: mezcla → mézclalo."),
      },
      {
        partnerEs: "¡Uf, qué difícil! ¿Me ayudas?",
        partnerDe: "Puh, wie schwierig! Hilfst du mir?",
        learner: item("u20-r4", "Sag: Klar – und gib mir bitte das Salz.", "Claro. Pásame la sal, por favor.", [
          "Claro. ¿Me pasas la sal?",
          "Claro. ¿Me pasas la sal, por favor?",
          "Claro. Dame la sal, por favor.",
        ]),
      },
    ],
  },
  forms: {
    verb: "venir",
    meaningDe: "kommen",
    tenseDe: "Präsens",
    forms: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
    noteDe: "yo: vengo (mit g). e → ie außer bei nosotros und vosotros. Genauso mit g: pongo, digo. Imperativ: ¡ven!, ¡pon!, ¡di!",
    paradigms: [
      { verb: "poner", meaningDe: "stellen, legen", forms: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"] },
      { verb: "decir", meaningDe: "sagen", forms: ["digo", "dices", "dice", "decimos", "decís", "dicen"] },
    ],
    drills: [
      formDrillA2("u20-f-d1", "venir", "ich", "Mañana ___ a la clase de cocina.", "Mañana vengo a la clase de cocina.", "vengo"),
      formDrillA2("u20-f-d2", "venir", "wir", "___ de Alemania.", "Venimos de Alemania.", "venimos"),
      formDrillA2("u20-f-d3", "venir", "ihr", "¿___ a cenar el sábado?", "¿Venís a cenar el sábado?", "venís", ["¿Vienen a cenar el sábado?"], "In Lateinamerika sagt man „ustedes vienen“ statt „vosotros venís“ – beides zählt."),
      formDrillA2("u20-f-d4", "venir", "sie (Mehrzahl)", "Mis padres ___ en julio.", "Mis padres vienen en julio.", "vienen"),
      formDrillA2("u20-f-d5", "poner", "ich", "¿Dónde ___ el aceite?", "¿Dónde pongo el aceite?", "pongo"),
      formDrillA2("u20-f-d6", "decir", "ihr", "¿Qué ___?", "¿Qué decís?", "decís", ["¿Vosotros qué decís?", "¿Qué dicen?", "¿Ustedes qué dicen?"], "In Lateinamerika: „ustedes dicen“ – beides zählt."),
      formDrillA2("u20-f-d7", "decir", "sie (Mehrzahl)", "Mis amigos ___ que la paella está buenísima.", "Mis amigos dicen que la paella está buenísima.", "dicen"),
      formDrillA2("u20-f-d8", "poner", "wir", "___ la mesa a las nueve.", "Ponemos la mesa a las nueve.", "ponemos", ["Nosotros ponemos la mesa a las nueve."]),
      formDrillA2("u20-f-d9", "venir", "du", "¿___ a cenar?", "¿Vienes a cenar?", "vienes", ["¿Tú vienes a cenar?"]),
      formDrillA2("u20-f-d10", "decir", "ich", "Siempre ___ la verdad.", "Siempre digo la verdad.", "digo", ["Yo siempre digo la verdad."]),
      formDrillA2("u20-f-d11", "poner", "sie (Mehrzahl)", "En España ___ mucho aceite de oliva.", "En España ponen mucho aceite de oliva.", "ponen"),
      formDrillA2("u20-f-d12", "venir", "er/sie", "Mi perro siempre ___ a la cocina.", "Mi perro siempre viene a la cocina.", "viene"),
      formDrillA2("u20-f-d13", "decir", "er/sie", "La receta ___ cuarenta minutos.", "La receta dice cuarenta minutos.", "dice"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erklär einem Freund (du) ein einfaches Rezept in vier, fünf Schritten.",
    modelEs:
      "Es muy fácil. Primero corta dos tomates y una cebolla. Luego pon un poco de aceite en la sartén. Añade los huevos y un poco de sal. Al final, mézclalo todo y prueba.",
    modelDe:
      "Es ist ganz einfach. Schneide zuerst zwei Tomaten und eine Zwiebel. Dann gib ein bisschen Öl in die Pfanne. Gib die Eier und etwas Salz dazu. Zum Schluss misch alles und probier.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u20-r1", "u20-r2", "u20-r3", "u20-r4", "u20-p1-d2", "u20-p2-d2", "u20-p3-d1"],
};
