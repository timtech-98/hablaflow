# RES-001 — Lernforschung & Konzept-Check

Stand: 2026-12-07
Status: Recherche abgeschlossen — **Neuausrichtung nach §6 angenommen (2026-12-07, siehe ADR-006)**; weitere Entscheidungen in §7 offen

## 0. Zweck und Methode

**Frage:** Wie lernt man eine Fremdsprache – und speziell Spanisch – so, dass man sie *natürlich sprechen und verstehen* kann, statt nur Vokabeln zu kennen? Und passt HablaFlow (Vision + bisherige Implementierung VOC-001…008) zu diesem Befund?

**Methode:** Websuche nach Metaanalysen, Standardwerken und Primärstudien der Zweitspracherwerbsforschung (SLA) und Lernpsychologie; bevorzugt peer-reviewte Quellen (Cambridge, Wiley, *Language Learning*, *SSLA*, *Psychological Science in the Public Interest*), Institutionen (Instituto Cervantes, US Foreign Service Institute).

**Einschränkungen (ehrlich):**
- Gelesen wurden überwiegend Abstracts, Verlagsseiten und Sekundärzitate, nicht jede Volltextstudie. Effektstärken sind deshalb als Größenordnung zu lesen, nicht als exakte Werte.
- Die meisten SLA-Studien untersuchen Englisch als Zielsprache oder Klassenzimmer-Settings, nicht Selbstlerner mit einer App.
- Herstellerstudien (z. B. Duolingo) sind als solche gekennzeichnet.

**Evidenzstärke** wird pro Befund angegeben: **stark** (mehrere Metaanalysen, robust repliziert) · **mittel** (Metaanalyse mit Streit über Moderatoren oder gut belegtes Rahmenmodell) · **vorläufig** (kleine/junge Studienlage).

---

## 1. Kernbefunde der Lernforschung

### B1 — Abrufübung und verteilte Wiederholung wirken · **stark**
- Dunlosky et al. (2013) bewerteten 10 Lerntechniken; nur **Practice Testing** (sich selbst abfragen) und **Distributed Practice** (über Zeit verteilen) erhielten „hohe Nützlichkeit“. Wiederlesen und Markieren: geringe Nützlichkeit.
- Kim & Webb (2022), Metaanalyse speziell für L2 (48 Experimente, N = 3.411): Spacing hat einen mittleren bis großen Effekt; der Vorteil zeigt sich vor allem in **verzögerten** Tests. Gleichmäßige vs. wachsende Abstände: statistisch gleichwertig.
- Für die Planung von Wiederholungen sagt FSRS das Erinnern auf großen Anki-Datensätzen genauer voraus als SM-2 (Open-Source-Benchmark, nicht unabhängig begutachtet).

**Bedeutung:** Das ist das Fundament – aber es sagt nur, *wie man behält*, nicht *was* man üben muss, um sprechen zu können.

### B2 — Ein ausgewogener Kurs braucht vier „Stränge“ · **mittel** (breit akzeptiertes Rahmenmodell)
Nation (2007): etwa gleich viel Zeit für
1. **bedeutungsorientierten Input** (hören/lesen, um zu verstehen),
2. **bedeutungsorientierten Output** (sprechen/schreiben, um etwas mitzuteilen),
3. **sprachbezogenes Lernen** (bewusst: Wortschatz, Chunks, Grammatik, Aussprache) – höchstens ca. ein Viertel,
4. **Flüssigkeitstraining** (Bekanntes schneller und automatischer nutzen).

Nation selbst merkt an, dass die meisten Kurse diese Balance verfehlen – typischerweise durch zu viel Strang 3.

**Bedeutung:** Karteikarten-Apps (auch mit ganzen Sätzen) sitzen fast vollständig in Strang 3.

### B3 — Viel *verständlicher* Input ist notwendig · **mittel bis stark**
- Krashens Input-Hypothese („verständlicher Input reicht“) gilt heute als überzogen und schwer prüfbar; der Konsens lautet: verständlicher Input ist **notwendig, aber nicht hinreichend** (Loschky 2004 und Kritiker).
- Wie viel man verstehen muss: Hu & Nation (2000) – für müheloses Lesen ca. **98 %** bekannte Wörter, 95 % als Minimum. Eine Replikation (Webb, Pellicer-Sánchez & Wang 2025) fand keine klaren Unterschiede zwischen 90/95/98 %, aber steigendes Verständnis Richtung 100 %. Praktisch: Texte sollten **fast vollständig** aus Bekanntem bestehen.
- Extensives Lesen: Metaanalyse Jeon & Day (2016), gemittelter Effekt ca. d = 0,57; bei Erwachsenen größer.

