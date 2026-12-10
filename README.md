# HablaFlow

> 🚧 **Noch in Entwicklung.** Du kannst die App schon ausprobieren, sie ist aber noch nicht fertig. Inhalte und Funktionen können sich noch ändern.

Eine Spanisch-App für Deutschsprachige, in der man von Anfang an selbst hört, schreibt und spricht.

**[Direkt im Browser ausprobieren](https://timtech-98.github.io/hablaflow/)**

![Startseite von HablaFlow mit der nächsten Einheit](docs/bilder/startseite.webp)

## Die Idee

Ein spanisches Wort wiederzuerkennen ist leicht. Im Café selbst einen ganzen Satz herauszubekommen, ist etwas völlig anderes. Genau das übt HablaFlow: Jede Einheit ist eine Szene aus dem Alltag, und am Ende führt man das Gespräch selbst.

Punkte, Streaks und Ranglisten gibt es bewusst nicht.

## So läuft eine Einheit

1. **Verstehen:** einen Dialog hören und Fragen dazu beantworten
2. **Wörter und Muster:** entdecken, wie die Sätze gebaut sind
3. **Bilden:** eigene Sätze schreiben, mit direkter Rückmeldung
4. **Sprechen:** nachsprechen, im Rollenspiel antworten und frei erzählen

Was noch nicht sitzt, kommt nach einem Tag wieder, danach in immer größeren Abständen.

Bisher gibt es **25 Einheiten und 8 Wiederholungen** auf den Niveaus A1 und A2, vom Vorstellen über Apotheke und Wohnungssuche bis zum Erzählen von früher. Gelernt wird europäisches Spanisch. Lateinamerikanische Varianten gelten auch als richtig und werden erklärt.

![Lernweg mit Kapiteln](docs/bilder/lernweg.webp)

## Selbst starten

Du brauchst [Node.js](https://nodejs.org) 20.9 oder neuer.

```sh
npm ci
npm run dev
```

Danach läuft die App unter <http://localhost:3000>. Zum Sprechen eignet sich Chrome oder Edge am besten, weil nicht jeder Browser Spracheingabe unterstützt.

| Befehl | Was er macht |
| --- | --- |
| `npm test` | führt die automatischen Tests aus |
| `npm run build` | baut die fertige Version |
| `npm run lint` | prüft den Code-Stil |

## Technik

Next.js 16, React 19, TypeScript und Tailwind CSS 4, getestet mit Vitest. Es gibt weder Konto noch Server: Der Lernfortschritt bleibt im eigenen Browser.

Ob eine Antwort stimmt, entscheidet keine KI, sondern ein Vergleich mit hinterlegten Lösungen. So kann die App nichts erfinden.

```
src/
  app/         Seiten: Heute, Einheiten, Wiederholen
  components/  Oberfläche und die Schritte einer Einheit
  data/        alle Lerninhalte
  lib/         Auswertung, Wiederholungsplan, Sprache
docs/          Konzept, Entscheidungen und Recherche zum Lernen
specs/         Beschreibung der einzelnen Funktionen
```

## Wie es entstanden ist

Erst kam die [Recherche](docs/research/RES-001-lernforschung-und-konzept-check.md), wie man Sprachen gut lernt, dann das Konzept und erst danach der Code. Gebaut ist die App mit Coding-Agenten. Regeln, Aufgaben und [Entscheidungen](docs/decisions) liegen mit im Repo.
