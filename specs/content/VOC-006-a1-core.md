# A1 Core Content Plan — VOC-006

## Status
HUMAN ACCEPTED — 2026-08-06

## Purpose
Authoritative content specification for VOC-006. Every new ReviewItem is defined here by the Opus planner. The Sonnet implementer transcribes this content verbatim into TypeScript source files. Sonnet does NOT generate, reword, or improvise Spanish learning content.

## CEFR level
Every ReviewItem in this plan — existing and new (es-017 through es-060) — has `cefrLevel: "A1"`. This is normative. Sonnet sets this field on every item without exception.

## Existing content (16 items, unchanged)

### Stage 1 — Erste Worte (6 items, unchanged)

| ID | promptDe | targetEs |
|---|---|---|
| voc-001-01 | Du verstehst nicht, was jemand gesagt hat... | No entiendo. ¿Puede repetir, por favor? |
| voc-001-06 | Du triffst jemanden zum ersten Mal... | Hola, mucho gusto. Me llamo... |
| es-016 | Du möchtest jemanden höflich nach seinem Namen fragen. | ¿Cómo se llama? |
| voc-001-08 | Jemand spricht zu schnell... | ¿Puede hablar más despacio, por favor? |
| es-015 | Du möchtest sagen, dass du ein bisschen Spanisch sprichst. | Hablo un poco de español. |
| voc-001-10 | Du brauchst Hilfe und möchtest jemanden höflich darum bitten. | ¿Me puede ayudar, por favor? |

### Stage 2 — Im Alltag (5 items, unchanged)

| ID | promptDe | targetEs |
|---|---|---|
| voc-001-03 | Du möchtest in einem Café einen Kaffee mit Milch bestellen. | Un café con leche, por favor. |
| voc-001-07 | Du möchtest sagen, dass du gerne Wasser hättest. | Me gustaría un vaso de agua, por favor. |
| voc-001-02 | Du möchtest im Restaurant höflich nach der Rechnung fragen. | ¿Me trae la cuenta, por favor? |
| voc-001-04 | Du möchtest wissen, wie viel etwas kostet. | ¿Cuánto cuesta? |
| voc-001-05 | Du suchst die Toilette und möchtest fragen, wo sie ist. | Perdone, ¿dónde está el baño? |

### Stage 3 — Unterwegs (5 items, unchanged)

| ID | promptDe | targetEs |
|---|---|---|
| voc-001-09 | Du suchst den Bahnhof und möchtest jemanden nach dem Weg fragen. | Perdone, ¿dónde está la estación de tren? |
| es-011 | Du möchtest wissen, wie spät es ist. | ¿Qué hora es? |
| es-012 | Du möchtest wissen, um wie viel Uhr ein Geschäft öffnet. | ¿A qué hora abre? |
| es-013 | Du möchtest sagen, dass du morgen um zehn Uhr einen Termin hast. | Tengo una cita mañana a las diez. |
| es-014 | Jemand fragt dich, woher du kommst... | Soy de Alemania. |

**Audit result**: All 16 existing items are suitable as-is. No corrections, no relocations. See Decision G for full audit.

---

## New content (44 items)

### Stage 4 — Höflichkeit & Umgang (7 items)

"Danken, grüßen und sich im Gespräch bewegen"

#### es-017
- **DE**: Du möchtest dich bei jemandem bedanken.
- **ES**: Muchas gracias.
- **Varianten**: Gracias. / Muchísimas gracias.
- **Erklärung**: 'Gracias' = Danke. 'Muchas gracias' = Vielen Dank.
- **Tags**: politeness, social

#### es-018
- **DE**: Du möchtest dich freundlich verabschieden.
- **ES**: ¡Hasta luego!
- **Varianten**: ¡Adiós! / ¡Hasta pronto! / ¡Nos vemos!
- **Erklärung**: 'Hasta luego' = Bis später. 'Adiós' = Auf Wiedersehen. '¡Nos vemos!' = Wir sehen uns!
- **Tags**: greeting, social

