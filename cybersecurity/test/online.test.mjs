/* Webseiten von Kunden auf dem eigenen Server: bestellen, veröffentlichen, ändern, verlängern, löschen */
import test from "node:test";
import assert from "node:assert/strict";
import {readdir} from "node:fs/promises";
import {pflege} from "../kunden/server/online.js";
import {ANGABEN, JPG, PNG, SEITEN, aufbau, entpacke, kurzcode, unterschrift} from "./hilfe.mjs";

const TAG = 864e5, HOST = "gasthaus-aehre.localhost";
async function online(t, env = {}, mailfehler) {
  const x = await aufbau(t, {...SEITEN, ...env}, mailfehler), b = await x.bestelle({weg: "online"}); assert.equal(b.status, 200, b.fehler);
  x.stripe.zahle(b.sitzung); const r = await x.ruf("abholen", {sitzung: b.sitzung}); assert.equal(r.status, 200, r.fehler);
  return {...x, b, r, tu: (tat, mehr = {}, bilder = []) => x.ruf("meine", {schluessel: r.schluessel, tat, ...mehr}, {bilder})};
}

test("Ohne Einrichtung gibt es keine Kundenseiten", async t => {
  const {ruf, bestelle, besuche, O} = await aufbau(t);
  assert.equal((await bestelle({weg: "online"})).status, 503); assert.equal((await ruf("frei", {name: "xyz"})).status, 503); assert.equal((await ruf("meine", {})).status, 503);
  assert.equal("online" in await (await fetch(O + "/api/status")).json(), false); assert.match((await besuche(HOST)).text, /Webseite selbst gestalten/);
});

test("Adresse: prüfen, freihalten, Unerlaubtes ablehnen", async t => {
  const {ruf, bestelle, O} = await aufbau(t, SEITEN);
  assert.deepEqual((await (await fetch(O + "/api/status")).json()).online, {preis: 99, monate: 12, domain: "localhost", eigene: true});
  const frei = async name => { const r = await ruf("frei", {name}); return [r.name, r.frei]; };
  assert.deepEqual(await frei("Gasthaus Ähre!"), ["gasthaus-aehre", true]);
  for (const n of ["www", "baukasten", "ab", "", "../x", "xn--abc"]) assert.equal((await frei(n))[1], n === "xn--abc", n); /* Doppelstriche fallen beim Umwandeln weg */
  assert.deepEqual(await frei("xn--abc"), ["xn-abc", true]);
  assert.equal((await bestelle({weg: "online"})).status, 200); assert.equal((await frei("gasthaus-aehre"))[1], false, "freigehalten");
  const zweite = await bestelle({weg: "online"}); assert.equal(zweite.status, 422); assert.equal(zweite.feld, "wunsch");
  const ohne = await bestelle({weg: "online", entwurf: kurzcode("A", "natur", {...ANGABEN, wunsch: "anders", strasse: ""})}); assert.equal(ohne.status, 422); assert.match(ohne.fehler, /Straße/); assert.equal(ohne.feld, "angaben");
});

test("Nach der Zahlung ist die Webseite online, vorher nicht", async t => {
  const {ruf, stripe, bestelle, besuche, post, DATEN} = await aufbau(t, SEITEN), b = await bestelle({weg: "online"});
  assert.equal(stripe.sitzungen[b.sitzung].amount_total, 9900); assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 402); assert.equal((await besuche(HOST)).status, 404);
  stripe.zahle(b.sitzung);
  const [r, r2] = await Promise.all([ruf("abholen", {sitzung: b.sitzung}), ruf("abholen", {sitzung: b.sitzung})]); assert.equal(r.status, 200, r.fehler); assert.equal(r2.schluessel, r.schluessel);
  assert.match(r.adresse, /^http:\/\/gasthaus-aehre\.localhost:\d+$/); assert.ok(Math.abs(r.bis - Date.now() - 365.5 * TAG) < 2 * TAG);
  const s = await besuche(HOST); assert.equal(s.status, 200); assert.match(s.text, /Heute Rouladen/); assert.match(s.text, /<title>Gasthaus Ähre in Musterstadt<\/title>/); assert.match(s.text, /"@type":"LocalBusiness"/); assert.ok(s.text.includes(`<link rel="canonical" href="${r.adresse}/">`));
  assert.match(s.kopf["content-security-policy"], /default-src 'self'/); assert.equal(s.kopf["x-content-type-options"], "nosniff"); assert.equal((await besuche(HOST, "/", {kopf: {"If-None-Match": s.kopf.etag}})).status, 304);
  for (const [p, muster] of [["/impressum", /Mia Ähre<br>Dorfweg 3<br>12345 Musterstadt/], ["/datenschutz.html", /Studio Test, Testweg 1/], ["/kontakt.html", /action="api\/kontakt"/], ["/style.css", /--akzent/], ["/robots.txt", /Sitemap: http/], ["/sitemap.xml", /<loc>/], ["/symbol.svg", /<svg/]]) { const x = await besuche(HOST, p); assert.equal(x.status, 200, p); assert.match(x.text, muster, p); }
  assert.doesNotMatch((await besuche(HOST, "/datenschutz")).text, /\[/, "keine offenen Klammern");
  assert.deepEqual((await besuche(HOST, "/bilder/eigen-abcd1234.jpg")).roh, JPG); assert.deepEqual((await besuche(HOST, "/bilder/logo.png")).roh, PNG); assert.equal((await besuche(HOST, "/fonts/inter-tight.woff2")).kopf["content-type"], "font/woff2");
  const nichts = await besuche(HOST, "/gibt/es/nicht"); assert.equal(nichts.status, 404); assert.match(nichts.text, /href="\/style.css"/);
  for (const p of ["/api/status", "/api/bestellen", "/config.js", "/app.js", "/__proto__", "/constructor", "/%2e%2e/config.js", "/%zz", "/.env"]) assert.equal((await besuche(HOST, p)).status, 404, p);
  assert.equal((await besuche("anderer.localhost")).status, 404); assert.equal(post.filter(m => m.to === "mia@example.org").length, 1, "eine Bestätigung"); assert.ok(post.some(m => m.text.includes("/#meine-" + r.schluessel)));
  assert.equal((await readdir(DATEN)).some(n => n.startsWith("bestellung-")), false, "der bestellte Entwurf liegt nicht doppelt");
});

