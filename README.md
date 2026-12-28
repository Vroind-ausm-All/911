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
| Ganze Webseite bauen: Seiten, 15 Abschnitte, Texte, Fotos | ja | ja |
| Stile, Schriften, Raster, Effekte, Fotostil | ja | ja |
| Platzhalterfotos und eigene Fotos | ja | ja |
| Code, ZIP, KI-Prompt, Tokens | ja | erst nach dem Kauf, ohne Prompt und Tokens |
| Erklärungen, Tipps, Prüfliste, Gegenmittel | ja | nicht enthalten |
| Ergebnis | fertige Webseite und Angebot als PDF | Code kaufen oder Angebot anfordern |

### Einrichten
1. `node cybersecurity/bauen.mjs` ausführen. Das legt `kunden/empfaenger.php` an, falls sie fehlt.
2. In `kunden/empfaenger.php` deine Adresse und eine Absenderadresse deiner Domain eintragen.
   Die Datei steht in `.gitignore`, damit Adresse und Schlüssel nicht im Repository landen.
3. In `kunden/config.js` Name, Anschrift, Links zu Impressum und Datenschutz sowie Preise eintragen.
4. **Nur den Ordner `kunden/` hochladen**, auf Webspace mit PHP 8.1 oder neuer.
5. `https://deine-domain/kunden/anfrage.php` im Browser öffnen. Steht dort `"bereit":true`,
   eine Testanfrage schicken und prüfen, ob die Mail ankommt (auch im Spamordner).
6. Zum Einbetten in eine bestehende Seite, nur Studio und Anfrage:
   `<iframe src="/kunden/index.html?nur=studio" title="Web-Baukasten" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

Ohne PHP: in `kunden/config.js` `versand: ""` setzen und `mail` ausfüllen. Die Anfrage öffnet sich
dann im Mailprogramm. Dieser Weg springt auch ein, wenn der direkte Versand einmal ausfällt.
**`kunden/export.inc.php` gehört nur auf einen Server, der PHP ausführt.** Auf reinem Dateihosting
wäre der Bauplan des Exports lesbar. Ohne PHP die Datei weglassen.

### Code direkt verkaufen
Ohne weitere Einrichtung steht bei „Code kaufen“ der Knopf „Kauf anfragen“: Du bekommst eine Mail,
schickst eine Rechnung und danach das ZIP aus der Werkstatt. Für den Verkauf mit sofortigem Download:

1. Konto bei Stripe anlegen und den geheimen Schlüssel in `kunden/empfaenger.php` eintragen,
   zuerst `sk_test_…`. Dort steht auch der Endpreis. Er gilt, egal was im Browser steht.
2. In `kunden/config.js` `agb` und `widerruf` verlinken. Ohne beide Links bleibt der Direktkauf aus.
3. `https://deine-domain/kunden/kaufen.php` öffnen und prüfen, ob `"bereit":true` dasteht.
4. Mit einer Stripe-Testkarte kaufen, das ZIP öffnen, dann den Schlüssel gegen `sk_live_…` tauschen.

Bezahlt wird auf der Seite von Stripe. Bei jeder Bestellung kommt vorab eine Mail mit dem Entwurf,
Logo und Fotos an dich, auch wenn die Zahlung danach abgebrochen wird. Maßgeblich ist das
Stripe-Konto. Der Download geht im selben Browser 30 Tage lang erneut. Rechtstexte,
Rechnung und Umsatzsteuer bitte fachlich prüfen lassen.

Im ZIP: alle Seiten, `style.css`, `script.js`, Schriften, Fotos, Logo, ein Kontaktformular
(`kontakt.php`, Adresse eintragen) und `LIESMICH.txt`. Impressum und Datenschutz sind Vorlagen
zum Ausfüllen. Shop, Login, Buchung und ähnliche Funktionen sind nicht enthalten.

### Von der Anfrage zum Angebot
1. Kundinnen und Kunden beantworten drei Fragen, bauen ihre Seiten und wählen
   „Code kaufen“ oder „Angebot anfordern“.
2. Du bekommst eine Mail mit Kontakt, Wünschen und dem kompletten Entwurf, Logo und eigene Fotos
   hängen an. „Antworten“ geht direkt an sie.
3. Die ganze Mail in der Werkstatt unter **Angebot** einfügen, dann die Bilder aus dem Anhang
   dazuladen. Die Webseite öffnet sich im Studio, Positionen und Preise stehen im Angebot.
4. Angebot als PDF speichern oder als Text in die Antwortmail übernehmen. Nach dem Auftrag die
   fertige Webseite als ZIP laden.

`anfrage.php` und `kaufen.php` speichern keine Anfragen, nehmen sie nur von der eigenen Seite an und
begrenzen sie je Stunde und Anschluss. Eigene Fotos bleiben bis zum Absenden im Browser.

### Ändern
Quellen sind `index.html`, `js/`, `css/` und `fotos/`. `kunden/index.html`, `kunden/fotos/`,
`kunden/fonts/` und `kunden/export.inc.php` sind erzeugt und werden nach jeder Änderung neu gebaut
(Node, keine Dependencies):

    node cybersecurity/bauen.mjs
    node cybersecurity/bauen.mjs --eine-datei baukasten.html   # Kundenfassung zum Verschicken
    node cybersecurity/bauen.mjs --werkstatt werkstatt.html    # Werkstatt in einer Datei, nur für dich

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Schriften, Raster, Effekte, Stile, Branchen und Beispieltexte. Ein neuer Eintrag erscheint überall automatisch. |
| `js/fotos.js`, `fotos/` | Platzhalterfotos mit Branche, Bildbeschreibung, Urheber und Quelle. Das erste Foto einer Branche ist das Kopfbild. |
| `js/seiten.js` | Seiten und Abschnitte der Webseite, für Vorschau und Export gemeinsam |
| `js/bau.js` | Erzeugt das CSS aus Stil, Schriften, Raster und Effekten |
| `js/export.js` | Baut das ZIP mit allen Seiten |
| `js/sicherheit.js` | 18 Fehlerklassen, Prüfliste, Prompt-Bausteine |
| `js/studio.js`, `css/handbuch.css` | Oberfläche |
| `js/angebot.js` | Angebot aus einer Anfrage, nur Werkstatt |
| `kunden/gemeinsam.php`, `anfrage.php`, `kaufen.php` | Mailversand, Verkauf und Auslieferung |
| `fonts/` | Schriften unter SIL Open Font License, siehe `fonts/LIZENZEN.txt` |

Die Platzhalterfotos kommen aus zwei Quellen, beide mit CC0 gekennzeichnet (ohne Namensnennung
nutzbar, auch gewerblich): das Paket `dsh-design-photos` auf npm mit KI-erzeugten Bildern und
Aufnahmen von Wikimedia Commons. Einige davon lagen nur klein vor und sind per KI vergrößert.
Quelle und Urheber jedes Fotos stehen in `js/fotos.js` und in `bilder/NACHWEIS.txt` jedes ZIPs.
Für eine echte Kundenseite sollten eigene Fotos an ihre Stelle treten.

### Was der Schutz leistet
Die Kundenfassung zeigt keinen Code und enthält weder Export noch Erklärungen. Der Export liegt auf
dem Server und wird erst nach bestätigter Zahlung ausgeliefert. Die Vorschau läuft aber im Browser,
deshalb kann jemand mit Fachwissen ihr HTML und CSS in den Entwicklerwerkzeugen finden. Der
Entwurfscode ist kodiert, nicht verschlüsselt. Wer kauft, bekommt technisch auch das
Export-Modul in den Browser geladen.
