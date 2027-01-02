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
| Für wen | nur für dich | für Betriebe, Vereine und private Anlässe |
| Bedienung | alle Werkzeuge auf einer Seite | geführt in zehn Schritten |
| Aussehen | schlicht, eigene Oberfläche | im Stil von Querstrich, hell und dunkel |
| Kontakt, Öffnungszeiten, Impressum, Datenschutz, Suche und Teilen | ja | ja |
| Eigener Name, Satz und Logo | ja | ja |
| Ganze Webseite bauen: Seiten, 15 Abschnitte, Texte, Fotos | ja | ja |
| Stile, Schriften, Raster, Effekte, Fotostil | mit Fachnamen | als Bild mit Adjektiven, ohne Fachnamen |
| Platzhalterfotos und eigene Fotos | ja | ja |
| Code, ZIP, KI-Prompt, Tokens | ja | erst nach dem Kauf, ohne Prompt und Tokens |
| Erklärungen, Tipps, Prüfliste, Gegenmittel | ja | nicht enthalten |
| Ergebnis | fertige Webseite und Angebot als PDF | Webseite für das eigene Konto kaufen oder Angebot anfordern |
| Anrede | du | Sie |

### So führt die Kundenfassung
Thema, Eindruck, Farbe, Schrift, Anordnung, Bewegung, Inhalt, Kontakt, Adresse, Fertig. Jeder Schritt stellt eine Frage und hat
schon eine Vorgabe, „Weiter“ geht also immer. Die Schritte oben sind anklickbar, die Zurück-Taste des Browsers
funktioniert, und wer später wiederkommt, macht dort weiter.

- Jede Möglichkeit ist ein kleines Bild der eigenen Webseite, mit eigenem Namen und passenden Fotos. Darunter
  stehen nur Worte wie „leicht, schwebend“. Alle Worte stehen in `js/worte.js` und lassen sich dort frei ändern.
- Bewegungen führen sich selbst vor: erst „ohne“, dann „mit“. Das läuft auch am Handy. Wer im System weniger
  Bewegung eingestellt hat, sieht nur das Ergebnis.
- Der Schritt „Schrift“ hat drei Teile: Schriftart, „Fein oder kräftig?“ mit bis zu sechs Schnitten und eine eigene Schrift für die Texte.
  Kursiv gibt es nur bei den neun Schriften mit echtem Kursivschnitt (`kursiv:true` in `js/daten.js`). Ins ZIP kommen nur die benutzten Dateien.
- In der Werkstatt steht bei Stilen, Schriften, Rastern und Effekten „Beim Kunden: …“. So findest du im
  Gespräch vom Wort zum Fachnamen.
- „Kontakt“ sammelt Anschrift, Öffnungszeiten und Pflichtangaben. Daraus entstehen Impressum, Datenschutzseite,
  Danke-Seite und Fehlerseite. „Adresse“ zeigt den Eintrag bei der Suche.
  Auf Wunsch bittet die Webseite Suchmaschinen, sie nicht zu zeigen.
- Am Ende steht eine Liste, was noch fehlt, etwa Beispieltexte oder Beispielfotos. Ein Klick führt zur Stelle.
  Ohne Pflichtangaben gibt es keinen Sofortkauf der fertigen Fassung.
- „Hochzeit, Feier“ und „Bewerbung, über mich“ sind private Anlässe: eigene Beispieltexte, Anschrift freiwillig, eine Feier
  steht ohne eigene Entscheidung nicht in Suchmaschinen. Neue Anlässe kommen in `js/daten.js` dazu.
- **Schnell zum Entwurf:** Name, Ort, Angebot und drei Eigenschaften ergeben vier fertige Webseiten mit Texten zur Auswahl. „Vier andere
  zeigen“ bringt neue. Danach geht es im Schritt „Inhalt“ weiter. Der Link `…/#schnell` öffnet das Fenster direkt, etwa aus einer Anzeige.
- **Texte vorschlagen lassen:** Dieselben Stichworte ersetzen die Beispieltexte auf allen Seiten, in Wir- oder Ich-Form. Die Sätze stehen
  in `js/texte.js` und entstehen im Browser, ohne KI-Dienst und ohne laufende Kosten. Eigene Worte werden nie überschrieben. Preise, Namen,
  Uhrzeiten und Kundenstimmen erfindet der Helfer nicht, sie bleiben als Beispiel markiert.
  Wer ein eigenes KI-Programm nutzt, kopiert dort einen fertigen Auftrag hinein und fügt die Antwort wieder ein. Anschrift, E-Mail und Telefon stehen nicht darin.
