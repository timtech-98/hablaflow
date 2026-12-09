---
name: HablaFlow
description: Spanisch lernen durch aktive Produktion – jede Lerneinheit ist eine Szene mit eigenem Plakat.
colors:
  ink: "#141414"
  paper: "#ffffff"
  ground: "#edece8"
  fucsia: "#d1006f"
  amarillo: "#ffc700"
  cobalto: "#1f3fbf"
  naranja: "#ff5a1f"
  violeta: "#6e2bd9"
  verde: "#00804d"
  stone-200: "#dad9d4"
  stone-300: "#c2c1bb"
  stone-500: "#63625d"
  stone-600: "#4f4e4a"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 12vw, 8.5rem)"
    fontWeight: 900
    lineHeight: 0.93
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  display-numeral:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "7rem"
    fontWeight: 900
    lineHeight: 0.93
    fontVariation: "'wdth' 62"
  display-watermark:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "11rem"
    fontWeight: 900
    lineHeight: 0.93
    fontVariation: "'wdth' 62"
  display-sm:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 900
    lineHeight: 0.93
    fontVariation: "'wdth' 62"
  wordmark:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 900
    fontVariation: "'wdth' 62"
  display-card:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 900
    lineHeight: 1
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 85"
  label-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 85"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 85"
rounded:
  none: "0px"
spacing:
  sm: "16px"
  md: "24px"
  lg: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "12px 28px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 28px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "40px"
  nav-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "56px"
---

# Design System: HablaFlow

## Overview

**Creative North Star: "Cartel de la Movida"**

HablaFlow sieht aus wie eine Wand mit spanischen Film- und Konzertplakaten der 80er. Jede Lerneinheit ist eine Szene mit eigenem, vollflächig gedrucktem Plakat. Fortschritt heißt hier nicht Punkte oder Serie, sondern ein Weg durch acht Kapitel: Stationen werden gedruckt, sobald die Szene dran ist, und gestempelt, sobald sie geschafft ist; die Linie dahinter ist durchgezogen, die vor dir gestrichelt (PATH-001).

Die Plakatwelt endet dort, wo gelernt wird. Lerninhalte – Dialoge, Satzmuster, Eingaben, Rückmeldungen – stehen auf weißen Papierbögen mit Tintenkante, ruhig und gut lesbar. Laut ist nur das Plakat drumherum. Steuerelemente sind schwarze Tintenblöcke, nie farbig.

Das System ist desktop-first (Laptop am Schreibtisch, längere Sessions) und bricht auf 320 px sauber in eine Spalte. Es gibt bewusst kein Spielsystem (XP, Streaks, Level).

**Key Characteristics:**
- Vollflächige Plakatfarbe pro Szene, Weiß nur für Lerninhalte
- Schmale, schwarze Archivo-Versalien als Plakatschrift; Spanisch steht groß, Deutsch darunter
- Eckige Formen, harte Klebeschatten, Tintenkanten
- Der Stempel „HECHO“ als einziges Erfolgssymbol
- Schwarze Steuerelemente, die sich beim Hover auf einen gelben Schatten heben

## Colors

Sechs Plakatfarben in voller Stärke, getragen von Tinte, Papier und einem kühlen Wandgrau.

