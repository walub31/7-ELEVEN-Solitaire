7-Eleven Solitaire – Thailand Edition
Version 1.0.0 | © 2026

SPIELEN
- index.html in einem aktuellen Browser öffnen.
- Das Spiel ist ausschließlich für das Hochformat ausgelegt. Im Querformat erscheint ein Hinweis.
- Auf dem iPhone in Safari öffnen und über „Teilen“ > „Zum Home-Bildschirm“ installieren.

SPIELINHALT
- Klassisches Klondike-Solitaire mit 52 Karten.
- Ziehmodus mit 1 oder 3 Karten.
- Rückgängig, Tipp-Funktion, Regeln/FAQ und automatisches Speichern.
- Kein Ton, ausschließlich Deutsch.
- 7-Eleven-/Thailand-Farben und Emblem auf den Kartenrückseiten.
- Kartenfronten mit Motiven aus den 1-Baht- und 3-Baht-Monchhichi-Sammelbögen der Thailand-Aktion 2026, ergänzt durch die ursprünglichen fünf Motivbilder als Fallback.

GITHUB PAGES
1. Alle Dateien aus diesem Ordner in das Stammverzeichnis des GitHub-Repositories hochladen.
2. Unter Settings > Pages den Branch (meist main) und / (root) auswählen.
3. Die veröffentlichte Pages-Adresse öffnen.
4. Auf dem iPhone in Safari öffnen und „Zum Home-Bildschirm“ wählen.

UPDATES
- Die sichtbare Spielversion bleibt 1.0.0.
- Der interne Service-Worker-Cache wurde auf build3 gesetzt, damit bereits installierte Browser die neue Gestaltung abrufen.
- Für spätere Updates Versionsnummer in index.html und CACHE_NAME in sw.js entsprechend anpassen.
- Geänderte Dateien erneut in dasselbe GitHub-Repository hochladen.

HINWEIS ZU DEN MOTIVEN
Die Couponbögen sind in öffentlich zugänglichen Fotos der 2026er 7-Eleven-Monchhichi-Aktion dokumentiert. Die beiden Bildbögen werden als Bild-Sprites online geladen und vom Service Worker nach dem ersten erfolgreichen Online-Aufruf zwischengespeichert. Für den ersten Aufruf der Kartenmotive ist daher eine Internetverbindung erforderlich. Die Spielumsetzung ist nicht mit 7-Eleven verbunden und keine offizielle 7-Eleven-Anwendung.