- **Für Detailverliebte:** Unter „Inhalt“ hat jeder Abschnitt einen Feinschliff (Ausrichtung, Breite, Abstände, Größe der Überschrift, Spalten,
  Form der Fotos) und eine Liste, in der sich einzelne Kacheln, Preise oder Fotos umordnen lassen. In der Werkstatt gibt es beides auch.
- `bauen.mjs` nimmt Fachnamen und Erklärungen heraus und bricht ab, falls doch einer übrig bleibt.

### In die eigene Agenturseite einbinden, z. B. bei Querstrich
Empfohlen ist eine eigene Adresse wie `baukasten.deine-domain.de` und ein normaler Link darauf, kein Rahmen
in der Seite. So bleiben die strengen Sicherheitsangaben der Agenturseite unverändert, am Handy gibt es kein
Blättern im Blättern, und beide Teile lassen sich getrennt aktualisieren.

1. Kundenfassung nach Weg 1 oder 2 unter der Unterdomain hochladen.
2. In `config.js` eintragen: `name`, `webseite` (der Name oben links führt dorthin zurück), `farbe` als
   Hausfarbe, `impressum`, `datenschutz` und Preise.
3. Auf der Agenturseite bei den Preisen verlinken und den Baukasten in der Datenschutzerklärung erwähnen.

Mehr als ein Link, aber ohne Rahmen: Die Agenturseite fragt selbst nach Name, Branche und Wirkung und hängt die Antwort
hinten an den Link: `#los-` und dahinter `["Name","gastro","edel"]` als Base64 in der Fassung für Adressen. Der Baukasten
übernimmt das und macht beim Eindruck weiter. Was hinter `#` steht, schickt der Browser an keinen Server.
Branchen und Wirkungen stehen in `js/daten.js`.

### Wer ist Anbieter der fertigen Webseite?
**Vorgabe: der Kunde selbst.** Er kauft Dateien, zieht sie auf die Ablageseite von Netlify und legt dort ein eigenes Konto an.
Danach zeigt der Baukasten diese drei Schritte, sie stehen auch in der Mail und in `LIESMICH.txt`. Du hast keinen Zugang,
keine laufenden Kosten und keine fremden Inhalte auf deinem Server.

| Fassung | Für wen | Kontakt |
| --- | --- | --- |
| Noch kein Platz im Internet (Vorgabe) | alle ohne Vorkenntnisse | Knopf öffnet das Mailprogramm |
| Bei meinem Anbieter | wer schon Webspace hat | Formular mit `kontakt.php` |
| Bei Cloudflare | Geübte mit Terminal | Formular ohne PHP |

Name, Ablageseite und Anschrift des kostenlosen Anbieters stehen nur in `PLATZ` in `js/daten.js`. Prüfe sie ab und zu, zuletzt
im Dezember 2026. Der kostenlose Tarif ist begrenzt: Ist das Guthaben im Monat verbraucht, pausiert die Webseite. Das Hochladen
selbst ist nur mit einem Nachbau geprüft, probiere es vor dem Start einmal echt aus.

### Optional: Webseiten von Kunden selbst online stellen
Nur nötig, wenn du wirklich hosten willst. Du wirst dann Anbieter mit Pflichten nach dem Digital Services Act, brauchst
Verträge zur Auftragsverarbeitung und musst erreichbar sein. Das Angebot gibt es nur für Betriebe und Vereine.

Der Kunde wählt eine Adresse, bezahlt, und die Webseite steht im Netz. Danach verwaltet er sie über einen Link aus
der Bestätigungsmail: ändern, eigene Domain verbinden, pausieren, verlängern, als Dateien mitnehmen, löschen.
Es gibt kein Konto und kein Passwort. Bezahlt wird einmal für einen festen Zeitraum, nichts verlängert sich von selbst.
Vor dem Ende kommt eine Erinnerung.

Einzurichten sind `SEITEN_DOMAIN`, `SEITEN_PREIS`, `SEITEN_MONATE` und `SEITEN_ANBIETER`, dazu Stripe und Mailversand.
Solange etwas davon fehlt, erscheint „Online stellen“ nicht. Nimm für Kundenseiten eine eigene Domain,
nicht die deiner Agentur, und lege beim Domainanbieter einen Eintrag für `*.deine-seitendomain` an.

