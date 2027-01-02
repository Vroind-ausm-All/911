import {brotliDecompressSync, gunzipSync} from "node:zlib";
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import {existsSync} from "node:fs";
import {readFile, readdir} from "node:fs/promises";
import {join} from "node:path";
import {ANGABEN, JPG, PNG, aufbau, entpacke, kurzcode, postfachNachbau, unterschrift} from "./hilfe.mjs";
import {pflege} from "../kunden/server/online.js";

test("Anfrage kommt mit Bildern an, Umbrüche in Kopfzeilen fallen weg", async t => {
  const {ruf, post, wer} = await aufbau(t);
  const r = await ruf("anfrage", {...wer, wer: "Mia\r\nBcc: x@example.org", projekt: "A\r\nB"}, {bilder: [["logo.png", PNG], ["eigen-abcd1234.jpg", JPG]]});
  assert.equal(r.status, 200); assert.match(r.nummer, /^A-\d{6}-[0-9A-F]{6}$/);
  assert.equal(post.length, 1); assert.equal(post[0].to, "ich@example.com"); assert.equal(post[0].replyTo, "mia@example.org");
  assert.doesNotMatch(post[0].subject, /[\r\n]/); assert.deepEqual(post[0].attachments.map(a => a.filename), ["logo.png", "eigen-abcd1234.jpg"]);
});

test("Ungültige Eingaben werden abgelehnt", async t => {
  const {ruf, post, wer, O} = await aufbau(t);
  for (const [name, soll, felder, mehr] of [
    ["ohne Namen", 422, {...wer, wer: " "}], ["Adresse mit Kopfzeile", 422, {...wer, mail: "a@b.de\nBcc: c@d.de"}], ["zu langer Text", 422, {...wer, text: "x".repeat(150001)}],
    ["kein JSON", 400, "{"], ["Liste", 400, "[]"], ["Skript als Foto", 400, wer, {bilder: [["eigen-abcd1234.jpg", "<script>"]]}], ["Pfad im Namen", 400, wer, {bilder: [["../x.jpg", JPG]]}],
    ["SVG", 400, wer, {bilder: [["logo.svg", "<svg/>"]]}], ["zu viele Bilder", 422, wer, {bilder: Array.from({length: 26}, (_, i) => [`eigen-${String(i).padStart(8, "0")}.jpg`, JPG])}],
    ["fremde Seite", 403, wer, {kopf: {Origin: "https://boese.example"}}], ["ohne eigene Kopfzeile", 403, wer, {kopf: {"X-Baukasten": ""}}], ["cross-site", 403, wer, {kopf: {"Sec-Fetch-Site": "cross-site"}}]
  ]) assert.equal((await ruf("anfrage", felder, mehr)).status, soll, name);
  const roh = (body, kopf) => fetch(O + "/api/anfrage", {method: "POST", headers: {Origin: O, "X-Baukasten": "1", ...kopf}, body}).then(r => r.status);
  assert.equal(await roh("{}", {"Content-Type": "application/json"}), 415);
  assert.equal(await roh(Buffer.alloc(11e6), {"Content-Type": "multipart/form-data; boundary=x"}), 413);
  assert.equal((await ruf("anfrage", {...wer, firma2: "Spam"})).status, 200); /* Honigtopf: sieht erfolgreich aus, verschickt aber nichts */
  assert.equal(post.length, 0);
  for (const weg of ["constructor", "__proto__", ""]) assert.equal((await fetch(`${O}/api/${weg}`, {method: "POST"})).status, 404);
  assert.equal((await fetch(O + "/api/anfrage")).status, 405);
});