### Primary
- **Druckerschwarz / Ink** (#141414): Text, alle Buttons, Navigationsleiste, Tintenkanten, Fortschrittsleisten.

### Secondary (Szenenfarben, je eine pro Einheit in dieser Reihenfolge)
- **Fucsia Movida** (#d1006f): Szene 1. Text darauf: Weiß (5,3:1).
- **Amarillo Sol** (#ffc700): Szene 2; außerdem Hover-Schatten der Primärbuttons, Akzent im Wortbild, Wiederholungs-Band. Text darauf: Ink (11,8:1).
- **Azul Cobalto** (#1f3fbf): Szene 3, Hörübungs-Band. Text: Weiß (8,3:1).
- **Naranja Butano** (#ff5a1f): Szene 4. Text: Ink (5,9:1).
- **Violeta Neón** (#6e2bd9): Szene 5. Text: Weiß (7,0:1).
- **Verde Botella** (#00804d): Szene 6, Schreibübungs-Band, positive Rückmeldung. Text: Weiß (5,0:1).

### Neutral
- **Papier** (#ffffff): Bögen für Lerninhalte, Text auf dunklen Plakaten.
- **Wandgrau / Ground** (#edece8): Seitenhintergrund, eingerückte „Du“-Zeilen im Dialog.
- **Stone 500/600** (#63625d / #4f4e4a): Sekundärtext (≥ 5:1 auf Papier und Wand).
- **Stone 200/300** (#dad9d4 / #c2c1bb): leere Fortschrittssegmente, deaktivierte Buttons.

### Named Rules
**The Paired Ink Rule.** Jede Plakatfarbe hat genau eine Textfarbe (siehe oben), mit mindestens 4,5:1. Gedämpfter Text auf Fucsia und Verde bleibt voll Weiß; Transparenzen nur dort, wo die Prüfung ≥ 4,5:1 ergibt.

**The Poster Owns The Color Rule.** Plakatfarbe füllt ganze Flächen (Plakat, Band, Szenenkopf). Sie wird nie als kleiner Akzent über eine graue Seite gestreut und nie für Buttons verwendet.

## Typography

**Display Font:** Archivo bei Breite 62, Gewicht 900, Versalien (Fallback Arial Narrow)
**Body Font:** Archivo bei Breite 100 (Fallback system-ui)
**Label Font:** Archivo bei Breite 85, Gewicht 700, Versalien, Sperrung 0.08em

**Character:** Eine Familie, zwei Stimmen: das schmale Plakat-Schwarz für Titel und Zahlen, die normale Breite für alles, was gelesen und gelernt wird. Self-hosted über `next/font`.

### Hierarchy
- **Display** (900, clamp bis 8.5rem, Zeilenhöhe 0.93, Wortabstand 0.1em): spanische Szenentitel und Seitentitel. Feste Stufen: 11rem (Wasserzeichen-Nummer), 7rem (Tageszahl), 2.6rem (Panel- und Schritt-Titel), 1.65rem (Wortbild, Stationsnummer ab lg), 1.45rem (Stationstitel und -nummer). Kleine mehrzeilige Plakattitel bekommen Zeilenhöhe 1, damit „¿“ und Akzente frei stehen.
- **Headline** (700, 1.25–1.5rem): deutscher Untertitel einer Szene, Überschriften in Panels.
- **Title / Prompt** (700, 1.5–1.875rem, leading-snug): Aufgabentexte in Übungen.
- **Body** (400, 1rem, 1.625): Beschreibungen, Dialoge (spanische Zeilen 1.125rem).
- **Label** (700, 0.7 / 0.75 / 0.875rem, Versalien): Etiketten, Navigation und Fortschritt, Buttons.

### Named Rules
**The Spanish Leads Rule.** Auf Plakaten steht der spanische Titel in Display-Größe; der deutsche Titel folgt darunter in Headline-Größe.

**The No Eyebrow Rule.** Keine Etikettzeile über einer Überschrift. Metadaten wie „Szene 03 von 6 · A1“ stehen als Druckvermerk am unteren Rand oder in der Schrittzeile.

## Layout

Container `max-w-6xl` mit 16/24 px Rand. Die Startseite nutzt ein 12-Spalten-Raster ab `lg`: Plakat 8, Heute-Panel 4, darunter das aktuelle Kapitel (Titel 4, Weg 8). Der Lernweg `/units` ist eine Spalte (`max-w-4xl`): links eine Spur, in der die Stationen in einer Welle schwingen (Spur 7.75 / 8.75 / 13 / 21 rem), rechts eine ruhige Titelspalte. In Lerneinheiten liegt ein Papierbogen (`max-w-2xl`) mit −40 px Versatz über dem farbigen Szenenkopf. Übungsseiten haben ein Farbband oben und einen zentrierten Bogen (`max-w-2xl`). Abstände: 16 / 24 / 40 / 64 px. Über Überschriften steht mehr Luft als darunter.

## Elevation & Depth

Tiefe entsteht wie bei geklebtem Papier: harte, unverwischte Versatzschatten. Weiche Schatten gibt es nicht.

### Shadow Vocabulary
- **Paste-up** (`box-shadow: 6px 6px 0 0 rgb(20 20 20 / 0.9)`): Plakate auf der Wand und in der Übersicht.
- **Sheet** (`box-shadow: 4px 4px 0 0 #141414` + 2px Tintenkante): Papierbögen, Heute-Panel, Übungskarten.
- **Lift** (`box-shadow: 4px 4px 0 0 #ffc700`, `translate(-3px,-3px)`): Hover der Primärbuttons.

### Named Rules
**The No Blur Rule.** Schatten haben keine Unschärfe. Ein Element liegt entweder flach oder ist sichtbar aufgeklebt.

## Shapes

Alle Ecken sind eckig (0 px). Rund sind nur der Stempel und echte Kreise, z. B. der Aufnahmepunkt. Gestrichelte 2px-Kanten bedeuten „noch nicht gedruckt / gesperrt“.

## Components

### Buttons
- **Shape:** eckig, 2px Tintenkante, Mindesthöhe 48px.
- **Primary (`btn-primary`):** schwarzer Block, weißer Label-Text in Versalien. Hover hebt ihn auf einen gelben Klebeschatten; Active setzt ihn zurück. Disabled: Stone 200 mit Stone 600.
- **Secondary (`btn-secondary`):** Papier mit Tintenkante; beim Hover invertiert.
- **Outline (Einheiten-Werkzeuge):** 44px, Papier, Tintenkante, normale Schreibung; Aufnahme aktiv = Fucsia-Fläche.
- **Pro Fläche nur eine Primäraktion.** Sind Wiederholungen fällig, ist „Heute lernen“ primär, sonst „Einheit starten“.

### Szenen-Plakat (Signature)
Vollflächige Szenenfarbe, harter Klebeschatten, eine riesige Szenennummer als Wasserzeichen (10 % Deckkraft), spanischer Titel in Display, deutscher Untertitel, Ziel, Aktion, Druckvermerk unten rechts.

### Lernweg (Signature, PATH-001)
Kapitel = Szenen bis einschließlich Repaso; Kopf mit 3px-Tintenlinie, spanischem Titel (Display), deutschem Untertitel, Druckvermerk „Kapitel n · A1 · x von y geschafft“ und Segmentleiste in den Szenenfarben. Stationen sind kleine Plakatkacheln mit Szenennummer, leicht verdreht: geschafft = Szenenfarbe, kleiner Klebeschatten, Stempel (46 px); als Nächstes = Szenenfarbe, 1,2× groß, voller Klebeschatten, Etikett „Als Nächstes“; später = Papier mit gestricheltem Rand und Farbstreifen. Repasos stehen als Raute (45°) mit Etikett „Repaso“. Die Linie zwischen Stationen ist SVG, nach einer geschafften Station 4px Tinte durchgezogen, sonst 2,5px Stone 500 gestrichelt; ihre Höhe wird gemessen, Zeilen wachsen mit dem Text. Auf `/units` klappt die nächste Station mit Ziel und „Starten“ auf; die Seite scrollt beim Öffnen dorthin. Nichts ist gesperrt. Heute zeigt nur das aktuelle Kapitel.

### Stempel „HECHO“ (Signature)
SVG mit Doppelring, Tintenband und ausgesparter Plakatfarbe; Tintenstruktur über `feTurbulence` und `feDisplacementMap`, um −12° gedreht. Die große Version (148 px, mit Bogenschrift HABLAFLOW/ESCENA) landet beim Abschluss einer Einheit mit Expo-Ease-out. Die kleine Version (76 px) und die Stations-Version (46 px) zeigen nur das Band.

### Szenenkopf & Schrittleiste
Farbband in der Szenenfarbe mit Schließen-Quadrat (44px), spanischem Titel, deutschem h1, Schrittzeile und sechs Segmenten (erledigt und aktuell voll, kommend 25 %).

### Session-Kopf (Übungen)
44px-Schließen-Quadrat mit Tintenkante, „n von m“ als Label, darunter segmentierte Tintenleiste.

### Navigation
Schwarze Leiste mit Wortbild „Habla**Flow**“ (Flow in Amarillo). Label-Links mit 70 % Weiß; aktiv voll weiß mit 3px gelbem Unterstrich und `aria-current`. Unter `sm` ein 3×2-Raster unter dem Wortbild, nicht sticky; ab `sm` eine Zeile, sticky.

### Dialog
Partnerzeilen stehen frei, mit schwarzem Sprecher-Etikett. „Du“-Zeilen stehen rechts eingerückt auf Wandgrau. Keine Seitenstreifen.

## Do's and Don'ts

### Do:
- **Do** jeder neuen Einheit die nächste Szenenfarbe aus `sceneColors(index)` geben (zyklisch), mit der gepaarten Textfarbe.
- **Do** Lerninhalte immer auf Papier (`sheet`) setzen, nie direkt auf Plakatfarbe.
- **Do** Erfolg mit dem Stempel zeigen und Fortschritt als Lernweg oder Segmentleiste, ehrlich aus echten Daten.
- **Do** `prefers-reduced-motion` respektieren; Bewegung gibt es nur beim Aufkleben (paste) und Stempeln (stamp).

### Don't:
- **Don't** Spielmechaniken einführen (XP, Streaks, Level, Ranglisten); das ist eine eigene Produktentscheidung.
- **Don't** runde Karten, weiche Schatten oder Verläufe verwenden.
- **Don't** Plakatfarben für Buttons oder als verstreute Akzente einsetzen.
- **Don't** Etikett- oder Eyebrow-Zeilen über Überschriften setzen.
- **Don't** Emoji oder Unicode-Zeichen als Icons verwenden; Icons sind SVG mit 2px Strich.
