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

### Einrichten, ohne PHP
Die Kundenfassung läuft auf **Cloudflare Workers**: `kunden/seite/` wird als Dateien ausgeliefert,
`kunden/server/server.js` verschickt Anfragen, legt Zahlungen an und baut nach dem Kauf das ZIP.
Du brauchst ein Cloudflare-Konto, eine Domain dort und Node.js.

1. In `kunden/seite/config.js` Name, Anschrift, Links zu Impressum und Datenschutz sowie Preise eintragen.
2. Bei Cloudflare unter **Email** deine Domain zum Senden einrichten und deine eigene Adresse als Ziel bestätigen.
3. In `kunden/` einmalig `npm ci`, dann `npx wrangler login`.
4. Adressen als Geheimnis hinterlegen. Sie stehen danach nur verschlüsselt bei Cloudflare:

       npx wrangler secret put EMPFAENGER    # hierhin gehen die Anfragen
       npx wrangler secret put ABSENDER      # Adresse deiner Domain

5. `npm run hochladen`. Unter `https://deine-adresse/api/status` muss `"anfrage":true` stehen.
   Danach eine Testanfrage schicken und auch im Spamordner nachsehen.
6. Unter Workers, Settings, Domains deine eigene Domain verbinden.

Vorher am eigenen Rechner ausprobieren: `.dev.vars.beispiel` als `.dev.vars` speichern, ausfüllen und
`npm start`. Mails landen dabei nur im Terminal. `.dev.vars` steht in `.gitignore`.

**Kosten:** Für Anfragen an deine eigene bestätigte Adresse ist der kostenlose Tarif vorgesehen. Er erlaubt
nur 10 ms Rechenzeit je Anfrage, das kann bei vielen Fotos knapp werden. Für den Sofortkauf brauchst du
den bezahlten Tarif, weil Bestätigungen an Kunden gehen und das ZIP mehr Rechenzeit braucht.
Der Mailversand von Cloudflare ist eine öffentliche Beta.

