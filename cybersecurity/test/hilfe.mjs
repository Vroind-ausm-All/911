/* Nachbauten für die Tests: Stripe, Postfach und ein Entwurf. Es geht nichts ins Internet. */
import http from "node:http";
import net from "node:net";
import {createHmac} from "node:crypto";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import {starte} from "../kunden/server/node.js";

export const QUELLE = pfad => readFileSync(new URL("../" + pfad, import.meta.url), "utf8");
export const JPG = Buffer.concat([Buffer.from([255, 216, 255, 224]), Buffer.alloc(3000, 7)]);
export const PNG = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.alloc(2000, 9)]);

/* Kurzcode eines Entwurfs, erzeugt mit denselben Quellen wie im Browser */
export const ANGABEN = {inhaber: "Mia Ähre", strasse: "Dorfweg 3", ort: "12345 Musterstadt", tel: "01234 5678", mail: "gasthaus@example.org", wunsch: "gasthaus-aehre"};
export function kurzcode(name = "Gasthaus Ähre", foto = "eigen-abcd1234", a = ANGABEN, titel = "Heute Rouladen", branche = "gastro") {
  return vm.runInNewContext(["daten", "fotos", "bau", "seiten"].map(n => QUELLE(`js/${n}.js`)).join("\n") + `
    ;(() => { const z = ausStil(STILE[0].id), web = pruefeWeb({frei: true, lauf: 0, seiten: [{k: 0, n: "Startseite", teile: [{t: "kopfbild", k: 1, v: 0, g: 0, n: 0, x: {h: ${JSON.stringify(titel)}}, b: {f: ${JSON.stringify(foto)}}, l: {}}]}, {k: 2, n: "Kontakt", teile: [{t: "kontakt", k: 3, v: 0, g: 0, n: 0, x: {}, b: {}, l: {}}]}]});
      return kundencode(z) + "~" + webCode(web, {name: ${JSON.stringify(name)}, slogan: "", branche: ${JSON.stringify(branche)}, a: ${JSON.stringify(a)}}); })()`, {TextEncoder, TextDecoder, btoa, atob, structuredClone, crypto});
}

export async function stripeNachbau() {
  const sitzungen = {}; let n = 0;
  const s = http.createServer((q, r) => { let k = ""; q.on("data", d => k += d); q.on("end", () => {
    const d = new URLSearchParams(k), gib = (st, j) => { r.writeHead(st, {"Content-Type": "application/json"}); r.end(JSON.stringify(j)); };
    if (q.headers.authorization !== "Bearer sk_test_abc") return gib(401, {error: {type: "auth"}});
    if (q.method === "POST" && q.url === "/v1/checkout/sessions") {
      const id = "cs_test_" + String(++n).padStart(12, "0");
      return gib(200, sitzungen[id] = {id, url: "https://checkout.stripe.com/c/" + id, created: Date.now() / 1000 | 0, status: "open", payment_status: "unpaid", amount_total: +d.get("line_items[0][price_data][unit_amount]"), customer_email: d.get("customer_email"), success_url: d.get("success_url"), metadata: Object.fromEntries([...d].filter(([k]) => k.startsWith("metadata[")).map(([k, w]) => [k.slice(9, -1), w]))});
    }
    const x = sitzungen[q.url.split("/").pop()]; if (!x) return gib(404, {error: {}});
    if (q.method === "POST") for (const [a, b] of d) x.metadata[a.slice(9, -1)] = b;
    gib(200, x);
  }); });
  await new Promise(ok => s.listen(0, "127.0.0.1", ok));
  return {sitzungen, adresse: `http://127.0.0.1:${s.address().port}`, zahle: id => Object.assign(sitzungen[id], {status: "complete", payment_status: "paid"}), ende: () => new Promise(ok => { s.close(ok); s.closeAllConnections(); })};
}
export const unterschrift = (text, geheim, zeit = Date.now() / 1000 | 0) => `t=${zeit},v1=${createHmac("sha256", geheim).update(`${zeit}.${text}`).digest("hex")}`;