test("Meldung von Stripe stellt online, auch wenn der Käufer weg ist", async t => {
  const STRIPE_MELDUNG = "whsec_geheim", {stripe, bestelle, besuche, post, O} = await aufbau(t, {...SEITEN, STRIPE_MELDUNG}), b = await bestelle({weg: "online"}); stripe.zahle(b.sitzung);
  const body = JSON.stringify({type: "checkout.session.completed", data: {object: {id: b.sitzung}}}), melde = () => fetch(O + "/api/stripe", {method: "POST", body, headers: {"Stripe-Signature": unterschrift(body, STRIPE_MELDUNG)}});
  assert.equal((await melde()).status, 200); assert.equal((await melde()).status, 200); assert.equal((await besuche(HOST)).status, 200); assert.equal(post.filter(m => m.to === "mia@example.org").length, 1);
});

test("Ändern, Pause, ZIP und Löschen nur mit dem Schlüssel", async t => {
  const {tu, ruf, besuche, DATEN, b} = await online(t);
  for (const schluessel of ["", "0".repeat(48), null, ["x"]]) assert.equal((await ruf("meine", {schluessel, tat: "lies"})).status, 404);
  assert.equal((await tu("constructor")).status, 400);
  const l = await tu("lies"); assert.equal(l.status, 200); assert.equal(l.bilder["logo.png"], PNG.toString("base64")); assert.match(l.entwurf, /^entwurf-/);
  assert.equal((await tu("aendern", {entwurf: kurzcode("Neu", "natur", ANGABEN, "Heute <script>Klöße</script>"), ton: "aa3300"})).status, 200);
  const s = await besuche(HOST); assert.match(s.text, /Heute &lt;script&gt;Klöße/); assert.equal((await besuche(HOST, "/bilder/logo.png")).status, 404); assert.equal((await readdir(DATEN)).some(n => n.startsWith("bild-")), false, "alte Bilder sind weg");
  assert.equal((await tu("aendern", {entwurf: kurzcode("Neu", "natur", {}), ton: ""})).status, 422, "ohne Impressum geht nichts online"); assert.match((await besuche(HOST)).text, /Klöße/);
  assert.equal((await tu("pause")).an, false); assert.equal((await besuche(HOST)).status, 503); assert.equal((await tu("pause")).an, true);
  const zip = await tu("zip", {ablage: "webspace"}); assert.ok(entpacke(zip.roh).has("kontakt.php"));
  assert.equal((await tu("loeschen")).geloescht, true); assert.equal((await besuche(HOST)).status, 404); assert.deepEqual((await readdir(DATEN)).map(n => n.split("-")[0]), ["zahlung"]);
  assert.equal((await ruf("abholen", {sitzung: b.sitzung})).status, 410, "der alte Link holt sie nicht zurück"); assert.equal((await tu("lies")).status, 404);
});

test("Verlängern zählt genau einmal und schließt an", async t => {
  const {tu, r, stripe, ruf, post} = await online(t), v = await tu("verlaengern"); assert.equal(v.status, 200); assert.equal((await ruf("abholen", {sitzung: v.sitzung})).status, 402);
  stripe.zahle(v.sitzung); const n = await ruf("abholen", {sitzung: v.sitzung}); assert.ok(n.bis > r.bis + 360 * TAG && n.bis < r.bis + 370 * TAG); assert.equal((await ruf("abholen", {sitzung: v.sitzung})).bis, n.bis);
  assert.equal(post.filter(m => /bleibt online/.test(m.subject)).length, 1);
});

