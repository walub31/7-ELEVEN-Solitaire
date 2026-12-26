7-Eleven Solitaire
Version 2.9.2 | © 2026 7-Eleven Solitaire

SPIELEN
- index.html in einem aktuellen Browser öffnen.
- Ausschließlich Hochformat; im Querformat erscheint ein Hinweis.
- Auf dem iPhone in Safari öffnen und über „Teilen“ > „Zum Home-Bildschirm“ installieren.

SPIELINHALT
- Klassisches Klondike-Solitaire mit 52 Karten.
- Ziehmodus mit 1 oder 3 Karten.
- Karten werden ausschließlich durch Antippen der Karte/Kartenfolge und anschließend des Zielfelds bewegt; Drag-and-Drop ist deaktiviert.
- Ganze offene Kartenfolgen können gemeinsam per Antippen ausgewählt und verschoben werden; ihre Kartenabstände bleiben beim Umsetzen erhalten.
- Rückgängig, Tipp-Funktion in der Hauptsteuerung, Regeln & FAQ sowie Schwierigkeitsauswahl im Einstellungsmenü. Tipps markieren Startkarte und Zielfeld und kosten Punkte.
- Keine Musik und keine Soundeffekte; das Spiel ist bewusst stumm. Ausschließlich Deutsch.
- 52 individuelle Sammelmarken-Motive: Jede Karte erhält ein anderes Bild.
- 7-Eleven-Farben und Emblem auf dem Nachziehstapel; verdeckte Tableau-Karten haben einen schmalen orange-roten Mittelstreifen.
- Weihnachtsgruß für Sandra mit Lichterkette und Herz-Animation; antippbar ein-/ausblendbar.

KLONDIKE-REGELN
- Tableau: absteigend und abwechselnd rot/schwarz (z. B. rote 5 auf schwarze 6).
- Auf eine leere Tableau-Spalte darf nur ein König oder eine gültige Kartenfolge mit König am Anfang.
- Aufgedeckte Kartenfolgen müssen vollständig offen, absteigend und farblich abwechselnd sein.
- Zielstapel beginnen mit dem Ass und steigen in derselben Kartenfarbe bis zum König.
- Drei-Karten-Modus legt drei Karten in Reihenfolge auf den Ablagestapel; nur die oberste ist spielbar.
- Schwierigkeitsgrade: Leicht (1 Karte, unbegrenzte Durchgänge), Mittel (3 Karten, bis zu 3 Durchgänge), Schwer (3 Karten, 1 Durchgang).

SPEICHERN
- Beim Verlassen der App wird ein laufendes Spiel automatisch pausiert und gespeichert. Beim Zurückkehren oder erneuten Öffnen erscheint „Spiel pausiert“; die Spielzeit läuft erst nach Antippen von „Fortfahren“ weiter.
- Spielstand, Zugverlauf und Spielzeit werden in localStorage gespeichert. Die Spielzeit läuft nur, solange die App sichtbar aktiv ist; Pausen im Hintergrund werden nicht mitgezählt.
- Beim erneuten Öffnen wird der letzte Spielstand wiederhergestellt.
- Speichern erfolgt nach Spielzügen, regelmäßig während des Spiels sowie beim Wechsel in den Hintergrund und beim Verlassen.
- Vorhandene Spielstände aus Version 1.0.0 bleiben kompatibel.

GITHUB PAGES
1. Alle Dateien aus diesem Ordner in das Stammverzeichnis des GitHub-Repositories hochladen.
2. Unter Settings > Pages den Branch (meist main) und / (root) auswählen.
3. Die veröffentlichte Pages-Adresse öffnen.
4. Auf dem iPhone in Safari öffnen und „Zum Home-Bildschirm“ wählen.

PUNKTEWERTUNG
- Tableau-Zug: +5 Punkte; dabei aufgedeckte verdeckte Karte: zusätzlich +5 Punkte.
- Zug auf den Zielstapel: +10 Punkte; Rückzug einer Zielstapelkarte ins Tableau: −10 Punkte.
- Tipp- und Rückgängig-Abzüge je nach Schwierigkeit: Leicht −5/−2, Mittel −10/−5, Schwer −15/−10.
- Beim Rückgängig werden Zugpunkte zurückgesetzt; bereits verwendete Tipps bleiben als Abzug bestehen und der Rückgängig-Abzug kommt hinzu.
- Bei ausbleibenden legalen Zügen und aufgebrauchten Nachzieh-Durchgängen erscheint ein Neustart-/Rückgängig-Fenster.

