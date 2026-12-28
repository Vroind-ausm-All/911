# 911.exe — Maximalismus-Memeseite

Eine Single-Page-Memeseite rund um die Zahl **911**: Porsche 911, Notruf, Aviation-Memes.
Kein Build, keine Dependencies — `index.html` im Browser öffnen.

Stil: Maximalismus. Neon-Gradients, Marquees, rotierende Karten, fliegendes Emoji-Konfetti,
Comic-Sans-Captions, ein Meme-Generator und eine Tier List.

## Features
- Blinkende Alarm-Leiste + 4 Laufschriften
- 4 Meme-Grids (Auto, Flugzeuge, Notruf, Tier List) mit Shuffle
- „Notruf absetzen"-Generator und ein Hue-Rotate-Chaos-Button
- Fakten-Kacheln und der 911-Übersetzer
- `prefers-reduced-motion` wird respektiert

## Hinweis
Satire/Fanprojekt, nicht mit Porsche AG, Fluglinien oder Notrufzentralen verbunden.
Bewusst **ohne** Bezug auf die Anschläge vom 11. September.
Echte Notfälle: 112 (EU) / 911 (US).

---

## `cybersecurity/` — Web-Handbuch zum Bedienen

Interaktives Handbuch für Webseiten, als Referenz für die eigene Arbeit und als Werkzeug
für Kundinnen und Kunden. Alle Beispiele laufen mit Lorem-ipsum-Texten.
Kein Build, keine Dependencies, keine fremden Server.

### Inhalt
- **Studio**: Stil, Schriften, Farben, Raster, Form und Effekte live kombinieren.
  Mit Kontrastprüfung nach WCAG, Desktop-, Tablet- und Handy-Ansicht, Rückgängig und Zufall.
- **Mitnehmen**: HTML, CSS, JavaScript, KI-Prompt und Tokens, oder alles als
  Starter-Paket (ZIP mit Schriften). Jeder Entwurf lässt sich als Link teilen.
- **Handbuch**: 10 Stile, 16 Schriften, 10 Raster, 14 Effekte, jeweils mit Einsatzhinweis.
- **Sicherheit**: 18 Fehler in KI-generiertem Code, filterbar nach geplanter Funktion,
  dazu Prüfliste und Prompt-Bausteine.
- **Briefing**: Angaben zum Projekt plus Entwurf ergeben ein fertiges Briefing
  mit den passenden Sicherheitspunkten.

### Auf der eigenen Webseite einsetzen
1. In `js/config.js` Name, Mail-Adresse und Webseite eintragen. Mit Mail-Adresse erscheint
   im Briefing der Knopf „Per E-Mail senden“.
2. Den Ordner `cybersecurity/` hochladen.
3. Nur das Studio einbetten:
   `<iframe src="/cybersecurity/index.html?nur=studio" title="Design-Studio" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

Zum Verschicken als einzelne Datei: `node cybersecurity/einzeldatei.mjs web-handbuch.html`

### Erweitern
| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Schriften, Raster, Effekte, Stile. Ein neuer Eintrag erscheint überall automatisch. |
| `js/bau.js` | Erzeugt CSS, HTML und Prompt, für Vorschau und Export gemeinsam |
| `js/sicherheit.js` | Fehlerklassen, Prüfliste, Prompt-Bausteine |
| `js/studio.js`, `css/handbuch.css` | Oberfläche |
| `fonts/` | Schriften unter SIL Open Font License, siehe `fonts/LIZENZEN.txt` |

Direkt von der Festplatte geöffnet funktioniert alles, nur das ZIP enthält dann keine
Schriften. Über einen Webserver oder als Einzeldatei sind sie dabei.
