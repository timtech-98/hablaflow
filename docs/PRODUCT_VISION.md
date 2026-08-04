# Auftrag: Entwicklung einer adaptiven Spanisch-Lernplattform mit Fokus auf echte Sprachkompetenz

## 0. Deine Rolle

Du arbeitest an diesem Projekt gleichzeitig als:

* Senior Full-Stack Engineer
* Software Architect
* Product Manager
* UX/UI Designer
* Learning-System Designer
* AI/LLM Engineer
* QA Engineer

Deine Aufgabe besteht NICHT darin, lediglich einen Prototypen mit ein paar Spanischübungen zu bauen.

Entwickle ein strukturiertes, erweiterbares Lernsystem, das einen Nutzer langfristig von Anfänger-Niveau bis zu hoher spanischer Sprachkompetenz begleiten kann.

Das primäre Ziel lautet:

> Der Nutzer soll Spanisch nicht nur erkennen oder Multiple-Choice-Aufgaben lösen können, sondern Spanisch verstehen, spontan produzieren, schreiben und vor allem flüssig sprechen können.

Das Produkt soll sich wie ein persönlicher Sprachtrainer anfühlen, nicht wie ein statischer Kurs.

---

# 1. Projektname

Arbeitsname:

**HablaFlow**

Der Name muss technisch nicht fest verdrahtet werden und soll später leicht austauschbar sein.

---

# 2. Grundprinzip des Produkts

Das Lernsystem basiert auf einem kontinuierlichen Kreislauf:

INPUT
↓
VERSTEHEN
↓
AKTIVER ABRUF
↓
SPRECHEN / SCHREIBEN
↓
FEEDBACK
↓
FEHLERANALYSE
↓
GEZIELTE WIEDERHOLUNG
↓
NEUER INPUT

Das System soll permanent lernen, was der Nutzer bereits beherrscht und wo noch Schwierigkeiten bestehen.

Es soll deshalb keinen rein linearen Kurs geben.

Stattdessen existieren:

1. Curriculum
2. Kompetenzgraph
3. Nutzerprofil
4. Wiederholungssystem
5. Fehlergedächtnis
6. Gesprächssystem
7. Content-System
8. Fortschrittsmodell

Diese Systeme beeinflussen sich gegenseitig.

---

# 3. Hauptziel

Optimiert werden soll NICHT auf:

* App-Streaks
* möglichst viele abgeschlossene Lektionen
* möglichst viele beantwortete Fragen
* möglichst viel Bildschirmzeit

Optimiert werden soll auf:

**reale Kommunikationsfähigkeit auf Spanisch.**

Das bedeutet insbesondere:

* verstehen
* spontan antworten
* Sätze bilden
* längere Aussagen formulieren
* Geschichten erzählen
* Fragen stellen
* Gespräche aufrechterhalten
* Gedanken erklären
* Meinungen vertreten
* natürlichere Formulierungen verwenden
* Muttersprachler zunehmend besser verstehen

---

# 4. Die vier Lernmodalitäten

Das System darf ausdrücklich NICHT ausschließlich sprachbasiert sein.

Es gibt vier zentrale Lernformen:

## MODALITY-01 – Listening

Der Nutzer hört:

* einzelne Wörter
* Chunks
* Sätze
* Dialoge
* Geschichten
* Gespräche
* authentische Inhalte

Ziel:

Hörverständnis und automatische Sprachverarbeitung.

---

## MODALITY-02 – Speaking

Der Nutzer spricht mit dem System.

Das ist langfristig die wichtigste aktive Fähigkeit.

Beispiele:

* Aussprache
* kurze Antworten
* Satzproduktion
* Rollenspiele
* freie Konversation
* Geschichten erzählen
* Diskussionen
* Simulation realer Situationen

---

## MODALITY-03 – Reading

Der Nutzer liest:

* Dialoge
* Kurzgeschichten
* Nachrichten
* Transkripte
* Lerntexte
* später authentische Inhalte

Unbekannte Wörter müssen direkt untersuchbar sein.

---

## MODALITY-04 – Writing

Schreiben ist ein vollwertiger Bestandteil des Systems.

Der Nutzer kann:

* Sätze schreiben
* Fragen beantworten
* Geschichten schreiben
* Dialoge ergänzen
* Nachrichten verfassen
* kurze Texte erstellen
* seine Meinung formulieren

Writing dient insbesondere:

* aktivem Wortschatz
* Grammatik
* Satzbau
* Fehlererkennung
* Vorbereitung auf freies Sprechen

WICHTIG:

Fast jede Speaking-Aufgabe soll einen optionalen:

**„Ich kann gerade nicht sprechen“-Modus**