| | Eigener Server | Cloudflare |
| --- | --- | --- |
| Zertifikat für `name.deine-seitendomain` | automatisch beim ersten Besuch | über die Domain bei Cloudflare |
| Eigene Domain des Kunden | trägt er selbst ein, geht danach von allein | nicht eingebaut, der Kunde kann sie anfragen |

**Eine Webseite sperren:** Namen in `GESPERRT` eintragen und neu starten, bei Cloudflare neu hochladen.

**Vor dem Start prüfen:** `node cybersecurity/kunden/startklar.mjs https://baukasten.deine-domain.de --mail deine-domain.de`
sagt in klaren Worten, was noch fehlt. Es liest nur und verschickt nichts.

**Verkauf an Betriebe und Vereine:** Steht in `config.js` nur `agb`, bestätigen Käufer, dass sie als Betrieb oder Verein kaufen.
Private Anlässe kommen dann als Anfrage.

**Verkauf an Privatleute:** Mit `widerruf` kaufen auch sie sofort. Dann steht unten „Vertrag widerrufen“: Name, Bestellnummer und
E-Mail, danach „Widerruf bestätigen“. Beide Seiten bekommen sofort eine Mail mit Inhalt, Datum und Uhrzeit. Beim Kauf bestätigt
man, dass die Lieferung sofort beginnt und das Widerrufsrecht damit erlischt. Ob das für deinen Fall reicht, gehört vor dem
Start zu einer Fachperson. „Online stellen“ bleibt für Privatleute aus.

Mit Kundenseiten verarbeitest du fremde Daten und haftest
als Anbieter mit. AGB, Datenschutz und Vertrag zur Auftragsverarbeitung gehören vorher zu einer Fachperson.

### Backend: zwei Wege, beide ohne PHP
`kunden/server/server.js` nutzt nur Web-Standards und läuft deshalb unverändert an zwei Orten:

| | Cloudflare Workers | Eigener Server mit Node.js oder Docker |
| --- | --- | --- |
| Passt, wenn | du keinen Server pflegen willst | Daten auf einem Server deiner Wahl liegen sollen, z. B. in Deutschland oder der Schweiz |
| Du kümmerst dich um | Konto und Domain | Updates, Sicherung, Überwachung |
| Mailversand | Cloudflare Email (Beta) | dein vorhandenes Postfach per SMTP |
| Bestellungen liegen | im KV-Speicher von Cloudflare | im Ordner `daten/` |
| Pakete zur Laufzeit | keine | eins (`nodemailer`) |

In `config.js` und beim Kaufablauf ist alles gleich. Ein späterer Wechsel betrifft nur den Ort.

### Weg 1: Cloudflare Workers
`kunden/seite/` wird als Dateien ausgeliefert, `server.js` verschickt Anfragen, legt Zahlungen an und baut
nach dem Kauf das ZIP. Du brauchst ein Cloudflare-Konto, eine Domain dort und Node.js.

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

Den Speicher `ABLAGE` für Bestellungen legt `wrangler` beim ersten Hochladen selbst an.

**Kosten:** Für Anfragen an deine eigene bestätigte Adresse ist der kostenlose Tarif vorgesehen. Er erlaubt
nur 10 ms Rechenzeit je Anfrage, das kann bei vielen Fotos knapp werden. Für den Sofortkauf brauchst du
den bezahlten Tarif, weil Bestätigungen an Kunden gehen und das ZIP mehr Rechenzeit braucht.
Der Mailversand von Cloudflare ist eine öffentliche Beta.

### Weg 2: eigener Server
Du brauchst einen Server mit Docker und eine Domain, die auf ihn zeigt.

1. `kunden/seite/config.js` ausfüllen und neu bauen.
2. In `kunden/` die Datei `.env.beispiel` als `.env` speichern und ausfüllen. `SMTP` ist dein Postfach,
   Sonderzeichen im Passwort stehen als `%XX`. `.env` bleibt auf dem Server.
3. `docker compose up -d --build`. Caddy holt alle HTTPS-Zertifikate selbst, auch die der Kundenseiten. Vorher fragt es
   den Baukasten, ob es die Webseite gibt.
4. `https://deine-adresse/api/status` prüfen und eine Testanfrage schicken.

Ohne Docker: `npm ci --omit=dev`, dann `npm run node` hinter einem Webserver, der HTTPS übernimmt. Dabei
`ADRESSE=https://deine-adresse` und `HINTER_PROXY=1` setzen. `HINTER_PROXY` nur, wenn wirklich ein eigener
Proxy davor steht, sonst lässt sich die Bremse umgehen.

