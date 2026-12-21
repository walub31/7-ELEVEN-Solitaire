7-Eleven Solitaire
Version 1.4.0 | © 2026 7-Eleven Solitaire

SPIELEN
- index.html in einem aktuellen Browser öffnen.
- Ausschließlich Hochformat; im Querformat erscheint ein Hinweis.
- Auf dem iPhone in Safari öffnen und über „Teilen“ > „Zum Home-Bildschirm“ installieren.

SPIELINHALT
- Klassisches Klondike-Solitaire mit 52 Karten.
- Ziehmodus mit 1 oder 3 Karten.
- Rückgängig, Tipp-Funktion direkt in der Hauptsteuerung, Regeln/FAQ im Einstellungsmenü und automatisches Speichern.
- Kein Ton, ausschließlich Deutsch.
- 52 individuelle Sammelmarken-Motive: Jede Karte erhält ein anderes Bild.
- 7-Eleven-Farben und Emblem auf dem Nachziehstapel; die verdeckten Tableau-Karten haben orange/rote Streifen.
- Weihnachtsgruß für Sandra mit Lichterkette und Herz-Animation; antippbar ein-/ausblendbar.

SPEICHERN
- Spielstand, Zugverlauf und Spielzeit werden in localStorage gespeichert.
- Beim erneuten Öffnen wird der letzte Spielstand wiederhergestellt.
- Speichern erfolgt nach Spielzügen, regelmäßig während des Spiels sowie beim Wechsel in den Hintergrund und beim Verlassen.
- Die vorhandenen Spielstände aus Version 1.0.0 bleiben kompatibel.

GITHUB PAGES
1. Alle Dateien aus diesem Ordner in das Stammverzeichnis des GitHub-Repositories hochladen.
2. Unter Settings > Pages den Branch (meist main) und / (root) auswählen.
3. Die veröffentlichte Pages-Adresse öffnen.
4. Auf dem iPhone in Safari öffnen und „Zum Home-Bildschirm“ wählen.

UPDATES
- Sichtbare Version: 1.4.0 (wird im Einstellungsmenü angezeigt).
- Interne Cache-Kennung: 7eleven-solitaire-v1.4.0-build1.
- Die App prüft beim Start und beim Zurückkehren in den Vordergrund auf neue Versionen.
- Solange die App geöffnet und sichtbar ist, wird alle 30 Sekunden nach Updates gesucht.
- Der Update-Check umgeht den HTTP-Cache für die Service-Worker-Datei (updateViaCache: none).
- Ein gefundenes Update erscheint als Hinweis oben im Spiel. Antippen installiert die neue Version und lädt die App neu.
- Beim Installieren wird die neue index.html mit einem Versionsparameter frisch abgerufen; so wird kein veralteter HTTP-Cache in den neuen App-Cache übernommen.
- Der Service Worker lädt alle 52 Kartenbilder vorab und hält sie offline verfügbar.
- Die bisherige Home-Bildschirm-Verknüpfung bleibt bestehen; sie muss nicht für jedes Update neu erstellt werden.

KARTENMOTIVE / HINWEIS
- Die 52 Bilddateien card-01.jpg bis card-52.jpg sind eigens gestaltete Sammelmarken-Illustrationen für diese Spielversion. Sie sind voneinander verschieden, aber keine offiziellen 7-Eleven- oder Monchhichi-Coupon-Reproduktionen.
- Dies ist eine eigenständige Solitaire-Umsetzung und keine offizielle 7-Eleven-Anwendung.


VERSION 1.2.0 — UPDATE-ERKENNUNG
- Automatische Prüfung beim App-Start, bei pageshow/focus, nach Wiederherstellung der Verbindung und beim Zurückkehren aus dem Hintergrund.
- Wiederholte Prüfung alle 30 Sekunden, solange die App sichtbar ist.
- Update-Hinweis oben; ein Antippen aktiviert die wartende Service-Worker-Version und lädt die App neu.


VERSION 1.3.0 — EINSTELLUNGEN & KARTENRÜCKSEITEN
- Neues Zahnrad oben rechts öffnet das Einstellungsmenü.
- Im Menü: installierte Versionsnummer, manuelle Update-Prüfung und Regeln/FAQ.
- Verdeckte Tableau-Karten erhielten einen orange-roten Mittelstreifen. Der Nachziehstapel behält sein 7-Eleven-Emblem.
- Fußzeile: © 2026 7-ELEVEN SOLITAIRE · ALL RIGHTS RESERVED.


VERSION 1.4.0 — TIPP & EINSTELLUNGEN
- Die Tipp-Funktion befindet sich wieder direkt in der Hauptsteuerung.
- Einstellungen enthalten nur installierte Version, manuelle Update-Prüfung und Regeln & FAQ.
- Der erklärende Text zur automatischen Update-Suche wurde entfernt.
- Tableau-Kartenrückseiten zeigen einen einzelnen schmalen orange-roten Mittelstreifen.
- Interne PWA-Cache-Version auf 1.4.0 erhöht.