#### es-019
- **DE**: Du möchtest jemanden fragen, wie es ihm geht.
- **ES**: ¿Cómo está?
- **Varianten**: ¿Cómo estás? / ¿Qué tal?
- **Erklärung**: '¿Cómo está?' = Wie geht es Ihnen? (formal). '¿Qué tal?' = Wie geht's? (informell, sehr gebräuchlich).
- **Tags**: social, question

#### es-020
- **DE**: Jemand fragt, wie es dir geht. Du möchtest sagen, dass es dir gut geht, und höflich zurückfragen.
- **ES**: Bien, gracias. ¿Y usted?
- **Varianten**: Muy bien, gracias. ¿Y tú? / Bien, ¿y tú?
- **Erklärung**: 'Bien' = gut. '¿Y usted?' = Und Ihnen? (formal). '¿Y tú?' = Und dir? (informell).
- **Tags**: social, statement

#### es-021
- **DE**: Jemand bedankt sich bei dir. Du möchtest höflich antworten.
- **ES**: De nada.
- **Varianten**: No hay de qué.
- **Erklärung**: 'De nada' = Gern geschehen / Nichts zu danken.
- **Tags**: politeness, social

#### es-022
- **DE**: Du hast jemanden versehentlich angerempelt und möchtest dich entschuldigen.
- **ES**: ¡Perdón!
- **Varianten**: ¡Perdone! / Disculpe. / Lo siento.
- **Erklärung**: '¡Perdón!' = Verzeihung — die häufigste spontane Entschuldigung. 'Lo siento' = Es tut mir leid (stärker, eher bei ernsteren Situationen).
- **Tags**: politeness, social

#### es-023
- **DE**: Du möchtest fragen, ob jemand Englisch spricht.
- **ES**: ¿Habla inglés?
- **Varianten**: ¿Habla usted inglés? / ¿Hablas inglés?
- **Erklärung**: 'Hablar' = sprechen. 'Inglés' = Englisch. Nützlich als Notfall-Kommunikationsstrategie.
- **Tags**: communication, question

---

### Stage 5 — Essen bestellen (7 items)

"Im Restaurant sicher bestellen und kommunizieren"

#### es-024
- **DE**: Du möchtest in einer Bar ein Bier bestellen.
- **ES**: Una cerveza, por favor.
- **Varianten**: ¿Me pone una cerveza? / Ponme una cerveza, por favor.
- **Erklärung**: 'Cerveza' = Bier. 'Poner' wird in Spanien oft beim Bestellen an der Theke verwendet.
- **Tags**: restaurant, ordering

#### es-025
- **DE**: Du möchtest den Kellner nach der Speisekarte fragen.
- **ES**: La carta, por favor.
- **Varianten**: ¿Me trae la carta, por favor? / ¿Tiene la carta? / El menú, por favor.
- **Erklärung**: 'La carta' = die Speisekarte (Spanien). 'El menú' wird auch verwendet, besonders in Lateinamerika.
- **Tags**: restaurant, request

#### es-026
- **DE**: Du möchtest den Kellner fragen, was er empfiehlt.
- **ES**: ¿Qué me recomienda?
- **Varianten**: ¿Qué recomienda? / ¿Qué nos recomienda?
- **Erklärung**: 'Recomendar' = empfehlen. Eine höfliche Art, sich beraten zu lassen.
- **Tags**: restaurant, question

#### es-027
- **DE**: Du möchtest das Tagesgericht bestellen.
- **ES**: El menú del día, por favor.
- **Varianten**: Quiero el menú del día. / Me pone el menú del día.
- **Erklärung**: 'Menú del día' = Tagesmenü — ein festes Angebot mit Vorspeise, Hauptgericht und Dessert, typisch in Spanien.
- **Tags**: restaurant, ordering, food