### Einbetten und ohne Server
**Einbetten** in eine bestehende Seite: deren Adresse in `config.js` bei `einbetten` eintragen, neu bauen, hochladen, dann
`<iframe src="https://baukasten.example.com/?nur=studio" title="Web-Baukasten" style="width:100%;height:1000px;border:0" allow="clipboard-write"></iframe>`

Ganz ohne Server: `server: ""` setzen und `mail` ausfüllen. Die Anfrage öffnet sich dann im Mailprogramm.
Dieser Weg springt auch ein, wenn der direkte Versand einmal ausfällt.

### Code direkt verkaufen
Ohne weitere Einrichtung ist der Kauf der Dateien eine Anfrage: Du bekommst eine Mail,
schickst eine Rechnung und danach das ZIP aus der Werkstatt. Die Wahl des Kunden, wo die Webseite liegen soll, ist dort schon eingestellt. Für den Verkauf mit sofortigem Download:

1. Konto bei Stripe anlegen und einen **eingeschränkten Schlüssel** nur mit Schreibrecht für Checkout Sessions
   erzeugen, zuerst im Testmodus. Fehlt ein Recht, nennt Stripe es im Protokoll. Bei Cloudflare mit
   `npx wrangler secret put STRIPE_SCHLUESSEL` hinterlegen, sonst in `.env`.
2. Der Preis ist mit 19,99 € vorbelegt. Ändern musst du ihn an zwei Stellen: `preise.code` in `kunden/seite/config.js` (Anzeige) und
   `PREIS` in `kunden/wrangler.jsonc` oder `.env` (Bezahlen, dieser Wert gilt immer). Beides ist ein Endpreis, eine fällige Mehrwertsteuer steckt schon darin.
   Übernimmst du einen Kauf in die Werkstatt, rechnet das Angebot die Steuer deshalb heraus statt obendrauf.
3. In `config.js` `agb` verlinken. Ohne diesen Link bleibt der Sofortkauf aus. Zu `widerruf` siehe oben.
4. Empfohlen: bei Stripe unter **Webhooks** die Adresse `https://deine-adresse/api/stripe` eintragen, mit den Ereignissen
   `checkout.session.completed`, `checkout.session.async_payment_succeeded` und `checkout.session.expired`.
   Das Geheimnis `whsec_…` als `STRIPE_MELDUNG` hinterlegen. Dann kommt die Bestätigung auch an, wenn jemand
   nach dem Bezahlen den Browser schließt.
5. Hochladen, mit einer Stripe-Testkarte kaufen, das ZIP öffnen, dann den Schlüssel gegen den echten tauschen.
   Solange ein Testschlüssel hinterlegt ist, steht „Testbetrieb“ neben dem Knopf.

**Ändern nach dem Kauf:** 30 Tage lang können Käufer ihre Webseite ändern und neu laden, ohne noch einmal zu bezahlen. Ein
Tippfehler kostet so weder Geld noch eine Mail an dich. Das Bestellformular verschwindet nach dem Kauf, damit niemand doppelt zahlt.
Auf einem anderen Gerät öffnet der Link aus der Bestätigung denselben Entwurf. Die Frist steht in `TAGE` in `kunden/server/gemein.js`
und gehört in deine Geschäftsbedingungen. Ändern lässt sich dabei alles, auch der Name. Wer das ausnutzt, baut mit einem Kauf
mehrere Webseiten, bei diesem Preis ist das verschmerzbar.

**Bild beim Teilen:** Ein verschickter Link zeigt nur dann ein Foto, wenn die Webseite ihre Adresse kennt. Beim kostenlosen Platz steht die
erst nach dem Hochladen fest. Der Baukasten fragt deshalb nach dem Kauf danach und liefert eine neue Fassung mit Bild.

**Nach den 30 Tagen verlängern (aus, bis du es einschaltest):** Mit `NACHKAUF_PREIS`, zum Beispiel `9.00`, können Käufer danach für weitere 30 Tage
bezahlen. Es ist eine eigene, einmalige Zahlung über denselben Link, nichts verlängert sich von selbst. Damit dann noch etwas zum Ändern da ist,
bleibt der verschlüsselte Entwurf ein Jahr länger gespeichert. Das gilt für Bestellungen ab dem Einschalten und gehört samt Preis vorher in
Bedingungen und Datenschutzerklärung.