test("Kauf: erst zahlen, dann das ZIP, in jedem Browser", async t => {
  const {ruf, stripe, post, bestelle, DATEN, O} = await aufbau(t), b = await bestelle({preis: 1});
  assert.equal(b.status, 200); assert.equal(stripe.sitzungen[b.sitzung].amount_total, 14900, "Preis kommt vom Server");
  assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 402);
  /* Auf der Platte steht nichts Lesbares und auch nicht die Kennung der Zahlung */
  const [datei] = await readdir(DATEN), inhalt = await readFile(join(DATEN, datei));
  assert.match(datei, /^bestellung-[0-9a-f]{64}$/); assert.equal(inhalt.includes(JPG.subarray(0, 200)), false); assert.equal(inhalt.includes("entwurf"), false);
  stripe.zahle(b.sitzung);
  const r = await ruf("abholen", {sitzung: b.sitzung}); assert.equal(r.status, 200); assert.equal(r.kopf.get("x-nummer"), b.nummer); assert.equal(r.kopf.get("x-seiten"), "2");
  const zip = entpacke(r.roh); assert.match(zip.get("webseite/index.html").toString(), /Heute Rouladen/); assert.deepEqual(zip.get("webseite/bilder/eigen-abcd1234.jpg"), JPG); assert.deepEqual(zip.get("webseite/bilder/logo.png"), PNG);
  assert.ok(zip.has("server/kontakt.js") && !zip.has("webseite/kontakt.php"), "Cloudflare-Fassung ohne PHP");
  const mail = post.at(-1); assert.equal(mail.to, "mia@example.org"); assert.ok(mail.text.includes(`${O}/?bezahlt=${b.sitzung}#briefing`)); assert.equal(post.length, 2);
  assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 200); assert.equal(post.length, 2, "nur eine Bestätigung");
});