#### es-028
- **DE**: Du möchtest im Restaurant sagen, dass du Vegetarier bist.
- **ES**: Soy vegetariano.
- **Varianten**: Soy vegetariana.
- **Erklärung**: 'Vegetariano/a' = Vegetarier(in). Nützliche Alternative: 'No como carne' = Ich esse kein Fleisch — bedeutungsähnlich, aber keine Identitätsaussage.
- **Tags**: restaurant, statement, food

#### es-029
- **DE**: Du hast eine Allergie und möchtest fragen, ob ein Gericht Nüsse enthält.
- **ES**: ¿Lleva frutos secos?
- **Varianten**: ¿Tiene frutos secos? / ¿Contiene frutos secos?
- **Erklärung**: 'Frutos secos' = Nüsse/Schalenfrüchte — der übliche Allergen-Oberbegriff in Spanien. 'Llevar' = enthalten (bei Gerichten). Gleiches Muster für: '¿Lleva gluten?' / '¿Lleva lactosa?'.
- **Tags**: restaurant, question, food

#### es-030
- **DE**: Du möchtest dem Kellner sagen, dass das Essen sehr gut schmeckt.
- **ES**: ¡Está muy rico!
- **Varianten**: ¡Está muy bueno! / ¡Está delicioso! / ¡Qué rico!
- **Erklärung**: 'Rico' = lecker/köstlich. Man verwendet 'estar' (nicht 'ser') für den aktuellen Zustand des Essens.
- **Tags**: restaurant, statement, food

---

### Stage 6 — Einkaufen (7 items)

"In Geschäften einkaufen und bezahlen"

#### es-031
- **DE**: Ein Verkäufer fragt, ob er dir helfen kann. Du möchtest sagen, dass du dich nur umschaust.
- **ES**: Solo estoy mirando, gracias.
- **Varianten**: Solo miro, gracias. / Estoy mirando, gracias.
- **Erklärung**: 'Mirar' = schauen. 'Solo' = nur. Höfliche Art, einen Verkäufer freundlich abzulehnen.
- **Tags**: shopping, statement

#### es-032
- **DE**: Du möchtest fragen, ob es das auch in einer anderen Größe gibt.
- **ES**: ¿Lo tiene en otra talla?
- **Varianten**: ¿Tiene una talla más grande? / ¿Tiene una talla más pequeña?
- **Erklärung**: 'Talla' = Kleidergröße. 'Otro/a' = andere/r. 'Más grande' = größer. 'Más pequeño' = kleiner.
- **Tags**: shopping, question

#### es-033
- **DE**: Du hast dich entschieden und möchtest sagen, dass du diesen Artikel nimmst.
- **ES**: Me llevo esto.
- **Varianten**: Me lo llevo. / Quiero comprar esto.
- **Erklärung**: 'Llevarse' = mitnehmen — in Geschäften: 'ich nehme das'. 'Esto' = dies/das hier.
- **Tags**: shopping, statement

#### es-034
- **DE**: Du möchtest an der Kasse wissen, wie viel alles zusammen kostet.
- **ES**: ¿Cuánto es en total?
- **Varianten**: ¿Cuánto es? / ¿Cuánto le debo?
- **Erklärung**: 'En total' = insgesamt. '¿Cuánto le debo?' = Wie viel schulde ich Ihnen? (höflich).
- **Tags**: shopping, question, price

#### es-035
- **DE**: Du möchtest fragen, ob du mit Karte bezahlen kannst.
- **ES**: ¿Puedo pagar con tarjeta?
- **Varianten**: ¿Aceptan tarjeta? / ¿Se puede pagar con tarjeta?
- **Erklärung**: 'Pagar' = bezahlen. 'Tarjeta' = Karte. 'Con' = mit.
- **Tags**: shopping, question, payment

