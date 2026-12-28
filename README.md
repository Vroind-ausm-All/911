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
| Schnellstart mit eigenem Namen, Slogan und Logo | ja | ja |
| Studio, Stile, Schriften, Raster, Effekte | ja | ja |
| Effekte anklicken und im Baukasten sammeln | ja | ja |
| Code, ZIP, KI-Prompt, Tokens | ja | nicht enthalten |
| Erklärungen, Tipps, Prüfliste, Gegenmittel | ja | nicht enthalten |
| Ergebnis | fertiger Code und Angebot als PDF | Anfrage per Mail mit Richtpreis und Entwurfslink |

### Einrichten
1. `node cybersecurity/bauen.mjs` ausführen. Das legt `kunden/empfaenger.php` an, falls sie fehlt.
2. In `kunden/empfaenger.php` deine Adresse und eine Absenderadresse deiner Domain eintragen.
   Die Datei steht in `.gitignore`, damit die Adresse nicht im Repository landet.
3. In `kunden/config.js` Name, Anschrift, Links zu Impressum und Datenschutz sowie Preise eintragen.
4. **Nur den Ordner `kunden/` hochladen**, auf Webspace mit PHP 8.1 oder neuer.
5. `https://deine-domain/kunden/anfrage.php` im Browser öffnen. Steht dort `"bereit":true`,
   eine Testanfrage schicken und prüfen, ob die Mail ankommt (auch im Spamordner).
6. Zum Einbetten in eine bestehende Seite, nur Studio und Anfrage:
   `<iframe src="/kunden/index.html?nur=studio" title="Web-Baukasten" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

Ohne PHP: in `kunden/config.js` `versand: ""` setzen und `mail` ausfüllen. Die Anfrage öffnet sich
dann im Mailprogramm. Dieser Weg springt auch ein, wenn der direkte Versand einmal ausfällt.

### Von der Anfrage zum Angebot
1. Kundinnen und Kunden beantworten drei Fragen, wählen einen von drei Entwürfen, passen ihn an
   und klicken auf „Angebot anfordern“. Ein Logo bleibt im Browser, die Datei kommt separat.
2. Du bekommst eine Mail mit Kontakt, Wünschen und Entwurfslink. „Antworten“ geht direkt an sie.
3. Die ganze Mail in der Werkstatt unter **Angebot** einfügen. Der Entwurf öffnet sich im Studio,
   Positionen und Preise stehen im Angebot. Offene Preise ergänzen.
4. Als PDF speichern oder als Text in die Antwortmail übernehmen.

`anfrage.php` speichert keine Anfragen, nimmt sie nur von der eigenen Seite an und begrenzt sie
auf fünf je Stunde und Anschluss.

### Ändern
Quellen sind `index.html`, `js/` und `css/`. `kunden/index.html` ist erzeugt und wird nach
jeder Änderung neu gebaut (Node, keine Dependencies):

    node cybersecurity/bauen.mjs
    node cybersecurity/bauen.mjs --eine-datei baukasten.html   # Kundenfassung zum Verschicken
    node cybersecurity/bauen.mjs --werkstatt werkstatt.html    # Werkstatt in einer Datei, nur für dich

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Schriften, Raster, Effekte, Stile, Branchen und Beispieltexte für den Schnellstart. Ein neuer Eintrag erscheint überall automatisch. |
| `js/bau.js` | Erzeugt CSS, HTML und Prompt, für Vorschau und Export gemeinsam |
| `js/sicherheit.js` | 18 Fehlerklassen, Prüfliste, Prompt-Bausteine |
| `js/studio.js`, `css/handbuch.css` | Oberfläche |
| `js/angebot.js` | Angebot aus einer Anfrage, nur Werkstatt |
| `fonts/` | Schriften unter SIL Open Font License, siehe `fonts/LIZENZEN.txt` |

### Was der Schutz leistet
Die Kundenfassung zeigt keinen Code und enthält weder Export noch Erklärungen. Die Vorschau
läuft aber im Browser, deshalb kann jemand mit Fachwissen ihr CSS in den Entwicklerwerkzeugen
finden. Der Entwurfscode ist kodiert, nicht verschlüsselt.