test("Kauf für das eigene Konto: nur Dateien, nichts zum Einrichten", async t => {
  const {ruf, stripe, post, bestelle} = await aufbau(t), kaufe = async mehr => { const b = await bestelle({ablage: "einfach", ...mehr}); if (b.status !== 200) return b; stripe.zahle(b.sitzung); const r = await ruf("abholen", {sitzung: b.sitzung}); return {...r, zip: entpacke(r.roh)}; };
  const a = await kaufe(); assert.equal(a.kopf.get("x-ablage"), "einfach");
  assert.ok(["index.html", "kontakt.html", "404.html", "_headers", "LIESMICH.txt"].every(n => a.zip.has(n)), "liegt ohne Unterordner im ZIP"); assert.ok(![...a.zip.keys()].some(n => /php|htaccess|wrangler|^server|danke/.test(n)));
  const kontakt = a.zip.get("kontakt.html").toString(); assert.doesNotMatch(kontakt, /<form/); assert.match(kontakt, /href="mailto:gasthaus@example\.org\?subject=/);
  for (const n of ["impressum.html", "datenschutz.html"]) assert.doesNotMatch(a.zip.get(n).toString(), /\[[A-ZÄÖÜ]/, "keine Lücken in " + n);
  assert.match(a.zip.get("LIESMICH.txt").toString(), /Konto anlegen/); assert.match(post.at(-1).text, /Konto anlegen/);
  const lueckig = await kaufe({entwurf: kurzcode("A", "natur", {...ANGABEN, mail: ""})}); assert.equal(lueckig.status, 422); assert.equal(lueckig.feld, "angaben");
  assert.equal((await bestelle({ablage: "webspace", entwurf: kurzcode("A", "natur", {})})).status, 200, "beim eigenen Webspace lassen sich Lücken später füllen");
});

test("Nach dem Kauf: ändern ohne neue Zahlung, nur mit bezahlter Bestellung und nur in der Frist", async t => {
  const {ruf, stripe, post, bestelle, DATEN} = await aufbau(t), b = await bestelle({ablage: "einfach"}), neu = {sitzung: b.sitzung, entwurf: kurzcode("Gasthaus Ähre", "natur", ANGABEN, "Heute Kuchen"), ton: "", ablage: "einfach"};
  assert.equal((await ruf("aendern", neu)).status, 402, "erst bezahlen"); assert.equal((await ruf("abholen", {sitzung: b.sitzung, oeffnen: true})).status, 402);
  stripe.zahle(b.sitzung);
  const auf = await ruf("abholen", {sitzung: b.sitzung, oeffnen: true}); assert.equal(auf.status, 200); assert.equal(auf.entwurf, kurzcode()); assert.deepEqual(Buffer.from(auf.bilder["eigen-abcd1234.jpg"], "base64"), JPG); assert.ok(auf.bis > Date.now() + 29 * 864e5);
  const r = await ruf("aendern", neu); assert.equal(r.status, 200); assert.equal(r.kopf.get("x-nummer"), b.nummer); assert.match(entpacke(r.roh).get("index.html").toString(), /Heute Kuchen/);
  const spaeter = entpacke((await ruf("abholen", {sitzung: b.sitzung})).roh); assert.match(spaeter.get("index.html").toString(), /Heute Kuchen/); assert.ok(![...spaeter.keys()].some(n => /eigen-/.test(n)), "alte Fotos sind weg");
  assert.equal((await readdir(DATEN)).length, 1); assert.equal(Object.keys(stripe.sitzungen).length, 1, "keine zweite Zahlung"); assert.match(post.at(-1).text, /ohne neu zu bezahlen/);
  const lueckig = await ruf("aendern", {...neu, entwurf: kurzcode("A", "natur", {...ANGABEN, mail: ""})}); assert.equal(lueckig.status, 422); assert.equal(lueckig.feld, "angaben");
  assert.equal((await ruf("aendern", {...neu, entwurf: "x"})).status, 422); assert.match(entpacke((await ruf("abholen", {sitzung: b.sitzung})).roh).get("index.html").toString(), /Heute Kuchen/, "ein Fehler lässt die Fassung stehen");
  /* Eine späte Änderung verlängert die Frist nicht */
  const tag = 86400, [datei] = await readdir(DATEN), ende = async () => Number((await readFile(join(DATEN, datei))).readBigUInt64BE(0));
  stripe.sitzungen[b.sitzung].created -= 20 * tag; assert.equal((await ruf("aendern", neu)).status, 200); assert.ok(Math.abs(await ende() - Date.now() - 11 * tag * 1000) < 60000);
  stripe.sitzungen[b.sitzung].created -= 11 * tag; assert.equal((await ruf("aendern", neu)).status, 410);
  assert.equal((await ruf("aendern", {...neu, sitzung: "cs_test_999999999999"})).status, 404); assert.equal((await ruf("aendern", neu, {kopf: {Origin: "https://example.com"}})).status, 403);
});

test("Nach der Frist: gegen eine zweite Zahlung geht es weiter, ohne Einstellung bleibt alles beim Alten", async t => {
  const TAG = 86400, kauf = async a => { const b = await a.bestelle({ablage: "einfach"}); a.stripe.zahle(b.sitzung); return b; };
  const ohne = await aufbau(t), x = await kauf(ohne); assert.doesNotMatch(entpacke((await ohne.ruf("abholen", {sitzung: x.sitzung})).roh).get("LIESMICH.txt").toString(), /Später geht es/);
  ohne.stripe.sitzungen[x.sitzung].created -= 31 * TAG; const zu = await ohne.ruf("abholen", {sitzung: x.sitzung}); assert.equal(zu.status, 410); assert.equal(zu.nachkauf, undefined);
  assert.equal((await ohne.ruf("verlaengern", {sitzung: x.sitzung, zustimmung: true})).status, 503); assert.equal((await (await fetch(ohne.O + "/api/status")).json()).nachkauf, undefined);

  const {ruf, stripe, post, DATEN, O, ...rest} = await aufbau(t, {NACHKAUF_PREIS: "9.00"}), b = await kauf({stripe, ...rest}), neu = {sitzung: b.sitzung, entwurf: kurzcode("Gasthaus Ähre", "natur", ANGABEN, "Heute Kuchen"), ton: "", ablage: "einfach"};
  assert.deepEqual((await (await fetch(O + "/api/status")).json()).nachkauf, {preis: 9, tage: 30, waehrung: "EUR"});
  const lies = entpacke((await ruf("abholen", {sitzung: b.sitzung})).roh).get("LIESMICH.txt").toString(); assert.match(lies, /Später geht es über denselben Link weiter, für 9,00\s€ weitere 30 Tage/); assert.match(post.at(-1).text, /Danach geht es für 9,00\s€ weitere 30 Tage weiter/);
  const [datei] = await readdir(DATEN), ende = async () => (Number((await readFile(join(DATEN, datei))).readBigUInt64BE(0)) - Date.now()) / 1000 / TAG; assert.ok(Math.abs(await ende() - 396) < .1, "bleibt ein Jahr länger liegen");
  assert.equal((await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true})).url, undefined, "in der Frist gibt es nichts zu bezahlen"); assert.equal(Object.keys(stripe.sitzungen).length, 1);

  stripe.sitzungen[b.sitzung].created -= 100 * TAG;
  for (const r of [await ruf("abholen", {sitzung: b.sitzung}), await ruf("aendern", neu)]) { assert.equal(r.status, 410); assert.equal(r.nachkauf.preis, 9); }
  assert.equal((await ruf("verlaengern", {sitzung: b.sitzung})).feld, "agb");
  const v = await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true, preis: 1}); assert.equal(v.status, 200); const id = v.url.split("/").pop(), s = stripe.sitzungen[id];
  assert.equal(s.amount_total, 900); assert.equal(s.customer_email, "mia@example.org"); assert.equal(s.success_url, `${O}/?bezahlt=${b.sitzung}#briefing`);
  assert.equal((await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true})).url, v.url, "keine zweite Zahlung nebenher"); assert.equal(Object.keys(stripe.sitzungen).length, 2);
  assert.equal((await ruf("aendern", neu)).status, 410, "erst bezahlen"); assert.equal((await ruf("abholen", {sitzung: id})).status, 404, "die zweite Zahlung ist keine eigene Bestellung");
  stripe.sitzungen[id].status = "complete"; assert.equal((await ruf("aendern", neu)).status, 402, "Zahlung ist noch unterwegs"); stripe.zahle(id);
  const vorher = post.length, r = await ruf("aendern", neu); assert.equal(r.status, 200); assert.ok(+r.kopf.get("x-bis") > Date.now() + 29 * 864e5); assert.match(entpacke(r.roh).get("index.html").toString(), /Heute Kuchen/);
  await ruf("abholen", {sitzung: b.sitzung}); await ruf("abholen", {sitzung: b.sitzung}); assert.equal(post.length, vorher + 1); assert.match(post.at(-1).subject, /30 weitere Tage/); assert.ok(post.at(-1).text.includes(`?bezahlt=${b.sitzung}#briefing`));
  /* Auch danach noch einmal */
  s.created -= 31 * TAG; const w = await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true}); assert.notEqual(w.url, v.url);
  /* Ist der Entwurf weg, wird nichts verkauft */
  await rest.dienst.speicher.delete(datei); stripe.sitzungen[w.url.split("/").pop()].status = "expired"; const weg = await ruf("abholen", {sitzung: b.sitzung}); assert.equal(weg.status, 410); assert.equal(weg.nachkauf, undefined); assert.equal((await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true})).status, 410);
});

