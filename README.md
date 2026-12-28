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

## `cybersecurity/` — Web-Baukasten in zwei Fassungen

| | Werkstatt (`index.html`) | Kundenfassung (`kunden/`) |
| --- | --- | --- |
| Für wen | nur für dich | für Kundinnen und Kunden |
| Studio, Stile, Schriften, Raster, Effekte | ja | ja |
| Effekte anklicken und im Baukasten sammeln | ja | ja |
| Code, ZIP, KI-Prompt, Tokens | ja | nicht enthalten |
| Erklärungen, Tipps, Prüfliste, Gegenmittel | ja | nicht enthalten |
| Ergebnis | fertiger Code | Anfrage mit Richtpreis und Entwurfslink |

### Einrichten
1. In `kunden/config.js` Name, Mail-Adresse, Webseite und Preise eintragen.
   Ohne Mail-Adresse kann man die Anfrage nur kopieren, ohne Grundpreis erscheint kein Preis.
2. **Nur den Ordner `kunden/` hochladen.** Er braucht keine weiteren Dateien.
3. Zum Einbetten in eine bestehende Seite, nur Studio und Anfrage:
   `<iframe src="/kunden/index.html?nur=studio" title="Web-Baukasten" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

### Ablauf
Kundinnen und Kunden klicken ihren Baukasten zusammen und schicken die Anfrage.
Den Link daraus in der Werkstatt unter „Entwurf aus einer Kundenanfrage“ einfügen,
dann steht der Entwurf samt Code und Starter-Paket bereit.

### Ändern
Quellen sind `index.html`, `js/` und `css/`. `kunden/index.html` ist erzeugt und wird nach
jeder Änderung neu gebaut (Node, keine Dependencies):

    node cybersecurity/bauen.mjs
    node cybersecurity/bauen.mjs --eine-datei baukasten.html   # Kundenfassung zum Verschicken
    node cybersecurity/bauen.mjs --werkstatt werkstatt.html    # Werkstatt in einer Datei, nur für dich

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Schriften, Raster, Effekte, Stile. Ein neuer Eintrag erscheint überall automatisch. |
| `js/bau.js` | Erzeugt CSS, HTML und Prompt, für Vorschau und Export gemeinsam |
| `js/sicherheit.js` | 18 Fehlerklassen, Prüfliste, Prompt-Bausteine |
| `js/studio.js`, `css/handbuch.css` | Oberfläche |
| `fonts/` | Schriften unter SIL Open Font License, siehe `fonts/LIZENZEN.txt` |

### Was der Schutz leistet
Die Kundenfassung zeigt keinen Code und enthält weder Export noch Erklärungen. Die Vorschau
läuft aber im Browser, deshalb kann jemand mit Fachwissen ihr CSS in den Entwicklerwerkzeugen
finden. Der Entwurfscode ist kodiert, nicht verschlüsselt.