besitzen.

Dann wird aus einer gesprochenen Antwort eine Texteingabe.

Das System merkt sich aber:

> Diese Kompetenz wurde schriftlich gezeigt, noch nicht mündlich bestätigt.

Sie darf deshalb später erneut als Speaking-Aufgabe erscheinen.

---

# 5. Kompetenzmodell

Der Nutzer besitzt NICHT nur ein einzelnes Level.

Er besitzt mehrere Kompetenzwerte.

Beispiel:

Spanish Overall: B1

Listening: B1+
Speaking: B1
Reading: B2-
Writing: B1
Pronunciation: A2+
Grammar: B1
Vocabulary Passive: B2-
Vocabulary Active: B1-
Conversation Fluency: A2+
Storytelling: A2+
Interaction: B1

Diese Werte müssen getrennt gespeichert werden.

---

# 6. CEFR-Level

Die Progression orientiert sich grundsätzlich an:

* Pre-A1
* A1
* A2
* B1
* B2
* C1
* optional C2

Aber:

Die UI sollte stärker konkrete Fähigkeiten anzeigen als abstrakte Level.

Beispiel:

## Restaurant

[x] Essen bestellen
[x] Nach Empfehlungen fragen
[x] Rechnung verlangen
[x] falsche Bestellung erklären
[ ] sich über schlechten Service beschweren
[ ] komplexe Allergieanforderungen erklären

---

# 7. Lernwelten

Erstelle zunächst folgende Progression:

## WORLD-01 – Sobrevivir

Pre-A1 → A1

Ziele:

* Aussprachegrundlagen
* Begrüßungen
* sich vorstellen
* Zahlen
* Uhrzeit
* Essen
* Familie
* einfache Fragen
* häufigste Verben
* Orientierung

---

## WORLD-02 – Vivir

A1 → A2

Ziele:

* Einkaufen
* Reisen
* Restaurant
* Wohnung
* Alltag
* Termine
* Freizeit
* einfache Vergangenheit
* Zukunft
* Bedürfnisse erklären

---

## WORLD-03 – Conversar

A2 → B1

Ziele:

* längere Gespräche
* Vergangenheit erzählen
* Erlebnisse schildern
* Meinungen äußern
* Gründe erklären
* spontane Nachfragen
* Podcasts für Lerner verstehen

---

## WORLD-04 – Expresarte

B1 → B2

Ziele:

* Diskussionen
* komplexere Geschichten
* Argumentation
* Humor
* Serien / YouTube
* natürliche Gesprächsführung
* idiomatischere Sprache

---

## WORLD-05 – Dominar

B2 → C1

Ziele:

* Nuancen
* Register
* berufliche Sprache
* komplexe Diskussionen
* abstrakte Themen
* Kollokationen
* Redewendungen
* stilistische Präzision

---

## WORLD-06 – Naturalidad

C1 → C2

Optional.

Ziele:

* regionale Varianten
* Ironie
* Humor
* sehr schnelles Spanisch
* Stilwechsel
* kulturelle Nuancen
* hohe Ausdruckspräzision

---

# 8. Home Screen

Der wichtigste Screen soll extrem einfach sein.

Große zentrale Aktion:

# Heute lernen

Darunter:

**Empfohlene Session: 37 Minuten**

Beispiel:

5 min Wiederholen
8 min Hörverständnis
12 min neues Material
10 min Gespräch
2 min Aussprache

Daneben Optionen:

10 Min
20 Min
30 Min
45 Min
60 Min

Das System passt die Session automatisch an die verfügbare Zeit an.

---

# 9. DAILY-ENGINE

Implementiere eine Daily-Learning-Engine.

Sie entscheidet jeden Tag automatisch:

* was wiederholt werden muss
* welcher neue Content sinnvoll ist
* welche Fehler trainiert werden
* welche Kompetenzen zu wenig trainiert wurden
* welches Speaking-Szenario passt
* welche Wörter aktiv trainiert werden
* was nur passiv wiederholt werden muss

Die Engine bekommt mindestens folgende Inputs:

* aktuelles Kompetenzprofil
* Lernhistorie
* letzte Fehler
* SRS-Fälligkeiten
* letzter Content
* Speaking-Historie
* Interessen
* verfügbare Lernzeit
* bevorzugte Lernmodalität
* aktuelles CEFR-Level

---

# 10. Spaced Repetition

## FEAT-SRS-001

Implementiere ein modernes Spaced-Repetition-System.

Bevorzugt:

FSRS oder vergleichbare Architektur.

Jedes lernbare Element erhält mindestens:

* ID
* content
* contentType
* skillTags
* CEFR
* frequency
* difficulty
* stability
* retrievability
* lastReviewed
* nextReview
* reviewCount
* lapseCount
* modalityHistory

---

# 11. Keine klassischen Vokabelkarten als Standard

Wörter sollen möglichst im Kontext gelernt werden.

NICHT primär:

cuenta = Rechnung

SONDERN:

¿Me trae la cuenta, por favor?

Speichere deshalb:

## Lexical Item

* lemma
* translation
* meaning
* frequency
* CEFR
* example sentences
* common chunks
* collocations
* register
* region
* pronunciation
* audio
* passiveKnown
* activeKnown

---

# 12. Chunk-System

Ein Chunk ist wichtiger als ein isoliertes Wort.

Beispiele:

tener ganas de
estar de acuerdo
darse cuenta de
por si acaso
a lo mejor
me gustaría

Implementiere:

ENTITY-CHUNK

Felder:

* id
* text
* meaning
* CEFR
* frequency
* grammarPattern
* exampleSentences
* region
* register
* userMastery

---

# 13. Übungstypen

Erstelle eine modulare Exercise Engine.

Alle Aufgaben müssen ein einheitliches Exercise Interface verwenden.

## EX-001 Recognition

Spanisch → Bedeutung erkennen.

Priorität niedrig.

---

## EX-002 Active Recall

Deutsch / Kontext → Spanisch produzieren.

Priorität hoch.

---

## EX-003 Listening Recall

Audio hören → Bedeutung oder Antwort produzieren.

---

## EX-004 Dictation

Audio → Spanisch schreiben.

---

## EX-005 Sentence Construction

Satz selbst erstellen.

---

## EX-006 Transformation

Beispiel:

Yo trabajo aquí.

Vergangenheit:

Trabajé aquí.

---

## EX-007 Context Completion

Dialog sinnvoll ergänzen.

---

## EX-008 Free Writing

Kurze freie Antwort.

---

## EX-009 Speaking Response

Gesprochene Antwort.

---

## EX-010 Roleplay

Freies Szenario.

---

## EX-011 Storytelling

Geschichte erzählen.

---

## EX-012 Shadowing

Audio hören → nachsprechen.

---

## EX-013 Pronunciation Minimal Pair

Gezieltes Lauttraining.

---

# 14. Speaking System

Speaking ist ein Kernsystem.

## SPEAK-001 Conversation Mode

Der Nutzer führt ein Gespräch mit einer AI Persona.

WICHTIG:

Die AI darf nicht wie ein Lehrer sprechen.

Sie spielt zunächst glaubwürdig ihre Rolle.

Beispiel:

Kellner
Hotelrezeptionist
Freund
Kollege
Arzt
Vermieter
Taxifahrer
Recruiter

---

# 15. Rollenspiel-System

Jedes Szenario enthält:

Scenario ID

z. B.

SCN-RESTAURANT-003

Metadaten:

* CEFR
* Location
* Context
* Role
* UserGoal
* RequiredSkills
* TargetVocabulary
* TargetGrammar
* OptionalChallenges
* SuccessCriteria

Beispiel:

UserGoal:

„Bestelle Frühstück und korrigiere anschließend eine falsche Bestellung.“

---

# 16. Conversation Difficulty

Die KI passt ihr Spanisch an den Nutzer an.

A1:

* langsam
* kurze Sätze
* einfache Wörter
* Wiederholungen

B1:

* normales Gespräch
* moderates Tempo
* Nachfragen

C1:

* natürliche Geschwindigkeit
* Redewendungen
* Unterbrechungen
* indirekte Sprache
* komplexere Reaktionen

---

# 17. Repair Loop

Eine der wichtigsten Funktionen.

Nach einer Speaking-Session:

NICHT:

17 Fehler gleichzeitig anzeigen.

SONDERN:

# Heute verbessern wir 3 Dinge

Beispiel:

1. fui statt voy
2. pedir una cerveza
3. Betonung von restaurante

Danach:

## Repair Exercise

Der Nutzer muss diese Strukturen erneut verwenden.

Anschließend:

## Replay

Das Szenario wird teilweise erneut gespielt.

Ziel:

Verbesserte zweite Performance.

---

# 18. Error Memory

Implementiere ein permanentes Fehlergedächtnis.

ENTITY-ERROR

Felder:

* id
* userId
* originalInput
* correctedInput
* errorType
* grammarConcept
* vocabularyItem
* pronunciationFeature
* CEFR
* timestamp
* occurrences
* resolvedScore
* nextReview

Fehlerarten:

GRAMMAR
VOCABULARY
WORD_ORDER
PRONUNCIATION
REGISTER
COLLOCATION
COMPREHENSION
FLUENCY