test("Meldung von Stripe bestätigt auch die Verlängerung, genau einmal", async t => {
  const geheim = "whsec_test", {ruf, stripe, post, bestelle, O} = await aufbau(t, {NACHKAUF_PREIS: "9", STRIPE_MELDUNG: geheim}), b = await bestelle({ablage: "einfach"}); stripe.zahle(b.sitzung); stripe.sitzungen[b.sitzung].created -= 40 * 86400;
  const id = (await ruf("verlaengern", {sitzung: b.sitzung, zustimmung: true})).url.split("/").pop(); stripe.zahle(id); const vorher = post.length, text = JSON.stringify({type: "checkout.session.completed", data: {object: {id}}});
  for (let i = 0; i < 2; i++) assert.equal((await fetch(O + "/api/stripe", {method: "POST", body: text, headers: {"Stripe-Signature": unterschrift(text, geheim)}})).status, 200);
  assert.equal(post.length, vorher + 1); assert.match(post.at(-1).text, /Bezahlt: 9,00/);
});

test("Zähler: nur Summen, nur wenn eingeschaltet, montags als E-Mail", async t => {
  const aus = await aufbau(t); assert.equal((await aus.ruf("schritt", {punkte: ["farbe"]})).status, 404); assert.equal((await (await fetch(aus.O + "/api/status")).json()).zaehler, undefined); assert.equal((await readdir(aus.DATEN)).length, 0);
  const {ruf, post, DATEN, dienst, O} = await aufbau(t, {ZAEHLER: "1"}); assert.equal((await (await fetch(O + "/api/status")).json()).zaehler, true);
  for (const p of [["betrieb", "eindruck", "farbe", "farbe"], ["betrieb", "eindruck", "__proto__", "<b>", 7], ["betrieb", "schnell"], "betrieb"]) assert.equal((await ruf("schritt", {punkte: p})).status, 200);
  assert.equal((await ruf("schritt", {punkte: ["farbe"]}, {kopf: {Origin: "https://example.com"}})).status, 403);
  const [datei, ...rest] = await readdir(DATEN); assert.match(datei, /^zaehler-\d+$/); assert.equal(rest.length, 0); const inhalt = (await readFile(join(DATEN, datei))).subarray(8).toString(); assert.deepEqual(JSON.parse(inhalt), {betrieb: 3, eindruck: 2, farbe: 1, schnell: 1});
  await pflege(dienst.umgebung); assert.equal(post.length, 0, "die laufende Woche bleibt liegen");
  await pflege(dienst.umgebung, Date.now() + 7 * 864e5); assert.equal(post.length, 1); assert.equal(post[0].to, "ich@example.com"); assert.match(post[0].text, /Thema +3 .*\nEindruck +2 .*\nFarbe +1 /); assert.match(post[0].text, /Schnellen Entwurf genommen: 1/); assert.equal((await readdir(DATEN)).length, 0);
});