#### es-036
- **DE**: Du findest etwas zu teuer und möchtest fragen, ob es etwas Günstigeres gibt.
- **ES**: ¿Tiene algo más barato?
- **Varianten**: ¿Hay algo más barato?
- **Erklärung**: 'Barato' = günstig. 'Más barato' = günstiger. 'Caro' = teuer. 'Demasiado' = zu (viel).
- **Tags**: shopping, question, price

#### es-037
- **DE**: Du hast deine Einkäufe und möchtest fragen, wo du bezahlen kannst.
- **ES**: ¿Dónde puedo pagar?
- **Varianten**: ¿Dónde está la caja? / ¿Dónde se paga?
- **Erklärung**: 'Pagar' = bezahlen. 'La caja' = die Kasse.
- **Tags**: shopping, question

---

### Stage 7 — Hotel & Unterkunft (6 items)

"Einchecken, Probleme melden und Fragen stellen"

#### es-038
- **DE**: Du kommst im Hotel an und möchtest einchecken. Du hast eine Reservierung.
- **ES**: Tengo una reserva a nombre de...
- **Varianten**: He reservado una habitación. / Tengo una reservación a nombre de...
- **Erklärung**: 'Reserva' = Reservierung (Spanien). 'Reservación' (Lateinamerika). 'A nombre de' = auf den Namen.
- **Tags**: hotel, statement

#### es-039
- **DE**: Du möchtest nach dem WLAN-Passwort fragen.
- **ES**: ¿Cuál es la contraseña del wifi?
- **Varianten**: ¿Me puede dar la contraseña del wifi?
- **Erklärung**: 'Contraseña' = Passwort. 'Wifi' wird auf Spanisch gleich verwendet.
- **Tags**: hotel, question

#### es-040
- **DE**: Die Dusche in deinem Hotelzimmer funktioniert nicht. Du möchtest das an der Rezeption melden.
- **ES**: La ducha no funciona.
- **Varianten**: No funciona la ducha. / La ducha de mi habitación no funciona.
- **Erklärung**: 'Funcionar' = funktionieren. 'Ducha' = Dusche. Gleiches Muster für: 'El aire acondicionado no funciona' (Klimaanlage).
- **Tags**: hotel, statement, problem

#### es-041
- **DE**: Du möchtest an der Rezeption nach zusätzlichen Handtüchern fragen.
- **ES**: ¿Me puede traer más toallas, por favor?
- **Varianten**: Necesito más toallas, por favor. / ¿Podría traerme más toallas?
- **Erklärung**: 'Toalla' = Handtuch. 'Más' = mehr. 'Traer' = bringen.
- **Tags**: hotel, request

#### es-042
- **DE**: Du möchtest wissen, bis wann du auschecken musst.
- **ES**: ¿A qué hora es el check-out?
- **Varianten**: ¿A qué hora tengo que dejar la habitación? / ¿Hasta qué hora puedo quedarme?
- **Erklärung**: 'Check-out' wird als Lehnwort verwendet. 'Dejar la habitación' = das Zimmer verlassen.
- **Tags**: hotel, question, time

#### es-043
- **DE**: Du möchtest wissen, ob das Frühstück im Preis inbegriffen ist.
- **ES**: ¿El desayuno está incluido?
- **Varianten**: ¿Incluye desayuno? / ¿Viene con desayuno?
- **Erklärung**: 'Desayuno' = Frühstück. 'Incluido' = inbegriffen.
- **Tags**: hotel, question, food

---

### Stage 8 — Unterwegs & Transport (6 items)

"Tickets kaufen, Taxis nehmen und den Weg finden"

#### es-044
- **DE**: Du möchtest eine Fahrkarte nach Barcelona kaufen.
- **ES**: Un billete a Barcelona, por favor.
- **Varianten**: Quiero un billete a Barcelona. / Un boleto a Barcelona, por favor.
- **Erklärung**: 'Billete' = Fahrkarte (Spanien). 'Boleto' (Lateinamerika). 'A' = nach.
- **Tags**: transport, request