**Bedeutung:** Kurze, leichte Geschichten und Dialoge, gebaut aus bereits gelerntem Material, sind ein eigener Lernkanal – nicht bloß „Content“.

### B4 — Eigenes Sprechen und Feedback treiben den Fortschritt · **stark** (Interaktion/Feedback), **mittel** (Output allein)
- Swains Output-Hypothese: Wer selbst formuliert, *bemerkt Lücken*, *testet Hypothesen* und *reflektiert* über Sprache. Empirisch gemischt, aber plausibel und weit akzeptiert.
- Mackey & Goo (2007), Metaanalyse zu Interaktion: große Effekte für Lernende, die interagieren, besonders in verzögerten Tests.
- Lyster & Saito (2010), Metaanalyse zu mündlichem Korrekturfeedback: Feedback wirkt; **Prompts** (Lernende sollen sich selbst korrigieren) wirkten im Klassenzimmer stärker als **Recasts** (bloß die richtige Version vorsagen).

**Bedeutung:** Feedback, das zur Selbstkorrektur auffordert („Fast – schau dir das Verb an“), schlägt „Richtig wäre: …“.

### B5 — Kurze, explizite Grammatik hilft – eingebettet in Bedeutung · **stark**
- Spada & Tomita (2010), Metaanalyse über 41 Studien: Explizite Instruktion erzielt größere Effekte als implizite – bei einfachen *und* komplexen Strukturen, und auch für spontanen Gebrauch, nicht nur für Lückentexte.
- VanPattens *Processing Instruction* (entwickelt mit Spanisch-Lernenden): Lernende interpretieren das erste Nomen/Pronomen als Handelnden („Lo ve María“ → falsch verstanden). Gezielte Input-Übungen, die die richtige Verarbeitung erzwingen, helfen.

**Bedeutung:** Grammatik nicht weglassen, sondern knapp erklären und dann *bedeutungsvoll* üben.

### B6 — Chunks und Kollokationen sind lehr- und lernbar · **mittel bis stark**
- Metaanalyse (IRAL 2021, 17 Studien, N = 3.859): Kollokationsunterricht wirkt deutlich (d ≈ 1,4).
- Boers & Webb (2018), Überblick: Mehrwortausdrücke bewusst machen und üben ist sinnvoll.

**Bedeutung:** Der Chunk-Ansatz der Vision ist richtig – *aber* Chunks sollen Bausteine sein, die man neu kombiniert („me gustaría + Infinitiv“), nicht nur fertige Sätze.

### B7 — Flüssigkeit entsteht durch wiederholtes Sprechen mit Bekanntem · **mittel**
- 4/3/2-Technik (de Jong & Perfetti 2011): dasselbe Thema in 4, dann 3, dann 2 Minuten erzählen → messbare Flüssigkeitsgewinne, die auf neues Material übertragen wurden.
- Tran & Saito (2021): robuste Flüssigkeits-, aber keine Genauigkeitsgewinne.
- Einschränkung: braucht normalerweise einen Zuhörer – für Selbstlerner per Aufnahme/KI-Zuhörer adaptierbar.

### B8 — Aussprache: Hörtraining mit Variabilität, Shadowing · **stark** (HVPT), **mittel** (Shadowing)
- High Variability Phonetic Training: viele Sprecher, viele Wörter, sofortiges Feedback. Metaanalyse Uchihara, Karas & Thomson (2025, 79 Studien) zur Wahrnehmung; Folgemetaanalyse (2024): überträgt sich teilweise auf die Aussprache.
- Shadowing (gleichzeitiges Nachsprechen): systematischer Überblick (2024) – verbessert Verständlichkeit, Prosodie, Flüssigkeit; Wirkung auf einzelne Laute uneindeutig.