test("Private Anlässe: Anschrift freiwillig, auf Wunsch nicht in Suchmaschinen", async t => {
  const {ruf, stripe, bestelle} = await aufbau(t), kaufe = async (a, branche = "feier") => { const b = await bestelle({ablage: "einfach", entwurf: kurzcode("Lea und Tom", "natur", {domain: "lea-und-tom.example", ...a}, "Wir feiern", branche)}); assert.equal(b.status, 200); stripe.zahle(b.sitzung); const z = entpacke((await ruf("abholen", {sitzung: b.sitzung})).roh); return n => z.get(n)?.toString(); };
  const wir = {inhaber: "Lea Ähre", mail: "lea@example.org"}, z = await kaufe(wir);
  assert.match(z("index.html"), /name="robots" content="noindex"/); assert.match(z("index.html"), /og:title/, "beim Teilen bleibt der Titel"); assert.equal(z("sitemap.xml"), undefined); assert.doesNotMatch(z("robots.txt"), /Sitemap/);
  assert.doesNotMatch(z("impressum.html"), /\[|Musterstra/); assert.doesNotMatch(z("kontakt.html"), /Musterstra|01234/);
  const offen = await kaufe({...wir, suche: "an"}); assert.doesNotMatch(offen("index.html"), /noindex/); assert.ok(offen("sitemap.xml")); assert.doesNotMatch(offen("index.html"), /LocalBusiness/);
  assert.doesNotMatch((await kaufe(wir, "ich"))("index.html"), /noindex/);
  assert.match((await kaufe({...ANGABEN, suche: "aus"}, "gastro"))("index.html"), /noindex/);
});

test("Widerruf: Bestätigung sofort, mit Inhalt, Datum und Uhrzeit", async t => {
  let kaputt = false; const {ruf, post, O} = await aufbau(t, {STRIPE_SCHLUESSEL: ""}, m => kaputt && m.to === "mia@example.org"), w = {wer: "Dr. Mia Ähre-O’Neil", bestellung: "B-261230-ABCDEF12", mail: "mia@example.org"};
  const r = await ruf("widerruf", w); assert.equal(r.status, 200); assert.equal(r.bestaetigt, true); assert.match(r.nummer, /^W-/);
  assert.deepEqual(post.map(m => m.to), ["ich@example.com", "mia@example.org"]);
  for (const m of post) for (const teil of ["Hiermit widerrufe ich", "Dr. Mia Ähre-O’Neil", w.bestellung, r.wann]) assert.ok(m.text.includes(teil), teil);
  for (const [feld, wert] of [["wer", " "], ["bestellung", ""], ["mail", "mia"], ["mail", "a@b.de\nBcc: c@d.de"]]) { const f = await ruf("widerruf", {...w, [feld]: wert}); assert.equal(f.status, 422); assert.equal(f.feld, feld); }
  post.length = 0; await ruf("widerruf", {...w, wer: "Gewinn https://boese.example/x jetzt", bestellung: "www.boese.example\r\nBcc: x@y.de"});
  for (const m of post) { assert.doesNotMatch(m.text + m.subject, /boese\.example|https:|\r/); }
  post.length = 0; kaputt = true; const k = await ruf("widerruf", w); assert.equal(k.bestaetigt, false); assert.equal(post.length, 2); assert.match(post[1].subject, /weiterleiten/);
  assert.equal((await fetch(O + "/api/widerruf", {method: "POST", headers: {Origin: "https://boese.example", "X-Baukasten": "1"}, body: new FormData()})).status, 403);
});

test("Kauf: Betrugsversuche und Grenzfälle", async t => {
  const {ruf, stripe, bestelle, dienst, DATEN} = await aufbau(t);
  assert.equal((await bestelle({zustimmung: false})).status, 422); assert.equal((await bestelle({entwurf: "quatsch"})).status, 422);
  for (const [sitzung, soll] of [["../charges/ch_1", 400], [["cs_test_000000000001"], 400], ["cs_test_gibtesnichtxx", 404]]) assert.equal((await ruf("abholen", {sitzung})).status, soll);
  Object.assign(stripe.sitzungen, {cs_test_fremdefremde: {id: "cs_test_fremdefremde", payment_status: "paid", status: "complete", created: Date.now() / 1000, metadata: {}}});
  assert.equal((await ruf("abholen", {sitzung: "cs_test_fremdefremde"})).status, 404, "Zahlung aus einem anderen Geschäft");
  const alt = await bestelle(); stripe.zahle(alt.sitzung); stripe.sitzungen[alt.sitzung].created = 1e9; assert.equal((await ruf("abholen", {sitzung: alt.sitzung})).status, 410);
  const weg = await bestelle(); stripe.zahle(weg.sitzung);
  await dienst.speicher.raeume(Date.now() + 30 * 864e5); assert.ok((await readdir(DATEN)).length, "nach 30 Tagen noch da");
  await dienst.speicher.raeume(Date.now() + 32 * 864e5); assert.equal((await readdir(DATEN)).length, 0, "nach 31 Tagen gelöscht");
  const r = await ruf("abholen", {sitzung: weg.sitzung}); assert.equal(r.status, 503); assert.equal(r.nummer, weg.nummer);
});

test("Meldung von Stripe: Unterschrift nötig, Bestätigung genau einmal", async t => {
  const STRIPE_MELDUNG = "whsec_geheim", {stripe, bestelle, post, ruf, O, DATEN} = await aufbau(t, {STRIPE_MELDUNG}), b = await bestelle();
  const melde = (type, id, kopf) => { const body = JSON.stringify({type, data: {object: {id, payment_status: "paid"}}}); return fetch(O + "/api/stripe", {method: "POST", body, headers: {"Stripe-Signature": kopf ?? unterschrift(body, STRIPE_MELDUNG)}}).then(r => r.status); };
  const FERTIG = "checkout.session.completed";
  assert.equal(await melde(FERTIG, b.sitzung, ""), 400); assert.equal(await melde(FERTIG, b.sitzung, unterschrift("x", STRIPE_MELDUNG)), 400);
  const text = JSON.stringify({type: FERTIG, data: {object: {id: b.sitzung, payment_status: "paid"}}}); assert.equal(await melde(FERTIG, b.sitzung, unterschrift(text, STRIPE_MELDUNG, Date.now() / 1000 - 900 | 0)), 400, "alte Meldung");
  assert.equal(await melde(FERTIG, b.sitzung), 200); assert.equal(post.length, 1, "Stripe sagt unbezahlt, also keine Bestätigung");
  stripe.zahle(b.sitzung); assert.equal(await melde(FERTIG, b.sitzung), 200); assert.equal(await melde(FERTIG, b.sitzung), 200); assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 200); assert.equal(post.length, 2);
  const v = await bestelle(); stripe.sitzungen[v.sitzung].status = "expired"; assert.equal((await readdir(DATEN)).length, 2); assert.equal(await melde("checkout.session.expired", v.sitzung), 200); assert.equal((await readdir(DATEN)).length, 1, "abgebrochene Bestellung gelöscht");
});