**Sehen, wo Besucher aufhören (aus, bis du es einschaltest):** Mit `ZAEHLER=1` kommt jeden Montag eine Mail, wie oft jeder Schritt geöffnet wurde und wie viele zur
Bezahlung gingen. Gespeichert werden nur Summen je Woche, ohne Cookies und ohne einzelne Besuche. Browser mit dem Datenschutzsignal
„Global Privacy Control“ zählen nicht mit. Die Zahlen sind ungefähr. Erwähne es in der Datenschutzerklärung.

**Festpreis für „Einrichten lassen“:** Mit `preise.einrichten` in `config.js` steht auf der Karte gleich ein Endpreis für alle Seiten und das
Kontaktformular. Shop, Login und Ähnliches kommen weiter auf Anfrage dazu.

Bei jeder Bestellung kommt vorab eine Mail mit dem Entwurf, Logo und Fotos an dich, auch wenn die Zahlung
danach abgebrochen wird. Maßgeblich ist das Stripe-Konto. Der Käufer bekommt
einen Link per Mail, der 30 Tage lang in jedem Browser zum ZIP und zum Entwurf führt. Dafür liegt der bestellte Entwurf
verschlüsselt auf dem Server und wird nach 31 Tagen gelöscht, mit `NACHKAUF_PREIS` ein Jahr später. Das gehört in deine Datenschutzerklärung. Rechtstexte, Rechnung und Umsatzsteuer bitte fachlich prüfen lassen.

Im ZIP: alle Seiten, `style.css`, `script.js`, Schriften, Fotos, Logo, ein Kontaktformular, Sicherheitskopfzeilen
und `LIESMICH.txt`. Was davon dabei ist, hängt von der Fassung ab, siehe oben. Impressum und Datenschutz entstehen aus den Angaben im Schritt „Kontakt“ und sollten fachlich geprüft werden.
Shop, Login, Buchung und ähnliche Funktionen sind nicht enthalten.

### Entwürfe mitnehmen
„Später weiter“ oben auf der Seite schickt den Entwurf als Link an sich selbst, zum Beispiel vom Handy an den Computer. Der Link
enthält auch die Angaben fürs Impressum, aber keine eigenen Bilder. Mit Logo und Fotos geht es als Datei. Beides läuft nur
im Browser, auf deinem Server landet nichts.

### Von der Anfrage zum Angebot
1. Kundinnen und Kunden gehen die zehn Schritte durch und wählen am Ende „Einrichten lassen“.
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
| Zugriff (A01) | Das ZIP entsteht erst nach bestätigter Zahlung auf dem Server. Jede Zahlung gehört zu genau einem abgelegten Entwurf, nur der Käufer kann ihn innerhalb der Frist ersetzen. Meldungen von Stripe zählen nur mit gültiger Unterschrift. |
| Konfiguration (A02) | Strenge Content Security Policy ohne `unsafe-inline` und `unsafe-eval`, HSTS, `nosniff`, Schutz vor Einbettung, keine Kamera-, Mikrofon- und Standortrechte |
| Lieferkette (A03) | Keine fremde Bibliothek auf der Seite und bei Cloudflare, auf dem eigenen Server nur `nodemailer`. Versionen und Prüfsummen stehen in `package-lock.json`, GitHub prüft bei jedem Pull Request auf bekannte Lücken. |
| Einschleusen | Der Server prüft jede Eingabe neu, erkennt Bilder am Inhalt und nimmt nur bekannte Dateinamen. Texte erscheinen nie als HTML. |
| Fremde Seiten und Spam | Prüfung von `Origin`, `Sec-Fetch-Site` und eigener Kopfzeile, unsichtbares Feld, Bremse je Anschluss und insgesamt, Grenze von 10 MB |
| Fehlerfälle (A10) | Fehler enden ohne technische Einzelheiten und ohne ZIP. Protokolle enthalten keine Kundendaten. |
| Datenschutz | Keine Cookies, keine gespeicherten Anfragen. Webseiten von Kunden liegen bis zum Ende ihrer Laufzeit auf dem Server. Bestellungen liegen verschlüsselt und höchstens 31 Tage (mit `NACHKAUF_PREIS` ein Jahr länger), der Schlüssel entsteht aus der Kennung der Zahlung und liegt nicht daneben. Fotos werden im Browser neu gezeichnet, der Aufnahmeort fällt dabei weg. |