UPDATES
- Sichtbare Version: 2.9.2 (wird im Einstellungsmenü angezeigt).
- Interne Cache-Kennung: 7eleven-solitaire-v2.9.2-build1.
- Die App prüft beim Start und beim Zurückkehren in den Vordergrund auf neue Versionen.
- Solange die App geöffnet und sichtbar ist, wird alle 30 Sekunden nach Updates gesucht.
- Die Service-Worker-Datei wird mit updateViaCache: none aktualisiert.
- Ein gefundenes Update erscheint als Hinweis oben im Spiel. Antippen installiert die neue Version und lädt die App neu.
- Beim Installieren wird die neue index.html mit einem Versionsparameter frisch abgerufen.
- Der Service Worker lädt alle 52 Kartenbilder vorab und hält sie offline verfügbar.
- Die bisherige Home-Bildschirm-Verknüpfung bleibt bestehen; sie muss nicht für jedes Update neu erstellt werden.

KARTENMOTIVE / HINWEIS
- Die 52 Bilddateien card-01.jpg bis card-52.jpg sind eigens gestaltete Sammelmarken-Illustrationen für diese Spielversion. Sie sind voneinander verschieden, aber keine offiziellen 7-Eleven- oder Monchhichi-Coupon-Reproduktionen.
- Dies ist eine eigenständige Solitaire-Umsetzung und keine offizielle 7-Eleven-Anwendung.

VERSIONSHISTORIE
2.9.2 — iPhone-Touch wird direkt per touchend und tatsächlicher Fingerposition ausgewertet; Doppel-Klick wird unterdrückt.
2.9.1 — iPhone-Touch wird direkt beim Loslassen verarbeitet; doppelter synthetischer Klick wird unterdrückt.
2.9.0 — Schwierigkeitsgrade, Punktewertung, Tap-only-Bedienung, saubere Kartenfolgen und Erkennung ohne mögliche Züge.
2.8.3 — Doppelte Darstellung während des Ziehens behoben. Die nächste Ablage- bzw. Zielstapelkarte wird im passenden Modus sichtbar; verschobene Tableau-Kartenfolgen werden als zusammenhängende Drag-Vorschau dargestellt.
2.8.2 — Pausenfenster nach App-Rückkehr oder erneutem Öffnen; Spielzeit läuft erst nach „Fortfahren“ weiter.
2.8.1 — Logo-Anzeige auf iOS korrigiert: Spielkopf, Kartenrückseiten und Weihnachtsgruß laden das PNG direkt; Spielmechanik und Layout unverändert.
2.8.0 — 7-Eleven-Markenlogo im Spielkopf, auf Kartenrückseiten und im Weihnachtsbereich vereinheitlicht. Neue passende PWA- und Home-Bildschirm-Symbole; keine Änderungen an Spielmechanik oder Kartenmotiven.
2.7.0 — Fehlerkorrekturen für das Wiederherstellen gewonnener Spiele, robuste Bestzeit-Speicherung, abgesicherte Prüfung gespeicherter Spielstände und genauere Erfassung der aktiven Spielzeit. Versionsangaben vereinheitlicht und FAQ an das automatische Aufdecken angepasst; keine optischen Änderungen.
2.6.0 — Einstellungsbutton im 7-Eleven-Farbstil: dunkles Grün, goldene Außenkontur, oranger Innenakzent und mittig ausgerichtetes Zahnrad.
2.5.0 — Formulierung in Regeln & FAQ präzisiert: „Das Spiel hat keine Musik und keine Soundeffekte.“ Service-Worker-Cache und App-Version aktualisiert.
2.4.0 — Satzzeichen direkt nach der Versionsnummer in der positiven Update-Bestätigung entfernt; Meldung bleibt zweizeilig.
2.3.0 — Zweizeilige Darstellung der Bestätigung nach erfolgreicher Update-Prüfung.
2.1.0 — Versionsbezogene Bestätigung bei erfolgreicher Prüfung ohne verfügbares Update wiederhergestellt.
2.0.0 — Überarbeitung der Update-Rückmeldungen im Einstellungsfenster.
1.9.0 — Update-Rückmeldungen direkt im Einstellungsfenster; Zahnrad- und Einstellungsfeinschliff.
1.8.0 — Graues, schlichtes und exakt zentriertes Zahnrad.
1.7.0 — Direkte Installation bei manueller Update-Prüfung und automatische PWA-Update-Prüfung.
1.6.0 — Tipp-Funktion markiert Quelle und konkretes Ziel sichtbar und erklärt den empfohlenen Zug.
1.5.0 — Klondike-Regelprüfung, Tipp-Verbesserung und Drag-and-Drop-Härtung.
1.4.0 — Tipp-Funktion in der Hauptsteuerung; vereinfachtes Einstellungsmenü und schmaler Tableau-Streifen.
1.3.0 — Einstellungsmenü mit Versionsanzeige, manueller Update-Prüfung und Regeln/FAQ; überarbeitete Kartenrückseiten.
1.2.0 — Automatische PWA-Update-Erkennung beim Start, Vordergrundwechsel, Online-Rückkehr und alle 30 Sekunden.
1.1.0 — 52 individuelle Kartenmotive und Copyright-Fußzeile.
1.0.0 — Grundspiel: Klondike, Spielaufbau, Regeln/FAQ und Speicherung.