**Einbetten** in eine bestehende Seite: deren Adresse in `config.js` bei `einbetten` eintragen, neu bauen, hochladen, dann
`<iframe src="https://baukasten.example.com/?nur=studio" title="Web-Baukasten" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

Ganz ohne Server: `server: ""` setzen und `mail` ausfüllen. Die Anfrage öffnet sich dann im Mailprogramm.
Dieser Weg springt auch ein, wenn der direkte Versand einmal ausfällt.

### Code direkt verkaufen
Ohne weitere Einrichtung steht bei „Code kaufen“ der Knopf „Kauf anfragen“: Du bekommst eine Mail,
schickst eine Rechnung und danach das ZIP aus der Werkstatt. Für den Verkauf mit sofortigem Download:

1. Konto bei Stripe anlegen und einen **eingeschränkten Schlüssel** nur mit Schreibrecht für Checkout Sessions
   erzeugen, zuerst im Testmodus. Fehlt ein Recht, nennt Stripe es im Protokoll. Dann `npx wrangler secret put STRIPE_SCHLUESSEL`.
2. In `kunden/wrangler.jsonc` `PREIS` und `WAEHRUNG` eintragen. Dieser Preis gilt, egal was im Browser steht.
3. In `config.js` `agb` und `widerruf` verlinken. Ohne beide Links bleibt der Sofortkauf aus.
4. Hochladen, mit einer Stripe-Testkarte kaufen, das ZIP öffnen, dann den Schlüssel gegen den echten tauschen.
   Solange ein Testschlüssel hinterlegt ist, steht „Testbetrieb“ neben dem Knopf.

Bei jeder Bestellung kommt vorab eine Mail mit dem Entwurf, Logo und Fotos an dich, auch wenn die Zahlung
danach abgebrochen wird. Maßgeblich ist das Stripe-Konto. Der Download geht im selben Browser 30 Tage lang
erneut. Safari löscht gespeicherte Daten von Seiten, die eine Woche nicht besucht wurden. Dann schickst du
das ZIP aus der Werkstatt. Rechtstexte, Rechnung und Umsatzsteuer bitte fachlich prüfen lassen.

Im ZIP: alle Seiten, `style.css`, `script.js`, Schriften, Fotos, Logo, ein Kontaktformular, Sicherheitskopfzeilen
und `LIESMICH.txt`. Beim Kauf wählbar: normaler Webspace (`kontakt.php`, `.htaccess`) oder Cloudflare ohne PHP
(`server/kontakt.js`, `wrangler.json`). Impressum und Datenschutz sind Vorlagen zum Ausfüllen.
Shop, Login, Buchung und ähnliche Funktionen sind nicht enthalten.

### Von der Anfrage zum Angebot
1. Kundinnen und Kunden beantworten drei Fragen, bauen ihre Seiten und wählen
   „Code kaufen“ oder „Angebot anfordern“.
2. Du bekommst eine Mail mit Kontakt, Wünschen und dem kompletten Entwurf, Logo und eigene Fotos
   hängen an. „Antworten“ geht direkt an sie.
3. Die ganze Mail in der Werkstatt unter **Angebot** einfügen, dann die Bilder aus dem Anhang
   dazuladen. Die Webseite öffnet sich im Studio, Positionen und Preise stehen im Angebot.
4. Angebot als PDF speichern oder als Text in die Antwortmail übernehmen. Nach dem Auftrag die
   fertige Webseite als ZIP laden.

### Sicherheit
Ausgerichtet an den OWASP Top 10 von 2025:

| Risiko | Umsetzung |
| --- | --- |
| Zugriff (A01) | Das ZIP entsteht erst nach bestätigter Zahlung auf dem Server. Eine Prüfsumme bei Stripe bindet jede Zahlung an genau einen Entwurf samt Logo und Fotos. |
| Konfiguration (A02) | Strenge Content Security Policy ohne `unsafe-inline` und `unsafe-eval`, HSTS, `nosniff`, Schutz vor Einbettung, keine Kamera-, Mikrofon- und Standortrechte |
| Lieferkette (A03) | Keine fremde Bibliothek auf Seite oder Server. `wrangler` dient nur zum Hochladen, Version und Prüfsummen stehen in `package-lock.json`. |
| Einschleusen | Der Server prüft jede Eingabe neu, erkennt Bilder am Inhalt und nimmt nur bekannte Dateinamen. Texte erscheinen nie als HTML. |
| Fremde Seiten und Spam | Prüfung von `Origin`, `Sec-Fetch-Site` und eigener Kopfzeile, unsichtbares Feld, Bremse je Anschluss und insgesamt, Grenze von 10 MB |
| Fehlerfälle (A10) | Fehler enden ohne technische Einzelheiten und ohne ZIP. Protokolle enthalten keine Kundendaten. |
| Datenschutz | Keine Cookies, keine Datenbank, keine gespeicherten Anfragen. Fotos werden im Browser neu gezeichnet, der Aufnahmeort fällt dabei weg. |

Mit `SICHERHEITSKONTAKT` (z. B. `mailto:…`) in `wrangler.jsonc` gibt es dazu eine `security.txt`.
Selbst zu tun: Zwei-Faktor-Anmeldung bei Cloudflare, Stripe, Domainanbieter und GitHub, bei der Domain SPF, DKIM
und DMARC setzen, `wrangler` gelegentlich aktualisieren. Das ersetzt keinen externen Penetrationstest.

### Browser
Ab Chrome und Edge 111, Safari 16.4, Firefox 121 und Samsung Internet 22. Ältere bekommen einen Hinweis.
Geprüft mit Chromium, Firefox 162 und WebKitGTK 2.52 (dem Motor von Safari) in Breiten von 320 bis 1440 px.
Auf einem echten iPhone und einem Samsung-Gerät ist es noch nicht geprüft.

### Ändern
Quellen sind `index.html`, `js/`, `css/`, `fotos/`, `kunden/seite/config.js` und `kunden/server/server.js`.
Alles andere in `kunden/seite/` sowie `kunden/server/generator.js` ist erzeugt und wird nach jeder Änderung
neu gebaut (Node, keine Dependencies):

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
| `kunden/server/server.js`, `kunden/wrangler.jsonc` | Mailversand, Verkauf und Auslieferung |
| `fonts/` | Schriften unter SIL Open Font License, siehe `fonts/LIZENZEN.txt` |

Die Platzhalterfotos kommen aus zwei Quellen, beide mit CC0 gekennzeichnet (ohne Namensnennung
nutzbar, auch gewerblich): das Paket `dsh-design-photos` auf npm mit KI-erzeugten Bildern und
Aufnahmen von Wikimedia Commons. Einige davon lagen nur klein vor und sind per KI vergrößert.
Quelle und Urheber jedes Fotos stehen in `js/fotos.js` und in `bilder/NACHWEIS.txt` jedes ZIPs.
Für eine echte Kundenseite sollten eigene Fotos an ihre Stelle treten.

### Was der Schutz leistet
Die Kundenfassung zeigt keinen Code und enthält weder Export noch Erklärungen. Der Export bleibt auch nach
dem Kauf auf dem Server, im Browser kommt nur das fertige ZIP an. Die Vorschau läuft aber im Browser,
deshalb kann jemand mit Fachwissen ihr HTML und CSS in den Entwicklerwerkzeugen finden. Der
Entwurfscode ist kodiert, nicht verschlüsselt. **Nur `kunden/` hochladen, nie die Werkstatt.**