test("Meldeweg ist ohne Einrichtung zu", async t => { const {O} = await aufbau(t); assert.equal((await fetch(O + "/api/stripe", {method: "POST", body: "{}"})).status, 404); });

test("Kommt die Bestätigung beim Kunden nicht an, erfährst du es", async t => {
  const {stripe, bestelle, ruf, post} = await aufbau(t, {}, m => m.to === "mia@example.org"), b = await bestelle(); stripe.zahle(b.sitzung);
  assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 200); assert.match(post.at(-1).subject, /^Bitte weiterleiten/);
});

test("Bremse je Anschluss, Adresse lässt sich nicht vortäuschen", async t => {
  const {ruf, wer} = await aufbau(t, {GRENZE: "3"}); const st = [];
  for (let i = 0; i < 6; i++) st.push((await ruf("anfrage", wer, {kopf: {"CF-Connecting-IP": "9.9.9." + i, "X-Forwarded-For": "8.8.8." + i}})).status);
  assert.ok(st.filter(s => s === 200).length <= 6 && st.includes(429), st.join()); /* über den Minutenwechsel hinweg höchstens zweimal drei */
});

test("Dateien: Kopfzeilen, Zwischenspeicher, nichts Internes", async t => {
  const {O} = await aufbau(t), a = await fetch(O + "/"), csp = a.headers.get("content-security-policy");
  assert.equal(a.status, 200); assert.match(csp, /script-src 'self';/); assert.doesNotMatch(csp, /unsafe/); assert.equal(a.headers.get("x-content-type-options"), "nosniff");
  assert.equal((await fetch(O + "/", {headers: {"If-None-Match": a.headers.get("etag")}})).status, 304); assert.equal((await fetch(O + "/fonts/inter-tight.woff2", {method: "HEAD"})).status, 200);
  /* Textdateien gehen gepackt hinaus, Antworten der Wege nie */
  const wie = (pfad, art) => new Promise((ok, weg) => http.get(O + pfad, {headers: art ? {"Accept-Encoding": art} : {}}, r => { const d = []; r.on("data", x => d.push(x)); r.on("end", () => ok({kopf: r.headers, roh: Buffer.concat(d)})); }).on("error", weg));
  const voll = await wie("/app.js"), br = await wie("/app.js", "gzip, deflate, br"), gz = await wie("/app.js", "br;q=0, gzip");
  assert.equal(voll.kopf["content-encoding"], undefined); assert.equal(br.kopf["content-encoding"], "br"); assert.equal(gz.kopf["content-encoding"], "gzip"); assert.equal(br.kopf.vary, "Accept-Encoding");
  assert.deepEqual(brotliDecompressSync(br.roh), voll.roh); assert.deepEqual(gunzipSync(gz.roh), voll.roh); assert.ok(br.roh.length < voll.roh.length / 2); assert.notEqual(br.kopf.etag, voll.kopf.etag);
  assert.equal((await wie("/api/status", "br")).kopf["content-encoding"], undefined); assert.equal((await wie("/fonts/inter-tight.woff2", "br")).kopf["content-encoding"], undefined);
  const roh = path => new Promise((ok, weg) => http.get({host: "127.0.0.1", port: new URL(O).port, path}, r => { r.resume(); ok(r.statusCode); }).on("error", weg));
  for (const p of ["/_headers", "/server/server.js", "/server/generator.js", "/../package.json", "/%2e%2e/package.json", "/..%2f..%2fpackage.json", "//example.com/", "/.env", "/%zz"]) assert.equal(await roh(p), 404, p);
  const status = await (await fetch(O + "/api/status")).text(); assert.doesNotMatch(status, /sk_|example/);
});

const nodemailer = existsSync(new URL("../kunden/node_modules/nodemailer", import.meta.url));
test("Echter Versand über ein Postfach", {skip: !nodemailer && "nodemailer fehlt: npm ci in kunden/"}, async t => {
  const p = await postfachNachbau(); t.after(p.ende);
  const {ruf, wer} = await aufbau(t, {SMTP: `smtp://127.0.0.1:${p.port}`}); assert.equal((await ruf("anfrage", wer, {bilder: [["logo.png", PNG]]})).status, 200);
  assert.match(p.mails[0], /^To: ich@example.com$/m); assert.match(p.mails[0], /^Reply-To: mia@example.org$/m); assert.match(p.mails[0], /filename=logo\.png/);
});