### B9 — Aufgabenbasiertes Lernen (echte Aufgaben statt Übungen) · **mittel**
- Bryfonski & McKay (2019), Metaanalyse zu TBLT: positiver Effekt; Re-Analyse (2025) korrigiert von d = 0,93 auf g ≈ 0,61. Ob TBLT *anderen kommunikativen Ansätzen* überlegen ist, bleibt offen.

**Bedeutung:** Szenarien wie „Zimmer reklamieren“ als Ziel einer Lerneinheit sind gut begründet.

### B10 — KI-Gesprächspartner · **vorläufig**
- Studien 2024/2025 (meist klein, meist Englisch als Fremdsprache): reduzierte Sprechangst, Gewinne bei Flüssigkeit; erste RCTs positiv. Gestaltung (Feedback-Stil, Persönlichkeit) beeinflusst die Wirkung.
- Laut AGENTS.md §9 braucht jede KI-Funktion Eval-Cases, bevor sie als produktionsreif gilt.

### B11 — Was Apps wie Duolingo leisten
- Jiang et al. (2021, *Foreign Language Annals*, Duolingo-Mitautoren): Anfängerkurse führten zu messbarem Lese- und Hörverstehen.
- Für **Sprechen** gibt es fast nur Herstellerberichte; ein Review von 2024 findet überwiegend kleine oder keine Gewinne beim Hören und Sprechen.

**Bedeutung:** Die Sorge „man lernt Vokabeln, aber nicht sprechen“ ist durch die Datenlage gedeckt.

---

## 2. Spanisch-spezifische Befunde

### S1 — Realistischer Aufwand
Das US Foreign Service Institute stuft Spanisch (für englische Muttersprachler) in die leichteste Kategorie ein: ca. **24 Wochen / 600 Unterrichtsstunden** bis zu beruflicher Arbeitsfähigkeit (ILR 3), plus Selbststudium. Für Deutschsprachige vergleichbar. → 20–30 Min/Tag tragen weit, aber nicht in wenigen Wochen zur Gesprächsfähigkeit.

### S2 — Häufigkeit
- Davies, *A Frequency Dictionary of Spanish* (2. Aufl. 2018, 5.000 Lemmata, Korpus aus 21 Ländern).
- Laut Sekundärquelle decken die 3.000 häufigsten Wörter ca. 94 % gesprochener Texte ab. → Wortauswahl nach Häufigkeit + Situation, nicht nach Themenlisten allein.

### S3 — Curriculum-Inventar
Instituto Cervantes, *Plan Curricular / Niveles de Referencia para el español*: Inventare für Grammatik, Funktionen (z. B. „um etwas bitten“), Begriffe, Kultur je Niveau A1–C2. → Die autoritative Quelle für „was gehört auf A1/A2“.

### S4 — Typische Stolpersteine für Deutschsprachige
| Bereich | Problem | Beleg |
|---|---|---|
| **ser / estar** | Deutsch hat nur „sein“ | Rodríguez López (Studie mit deutschen Studierenden) |
| **Indefinido / Imperfecto** | Deutsche Lernende orientieren sich an Zeitadverbien statt am Aspekt | Diaubalick, Eibensteiner & Salaberry |
| **por / para** | „für“ wird pauschal zu *para* | Lernerratgeber (Sekundärquelle) |
| **Objektpronomen** (lo/la/le) | Erstes Nomen wird als Handelnder gelesen | VanPatten (Processing Instruction) |
| **Subjuntivo** | Eigene Modus-Kategorie ohne deutsche Entsprechung | Lehrer- und Lernerumfragen (CARLA) |
| **Aussprache** | r/rr, reine Vokale, b/v, Betonung | allgemeine Phonetik, HVPT-Befunde |

