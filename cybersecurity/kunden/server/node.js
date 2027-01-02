/* Derselbe Server ohne Cloudflare: läuft mit Node.js ab Version 22 auf jedem eigenen Rechner oder in Docker.
   Hier steht nur, was Cloudflare sonst mitbringt: Dateien ausliefern, bremsen, Mails verschicken, Bestellungen und Kundenseiten ablegen.
   Anfragen, Zahlung und ZIP stehen unverändert in server.js. Einstellungen kommen aus Umgebungsvariablen, siehe README. */
import http from "node:http";
import {readFileSync, readdirSync, realpathSync} from "node:fs";
import {mkdir, open, readFile, readdir, rename, rm, stat, writeFile} from "node:fs/promises";
import {createHash, randomUUID} from "node:crypto";
import {resolveCname} from "node:dns/promises";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {Readable} from "node:stream";
import {pipeline} from "node:stream/promises";
import {brotliCompressSync, constants, gzipSync} from "node:zlib";
import server from "./server.js";
import {pflege} from "./online.js";

const SEITE = fileURLToPath(new URL("../seite/", import.meta.url));
const ARTEN = {html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", txt: "text/plain; charset=utf-8", woff2: "font/woff2", webp: "image/webp"};

/* ---------- Dateien ---------- */
/* Alle Dateien liegen beim Start im Speicher. Was nicht in der Liste steht, gibt es nicht, also auch keine Pfadtricks. */
function ladeSeite(ordner = SEITE) {
  const liste = new Map(), regeln = [];
  for (const e of readdirSync(ordner, {recursive: true, withFileTypes: true})) {
    if (!e.isFile()) continue;
    const voll = join(e.parentPath, e.name), pfad = "/" + voll.slice(ordner.length).replaceAll("\\", "/"), art = ARTEN[e.name.split(".").pop()];
    if (pfad === "/_headers" || !art) continue;
    const daten = readFileSync(voll);
    /* Nur die festen Textdateien werden gepackt, einmal beim Start. Antworten mit Kundendaten bleiben ungepackt. */
    const gepackt = /^text\//.test(art) && {br: brotliCompressSync(daten, {params: {[constants.BROTLI_PARAM_QUALITY]: 9}}), gzip: gzipSync(daten, {level: 9})};
    liste.set(pfad, {daten, art, gepackt, marke: `"${createHash("sha256").update(daten).digest("hex").slice(0, 32)}"`});
  }
  liste.set("/", liste.get("/index.html"));
  /* Dieselben Kopfzeilen wie bei Cloudflare, damit es nur eine Quelle dafür gibt */
  for (const z of readFileSync(join(ordner, "_headers"), "utf8").split("\n")) {
    if (/^\S/.test(z)) regeln.push({anfang: z.trim().replace(/\*$/, ""), kopf: []});
    else if (z.trim()) { const i = z.indexOf(":"); regeln.at(-1).kopf.push([z.slice(0, i).trim(), z.slice(i + 1).trim()]); }
  }
  return {liste, kopf: pfad => regeln.filter(r => pfad.startsWith(r.anfang)).flatMap(r => r.kopf)};
}
function datei(seite, anfrage) {
  let {pathname} = new URL(anfrage.url); try { pathname = decodeURIComponent(pathname); } catch {}
  const d = seite.liste.get(pathname), kopf = new Headers([["Cache-Control", "public, max-age=0, must-revalidate"]]);
  for (const [k, w] of seite.kopf(pathname)) kopf.set(k, w);
  if (!/^(GET|HEAD)$/.test(anfrage.method)) return new Response(null, {status: 405, headers: kopf});
  if (!d) { kopf.set("Content-Type", ARTEN.txt); return new Response("Diese Seite gibt es nicht.", {status: 404, headers: kopf}); }
  const will = (anfrage.headers.get("Accept-Encoding") || "").toLowerCase(), wie = d.gepackt && ["br", "gzip"].find(w => new RegExp(`(^|[, ])${w}\\b(?!\\s*;\\s*q=0(\\.0*)?\\s*(,|$))`).test(will)), daten = wie ? d.gepackt[wie] : d.daten, marke = wie ? d.marke.replace(/"$/, `-${wie}"`) : d.marke;
  kopf.set("Content-Type", d.art); kopf.set("ETag", marke);
  if (d.gepackt) kopf.set("Vary", "Accept-Encoding"); if (wie) kopf.set("Content-Encoding", wie);
  if (anfrage.headers.get("If-None-Match") === marke) return new Response(null, {status: 304, headers: kopf});
  kopf.set("Content-Length", String(daten.length));
  return new Response(anfrage.method === "HEAD" ? null : daten, {headers: kopf});
}

/* ---------- Bremse: höchstens grenze Anfragen je Minute und Schlüssel ---------- */
function bremse(grenze) {
  let minute = 0, zaehler = new Map();
  return {async limit({key}) {
    const jetzt = Math.floor(Date.now() / 60000); if (jetzt !== minute) { minute = jetzt; zaehler = new Map(); }
    const n = (zaehler.get(key) || 0) + 1; zaehler.set(key, n);
    return {success: n <= grenze};
  }};
}

/* ---------- Ablage: eine Datei je Eintrag. Die ersten acht Bytes sagen, wann er verfällt. ---------- */
const NAMEN = /^(bestellung-[0-9a-f]{64}|(seite|platz)-[a-z0-9-]{1,40}|(zugang|zahlung)-[0-9a-f]{64}|adresse-[a-z0-9.-]{1,100}|zaehler-\d{4,6}|bild-[a-z0-9-]{1,40}-(logo\.png|eigen-[a-z0-9]{8}\.jpg))$/;
function ablage(ordner) {
  const ort = name => { if (!NAMEN.test(name)) throw new Error("Name"); return join(ordner, name); };
  const lies = async name => { try { return await readFile(ort(name)); } catch (f) { if (f.code === "ENOENT") return null; throw f; } };
  const ende = d => Number(d.readBigUInt64BE(0));
  return {
    async put(name, daten, {expirationTtl = 31 * 86400} = {}) {
      const ziel = ort(name), tmp = join(ordner, randomUUID() + ".tmp"), kopf = Buffer.alloc(8); kopf.writeBigUInt64BE(BigInt(Date.now() + expirationTtl * 1000));
      await mkdir(ordner, {recursive: true, mode: 0o700}); await writeFile(tmp, Buffer.concat([kopf, new Uint8Array(daten)]), {mode: 0o600}); await rename(tmp, ziel);
    },
    async get(name) { const d = await lies(name); return !d || d.length < 8 || ende(d) < Date.now() ? null : d.buffer.slice(d.byteOffset + 8, d.byteOffset + d.length); },
    async delete(name) { await rm(ort(name), {force: true}); },
    async list({prefix}) { return {keys: (await readdir(ordner).catch(() => [])).filter(n => n.startsWith(prefix) && NAMEN.test(n)).map(name => ({name})), list_complete: true}; },
    /* Räumt auf, was verfallen ist, und Reste abgebrochener Schreibvorgänge */
    async raeume(jetzt = Date.now()) {
      for (const n of await readdir(ordner).catch(() => [])) {
        if (NAMEN.test(n)) { const d = await open(join(ordner, n)).catch(() => null); if (!d) continue; const k = Buffer.alloc(8), {bytesRead} = await d.read(k, 0, 8, 0); await d.close(); if (bytesRead === 8 && ende(k) < jetzt) await rm(join(ordner, n), {force: true}); }
        else if (/\.tmp$/.test(n) && jetzt - (await stat(join(ordner, n)).catch(() => ({mtimeMs: jetzt}))).mtimeMs > 864e5) await rm(join(ordner, n), {force: true});
      }
    }
  };
}

/* ---------- Mail über das eigene Postfach ---------- */
async function postfach(adresse) {
  const {createTransport} = await import("nodemailer");
  const t = createTransport(adresse, {}), sicher = adresse.startsWith("smtps:") || /^smtp:\/\/(localhost|127\.0\.0\.1)[:/]/.test(adresse);
  if (!sicher) t.options.requireTLS = true; /* ohne Verschlüsselung geht nichts hinaus */
  return {send: m => t.sendMail({from: {name: m.from.name, address: m.from.email}, to: m.to, replyTo: m.replyTo, subject: m.subject, text: m.text,
    attachments: (m.attachments || []).map(a => ({filename: a.filename, contentType: a.type, content: Buffer.from(a.content)})), disableFileAccess: true, disableUrlAccess: true})};
}

/* ---------- Start ---------- */
export async function starte(env = process.env, {mail, cname} = {}) {
  const adresse = (env.ADRESSE || "").replace(/\/$/, ""), hinterProxy = env.HINTER_PROXY === "1";
  if (!/^(https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/i.test(adresse)) throw new Error("ADRESSE fehlt oder ist ungültig, z. B. https://baukasten.example.com");
  const seite = ladeSeite(), speicher = ablage(env.DATEN || fileURLToPath(new URL("../daten/", import.meta.url)));
  const {EMPFAENGER, ABSENDER, STRIPE_SCHLUESSEL, STRIPE_MELDUNG, STRIPE_TESTADRESSE, PREIS, WAEHRUNG, SICHERHEITSKONTAKT, SEITEN_DOMAIN, SEITEN_PREIS, SEITEN_MONATE, SEITEN_ANBIETER, GESPERRT, NACHKAUF_PREIS, ZAEHLER} = env;
  const umgebung = {EMPFAENGER, ABSENDER, STRIPE_SCHLUESSEL, STRIPE_MELDUNG, STRIPE_TESTADRESSE, PREIS, WAEHRUNG, SICHERHEITSKONTAKT, SEITEN_DOMAIN, SEITEN_PREIS, SEITEN_MONATE, SEITEN_ANBIETER, GESPERRT, NACHKAUF_PREIS, ZAEHLER, ADRESSE: adresse,
    CNAME: cname || (d => resolveCname(d).catch(() => [])),
    ASSETS: {fetch: async a => datei(seite, a instanceof Request ? a : new Request(a))}, BREMSE: bremse(+env.GRENZE || 6), BREMSE_GESAMT: bremse(+env.GRENZE_GESAMT || 60), ABLAGE: speicher, MAIL: mail || (env.SMTP ? await postfach(env.SMTP) : undefined)};

  const dienst = http.createServer({requestTimeout: 120000, headersTimeout: 20000, maxHeaderSize: 16384}, async (q, r) => {
    try {
      if (!q.url.startsWith("/")) { r.writeHead(400).end(); return; }
      const kopf = new Headers();
      for (let i = 0; i < q.rawHeaders.length; i += 2) kopf.append(q.rawHeaders[i], q.rawHeaders[i + 1]);
      /* Die Adresse des Anschlusses kommt nie vom Besucher, höchstens vom eigenen Proxy davor. */
      kopf.set("CF-Connecting-IP", (hinterProxy && (q.headers["x-forwarded-for"] || "").split(",").pop().trim()) || q.socket.remoteAddress || "");
      const mitInhalt = !/^(GET|HEAD)$/.test(q.method), anfrage = new Request(adresse + q.url, {method: q.method, headers: kopf, ...(mitInhalt && {body: Readable.toWeb(q), duplex: "half"})});
      /* WIRT: unter welchem Namen der Besucher kommt. INTERN: direkt aus dem eigenen Netz, nicht über den Proxy. */
      const a = await server.fetch(anfrage, {...umgebung, WIRT: (q.headers.host || "").toLowerCase().replace(/:\d+$/, ""), INTERN: !q.headers["x-forwarded-for"]});
      const antwort = Object.fromEntries(a.headers); if (!q.complete) antwort.connection = "close";
      r.writeHead(a.status, antwort);
      if (a.body) await pipeline(Readable.fromWeb(a.body), r); else r.end();
    } catch (f) {
      if (f?.code !== "ERR_STREAM_PREMATURE_CLOSE") console.error("Unerwartet:", f?.code || f?.name || "Fehler");
      if (!r.headersSent) r.writeHead(500, {"Content-Type": ARTEN.txt}); r.end();
    }
  });
  const putze = () => speicher.raeume().then(() => pflege(umgebung)).catch(f => console.error("Aufräumen fehlgeschlagen:", f?.name));
  const putzen = setInterval(putze, 6 * 36e5); putzen.unref(); putze();
  await new Promise((ok, weg) => dienst.once("error", weg).listen(env.PORT === undefined ? 8080 : +env.PORT, env.HOST || "127.0.0.1", ok));
  return {port: dienst.address().port, ende: () => new Promise(ok => { clearInterval(putzen); dienst.close(ok); dienst.closeIdleConnections(); }), speicher, umgebung};
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {port, ende} = await starte();
  console.log(`Web-Baukasten läuft auf Port ${port}`);
  for (const s of ["SIGTERM", "SIGINT"]) process.once(s, () => ende().then(() => process.exit(0)));
}