Mit `SICHERHEITSKONTAKT` (z. B. `mailto:…`) in `wrangler.jsonc` gibt es dazu eine `security.txt`.
Selbst zu tun: Zwei-Faktor-Anmeldung bei Cloudflare, Stripe, Domainanbieter und GitHub, bei der Domain SPF, DKIM
und DMARC setzen, `wrangler` gelegentlich aktualisieren. Das ersetzt keinen externen Penetrationstest.

### Browser
Ab Chrome und Edge 111, Safari 16.4, Firefox 121 und Samsung Internet 22. Ältere bekommen einen Hinweis.
Von Hand gestartete Browsertests liefen mit Chromium, Firefox 162 und WebKitGTK 2.52 (dem Motor von Safari) in Breiten von 320 bis 1920 px.
Auf einem echten iPhone und einem Samsung-Gerät ist es noch nicht geprüft.

### Tests
    node --test cybersecurity/test/*.test.mjs

Sie starten den echten Server mit nachgebautem Stripe und Postfach und prüfen Versand, Kauf, Angriffe und
Kopfzeilen. Dazu prüfen sie, dass die Kundenfassung keine Fachnamen enthält und jede Möglichkeit Worte hat. `.github/workflows/pruefen.yml` führt sie bei jedem Pull Request aus und prüft dazu, ob die
Kundenfassung frisch gebaut ist und das Docker-Abbild startet.

### Ändern
Quellen sind `index.html` (Werkstatt), `kunde.html` (Kundenfassung), `js/`, `css/`, `fotos/`, `marke/`, `kunden/seite/config.js` und `kunden/server/` außer `generator.js`.
Alles andere in `kunden/seite/` sowie `kunden/server/generator.js` ist erzeugt und wird nach jeder Änderung
neu gebaut (Node, keine Dependencies):

    node cybersecurity/bauen.mjs
    node cybersecurity/bauen.mjs --eine-datei baukasten.html   # Kundenfassung zum Verschicken
    node cybersecurity/bauen.mjs --werkstatt werkstatt.html    # Werkstatt in einer Datei, nur für dich

| Datei | Inhalt |
| --- | --- |
| `js/daten.js` | Schriften, Raster, Effekte, Stile, Branchen und Beispieltexte. Ein neuer Eintrag erscheint überall automatisch. |
| `js/worte.js` | Adjektive für Kunden, Orte der Bewegungen und fertige Farbwelten |
| `js/fotos.js`, `fotos/` | Platzhalterfotos mit Branche, Bildbeschreibung, Urheber und Quelle. Das erste Foto einer Branche ist das Kopfbild. |
| `js/seiten.js` | Seiten und Abschnitte der Webseite, für Vorschau und Export gemeinsam |
| `js/bau.js` | Erzeugt das CSS aus Stil, Schriften, Raster und Effekten |
| `js/texte.js` | Sätze und Regeln für die Textvorschläge, Auftrag für das eigene KI-Programm |
| `js/schnell.js` | Fenster für den schnellen Entwurf und die Textvorschläge, nur Kundenfassung |
| `js/export.js` | Baut das ZIP mit allen Seiten |
| `js/sicherheit.js` | 18 Fehlerklassen, Prüfliste, Prompt-Bausteine |
| `js/studio.js`, `css/handbuch.css` | Vorschau und Bearbeiten für beide Fassungen, Oberfläche der Werkstatt |
| `kunde.html`, `js/kunde.js`, `css/kunde.css` | geführter Ablauf der Kundenfassung |
| `js/druck.js`, `marke/` | Drucksteine, Zeichen und Schriften von Querstrich |
| `js/angebot.js` | Angebot aus einer Anfrage, nur Werkstatt |
| `kunden/server/server.js` | Mailversand, Verkauf und Auslieferung |
| `kunden/server/online.js` | Webseiten von Kunden: Adresse, Veröffentlichen, Verwalten, Ablauf |
| `kunden/server/gemein.js` | Prüfungen und Bausteine, die beide brauchen |
| `kunden/server/zaehler.js` | Zähler je Schritt und Wochenmail |
| `kunden/startklar.mjs` | prüft vor dem Verkaufsstart, was noch fehlt |
| `kunden/wrangler.jsonc` | Einrichtung für Cloudflare |
| `kunden/server/node.js`, `Dockerfile`, `compose.yaml`, `Caddyfile` | dasselbe für den eigenen Server |
| `test/` | Tests für Server und Kundenfassung |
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
Achtung: Solange dieses Repository öffentlich ist, kann jeder die Werkstatt samt Export hier lesen. Für den Verkauf
gehört es auf privat.