/* Kleinstes Postfach, das eine Mail annimmt */
export async function postfachNachbau() {
  const mails = [];
  const s = net.createServer(c => { let daten = null, rest = ""; c.on("error", () => {}); c.write("220 test\r\n"); c.on("data", d => { rest += d; let i;
    while ((i = rest.indexOf("\r\n")) >= 0) { const z = rest.slice(0, i); rest = rest.slice(i + 2);
      if (daten !== null) { if (z === ".") { mails.push(daten); daten = null; c.write("250 ok\r\n"); } else daten += z + "\n"; }
      else if (z === "DATA") { daten = ""; c.write("354 los\r\n"); } else if (/^QUIT/.test(z)) c.end("221 ab\r\n"); else c.write("250 ok\r\n"); } }); });
  await new Promise(ok => s.listen(0, "127.0.0.1", ok));
  return {mails, port: s.address().port, ende: () => new Promise(ok => s.close(ok))};
}

/* Ein laufender Server mit allen Nachbauten. ADRESSE muss zum Port passen, deshalb wird erst ein freier Port gesucht. */
export const SEITEN = {SEITEN_DOMAIN: "localhost", SEITEN_PREIS: "99", SEITEN_ANBIETER: "Studio Test, Testweg 1, 12345 Musterstadt"};
export async function aufbau(t, env = {}, mailfehler = () => false) {
  const {mkdtemp, rm} = await import("node:fs/promises"), {tmpdir} = await import("node:os"), {join} = await import("node:path");
  const probe = net.createServer(); await new Promise(ok => probe.listen(0, "127.0.0.1", ok)); const PORT = probe.address().port; await new Promise(ok => probe.close(ok));
  const stripe = await stripeNachbau(), post = [], cname = {}, DATEN = await mkdtemp(join(tmpdir(), "baukasten-")), O = `http://127.0.0.1:${PORT}`;
  const dienst = await starte({ADRESSE: O, PORT, DATEN, EMPFAENGER: "ich@example.com", ABSENDER: "web@example.com", STRIPE_SCHLUESSEL: "sk_test_abc", STRIPE_TESTADRESSE: stripe.adresse, PREIS: "149.00", GRENZE: "1000", GRENZE_GESAMT: "1000", ...env},
    {...(!env.SMTP && {mail: {async send(m) { if (mailfehler(m)) throw new Error("x"); post.push(m); }}}), cname: async d => cname[d] || []});
  t.after(async () => { await Promise.all([dienst.ende(), stripe.ende()]); await rm(DATEN, {recursive: true}); });
  const ruf = async (weg, felder, {bilder = [], kopf = {}} = {}) => {
    const f = new FormData(); f.append("felder", typeof felder === "string" ? felder : JSON.stringify(felder)); for (const [n, d] of bilder) f.append("bild", new Blob([d]), n);
    const a = await fetch(`${O}/api/${weg}`, {method: "POST", headers: {Origin: O, "X-Baukasten": "1", ...kopf}, body: f}), roh = Buffer.from(await a.arrayBuffer()); let j = {}; try { j = JSON.parse(roh); } catch {}
    return {status: a.status, kopf: a.headers, roh, ...j};
  };
  const wer = {wer: "Mia", mail: "mia@example.org", text: "Hallo", projekt: "Gasthaus Ähre"};
  const bestelle = (mehr = {}, bilder = [["logo.png", PNG], ["eigen-abcd1234.jpg", JPG]]) => ruf("bestellen", {...wer, entwurf: kurzcode(), ton: "aa3300", ablage: "cloudflare", zustimmung: true, ...mehr}, {bilder});
  /* Eine Kundenseite besuchen: gleicher Port, anderer Name */
  const besuche = (wirt, pfad = "/", {method = "GET", kopf = {}, body} = {}) => new Promise((ok, weg) => { const q = http.request({host: "127.0.0.1", port: PORT, path: pfad, method, headers: {Host: `${wirt}:${PORT}`, ...kopf}}, r => { const d = []; r.on("data", x => d.push(x)); r.on("end", () => { const roh = Buffer.concat(d); ok({status: r.statusCode, kopf: r.headers, roh, text: roh.toString()}); }); }); q.on("error", weg); q.end(body); });
  return {besuche, cname, O, PORT, stripe, post, DATEN, dienst, ruf, wer, bestelle};
}
/* Inhalt des unkomprimierten ZIPs: Name → Bytes */
export function entpacke(d) {
  const aus = new Map(); let o = 0;
  while (d.readUInt32LE(o) === 0x04034b50) { const g = d.readUInt32LE(o + 18), n = d.readUInt16LE(o + 26), x = d.readUInt16LE(o + 28), a = o + 30 + n + x; aus.set(d.toString("utf8", o + 30, o + 30 + n), d.subarray(a, a + g)); o = a + g; }
  return aus;
}
