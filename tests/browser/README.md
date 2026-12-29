# Effizienz-Check vom 29.12.2026

Gemessen am Stand `0b8563c` mit Chrome 159 in einer Umgebung ohne Grafikkarte. Zeichnen ist auf echten Geräten daher meist schneller, die Werte taugen vor allem zum Vergleichen. Safari, Firefox und echte Handys sind nicht gemessen.

| Bereich | Ergebnis |
| --- | --- |
| Download beim ersten Öffnen | 127 KB (gzip), davon Spiel 47, Landschaft 41, Schrift 20, Fragen 19 |
| Menü sichtbar | 0,19 s am Desktop; 0,32 s mit Handygröße, 4x gebremster CPU und 1,6 Mbit/s |
| Alles geladen (gebremst) | 0,94 s |
| Rechenzeit im Menü | 3 bis 4 % eines Kerns |
| Rechenzeit auf dem Brett ohne Eingabe | 5 bis 18 %, je nach Windstoß |
| Rechenzeit beim Ziehen der Karte | 63 bis 73 %, mittlerer Bildabstand 33 ms statt 17 ms |
| Speicher | nach 6 Partien am Stück gleich: 3,3 bis 3,4 MB |
| Online direkt, 4 Spieler | Partie beendet, Neuladen von Gast und Gastgeber klappt, größte Nachricht 3,4 KB |
| Online über den Ersatzweg, 3 Spieler | Partie beendet, Neuladen klappt |
| Regeltests | 900 simulierte Partien ohne Fehler, keine JavaScript-Fehler im Browser |
| Toter Code | keine ungenutzten Variablen oder CSS-Klassen, aber 17 ungenutzte Icons |

## Vorschläge

1. Pflanzen beim Ziehen der Karte nicht mitbewegen (`src/board.js`, `pointermove`). Ohne Pflanzen sank die Rechenzeit beim Ziehen im Vergleich von 627 auf 325 ms pro Sekunde.
2. Alte Lobbys löschen (`src/network.js`): Aufgeräumt wird nach `qp-raum-` und `qp-lobby-`, gespeichert wird aber unter `qp-room-` und `qp-seat-`. Einträge von vor 30 Tagen blieben im Test liegen. Pro Lobby sind das nur wenige KB.
3. 17 Icons ohne Kategorie in `src/game.js` entfernen, falls die alten Fragen nicht zurückkommen.
4. `npm audit` meldet 4 Lücken in den Build-Werkzeugen. Das ausgelieferte Spiel enthält diese Pakete nicht.

## Wiederholen

    npm install --no-save playwright peer ws aedes
    CHROME=/usr/bin/google-chrome node tests/browser/performance.cjs
    CHROME=/usr/bin/google-chrome node tests/browser/online.cjs