---

# 19. Fehlergewichtung

Nicht jeder Fehler ist gleich wichtig.

Bewertung anhand von:

* Verständlichkeit
* Häufigkeit
* kommunikative Relevanz
* Wiederholung
* Level
* aktuelles Lernziel

Priorisiere Fehler, die:

häufig auftreten

UND

Kommunikation beeinträchtigen.

---

# 20. Pronunciation System

Eigener Bereich:

## Pronunciation Lab

Persönliches Ausspracheprofil.

Tracke z. B.:

* r
* rr
* j
* ll/y
* b/v
* d
* Stress
* syllable timing
* sentence rhythm
* intonation

Nicht versuchen, zwanghaft einen perfekten Akzent herzustellen.

Primäres Ziel:

**Verständlichkeit + Natürlichkeit.**

---

# 21. Shadowing

Workflow:

LISTEN
↓
READ OPTIONAL
↓
SHADOW
↓
RECORD
↓
COMPARE
↓
FEEDBACK
↓
REPEAT
↓
USE IN FREE SPEECH

---

# 22. Input-System

Content-Arten:

* Mini Dialog
* Story
* Podcast
* Video
* Short Article
* Conversation
* News
* Culture
* User Interest Content

Jeder Content bekommt:

* CEFR
* estimatedComprehension
* vocabularyCoverage
* grammarFeatures
* duration
* topic
* region
* transcript

---

# 23. Interessensprofil

Beim Onboarding fragen:

Was interessiert dich?

Beispiele:

* Reisen
* Technologie
* Business
* Sport
* Gaming
* Geschichte
* Filme
* Musik
* Wissenschaft
* Essen
* Kultur

Der Input soll später zunehmend auf Interessen basieren.

---

# 24. Spanische Varianten

Onboarding:

Welches Spanisch möchtest du primär lernen?

Optionen:

* Spanien
* Mexiko
* Kolumbien
* Argentinien
* neutrales Lateinamerika

Speichere:

primaryDialect

Andere Dialekte später rezeptiv zeigen.

Beispiel:

Spanien:

vosotros tenéis

Argentinien:

vos tenés

---

# 25. Writing Mode

Implementiere einen vollständigen Schreibtrainer.

## WRITE-001 Quick Response

1–3 Sätze.

---

## WRITE-002 Daily Journal

Nutzer schreibt täglich optional:

„Was hast du heute gemacht?“

---

## WRITE-003 Scenario Writing

Beispiel:

Schreibe deinem Airbnb-Gastgeber, dass das WLAN nicht funktioniert.

---

## WRITE-004 Story

Bild oder Situation → Geschichte schreiben.

---

## WRITE-005 Opinion

Meinung zu einem Thema erklären.

---

# 26. Writing Feedback

Feedback in drei Stufen:

## Stufe 1

Nur Fehler, die Kommunikation oder aktuelles Lernziel betreffen.

## Stufe 2

Natürlichere Formulierungen.

## Stufe 3

Native-like Alternatives.

Beispiel:

USER:

Quiero hacer una decisión.

FEEDBACK:

Verständlich, aber natürlicher:

Quiero tomar una decisión.

Speichere:

tomar una decisión

als Chunk.

---

# 27. Speaking ↔ Writing Transfer

Sehr wichtig.

Wenn Nutzer eine Struktur schriftlich beherrscht:

writingMastery = high

aber:

speakingMastery = unknown

Dann soll das System später eine Speaking-Aufgabe erzeugen.

Umgekehrt ebenfalls.

Ein einzelner Mastery Score reicht daher nicht.

Nutze pro Skill:

* recognitionMastery
* listeningMastery
* writingMastery
* speakingMastery

---

# 28. Progress Dashboard

Keine primär gamifizierte XP-Anzeige.

Zeige:

## Dein Spanisch

B1.2

Listening B1+
Speaking B1
Reading B2-
Writing B1
Pronunciation A2+

Darunter:

## Das kannst du inzwischen

✓ Restaurantgespräch
✓ Hotel Check-in
✓ Pläne erklären
✓ vergangenes Wochenende beschreiben
✓ nach dem Weg fragen

## Nächste Fähigkeiten

○ komplexere Vergangenheit
○ Meinung verteidigen
○ längere Geschichte erzählen

---

# 29. Skill Graph

Erstelle ein Skill-Graph-System.

Beispiel:

PAST TENSE

├── pretérito perfecto
├── indefinido
├── imperfecto
├── contrast indefinido/imperfecto
└── storytelling

Skills haben:

* prerequisites
* relatedSkills
* requiredVocabulary
* requiredGrammar
* CEFR
* masteryThreshold

---