#### es-045
- **DE**: Du möchtest wissen, von welchem Gleis dein Zug abfährt.
- **ES**: ¿De qué andén sale el tren?
- **Varianten**: ¿De qué vía sale? / ¿Cuál es el andén?
- **Erklärung**: 'Andén' = Bahnsteig. 'Salir' = abfahren/losgehen. 'Vía' = Gleis.
- **Tags**: transport, question

#### es-046
- **DE**: Du steigst in ein Taxi und möchtest zum Flughafen fahren.
- **ES**: Al aeropuerto, por favor.
- **Varianten**: ¿Me puede llevar al aeropuerto? / Lléveme al aeropuerto, por favor.
- **Erklärung**: 'Aeropuerto' = Flughafen. 'Llevar' = bringen/fahren.
- **Tags**: transport, request

#### es-047
- **DE**: Du möchtest wissen, wie lange die Fahrt dauert.
- **ES**: ¿Cuánto se tarda?
- **Varianten**: ¿Cuánto tiempo tarda? / ¿Cuánto tarda?
- **Erklärung**: 'Tardar' = dauern. '¿Cuánto se tarda?' = Wie lange dauert es?
- **Tags**: transport, question, time

#### es-048
- **DE**: Du suchst die Metro und möchtest fragen, wo sie ist.
- **ES**: ¿Dónde está el metro?
- **Varianten**: ¿Dónde está la estación de metro? / ¿Hay una estación de metro cerca?
- **Erklärung**: 'Metro' = U-Bahn. 'Cerca' = in der Nähe.
- **Tags**: transport, question, navigation

#### es-049
- **DE**: Du möchtest wissen, wie du zum Stadtzentrum kommst.
- **ES**: ¿Cómo llego al centro?
- **Varianten**: ¿Cómo puedo llegar al centro? / ¿Cómo se llega al centro?
- **Erklärung**: 'Llegar' = ankommen. 'Al centro' = zum Zentrum. Nützliches Muster für jedes Ziel.
- **Tags**: transport, question, navigation

---

### Stage 9 — Über sich & andere (6 items)

"Alter, Beruf, Vorlieben und persönliche Fragen"

#### es-050
- **DE**: Jemand fragt nach deinem Alter. Du möchtest sagen, dass du dreißig Jahre alt bist.
- **ES**: Tengo treinta años.
- **Varianten**: Tengo 30 años.
- **Erklärung**: Im Spanischen 'hat' man Jahre: 'tener ... años'. 'Treinta' = dreißig.
- **Tags**: personal, statement

#### es-051
- **DE**: Jemand fragt dich nach deinem Beruf. Du möchtest sagen, dass du als Ingenieur arbeitest.
- **ES**: Soy ingeniero.
- **Varianten**: Soy ingeniera. / Trabajo como ingeniero. / Trabajo como ingeniera.
- **Erklärung**: 'Soy + Beruf' = Ich bin ... (Beruf). Alternativ: 'Trabajo como...' = Ich arbeite als... Kein Artikel vor dem Beruf.
- **Tags**: personal, statement

#### es-052
- **DE**: Du möchtest sagen, dass dir die Stadt sehr gut gefällt.
- **ES**: Me gusta mucho la ciudad.
- **Varianten**: La ciudad me gusta mucho. / Me encanta la ciudad.
- **Erklärung**: 'Gustar' funktioniert umgekehrt wie im Deutschen: 'me gusta' = es gefällt mir. 'Encantar' = begeistern.
- **Tags**: preferences, statement

#### es-053
- **DE**: Du möchtest höflich sagen, dass du keinen Kaffee magst.
- **ES**: No me gusta el café.
- **Varianten**: El café no me gusta. / No me gusta mucho el café.
- **Erklärung**: 'No me gusta' = es gefällt mir nicht / ich mag es nicht.
- **Tags**: preferences, statement

