7-Eleven Solitaire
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
- 7-Eleven-Farben und Emblem auf den Kartenrückseiten, ohne Thailand-Aufdruck.
- Kartenfronten mit vollständigen Sammelmarkenmotiven; aufgedruckte Zusatzlabels wurden aus der Spielkarten-Gestaltung entfernt. Sichtbar bleiben Kartenwert und Symbol.

GITHUB PAGES
1. Alle Dateien aus diesem Ordner in das Stammverzeichnis des GitHub-Repositories hochladen.
2. Unter Settings > Pages den Branch (meist main) und / (root) auswählen.
3. Die veröffentlichte Pages-Adresse öffnen.
4. Auf dem iPhone in Safari öffnen und „Zum Home-Bildschirm“ wählen.

UPDATES
- Die sichtbare Spielversion bleibt 1.0.0.
- Der interne Service-Worker-Cache wurde auf build5 gesetzt, damit bereits installierte Browser die neue Gestaltung abrufen.
- Für spätere Updates Versionsnummer in index.html und CACHE_NAME in sw.js entsprechend anpassen.
- Geänderte Dateien erneut in dasselbe GitHub-Repository hochladen.

HINWEIS ZU DEN MOTIVEN
Die Couponbögen sind in öffentlich zugänglichen Fotos der 2026er thailändischen 7-Eleven-Sammelaktion dokumentiert. Die beiden Bildbögen werden als Bild-Sprites online geladen und vom Service Worker nach dem ersten erfolgreichen Online-Aufruf zwischengespeichert. Für den ersten Aufruf der Kartenmotive ist daher eine Internetverbindung erforderlich. Die Spielumsetzung ist nicht mit 7-Eleven verbunden und keine offizielle 7-Eleven-Anwendung.

BEDIENUNG
- Karten mit dem Finger oder der Maus direkt auf eine passende Reihe bzw. einen Zielstapel ziehen.
- Alternativ Karte antippen und anschließend das Ziel auswählen.
- Eine Update-Meldung erscheint oben im Spiel; Antippen installiert die bereitgestellte Version.

BEDIENUNG
- Karten mit dem Finger direkt auf eine passende Reihe oder einen Zielstapel ziehen.
- Alternativ Karte antippen und anschließend das Ziel auswählen.
- Eine Update-Meldung erscheint oben im Spiel; Antippen installiert die bereitgestellte Version.

LAYOUT-ANPASSUNG
- Der Titel steht bewusst in zwei Zeilen: 7-Eleven / Solitaire.
- Die Kartenfronten verwenden das klassische Spielkarten-Seitenverhältnis von 2,5:3,5.
- Die sichtbaren Kartenabschnitte im Tableau passen sich proportional an die Kartengröße an.


KARTEN- UND LOGO-FEINSCHLIFF
- Die Karten werden innerhalb ihrer 7 Spalten auf 88 % Breite zentriert und bleiben im klassischen 5:7-Seitenverhältnis.
- Die Monchhichi-Figuren werden mittig und vollständig eingepasst; lokale Kartenbilder sind auch offline verfügbar.
- Das App-Emblem nutzt die offizielle 7-Eleven-Farb- und Formensprache in einem quadratischen Schildmotiv.
- Der Weihnachtsgruß ist dezent animiert; kleine rote Herzen schweben auf. Bewegungen werden bei reduzierter Animationseinstellung deaktiviert.
- Interne Cache-Kennung build6; sichtbare App-Version weiterhin 1.0.0.