test("Eigene Domain nur mit passendem Eintrag, Zertifikate nur für bekannte Namen", async t => {
  const {tu, cname, besuche, PORT} = await online(t), darf = async (d, kopf) => (await besuche("127.0.0.1", "/api/darf?domain=" + d, {kopf})).status;
  const w = await tu("domain", {domain: "https://Gasthaus-Beispiel.de/start"}); assert.deepEqual(w.eintrag, {domain: "www.gasthaus-beispiel.de", name: "www", ziel: HOST}); assert.equal(w.warte, true);
  assert.equal(await darf("www.gasthaus-beispiel.de"), 404); cname["www.gasthaus-beispiel.de"] = ["andere.localhost"]; assert.equal((await tu("domain", {domain: "gasthaus-beispiel.de"})).warte, true);
  cname["www.gasthaus-beispiel.de"] = [HOST + "."]; const ok = await tu("domain", {domain: "gasthaus-beispiel.de"}); assert.equal(ok.adresse, "https://www.gasthaus-beispiel.de");
  assert.match((await besuche("www.gasthaus-beispiel.de")).text, /canonical" href="https:\/\/www\.gasthaus-beispiel\.de\/"/);
  assert.equal(await darf("www.gasthaus-beispiel.de"), 200); assert.equal(await darf(HOST), 200); assert.equal(await darf("fremd.localhost"), 404); assert.equal(await darf(HOST, {"X-Forwarded-For": "1.2.3.4"}), 404, "von außen nicht abfragbar");
  for (const d of ["", "x", "a..de", "boese.localhost", "evil.de<script>", "127.0.0.1"]) assert.equal((await tu("domain", {domain: d})).status, 422, d);
  assert.ok(PORT);
});

test("Kontaktformular einer Kundenseite", async t => {
  const {besuche, post, PORT} = await online(t, {GRENZE: "4"}), vorher = post.length;
  const schreibe = (felder, kopf = {}) => besuche(HOST, "/api/kontakt", {method: "POST", body: new URLSearchParams(felder).toString(), kopf: {Origin: `http://${HOST}:${PORT}`, "Content-Type": "application/x-www-form-urlencoded", ...kopf}});
  const gut = {name: "Jo\r\nBcc: x@y.de", mail: "jo@example.net", nachricht: "Ein Tisch für zwei?"};
  const r = await schreibe(gut); assert.equal(r.status, 303); assert.equal(r.kopf.location, "/danke"); const m = post.at(-1); assert.equal(m.to, "mia@example.org"); assert.equal(m.replyTo, "jo@example.net"); assert.doesNotMatch(m.subject, /[\r\n]/); assert.match(m.text, /Tisch für zwei/);
  assert.equal((await schreibe(gut, {Origin: "https://boese.example"})).status, 403); assert.equal((await schreibe({...gut, firma2: "x"})).status, 303); assert.equal((await schreibe({...gut, mail: "quatsch"})).status, 422);
  assert.equal(post.length, vorher + 1); let zuviel = 0; for (let i = 0; i < 9; i++) zuviel += (await schreibe(gut)).status === 429; assert.ok(zuviel);
});

test("Erinnerung 30 und 7 Tage vorher, danach Pause, später gelöscht", async t => {
  const {dienst, post, r, besuche, DATEN} = await online(t), mahnt = () => post.filter(m => /noch bis/.test(m.subject)).length;
  await pflege(dienst.umgebung, r.bis - 40 * TAG); assert.equal(mahnt(), 0); await pflege(dienst.umgebung, r.bis - 29 * TAG); await pflege(dienst.umgebung, r.bis - 20 * TAG); assert.equal(mahnt(), 1); await pflege(dienst.umgebung, r.bis - 5 * TAG); await pflege(dienst.umgebung, r.bis - TAG); assert.equal(mahnt(), 2);
  const echt = Date.now; try { Date.now = () => r.bis + TAG; assert.equal((await besuche(HOST)).status, 503); } finally { Date.now = echt; }
  await dienst.speicher.raeume(r.bis + 50 * TAG); assert.ok((await readdir(DATEN)).length); await dienst.speicher.raeume(r.bis + 62 * TAG); assert.equal((await readdir(DATEN)).length, 0);
});

test("Link vergessen: geht nur an die bekannte Adresse. Gesperrt heißt weg.", async t => {
  const {ruf, post, r} = await online(t), n = post.length;
  assert.equal((await ruf("vergessen", {name: "https://gasthaus-aehre.localhost/x"})).status, 200); assert.equal(post.length, n + 1); assert.equal(post.at(-1).to, "mia@example.org"); assert.ok(post.at(-1).text.includes(r.schluessel));
  assert.equal((await ruf("vergessen", {name: "gibtesnicht"})).status, 200); assert.equal(post.length, n + 1);
  const y = await online(t, {GESPERRT: "andere, gasthaus-aehre"}); assert.equal((await y.besuche(HOST)).status, 404); assert.equal((await y.tu("aendern", {entwurf: kurzcode()})).status, 403);
});
