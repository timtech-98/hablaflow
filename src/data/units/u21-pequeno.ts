import type { LearningUnit } from "@/lib/units/types";
import { unitItemA2 as item, unitWordA2, formDrillA2 } from "./helpers";

/** „Cuando era pequeño, …“ with the female and Latin American openings. */
function childhood(rest: string): string[] {
  return ["Cuando era pequeña", "De pequeño", "De pequeña", "Cuando era niño", "Cuando era niña"].map(
    (start) => `${start}, ${rest}`,
  );
}

export const unit21: LearningUnit = {
  id: "u21",
  titleDe: "Von früher erzählen",
  titleEs: "Cuando era pequeño",
  scenarioDe:
    "Cádiz, auf der Dachterrasse: Deine Nachbarin Carmen (78) erzählt, wie das Viertel früher war, und fragt nach deiner Kindheit.",
  goalDe:
    "Nach dieser Einheit kannst du mit dem Imperfekt erzählen, wie etwas früher war und was du als Kind regelmäßig gemacht hast.",
  cefrLevel: "A2",
  partnerRoleDe: "Nachbarin",
  dialogue: [
    { speaker: "partner", es: "Antes este barrio era muy diferente, ¿sabes?", de: "Früher war dieses Viertel ganz anders, weißt du?" },
    { speaker: "learner", es: "¿Ah, sí? ¿Cómo era?", de: "Ach ja? Wie war es?" },
    { speaker: "partner", es: "Había muchos niños en la calle y todos jugábamos juntos.", de: "Es gab viele Kinder auf der Straße, und wir haben alle zusammen gespielt." },
    { speaker: "learner", es: "¿Y no había coches?", de: "Und es gab keine Autos?" },
    { speaker: "partner", es: "Casi ninguno. Antes íbamos a todas partes andando. ¿Y tú? ¿Dónde vivías?", de: "Fast keine. Früher sind wir überall zu Fuß hingegangen. Und du? Wo hast du gewohnt?" },
    { speaker: "learner", es: "Cuando era pequeño, vivía en un pueblo cerca de Múnich.", de: "Als ich klein war, habe ich in einem Dorf in der Nähe von München gewohnt." },
    { speaker: "partner", es: "¿Y qué hacías en verano?", de: "Und was hast du im Sommer gemacht?" },
    { speaker: "learner", es: "Iba al lago con mis amigos y jugábamos al fútbol.", de: "Ich bin mit meinen Freunden an den See gegangen, und wir haben Fußball gespielt." },
    { speaker: "partner", es: "Qué bonito. ¿Y eras buen estudiante?", de: "Wie schön. Und warst du ein guter Schüler?" },
    { speaker: "learner", es: "Bueno, era un poco vago, pero me gustaba leer.", de: "Naja, ich war ein bisschen faul, aber ich habe gern gelesen." },
  ],
  vocabulary: [
    unitWordA2("u21-w01", "das Viertel", "el barrio"),
    unitWordA2("u21-w02", "das Dorf", "el pueblo"),
    unitWordA2("u21-w03", "der See", "el lago"),
    unitWordA2("u21-w04", "früher", "antes"),
    unitWordA2("u21-w05", "die Großmutter", "la abuela"),
    unitWordA2("u21-w06", "der Hund", "el perro"),
    unitWordA2("u21-w07", "die Schule", "el colegio", ["la escuela"], "„El colegio“ (Spanien), „la escuela“ versteht man überall."),
    unitWordA2("u21-w08", "faul", "vago", ["vaga", "flojo", "floja"], "In Lateinamerika sagt man oft „flojo“."),
    unitWordA2("u21-w09", "der Winter", "el invierno"),
    unitWordA2("u21-w10", "der Garten", "el jardín"),
  ],
  comprehension: [
    {
      questionDe: "Wie war das Viertel früher laut Carmen?",
      optionsDe: ["Viele Kinder auf der Straße, fast keine Autos", "Laut und voller Autos", "Leer und ruhig"],
      correctIndex: 0,
      explanationDe: "„Había muchos niños en la calle“ – und Autos gab es „casi ninguno“ (fast keine).",
    },
    {
      questionDe: "Was hat der Gast als Kind im Sommer gemacht?",
      optionsDe: ["Er ist an den See gegangen und hat Fußball gespielt", "Er war am Meer", "Er hat zu Hause gelesen"],
      correctIndex: 0,
      explanationDe: "„Iba al lago con mis amigos y jugábamos al fútbol.“ Imperfekt = was regelmäßig passierte.",
    },
  ],
  patterns: [
    {
      id: "u21-p1",
      frame: "Cuando era pequeño/a, ___.",
      meaningDe: "So erzählst du von deiner Kindheit.",
      noteDe:
        "Für Gewohnheiten und Beschreibungen in der Vergangenheit nimmt man das Imperfekt: -ar → -aba (jugaba), -er/-ir → -ía (vivía, tenía). Nur drei sind unregelmäßig: ser → era, ir → iba, ver → veía.",
      dialogueExamples: ["Cuando era pequeño, vivía en un pueblo"],
      drills: [
        item("u21-p1-d1", "Sag: Als ich klein war, hatte ich einen Hund.", "Cuando era pequeño, tenía un perro.", childhood("tenía un perro."), "Frauen sagen „pequeña“. In Lateinamerika auch „cuando era niño/niña“."),
        item("u21-p1-d2", "Sag: Als ich klein war, habe ich in Hamburg gewohnt.", "Cuando era pequeño, vivía en Hamburgo.", childhood("vivía en Hamburgo."), "vivir → vivía (Imperfekt)."),
        item("u21-p1-d3", "Sag: Als ich klein war, mochte ich kein Gemüse.", "Cuando era pequeño, no me gustaba la verdura.", [
          ...childhood("no me gustaba la verdura."),
          "Cuando era pequeño, no me gustaban las verduras.",
          ...childhood("no me gustaban las verduras."),
        ], "gustar im Imperfekt: me gustaba (eine Sache), me gustaban (mehrere)."),
        item("u21-p1-d4", "Sag: Als ich klein war, hatte ich zwei Katzen.", "Cuando era pequeño, tenía dos gatos.", childhood("tenía dos gatos.")),
        item("u21-p1-d5", "Sag: Als ich klein war, bin ich um acht ins Bett gegangen.", "Cuando era pequeño, me acostaba a las ocho.", childhood("me acostaba a las ocho."), "acostarse → me acostaba: im Imperfekt kein o → ue."),
        item("u21-p1-d6", "Sag: Als ich klein war, wollte ich Tierarzt werden.", "Cuando era pequeño, quería ser veterinario.", [
          ...childhood("quería ser veterinario."),
          ...childhood("quería ser veterinaria."),
        ], "El veterinario / la veterinaria = Tierarzt / Tierärztin."),
        item("u21-p1-d7", "Sag: Als ich klein war, hatte ich Angst vor Hunden.", "Cuando era pequeño, tenía miedo de los perros.", [
          ...childhood("tenía miedo de los perros."),
          "Cuando era pequeño, me daban miedo los perros.",
          ...childhood("me daban miedo los perros."),
        ], "„Tener miedo de …“ oder „me dan miedo …“ (wie gustar)."),
        item("u21-p1-d8", "Sag: Als ich klein war, habe ich viel gelesen.", "Cuando era pequeño, leía mucho.", childhood("leía mucho."), "leer → leía."),
        item("u21-p1-d9", "Sag: Als ich zehn war, haben wir in Spanien gewohnt.", "Cuando tenía diez años, vivíamos en España.", [
          "Cuando yo tenía diez años, vivíamos en España.",
        ], "Alter in der Vergangenheit: cuando tenía diez años."),
      ],
    },
    {
      id: "u21-p2",
      frame: "Antes ___.",
      meaningDe: "So sagst du, was früher regelmäßig so war.",
      noteDe:
        "„Antes“ (früher) + Imperfekt beschreibt Gewohnheiten: Antes íbamos andando. Für heute nimmt man das Präsens: Ahora vamos en coche.",
      dialogueExamples: ["Antes este barrio era muy diferente", "Antes íbamos a todas partes andando"],
      drills: [
        item("u21-p2-d1", "Sag: Früher bin ich jeden Tag mit dem Fahrrad zur Arbeit gefahren.", "Antes iba al trabajo en bici todos los días.", [
          "Antes iba al trabajo en bicicleta todos los días.",
          "Antes iba todos los días al trabajo en bici.",
          "Antes iba todos los días al trabajo en bicicleta.",
          "Antes todos los días iba al trabajo en bici.",
          "Antes todos los días iba al trabajo en bicicleta.",
        ], "ir → iba (unregelmäßig)."),
        item("u21-p2-d2", "Sag: Früher hat meine Familie in der Stadt gewohnt.", "Antes mi familia vivía en la ciudad.", [
          "Mi familia antes vivía en la ciudad.",
        ]),
        item("u21-p2-d3", "Sag: Früher haben wir sonntags immer bei meiner Oma gegessen.", "Antes los domingos siempre comíamos en casa de mi abuela.", [
          "Antes los domingos comíamos siempre en casa de mi abuela.",
          "Antes siempre comíamos en casa de mi abuela los domingos.",
          "Antes comíamos siempre en casa de mi abuela los domingos.",
          "Antes los domingos comíamos en casa de mi abuela.",
        ], "„En casa de mi abuela“ = bei meiner Oma."),
        item("u21-p2-d4", "Sag: Früher bin ich um sechs aufgestanden.", "Antes me levantaba a las seis.", ["Antes yo me levantaba a las seis."]),
        item("u21-p2-d5", "Sag: Früher hatten wir ein Pferd.", "Antes teníamos un caballo.", ["Antes nosotros teníamos un caballo."]),
        item("u21-p2-d6", "Sag: Früher hat das Kino drei Euro gekostet.", "Antes el cine costaba tres euros.", [
          "Antes la entrada del cine costaba tres euros.",
          "El cine antes costaba tres euros.",
        ], "costar → costaba: im Imperfekt kein o → ue."),
        item("u21-p2-d7", "Sag: Früher habe ich viel Kaffee getrunken.", "Antes tomaba mucho café.", ["Antes bebía mucho café."]),
        item("u21-p2-d8", "Sag: Früher haben meine Eltern auf dem Land gewohnt.", "Antes mis padres vivían en el campo.", ["Mis padres antes vivían en el campo."]),
      ],
    },
    {
      id: "u21-p3",
      frame: "Había ___. / No había ___.",
      meaningDe: "So beschreibst du, was es früher gab.",
      noteDe: "„Había“ ist das Imperfekt von „hay“ und bleibt immer gleich: había un cine, había muchos niños.",
      dialogueExamples: ["Había muchos niños en la calle", "no había coches"],
      drills: [
        item("u21-p3-d1", "Sag: In meinem Dorf gab es ein kleines Kino.", "En mi pueblo había un cine pequeño.", [
          "En mi pueblo había un pequeño cine.",
          "Había un cine pequeño en mi pueblo.",
          "Había un pequeño cine en mi pueblo.",
        ]),
        item("u21-p3-d2", "Sag: Es gab nicht viele Autos.", "No había muchos coches.", [
          "No había muchos carros.",
          "No había muchos autos.",
        ], "Auto: „coche“ (Spanien), „carro“ oder „auto“ (Lateinamerika)."),
        item("u21-p3-d3", "Sag: In der Schule gab es einen sehr großen Garten.", "En el colegio había un jardín muy grande.", [
          "En la escuela había un jardín muy grande.",
          "Había un jardín muy grande en el colegio.",
          "Había un jardín muy grande en la escuela.",
        ], "Schule: „el colegio“ (Spanien), „la escuela“ überall."),
        item("u21-p3-d4", "Sag: Auf dem Bauernhof gab es Kühe und Hühner.", "En la granja había vacas y gallinas.", [
          "En la finca había vacas y gallinas.",
        ], "La granja = der Bauernhof, in Lateinamerika oft „la finca“. La vaca = die Kuh, la gallina = das Huhn."),
        item("u21-p3-d5", "Sag: Es gab keinen Supermarkt.", "No había supermercado.", ["No había ningún supermercado."], "Verneint meist ohne Artikel."),
        item("u21-p3-d6", "Sag: In meiner Klasse gab es dreißig Kinder.", "En mi clase había treinta niños.", [
          "En mi clase había treinta alumnos.",
        ], "„Había“ bleibt auch bei mehreren Dingen gleich: había treinta niños."),
        item("u21-p3-d7", "Sag: Im Park gab es viele Vögel.", "En el parque había muchos pájaros.", [], "El pájaro = der Vogel."),
        item("u21-p3-d8", "Sag: Früher gab es kein Internet.", "Antes no había internet.", ["No había internet antes."]),
        item("u21-p3-d9", "Sag: Im Fluss gab es viele Fische.", "En el río había muchos peces.", [], "Lebende Fische: el pez, los peces – auf dem Teller: el pescado."),
      ],
    },
  ],
  rolePlay: {
    introDe:
      "Bogotá, beim Sonntagsessen: Doña Inés, die Großmutter deiner Gastfamilie, fragt dich nach deiner Kindheit.",
    turns: [
      {
        partnerEs: "Cuéntame, ¿dónde vivías cuando eras niño?",
        partnerDe: "Erzähl mal, wo hast du gewohnt, als du ein Kind warst?",
        learner: item("u21-r1", "Sag: Als ich klein war, habe ich in einem Dorf am Meer gewohnt.", "Cuando era pequeño, vivía en un pueblo cerca del mar.", [
          ...childhood("vivía en un pueblo cerca del mar."),
          "Cuando era pequeño, vivía en un pueblo junto al mar.",
          "Cuando era pequeña, vivía en un pueblo junto al mar.",
        ], "In Lateinamerika sagt man meist „cuando era niño/niña“."),
      },
      {
        partnerEs: "¡Qué lindo! ¿Y qué hacías en las vacaciones?",
        partnerDe: "Wie schön! Und was hast du in den Ferien gemacht?",
        learner: item("u21-r2", "Sag: Wir sind jeden Sommer an einen See gefahren.", "Todos los veranos íbamos a un lago.", [
          "Cada verano íbamos a un lago.",
          "Íbamos a un lago todos los veranos.",
          "Íbamos a un lago cada verano.",
        ], "Jedes Jahr wieder → Imperfekt: íbamos."),
      },
      {
        partnerEs: "¿Y cómo era tu colegio?",
        partnerDe: "Und wie war deine Schule?",
        learner: item("u21-r3", "Sag: Sie war klein, und es gab nur zwei Klassen.", "Era pequeño y solo había dos clases.", [
          "Era pequeña y solo había dos clases.",
          "Era pequeño y había solo dos clases.",
          "Era pequeña y había solo dos clases.",
        ], "„El colegio“ ist männlich → pequeño; mit „la escuela“ → pequeña."),
      },
      {
        partnerEs: "En mi época no había televisión en el pueblo. ¡Imagínate!",
        partnerDe: "Zu meiner Zeit gab es im Dorf kein Fernsehen. Stell dir vor!",
        learner: item("u21-r4", "Frag sie: Und was hast du abends gemacht?", "¿Y qué hacías por la noche?", [
          "¿Y qué hacías por las noches?",
          "¿Y qué hacía usted por la noche?",
          "¿Y qué hacía usted por las noches?",
        ], "Eine Gewohnheit → Imperfekt: hacías."),
      },
    ],
  },
  forms: {
    verb: "jugar",
    meaningDe: "spielen",
    tenseDe: "Imperfekt",
    forms: ["jugaba", "jugabas", "jugaba", "jugábamos", "jugabais", "jugaban"],
    noteDe: "Regelmäßig auf -aba, ohne den Stammwechsel aus dem Präsens (juego). Nur „wir“ hat einen Akzent: jugábamos. -er/-ir-Verben enden auf -ía: tenía. Nur drei sind unregelmäßig: ser (era), ir (iba), ver (veía).",
    paradigms: [
      { verb: "tener", meaningDe: "haben", forms: ["tenía", "tenías", "tenía", "teníamos", "teníais", "tenían"] },
      { verb: "ser", meaningDe: "sein", forms: ["era", "eras", "era", "éramos", "erais", "eran"] },
    ],
    drills: [
      formDrillA2("u21-f-d1", "jugar", "ich", "De pequeño ___ mucho en la calle.", "De pequeño jugaba mucho en la calle.", "jugaba", ["De pequeña jugaba mucho en la calle."]),
      formDrillA2("u21-f-d2", "jugar", "wir", "Mi hermano y yo ___ al fútbol todos los días.", "Mi hermano y yo jugábamos al fútbol todos los días.", "jugábamos"),
      formDrillA2("u21-f-d3", "jugar", "ihr", "¿A qué ___ de niños?", "¿A qué jugabais de niños?", "jugabais", ["¿A qué jugaban de niños?"], "In Lateinamerika sagt man „ustedes jugaban“ statt „vosotros jugabais“ – beides zählt."),
      formDrillA2("u21-f-d4", "jugar", "sie (Mehrzahl)", "Los niños ___ en la plaza.", "Los niños jugaban en la plaza.", "jugaban"),
      formDrillA2("u21-f-d5", "ser", "ich", "De pequeño ___ muy tímido.", "De pequeño era muy tímido.", "era", ["De pequeña era muy tímida."]),
      formDrillA2("u21-f-d6", "tener", "wir", "___ un perro y dos gatos.", "Teníamos un perro y dos gatos.", "teníamos", ["Nosotros teníamos un perro y dos gatos."]),
      formDrillA2("u21-f-d7", "ser", "sie (Mehrzahl)", "Mis abuelos ___ muy simpáticos.", "Mis abuelos eran muy simpáticos.", "eran"),
      formDrillA2("u21-f-d8", "tener", "ihr", "¿___ mascotas de niños?", "¿Teníais mascotas de niños?", "teníais", ["¿Vosotros teníais mascotas de niños?", "¿Tenían mascotas de niños?", "¿Ustedes tenían mascotas de niños?"], "In Lateinamerika: „ustedes tenían“ – beides zählt."),
      formDrillA2("u21-f-d9", "tener", "er/sie", "Mi abuela ___ una casa en el campo.", "Mi abuela tenía una casa en el campo.", "tenía"),
      formDrillA2("u21-f-d10", "ser", "wir", "___ cinco hermanos.", "Éramos cinco hermanos.", "éramos", ["Nosotros éramos cinco hermanos."], "„Éramos cinco“ = wir waren zu fünft."),
      formDrillA2("u21-f-d11", "jugar", "du", "¿Con quién ___ de pequeño?", "¿Con quién jugabas de pequeño?", "jugabas", ["¿Con quién jugabas de pequeña?", "¿Con quién jugabas de niño?", "¿Con quién jugabas de niña?"]),
      formDrillA2("u21-f-d12", "ser", "ihr", "¿___ buenos estudiantes?", "¿Erais buenos estudiantes?", "erais", ["¿Vosotros erais buenos estudiantes?", "¿Eran buenos estudiantes?", "¿Ustedes eran buenos estudiantes?"], "In Lateinamerika: „ustedes eran“ – beides zählt."),
      formDrillA2("u21-f-d13", "tener", "sie (Mehrzahl)", "Mis vecinos ___ un caballo.", "Mis vecinos tenían un caballo.", "tenían"),
    ],
  },
  freeSpeaking: {
    promptDe: "Erzähl von deiner Kindheit: Wo hast du gewohnt, wie war es dort, und was hast du gern gemacht?",
    modelEs:
      "Cuando era pequeño, vivía en un pueblo cerca de Múnich. Era un pueblo muy tranquilo y había un lago muy bonito. En verano iba al lago con mis amigos. En invierno jugábamos en la nieve. Me gustaba mucho leer.",
    modelDe:
      "Als ich klein war, habe ich in einem Dorf bei München gewohnt. Es war ein sehr ruhiges Dorf, und es gab einen sehr schönen See. Im Sommer bin ich mit meinen Freunden an den See gegangen. Im Winter haben wir im Schnee gespielt. Ich habe sehr gern gelesen.",
  },
  // VAR-003: each run asks 3 drills per pattern and 4 form drills.
  drillsPerRun: { pattern: 3, forms: 4 },
  reviewItemIds: ["u21-r1", "u21-r2", "u21-r3", "u21-r4", "u21-p1-d1", "u21-p2-d1", "u21-p3-d2"],
};