#### es-054
- **DE**: Du möchtest jemanden fragen, wo er wohnt.
- **ES**: ¿Dónde vives?
- **Varianten**: ¿Dónde vive usted?
- **Erklärung**: 'Vivir' = wohnen/leben. '¿Dónde vives?' = informell. '¿Dónde vive (usted)?' = formell. Antwort: 'Vivo en Madrid / en España'. Ergänzt 'Soy de...' (Herkunft) um den aktuellen Wohnort.
- **Tags**: personal, question

#### es-055
- **DE**: Du möchtest jemanden fragen, was er beruflich macht.
- **ES**: ¿A qué te dedicas?
- **Varianten**: ¿A qué se dedica? / ¿En qué trabajas?
- **Erklärung**: 'Dedicarse a' = sich (beruflich) widmen. '¿En qué trabajas?' = Als was arbeitest du? Ergänzt 'Soy ingeniero' (eigener Beruf) um die Frage an andere.
- **Tags**: personal, question

---

### Stage 10 — Pläne & Verabredungen (5 items)

"Vorschlagen, sich verabreden und absagen"

#### es-056
- **DE**: Du möchtest jemandem vorschlagen, zusammen essen zu gehen.
- **ES**: ¿Vamos a cenar?
- **Varianten**: ¿Quieres ir a cenar? / ¿Cenamos juntos?
- **Erklärung**: '¿Vamos a...?' = Gehen wir...? / Sollen wir...? 'Cenar' = abendessen.
- **Tags**: social, question, plans

#### es-057
- **DE**: Jemand schlägt etwas vor und du findest die Idee gut.
- **ES**: ¡Sí, buena idea!
- **Varianten**: ¡Claro! / ¡Vale! / ¡Perfecto!
- **Erklärung**: 'Buena idea' = gute Idee. '¡Vale!' = OK/In Ordnung (Spanien). '¡Claro!' = Klar/Natürlich. Auch nützlich: '¡Me parece bien!' = Das finde ich gut!
- **Tags**: social, statement, plans

#### es-058
- **DE**: Du möchtest vorschlagen, sich um acht Uhr zu treffen.
- **ES**: ¿Quedamos a las ocho?
- **Varianten**: ¿Nos vemos a las ocho? / A las ocho, ¿te parece bien?
- **Erklärung**: 'Quedar' = sich verabreden/treffen. 'A las ocho' = um acht Uhr.
- **Tags**: social, question, time, plans

#### es-059
- **DE**: Jemand lädt dich ein, aber du kannst leider nicht.
- **ES**: Lo siento, no puedo.
- **Varianten**: No puedo, lo siento. / Me encantaría, pero no puedo.
- **Erklärung**: 'No puedo' = Ich kann nicht. 'Me encantaría, pero...' = Ich würde gerne, aber... (höflicher).
- **Tags**: social, statement, plans

#### es-060
- **DE**: Du hast dich mit jemandem verabredet und möchtest wissen, wo ihr euch treffen sollt.
- **ES**: ¿Dónde quedamos?
- **Varianten**: ¿Dónde nos vemos? / ¿En qué lugar quedamos?
- **Erklärung**: '¿Dónde quedamos?' = Wo treffen wir uns? 'Quedar' = sich treffen/verabreden.
- **Tags**: social, question, plans

---

## Content statistics

| Metric | Value |
|---|---|
| Total items after VOC-006 | 60 |
| Existing items (unchanged) | 16 |
| New items | 44 |
| New ID range | es-017 — es-060 |
| Total stages | 10 |
| Existing stages (unchanged) | 3 |
| New stages | 7 |
| Stage size range | 5–7 |
| CEFR level (all items) | A1 |

## New tags introduced

