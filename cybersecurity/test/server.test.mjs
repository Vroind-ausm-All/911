import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import {existsSync} from "node:fs";
import {readFile, readdir} from "node:fs/promises";
import {join} from "node:path";
import {JPG, PNG, aufbau, entpacke, postfachNachbau, unterschrift} from "./hilfe.mjs";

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
