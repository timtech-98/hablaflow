# RES-002 — Qualitätscheck der Lerneinheiten (u01–u18)

Stand: 2026-12-08 · Anlass: Frage des Menschen, ob Länge, Menge, Wiederholung, Reihenfolge, Vokabeln und Konjugation für einen echten Lerneffekt reichen. Grundlage: Vermessung aller 18 Einheiten (Skript gegen `src/data/units`), Ablauf in `src/components/UnitSession.tsx`, Forschungsbefunde aus [RES-001](RES-001-lernforschung-und-konzept-check.md) (B1–B11, S1–S5, P1–P8).

## 1. Was eine Einheit heute ist (Messung)

| Je Einheit | Wert (Spanne u01–u18) |
|---|---|
| Dialog | 9–11 Zeilen, 52–79 Wörter (≈ 30–45 s Audio) |
| Verstehen | 2 Fragen à 3 Optionen |
| Muster | 3, je 1 Notiz (2–4 Sätze) |
| Bilden | 9–10 Übungen, je 1 Satz (Ø 3,6–6,2 Wörter) |
| Rollenspiel | 4–5 Züge |
| Flüssig sprechen | Nachsprechen der 4–5 Rollenspiel-Sätze |
| In die Wiederholung | 6–7 Sätze |
| Dauer | ≈ 15 min |

Gesamt: 18 Einheiten, 241 Produktionsaufgaben, 121 davon gehen in die Wiederholung. 715 verschiedene Wortformen; **499 (70 %) kommen nur in einer einzigen Einheit vor**. Von 241 Musterantworten stehen **3** in der wir-Form; sie/ihr/Sie-Plural fast nie.

## 2. Bewertung

### 2.1 Länge: passt, Dichte nicht
15 min pro Sitzung ist eine gute Größe für tägliches Lernen (RES-001 S1: 20–30 min/Tag tragen weit). Das Problem ist nicht die Länge, sondern **wie oft man etwas abruft**: Jeder Übungssatz wird genau einmal gebildet (plus ein zweiter Versuch). Abrufübung wirkt über **mehrere, verteilte** Abrufe (B1). Mehr neue Inhalte pro Einheit würden das verschärfen.

### 2.2 Fehler werden nicht wiederverwendet (AGENTS.md §8)
Nach einem Fehlversuch zeigt die App die Lösung und geht weiter. Der Satz kommt in der Einheit nicht wieder, und in die Wiederholung kommt er nur, wenn er zufällig zu den 6–7 festen `reviewItemIds` gehört. Gerade die Sätze, die man nicht konnte, verschwinden also meistens. Das ist der größte Hebel mit dem kleinsten Aufwand.

### 2.3 Wortschatz wird nicht recycelt
70 % der Wortformen erscheinen in genau einer Einheit. Für Behalten braucht ein Wort wiederholte Begegnungen über Zeit (B1, B3). Da nur 6–7 Sätze pro Einheit in die Wiederholung gehen, sieht man die meisten Wörter (*la cinta*, *el jarabe*, *la lavadora* …) nach der Einheit nie wieder.

### 2.4 Balance der vier Stränge (B2, P1)
| Strang | Heute | Urteil |
|---|---|---|
| Input (verstehen) | ein kurzer Dialog, 2 Fragen | zu wenig – ca. 1 min Hören pro Einheit |
| Output (mitteilen) | 9 gelenkte Sätze + Rollenspiel | gut gelenkt, aber kein freies Sprechen |
| Sprachfokus | 3 knappe Notizen + Übungen | gut (B5) |
| Flüssigkeit | 4–5 Sätze nachsprechen | zu wenig, kein wiederholtes freies Erzählen (B7) |

Es fehlen: **neuer Input aus bekanntem Material** (P3: kleine Geschichten mit ≥ 95 % bekannten Wörtern, die alte Muster wieder auftauchen lassen) und **freie Produktion** („Erzähl in 3–4 Sätzen …“, 4/3/2-Prinzip).