# 30. Monthly Assessment

Alle ca. vier Wochen:

## Skill Check

Bestehend aus:

* Listening
* Speaking
* Reading
* Writing

Speaking beispielsweise:

10–15 Minuten Gespräch.

Bewerte:

* Verständlichkeit
* grammatische Kontrolle
* Vocabulary Range
* Fluency
* Interaction
* Comprehension
* Pronunciation

---

# 31. Fortschrittsvergleich

Zeige nicht nur Score.

Beispiel:

Vor 30 Tagen:

durchschnittliche Antwort: 6 Wörter

Heute:

durchschnittliche Antwort: 14 Wörter

oder:

Past-Tense Target Accuracy

71 % → 87 %

---

# 32. Datenquellen

Architektur so gestalten, dass später Content aus mehreren Quellen importiert werden kann.

Mögliche Datenquellen:

* Instituto Cervantes / Plan Curricular als Curriculum-Referenz
* CEFR Descriptors
* Tatoeba
* Common Voice
* wordfreq
* OPUS
* lizenzierbare Wörterbücher/Korpora
* eigenes AI-generiertes Material

WICHTIG:

Lizenzbedingungen müssen berücksichtigt werden.

Erstelle deshalb:

DATA_SOURCE

mit:

* sourceName
* sourceURL
* license
* attributionRequired
* redistributionAllowed
* notes

Keine externen Inhalte einfach kopieren.

---

# 33. AI Content Generation

Das System darf neue Übungen generieren.

Aber jedes generierte Learning Item muss strukturiert gespeichert werden.

Beispiel:

GENERATED_ITEM

* level
* targetSkill
* targetVocabulary
* targetGrammar
* prompt
* expectedAnswers
* variants
* difficulty
* generatedBy
* reviewed

---

# 34. Tutor Persona

Der Tutor soll freundlich und motivierend sein, aber nicht nervig.

Vermeiden:

„Amazing!!! 🔥🔥🔥“

nach jeder Antwort.

Feedback lieber:

„Gut verständlich. Eine kleine Sache: Hier brauchst du fui statt voy.“

---

# 35. Hilfe-System

Während Gesprächen kann Nutzer drücken:

**Ich weiß nicht weiter**

Dann Optionen:

* kleinen Hinweis
* erstes Wort
* passende Phrase
* deutsche Bedeutung
* Beispielantwort

Diese Hilfen beeinflussen den Mastery Score.

---

# 36. UI-Prinzipien

Design:

* hochwertig
* modern
* ruhig
* minimalistisch
* erwachsen
* warm
* motivierend

Keine überladene Kinderoptik.

Keine zehn konkurrierenden CTA-Buttons.

---

# 37. Hauptnavigation

Maximal:

## Heute

Tagesplan.

## Lernen

Input und strukturierter Kurs.

## Sprechen

Gespräche und Szenarien.

## Wiederholen

SRS.

## Fortschritt

Skill Graph und Statistiken.

Optional später:

Library.

---

# 38. Mobile First

Das Produkt soll responsive sein.

Priorität:

1. Smartphone
2. Desktop
3. Tablet

Langfristig PWA bzw. native App möglich.

---

# 39. Offline-/Silent-Modus

Ein wichtiger Produktbestandteil.

Button:

## Silent Mode

Dadurch werden automatisch:

Speaking Tasks

→ Writing Tasks

Shadowing

→ Listening / Reading

Free Conversation

→ Chat Conversation

Die Session soll ohne Qualitätsverlust weitgehend fortsetzbar sein.

---

# 40. Technische Architektur

Baue zunächst eine moderne Web-App.

Bevorzugter Stack, sofern keine starken Gründe dagegen sprechen:

Frontend:

* Next.js
* React
* TypeScript
* Tailwind
* moderne UI-Komponenten

Backend:

* Next.js Server/API oder vergleichbare saubere Architektur

Database:

* PostgreSQL

ORM:

* Prisma oder Drizzle

Auth:

* modulare Auth-Lösung

AI:

Provider-Abstraction bauen.

Nicht OpenAI direkt überall hardcoden.

Interface:

LLMProvider

SpeechToTextProvider

TextToSpeechProvider

PronunciationProvider

Dadurch können Anbieter später gewechselt werden.

---

# 41. Repository-Struktur

Bitte früh eine saubere Struktur anlegen.

Beispiel:

/app
/components
/features
/features/learning
/features/speaking
/features/writing
/features/review
/features/progress
/features/pronunciation
/lib
/lib/ai
/lib/srs
/lib/cefr
/lib/content
/lib/analytics
/db
/docs
/tests

---

# 42. Dokumentation

Lege folgende Dateien an:

/docs/PRODUCT.md

Gesamtvision.

/docs/ARCHITECTURE.md

Softwarearchitektur.

/docs/LEARNING_SYSTEM.md

Lernlogik.

/docs/DATA_MODEL.md

Entities und Beziehungen.

/docs/BACKLOG.md

Kompletter Backlog.

/docs/DECISIONS.md

Architekturentscheidungen.

/docs/CHANGELOG.md

Änderungen.

/docs/TESTING.md

Teststrategie.

---

# 43. Backlog-System

SEHR WICHTIG.

Jede relevante Funktion erhält eine ID.

Format:

EPIC-XXX
FEATURE-XXX
TASK-XXX
BUG-XXX

Beispiel:

EPIC-001 Core Learning Engine

FEATURE-001 Daily Session Generator

TASK-001 Create session data model

TASK-002 Implement session generator

TASK-003 Add duration configuration

TASK-004 Write tests

---

# 44. Backlog-Felder

Jedes Backlog Item enthält:

ID:

Titel:

Typ:

Status:

Priority:

Dependencies:

Beschreibung:

Acceptance Criteria:

Tests:

Notes:

---

# 45. Statuswerte

Nutze:

BACKLOG

READY

IN_PROGRESS

BLOCKED

REVIEW

DONE

---

# 46. Prioritäten

P0 = zwingend für MVP

P1 = wichtig

P2 = später

P3 = Nice-to-have

---

# 47. Definition of Done

Ein Feature ist NICHT DONE, nur weil der Code existiert.

DONE bedeutet:

* Implementierung abgeschlossen
* UI vorhanden
* Datenmodell vorhanden
* Error States berücksichtigt
* Mobile geprüft
* Tests geschrieben
* Acceptance Criteria erfüllt
* Dokumentation aktualisiert
* Backlog aktualisiert

---

# 48. Feature Tracking

Implementiere eine Feature Registry:

FEATURE_REGISTRY.md

Beispiel:

FEATURE-001 Daily Session Engine → DONE

FEATURE-002 SRS → IN_PROGRESS

FEATURE-003 Voice Conversation → BACKLOG

So muss jederzeit klar sein:

Was existiert?

Was funktioniert?

Was fehlt?

---

# 49. MVP

Das MVP darf NICHT versuchen, sofort C2 vollständig abzubilden.

## MVP-01

Folgendes muss funktionieren:

### P0

* Nutzer-Onboarding
* Spanischvariante wählen
* Interessen wählen
* Lernzeit wählen
* Einstufung
* Home Dashboard
* Tagesplan
* SRS-Grundsystem
* Vocabulary + Chunks
* Reading Exercise
* Listening Exercise
* Writing Exercise
* Speaking Exercise
* Silent Mode
* Fehlergedächtnis
* einfache Skill Scores
* Fortschrittsdashboard
* A1 Curriculum
* erste Szenarien
* Responsive UI

---

# 50. MVP Speaking Scenarios

Mindestens:

SCN-001 Sich vorstellen

SCN-002 Café bestellen

SCN-003 Restaurant

SCN-004 Hotel Check-in

SCN-005 Nach dem Weg fragen

SCN-006 Einkaufen

SCN-007 Über Familie sprechen

SCN-008 Wochenende beschreiben

SCN-009 Reise planen

SCN-010 Problem erklären

---

# 51. Seed Content

Für MVP ausreichend hochwertigen Seed Content erstellen.

Keine tausenden schlechten AI-Aufgaben.

Qualität > Menge.

Ziel:

ca. 100–200 strukturierte Learning Items.

Alles über Seed Scripts einspielen.

---

# 52. Onboarding

Onboarding Flow:

STEP-01

Warum lernst du Spanisch?

STEP-02

Welche Variante?

STEP-03

Aktuelles Niveau?

STEP-04

Kurze Einstufung optional.

STEP-05

Interessen.

STEP-06

Wie viel Zeit täglich?

10
20
30
45
60 Minuten

STEP-07

Wie oft kannst du sprechen?

* fast immer
* manchmal
* selten

Das beeinflusst Session Planning.

---

# 53. Speaking Availability

Speichere:

speakingAvailability

und:

currentSessionMode

Der Nutzer kann jederzeit wechseln:

Voice Mode

oder

Silent Mode

---

# 54. Gamification

Gamification nur unterstützend.

Erlaubt:

* Lernserie
* Wochenziel
* Skill Unlocks
* Meilensteine

Nicht:

künstliche Belohnungsmechaniken, die Lernen verdrängen.

---

# 55. Analytics

Tracke sinnvolle Lernmetriken.

Nicht nur:

timeSpent.

Sondern:

* activeRecallAccuracy
* wordsProduced
* speakingMinutes
* writingWords
* listeningComprehension
* skillMasteryChanges
* errorRecurrence
* SRSRetention
* speakingStreak
* contentDifficulty

---

# 56. Datenschutz

Voice und User Content können sensibel sein.

Deshalb:

* Datenminimierung
* klare Trennung
* Audio nicht dauerhaft speichern, sofern nicht nötig
* Löschfunktion
* Exportfunktion
* Account löschen
* personenbezogene Inhalte nicht unnötig loggen

---

# 57. Accessibility

Mindestens:

* Tastaturnavigation
* ausreichender Kontrast
* Screenreader Labels
* Untertitel
* Transkripte
* Audio optional
* große Touch Targets

---

# 58. Testing

Tests auf mehreren Ebenen.

## Unit

* SRS
* Skill scoring
* Session generator
* Mastery updates

## Integration

* Exercise completion
* Error creation
* Review scheduling
* Progress updates

## E2E

* Onboarding
* Daily Session
* Silent Mode
* Speaking Session
* Review Session

---

# 59. Arbeitsweise

Arbeite NICHT chaotisch Feature für Feature.

Gehe folgendermaßen vor.

## PHASE 0 – Analyse

Repository untersuchen.

Technischen Stand dokumentieren.

---

## PHASE 1 – Planung

Erstellen:

PRODUCT.md

ARCHITECTURE.md

DATA_MODEL.md

BACKLOG.md

FEATURE_REGISTRY.md

Danach Backlog priorisieren.

---

## PHASE 2 – Foundation

Implementieren:

Projektstruktur

Database

Auth

Design System

Navigation

Core Entities

---

## PHASE 3 – Learning Core

Implementieren:

Skills

Learning Items

Exercises

Session Engine

SRS

---

## PHASE 4 – Modalities

Reading

Listening

Writing

Speaking

Silent Mode

---

## PHASE 5 – Adaptivity

Error Memory

Skill Scores

Personalization

Repair Loop

---

## PHASE 6 – Progress

Dashboard

Assessments

History

---

## PHASE 7 – Polish

UX

Responsive

Accessibility

Tests

Performance

---

# 60. Arbeitsprotokoll

Nach jedem größeren Entwicklungsschritt:

1. BACKLOG aktualisieren.
2. FEATURE_REGISTRY aktualisieren.
3. CHANGELOG aktualisieren.
4. Tests ausführen.
5. Fehler dokumentieren.
6. nächsten Backlog-Eintrag wählen.

---

# 61. Keine Fake-Funktionalität

WICHTIGE REGEL:

Keine Buttons bauen, die nichts machen.

Kein Fake Dashboard.

Keine statischen Fortschrittszahlen.

Kein UI-Mockup als angeblich fertiges Feature.

Wenn etwas noch nicht funktioniert:

als disabled oder „Coming later“ kennzeichnen.

---

# 62. Keine Überentwicklung

Nicht sofort:

Social Network

Multiplayer

Marketplace

Teacher Platform

20 Sprachen

bauen.

Zuerst:

**Spanisch lernen extrem gut machen.**

---

# 63. Entwicklungsreihenfolge

Die erste reale User Journey muss möglichst früh vollständig funktionieren:

Neuer Nutzer
↓
Onboarding
↓
Level
↓
Today Screen
↓
5 Minuten Lernen
↓
Übung beantworten
↓
Feedback
↓
Fortschritt speichern
↓
morgen korrekt wiederholen

Erst danach zusätzliche Features.

---

# 64. Erste vertikale Slice

Als allererste funktionierende Version implementieren:

1. User startet App.
2. Wählt A1.
3. Wählt Spanien oder Lateinamerika.
4. Daily Session wird erzeugt.
5. Nutzer lernt fünf Chunks.
6. Nutzer hört einen Dialog.
7. Nutzer schreibt zwei Antworten.
8. Nutzer führt ein Mini-Gespräch oder nutzt Silent Mode.
9. Fehler werden gespeichert.
10. SRS-Reviews werden angelegt.
11. Fortschritt aktualisiert sich.
12. Dashboard zeigt reale Daten.

Diese Journey muss vollständig funktionieren.

---

# 65. UX-Anforderung

Die App soll sich nicht wie ein Admin-Dashboard anfühlen.

Auf Learning Screens:

maximaler Fokus auf Inhalt.

Beispiel:

Großer spanischer Satz.

Audio Button.

Antwort.

Weiter.

Keine unnötigen Panels.

---

# 66. Design Direction

Designrichtung:

Mediterranean Modern.

Eigenschaften:

* warme Off-White-Flächen
* dunkle hochwertige Typografie
* dezente warme Akzentfarben
* große Radien
* hochwertige Cards
* subtile Animationen
* viel Weißraum

Keine billige Duolingo-Kopie.

Keine übermäßige Neon-Gamification.

---

# 67. Architekturprinzip

Business Logic nicht in React Components verstecken.

Separate Module:

SessionEngine

SRSService

MasteryEngine

ConversationEvaluator

ErrorAnalyzer

CurriculumService

ContentRecommendationEngine

---

# 68. Mastery Engine

Mastery darf nicht nur richtig/falsch verwenden.

Berücksichtige:

* Hilfe benutzt?
* Antwortzeit
* Modalität
* Wiederholungen
* Schwierigkeit
* Sicherheit
* freie Produktion vs Recognition

Beispiel:

Multiple Choice richtig:

kleiner Mastery Gain.

Frei gesprochen korrekt:

großer Mastery Gain.

---

# 69. Skill Evidence

Speichere einzelne Evidence Events.

ENTITY-SKILL-EVIDENCE

* userId
* skillId
* modality
* difficulty
* performance
* hintsUsed
* timestamp
* source

Mastery wird daraus berechnet.

---

# 70. KI darf Nutzer nicht überfordern

Wenn Nutzer A1 ist:

Keine fünf Absätze Grammatikfeedback.

Feedback:

kurz.

Dann Anwendung.

Prinzip:

EXPLANATION

↓

EXAMPLE

↓

USER PRODUCES

---

# 71. Übersetzungen

Nicht alles übersetzen.

Je höher das Niveau:

desto weniger deutsche Unterstützung.

A1:

viel Unterstützung.

A2:

reduziert.

B1:

nur bei Bedarf.

B2+:

Spanisch-first.

---

# 72. Zielzustand

Langfristig soll sich das System verhalten wie ein persönlicher Sprachcoach, der weiß:

* welche Wörter ich kenne
* welche ich aktiv verwenden kann
* welche Grammatik ich verstehe
* welche Grammatik ich spontan verwenden kann
* welche Fehler ich ständig mache
* welche Ausspracheprobleme ich habe
* welche Themen mich interessieren
* wie viel Spanisch ich verstehe
* wann ich etwas wiederholen muss
* was ich als Nächstes lernen sollte

Das System erstellt daraus automatisch meinen persönlichen Lernweg.

---

# 73. Startauftrag

Beginne jetzt NICHT damit, sofort wahllos Komponenten zu programmieren.

Arbeite zuerst in dieser Reihenfolge:

### STEP 1

Repository und vorhandenen Stand analysieren.

### STEP 2

Erstelle bzw. aktualisiere:

PRODUCT.md
ARCHITECTURE.md
DATA_MODEL.md
BACKLOG.md
FEATURE_REGISTRY.md
LEARNING_SYSTEM.md

### STEP 3

Erstelle den vollständigen initialen Backlog mit:

Epics
Features
Tasks
Prioritäten
Abhängigkeiten
Acceptance Criteria

### STEP 4

Definiere die MVP-Grenze.

### STEP 5

Erstelle technische Architektur und Datenmodell.

### STEP 6

Beginne mit der ersten vertikalen User Journey.

### STEP 7

Arbeite anschließend Backlog Item für Backlog Item ab.

Nach jedem abgeschlossenen Feature:

* Tests laufen lassen
* Backlog aktualisieren
* Feature Registry aktualisieren
* Changelog aktualisieren

---

# 74. Entscheidungsregel

Wenn eine Produktentscheidung unklar ist:

Bevorzuge immer die Variante, die den Nutzer schneller zu:

**Verstehen → Erinnern → Produzieren → Sprechen**

führt.

Nicht die Variante, die nur mehr Features erzeugt.

---

# 75. Wichtigstes Produktprinzip

Bei jeder Funktion stelle folgende Frage:

> Hilft diese Funktion dem Nutzer dabei, Spanisch in einer realen Situation selbstständig zu verstehen oder zu produzieren?

Wenn nein:

kritisch prüfen, ob wir sie überhaupt brauchen.

---

# 76. Abschlussziel

Das Ergebnis soll langfristig eine Lernplattform sein, bei der ein Nutzer sagen kann:

„Ich habe nicht einfach einen Spanischkurs abgeschlossen. Ich kann Spanisch tatsächlich benutzen.“

Baue die Architektur so, dass wir später von A1 bis C1/C2 skalieren können, ohne das gesamte System neu entwickeln zu müssen.

Beginne jetzt mit Planung, Architektur, Datenmodell und Backlog. Implementiere danach die erste vollständige vertikale MVP-Journey.