### S5 — Varietät
Die Vision sieht eine Wahl der Hauptvarietät vor (Spanien, Mexiko, …). Die App nutzt aktuell `es-ES`-Stimmen; Inhalte nutzen *usted/tú*, kein *vosotros*/*vos* explizit. → Entscheidung offen.

---

## 3. Abgeleitete Designprinzipien

| # | Prinzip | Begründung |
|---|---|---|
| P1 | Jede Einheit bedient **alle vier Stränge** (Input, Output, Sprachfokus, Flüssigkeit), nicht nur Abruf | B2 |
| P2 | Lernen in **wiederverwendbaren Mustern** (Chunk + Leerstelle), nicht nur in fertigen Sätzen | B5, B6 |
| P3 | Jedes gelernte Muster taucht **bald in einer leichten Geschichte/einem Dialog** wieder auf (≥ 95 % bekannt) | B3 |
| P4 | **Produktion ist beobachtbar** (tippen/sprechen) und bekommt Feedback, das **zur Selbstkorrektur auffordert** | B4 |
| P5 | **Grammatik knapp und explizit**, sofort angewendet; Schwerpunkt auf den Stolpersteinen für Deutschsprachige | B5, S4 |
| P6 | **Sprechen früh**: zuerst Nachsprechen/Shadowing, dann gelenkte Antworten, dann Rollenspiel und Nacherzählen | B4, B7, B8 |
| P7 | **Verteilte Wiederholung** über alle Übungsarten, gesteuert nach dem schwächsten Kanal (verstehen/schreiben/sprechen) | B1 |
| P8 | **Echte Aufgaben** (Szenarien) sind das Ziel jeder Einheit – Wörter sind Mittel zum Zweck | B9 |

---

## 4. Konzept-Check: Produktvision

Die Vision (`docs/PRODUCT_VISION.md`) ist **weitgehend forschungskonform**: Lernkreislauf Input → Abruf → Produktion → Feedback → Fehleranalyse (§2), vier Modalitäten (§4), Chunks statt Wortkarten (§11–12), Repair Loop (§17), Fehlergedächtnis (§18), Shadowing (§21), Input-System mit `vocabularyCoverage` (§22), Rollenspiele (§15), Szenarien (§50).

**Lücken bzw. Schärfungsbedarf in der Vision:**
1. Kein explizites **Balance-Prinzip** (P1) – die Vision listet Bausteine, sagt aber nicht, dass jede Lerneinheit sie verbinden soll.
2. **Grammatik** ist kaum als eigener, knapper, expliziter Baustein beschrieben; die Stolpersteine für Deutschsprachige fehlen.
3. **Feedback-Stil** (Prompt statt Recast) ist nicht festgelegt.
4. Die Vision ist für ein persönliches Projekt **sehr groß** (Onboarding, Einstufungstest, Dashboard, Monatsassessment …). Vieles davon ist für einen einzelnen Lernenden zweitrangig gegenüber P1–P8.

## 5. Konzept-Check: bisherige Implementierung (VOC-001 … VOC-008)

| Bereich | Stand | Bewertung |
|---|---|---|
| Abruf aus Situation (DE → ES) | `/review`, 60 Sätze | ✅ forschungskonform (B1), Kontext statt Wortkarte |
| Verteilte Wiederholung | Verdopplungsheuristik | ✅ funktioniert; FSRS später sinnvoll, aber nicht dringend |
| Beobachtbare Produktion | VOC-008: Antwortprüfung fertig, UI fehlt | ✅ richtig (P4), halb fertig |
| Hören | `/listen`, TTS derselben 60 Sätze | ⚠️ Strang 1 nur minimal: kein zusammenhängender Input |
| Muster / Neukombination | fehlt | ❌ Kernlücke (P2): Lernende können nur die 60 Sätze, keine eigenen bilden |
| Grammatik | fehlt (nur Mini-Erklärungen pro Satz) | ❌ (P5) |
| Geschichten / Dialoge | fehlen | ❌ (P3) |
| Sprechen | fehlt | ❌ (P6) – das eigentliche Hauptziel |
| Feedback mit Selbstkorrektur | Selbsteinschätzung; VOC-008 mit deterministischem Feedback | ⚠️ (P4) |
| Flüssigkeit | fehlt | ❌ (B7) |

**Fazit:** Das technische Fundament ist solide und wiederverwendbar (Inhaltsmodell, Scheduler, Persistenz, Tests, Antwortprüfung). Das **Lernkonzept der Implementierung** ist aber bisher fast nur Strang 3 – ein gut gemachter Satz-Trainer. Damit ist es näher an „Sprachführer auswendig lernen“ als an „Spanisch sprechen lernen“. Ein Neustart ist nicht nötig, eine **Neuausrichtung der nächsten Schritte** schon.

---

## 6. Neuausrichtung (angenommen 2026-12-07 → ADR-006)

Grundidee: Statt pro Modalität eine eigene Seite zu bauen, wird die **Lerneinheit** zum zentralen Baustein. Eine Einheit = ein Szenario + 2–4 Muster, durchlaufen in fester Reihenfolge:

1. **Verstehen:** kurzer Dialog/Mini-Geschichte mit Audio (Strang 1)
2. **Bemerken:** die Muster darin hervorgehoben + 2–3 Sätze Grammatik auf Deutsch (Strang 3)
3. **Bilden:** Muster mit neuen Inhalten füllen, tippen oder sprechen, Feedback mit Selbstkorrektur (Strang 2/3)
4. **Anwenden:** gelenktes Rollenspiel bzw. Antworten auf Fragen zum Szenario (Strang 2)
5. **Flüssiger werden:** Shadowing des Dialogs, später Nacherzählen mit Zeitlimit (Strang 4)
6. **Wiederholen:** Muster und Sätze landen im bestehenden Wiederholungssystem (B1)

Mögliche Reihenfolge der nächsten Slices:

| # | Slice | Warum zuerst |
|---|---|---|
| 1 | VOC-008 abschließen (Tipp-Oberfläche) | Halb fertig; liefert die Antwortprüfung, die Schritt 3 braucht |
| 2 | **Musterübungen** (Chunk + Leerstelle, z. B. *¿Me puede + Infinitiv?*, *Quiero/Me gustaría + …*, *ser/estar*-Kontraste) | Größte Lücke: eigene Sätze bilden |
| 3 | **Mini-Dialoge/Geschichten** aus bekanntem Material, mit Audio | Echter Input, nutzt vorhandene TTS |
| 4 | **Lerneinheit** als Ablauf 1–6 für ein erstes Szenario | Verbindet die Bausteine |
| 5 | **Sprechen** v1: Shadowing + Spracherkennung für gelenkte Antworten | Hauptziel; zuerst deterministisch |
| 6 | KI-Gesprächspartner für Rollenspiele (mit Evals) | Höchster Transfer, braucht API, Evals, Datenschutz-ADR |

**Prozess:** Die Entwicklung selbst war zügig (VOC-001 bis VOC-007 zwischen 2026-08-04 und 2026-08-20). Der Harness erzeugt aber pro Feature viel Dokumentation (Feature-Spec, Lern-Spec, ADR, bis zu vier Task-Dateien, Human Gate) und hat bisher in Richtung „weitere Übungsseite“ statt „bessere Lerneinheit“ gesteuert. Vorschlag: Slices mit **einer** Spec-Datei (Feature + Lernspec zusammen), ADR nur bei echten Architekturentscheidungen, Human Gate = du probierst es aus. Änderung von AGENTS.md nur nach deiner Zustimmung.

---

## 7. Offene Entscheidungen (Human Decision)

1. ~~**Richtung:** Neuausrichtung nach §6 annehmen?~~ → **angenommen 2026-12-07**, festgehalten in `docs/decisions/ADR-006.md`.
2. **Varietät:** Spanien (inkl. *vosotros*) oder Lateinamerika?
3. **Sprechen mit KI:** Bereitschaft, einen KI-API-Schlüssel (Kosten pro Nutzung) einzusetzen – oder zunächst nur Browser-Spracherkennung?
4. **Prozess:** Harness verschlanken (§6, Absatz „Prozess“)?

---

## 8. Quellen

**Lernpsychologie / Wiederholung**
- Dunlosky et al. (2013), *Improving Students' Learning With Effective Learning Techniques*, PSPI 14(1) — https://www.aft.org/ae/fall2013/dunlosky · https://www.pubmed.gov/26173288/
- Kim & Webb (2022), *The Effects of Spaced Practice on Second Language Learning: A Meta-Analysis*, Language Learning 72(1) — https://eld.bl.uk/catalog/100152978253_0x000001
- Open-Spaced-Repetition Benchmark (FSRS vs. SM-2) — https://expertium.github.io/Benchmark.html

**Rahmenmodelle / Input**
- Nation (2007), *The Four Strands* — https://core.ac.uk/download/357330216.pdf
- Hu & Nation (2000) und Folgearbeiten — https://nflrc.hawaii.edu/rfl/item-detail/654 · https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf
- Webb, Pellicer-Sánchez & Wang (2025), Replikation — https://discovery.ucl.ac.uk/id/eprint/10216385
- Jeon & Day (2016), *The effectiveness of ER on reading proficiency: A meta-analysis* — https://nflrc.hawaii.edu/rfl/item/354
- Loschky (2004), *Comprehensible input and SLA* — https://www.k-state.edu/psych/vcl/documents/Loschky_2004_Comprehensible%20input%20and%20second%20language%20acquisition.pdf

**Output / Interaktion / Feedback**
- Swain, Output-Hypothese — https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/testing-the-output-hypothesis/8437C53035A5FD15BD985463E5428B36
- Mackey & Goo (2007), *Interaction research in SLA: A meta-analysis* — https://eprints.lancs.ac.uk/id/eprint/59863/
- Lyster & Saito (2010), *Oral feedback in classroom SLA: A meta-analysis*, SSLA 32 — https://www.cambridge.org/core/product/4999EE1C8379B2BF026B148EAF373CA1

**Grammatik / Chunks**
- Spada & Tomita (2010), Language Learning 60(2) — https://www.eas.utoronto.ca/node/790
- VanPatten & Cadierno (1993), Processing Instruction — https://faculty.weber.edu/tmathews/SLI/Readings/VanPatten%20&%20Cadierno%201993.pdf
- Metaanalyse Kollokationsunterricht (IRAL 2021) — https://www.degruyterbrill.com/document/doi/10.1515/iral-2021-0218/html
- Boers & Webb (2018), *Teaching and learning collocation* — https://www.cambridge.org/core/journals/language-teaching/article/teaching-and-learning-collocation-in-adult-second-and-foreign-language-learning/A950F8F80BDD64E02D3F6052BA705478

**Flüssigkeit / Aussprache / Aufgaben**
- de Jong & Perfetti (2011), 4/3/2 — https://www.lrdc.pitt.edu/perfettilab/pubpdfs/de%20Jong%20Language%20Learning.pdf
- Tran & Saito (2021) — https://discovery.ucl.ac.uk/10156231/1/OASIS_Summary_Tran_and_Saito_2021.pdf
- Uchihara, Karas & Thomson (2025), HVPT-Metaanalyse, SSLA — https://www.cambridge.org/core/product/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader
- HVPT → Produktion, Metaanalyse (2024) — https://www.cambridge.org/core/product/E38D8F5CE65DC708137B0E95F97C6BC7
- Shadowing, systematischer Überblick (Oxford 2024) — https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- Bryfonski & McKay (2019), TBLT-Metaanalyse, LTR 23(5) — https://eld.bl.uk/catalog/100089188607_0x000001

**KI / Apps**
- Jiang et al. (2021), Duolingo-Lese-/Hörergebnisse — https://experts.nau.edu/en/publications/evaluating-the-reading-and-listening-outcomes-of-beginning-level-/
- Studien zu KI-Gesprächspartnern (2024/2025), z. B. — https://www.degruyterbrill.com/document/doi/10.1515/iral-2024-0310/pdf · https://aclanthology.org/2024.nlp4call-1.18.pdf

**Spanisch-spezifisch**
- FSI-Sprachkategorien — https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training
- Davies, *A Frequency Dictionary of Spanish* (2. Aufl.) — https://www.routledge.com/A-Frequency-Dictionary-of-Spanish-Core-Vocabulary-for-Learners/Davies-Davies/p/book/9781138686540
- Abdeckungszahlen (Sekundärquelle) — https://scholarspace.manoa.hawaii.edu/bitstream/10125/69783/1/2018_05.pdf
- Instituto Cervantes, Niveles de Referencia — https://www.edelsa.es/catalogo/documentos/Niveles_de_Referencia_explicacion.pdf
- ser/estar bei deutschen Lernenden — https://repositorio.comillas.edu/jspui/bitstream/11531/65262/1/sistemaverbal_rodriguez.pdf
- Aspekt bei deutschen Lernenden — https://www.degruyterbrill.com/document/doi/10.1515/9783111453897-008/pdf
- Problemgrammatik (CARLA-Umfragen) — https://archive.carla.umn.edu/strategies/sp_grammar/surveys/student2A.html