### 2.5 Reihenfolge
Grundsätzlich sinnvoll und nah an spanischen Lehrwerken (Perfekt vor Indefinido ist für ein Spanien-Modell richtig). Auffällig:
- **Familie (u07) kommt spät.** In Lehrwerken ist das Einheit 2–3 (tener, Possessiva, Zahlen, Alter) und sie stützt viele spätere Einheiten. Vorschlag: direkt nach u01.
- **Uhrzeit** wird in u05 benutzt („¿A qué hora es el desayuno?“), aber erst in u08 erklärt. Klein, aber u08 vor u05 oder ein Uhrzeit-Hinweis in u05 wäre sauberer.
- **Fehlende A2-Kernthemen:** *imperfecto* (beschreiben in der Vergangenheit, „cuando era niño“), der Kontrast **indefinido/imperfecto** (für Deutschsprachige ein Hauptstolperstein, S4), **ser/estar** als ausdrücklicher Kontrast, **por/para**, Imperativ (Anweisungen, Rezepte, Wege) und *me gustaría* / Konditional als Höflichkeit über Chunks hinaus.
- Noch keine **Wiederholungs-Einheit**: Nach 3–4 Einheiten ein „Repaso“ in neuer Szene, das die Muster mischt (Interleaving), würde Übertragung prüfen und trainieren.

### 2.6 Vokabeln und Konjugation: ja – aber als kleiner, gezielter Strang
Die Forschung spricht nicht gegen bewusstes Vokabel- und Formenlernen: explizite Instruktion wirkt (B5), bewusstes Wortlernen ist effizient und gehört zum Sprachfokus-Strang – **höchstens etwa ein Viertel der Zeit** (B2). Isolierte Konjugationstabellen übertragen sich schlecht aufs Sprechen; Formen-Abruf **im Satz** schon.
- **Vokabeln:** pro Einheit 10–15 Schlüsselwörter und Chunks *aus dieser Einheit* (mit el/la, Audio, beide Richtungen), die in dieselbe Wiederholung gehen. Keine fremden Wortlisten.
- **Konjugation:** pro Einheit ein kurzes Formen-Training (5–8 Aufgaben) für die Verben der Einheit **in allen Personen**, im Satz: „(nosotros) ___ al cine (ir)“ → *vamos*. Das schließt die Lücke bei wir-/sie-/ihr-Formen (3 von 241 Musterantworten).

## 3. Empfehlungen (nach Nutzen pro Aufwand)

| # | Vorschlag | Strang / Befund | Aufwand |
|---|---|---|---|
| E1 | **Fehlerschleife in der Einheit:** falsch beantwortete Übungen kommen am Ende von „Bilden“ und „Anwenden“ noch einmal. Alles, was in der Einheit falsch war, wird zusätzlich für morgen eingeplant. | B1, B4, §8 | klein |
| E2 | **Wortschatz pro Einheit** (10–15 Wörter/Chunks aus der Einheit), als eigener kurzer Schritt und in der Wiederholung | B1, B2, B6 | mittel (Inhalt für 18 Einheiten) |
| E3 | **Formen-Training** pro Einheit (alle Personen, im Satz) | B5, S4 | mittel |
| E4 | **Repaso-Einheiten** nach je 3 Einheiten: neue Szene, gemischte Muster, ein Hörtext aus bekanntem Material, ein freier Sprechauftrag | B3, B7, P3 | mittel |
| E5 | **Reihenfolge:** Familie nach vorn (u01 → u07 → u02 …), Uhrzeit vor Hotel | Progression | klein |
| E6 | **Weitere A2-Einheiten:** imperfecto, indefinido/imperfecto, ser/estar, por/para, Imperativ | S3, S4 | groß |
| E7 | **Freies Sprechen** am Ende jeder Einheit („Erzähl …“ mit Beispielantwort zum Selbstvergleich), später mit KI-Partner (SPK-002) | B4, B7, B10 | klein ohne KI |

Jede Umsetzung ist ein eigener Slice mit Spec und Evidenz; E1, E5 und E7 berühren die UI und brauchen Impeccable (AGENTS.md §12).

## 4. Grenzen dieses Checks
- Vermessung über Wortformen, nicht Lemmata (*tengo* und *tiene* zählen getrennt) – die echte Zahl neuer Wörter ist kleiner, das Recycling-Problem bleibt.
- Kein Test mit echten Lernergebnissen; Bewertung aus Struktur und Forschungsstand.
- Inhalte ohne Muttersprachler-Review.
