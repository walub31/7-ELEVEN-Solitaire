7-Eleven Solitaire
Version 1.9.0 | © 2026 7-Eleven Solitaire

SPIELEN
- index.html in einem aktuellen Browser öffnen.
- Ausschließlich Hochformat; im Querformat erscheint ein Hinweis.
- Auf dem iPhone in Safari öffnen und über „Teilen“ > „Zum Home-Bildschirm“ installieren.

SPIELINHALT
- Klassisches Klondike-Solitaire mit 52 Karten.
- Ziehmodus mit 1 oder 3 Karten.
- Drag-and-Drop mit Finger oder Maus; alternativ Karte antippen und Zielfeld antippen.
- Ganze offene Kartenfolgen können gemeinsam verschoben werden.
- Rückgängig, Tipp-Funktion in der Hauptsteuerung, Regeln & FAQ im Einstellungsmenü. Die Tipp-Funktion markiert die konkrete Startkarte und das gültige Zielfeld.
- Kein Ton, ausschließlich Deutsch.
- 52 individuelle Sammelmarken-Motive: Jede Karte erhält ein anderes Bild.
- 7-Eleven-Farben und Emblem auf dem Nachziehstapel; verdeckte Tableau-Karten haben einen schmalen orange-roten Mittelstreifen.
- Weihnachtsgruß für Sandra mit Lichterkette und Herz-Animation; antippbar ein-/ausblendbar.

KLONDIKE-REGELN
- Tableau: absteigend und abwechselnd rot/schwarz (z. B. rote 5 auf schwarze 6).
- Auf eine leere Tableau-Spalte darf nur ein König oder eine gültige Kartenfolge mit König am Anfang.
- Aufgedeckte Kartenfolgen müssen vollständig offen, absteigend und farblich abwechselnd sein.
- Zielstapel beginnen mit dem Ass und steigen in derselben Kartenfarbe bis zum König.
- Drei-Karten-Modus legt drei Karten in Reihenfolge auf den Ablagestapel; nur die oberste ist spielbar.

SPEICHERN
- Spielstand, Zugverlauf und Spielzeit werden in localStorage gespeichert.
- Beim erneuten Öffnen wird der letzte Spielstand wiederhergestellt.
- Speichern erfolgt nach Spielzügen, regelmäßig während des Spiels sowie beim Wechsel in den Hintergrund und beim Verlassen.
- Vorhandene Spielstände aus Version 1.0.0 bleiben kompatibel.

GITHUB PAGES
1. Alle Dateien aus diesem Ordner in das Stammverzeichnis des GitHub-Repositories hochladen.
2. Unter Settings > Pages den Branch (meist main) und / (root) auswählen.
3. Die veröffentlichte Pages-Adresse öffnen.
4. Auf dem iPhone in Safari öffnen und „Zum Home-Bildschirm“ wählen.

UPDATES
- Sichtbare Version: 1.9.0 (wird im Einstellungsmenü angezeigt).
- Interne Cache-Kennung: 7eleven-solitaire-v1.9.0-build2.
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
1.0.0 — Grundspiel: Klondike, Spielaufbau, Regeln/FAQ, Speicherung und erstes 7-Eleven-Kartenmotiv.
1.1.0 — 52 individuelle Kartenmotive und Copyright-Fußzeile.
1.2.0 — automatische PWA-Update-Erkennung beim Start, Vordergrundwechsel, Online-Rückkehr und alle 30 Sekunden.
1.3.0 — Einstellungsmenü mit Versionsanzeige, manueller Update-Prüfung und Regeln/FAQ; überarbeitete Kartenrückseiten.
1.4.0 — Tipp-Funktion zurück in die Hauptsteuerung; vereinfachtes Einstellungsmenü und schmaler Tableau-Streifen.
1.5.0 — zentriertes SVG-Zahnrad; strengere Prüfung kompletter Kartenfolgen; erweiterte Tipp-Suche einschließlich Ablagestapel und Foundation; Pointer Capture für zuverlässigeres Ziehen.
1.6.0 — Tipp-Funktion markiert Quelle und konkretes Ziel sichtbar, nennt den empfohlenen Zug genau und priorisiert das Aufdecken verdeckter Karten.


VERSION 1.7.0
- Vereinfachtes, optisch zentriertes Zahnrad-Symbol.
- „Auf Updates prüfen“ im Einstellungsmenü aktiviert ein gefundenes Update direkt, wartet bei Bedarf auf den Abschluss des Downloads und startet das Spiel nach der Aktivierung des neuen Service Workers automatisch neu.
- Automatische Update-Prüfung beim Start, beim Zurückkehren in den Vordergrund, bei Online-Rückkehr und alle 30 Sekunden bleibt aktiv. Automatisch gefundene Updates werden als antippbarer Banner angezeigt.


VERSION 1.9.0
- Einstellungs-Zahnrad auf ein dezentes neutrales Grau umgestellt.
- Zahnrad und Quadrat-Button mit flexibler Zentrierung und unveränderter Geometrie ausgerichtet.
- Sonstige Spielmechanik und Gestaltung unverändert.


VERSION 1.9.0
- Manuelle Update-Prüfung zeigt den Status direkt im Einstellungsfenster an.
- Ergebnis „Alles aktuell“ oder „Neues Update gefunden“ ist gut lesbar und bleibt nicht hinter dem Einstellungsdialog verborgen.
- Bei gefundenem Update wird der wartende Service Worker direkt aktiviert; das Spiel startet nach dem Wechsel automatisch neu.
- Fehlermeldungen zu fehlender Internetverbindung oder fehlgeschlagener Prüfung werden ebenfalls im Einstellungsfenster angezeigt.
- Die allgemeine Toast-Meldung bleibt nur für normale Spielhinweise erhalten.