| Tag | Meaning | Used in stages |
|---|---|---|
| politeness | Höflichkeitsformeln | 4 |
| social | Soziale Interaktion | 4, 10 |
| food | Essen/Zutaten/Ernährung | 5, 7 |
| hotel | Unterkunft/Hotel | 7 |
| problem | Problem melden | 7 |
| payment | Bezahlen/Zahlungsmittel | 6 |
| transport | Transport/Beförderung | 8 |
| preferences | Vorlieben/Wünsche | 9 |
| plans | Pläne/Verabredungen | 10 |

Existing tags reused: communication, request, comprehension, greeting, introduction, ordering, restaurant, shopping, question, price, location, navigation, time, appointment, statement, personal.

## Topic file organization

| Source file | Items | Action |
|---|---|---|
| `basics.ts` | voc-001-01, -06, -08, -10 | unchanged |
| `restaurant.ts` | voc-001-02, -03, -07 | unchanged |
| `navigation.ts` | voc-001-04, -05, -09 | unchanged |
| `time.ts` | es-011, -012, -013 | unchanged |
| `personal.ts` | es-014, -015, -016, **es-050 to es-055** | extend (+6 items) |
| `politeness.ts` | **es-017 to es-023** | new file (7 items) |
| `food.ts` | **es-024 to es-030** | new file (7 items) |
| `shopping.ts` | **es-031 to es-037** | new file (7 items) |
| `hotel.ts` | **es-038 to es-043** | new file (6 items) |
| `transport.ts` | **es-044 to es-049** | new file (6 items) |
| `social.ts` | **es-056 to es-060** | new file (5 items) |

**Why `food.ts` instead of extending `restaurant.ts`**: The existing `content/index.ts` sorts `restaurantItems` through the ORIGINAL_SEED_ORDER compatibility layer. Adding new IDs to that array would produce incorrect sorting (indexOf returns -1). A separate `food.ts` avoids this mechanical issue while keeping the thematic grouping clear.

**Why extending `personal.ts`**: The es-050 to es-055 items (age, job, preferences, personal questions) are personal information items. Since `personal.ts` is NOT processed through the seed-order sort, extending it is safe.

## Curriculum stage definitions

```
stages = [
  { id: "stage-1",  name: "Erste Worte",              desc: "Grundlegende Verständigung und Vorstellung",              items: 6,  ids: [existing] },
  { id: "stage-2",  name: "Im Alltag",                 desc: "Bestellen, bezahlen und Orte finden",                     items: 5,  ids: [existing] },
  { id: "stage-3",  name: "Unterwegs",                 desc: "Orientierung, Uhrzeiten und persönliche Angaben",         items: 5,  ids: [existing] },
  { id: "stage-4",  name: "Höflichkeit & Umgang",      desc: "Danken, grüßen und sich im Gespräch bewegen",            items: 7,  ids: [es-017..es-023] },
  { id: "stage-5",  name: "Essen bestellen",            desc: "Im Restaurant sicher bestellen und kommunizieren",        items: 7,  ids: [es-024..es-030] },
  { id: "stage-6",  name: "Einkaufen",                  desc: "In Geschäften einkaufen und bezahlen",                   items: 7,  ids: [es-031..es-037] },
  { id: "stage-7",  name: "Hotel & Unterkunft",         desc: "Einchecken, Probleme melden und Fragen stellen",         items: 6,  ids: [es-038..es-043] },
  { id: "stage-8",  name: "Unterwegs & Transport",       desc: "Tickets kaufen, Taxis nehmen und den Weg finden",        items: 6,  ids: [es-044..es-049] },
  { id: "stage-9",  name: "Über sich & andere",         desc: "Alter, Beruf, Vorlieben und persönliche Fragen",         items: 6,  ids: [es-050..es-055] },
  { id: "stage-10", name: "Pläne & Verabredungen",      desc: "Vorschlagen, sich verabreden und absagen",               items: 5,  ids: [es-056..es-060] },
]
```
