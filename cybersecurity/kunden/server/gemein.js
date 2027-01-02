/* Was server.js und online.js gemeinsam brauchen: Eingaben prüfen, bremsen, Mails, Stripe, verschlüsselte Ablage. */
import {pruefeEntwurf} from "./generator.js";

const MB = 1024 * 1024, GRENZE = 10 * MB, BILDER = 24, TAGE = 30, LAENGER = 365 /* so viele Tage bleibt ein Entwurf länger liegen, wenn sich die Frist verlängern lässt */, KENNUNG = /^cs_(live|test)_\w{10,200}$/;
const KOPF = {
  "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'", "Cross-Origin-Resource-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000"
};
const json = (status, daten) => new Response(JSON.stringify(daten), {status, headers: {...KOPF, "Content-Type": "application/json; charset=utf-8"}});
/* Abbruch mit einer Meldung, die der Kunde sehen darf. Alles andere endet als Fehler 500 ohne Einzelheiten. */
class Halt extends Error { constructor(status, fehler, mehr = {}) { super(fehler); this.status = status; this.antwort = () => json(status, {fehler, ...mehr}); } }

/* ---------- Eingaben ---------- */
/* Eine Zeile ohne Steuerzeichen */
const zeile = (w, max) => [...(typeof w === "string" ? w : "").replace(/[\p{C}\s]+/gu, " ").trim()].slice(0, max).join("");
const istMail = w => typeof w === "string" && w.length <= 120 && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(w);

function vomSelbenHaus(anfrage) {
  const woher = anfrage.headers.get("Sec-Fetch-Site");
  if (anfrage.headers.get("Origin") !== new URL(anfrage.url).origin || (woher && woher !== "same-origin") || anfrage.headers.get("X-Baukasten") !== "1")
    throw new Halt(403, "Diese Anfrage kommt nicht von der eigenen Seite.");
}
/* Liest höchstens grenze Bytes, auch wenn die angegebene Länge nicht stimmt. */
async function lies(anfrage, grenze) {
  if (+anfrage.headers.get("Content-Length") > grenze) throw new Halt(413, "Die Anfrage ist zu groß.");
  const teile = []; let laenge = 0;
  for await (const stueck of anfrage.body || []) { laenge += stueck.byteLength; if (laenge > grenze) throw new Halt(413, "Die Anfrage ist zu groß."); teile.push(stueck); }
  return new Blob(teile);
}
async function formular(anfrage) {
  const art = anfrage.headers.get("Content-Type") || "";
  if (!/^multipart\/form-data;/i.test(art)) throw new Halt(415, "Falsches Format");
  const roh = await lies(anfrage, GRENZE);
  let f, felder;
  try { f = await new Response(roh, {headers: {"Content-Type": art}}).formData(); felder = JSON.parse(f.get("felder")); } catch { throw new Halt(400, "Die Anfrage ist unvollständig."); }
  if (!felder || typeof felder !== "object" || Array.isArray(felder)) throw new Halt(400, "Die Anfrage ist unvollständig.");
  return {felder, bilder: await bilder(f.getAll("bild"))};
}
/* Logo und eigene Fotos: nur bekannte Namen, nur echte PNG und JPEG, begrenzte Größe */
async function bilder(liste) {
  const aus = new Map();
  if (liste.length > BILDER + 1) throw new Halt(422, `Bitte nehmen Sie höchstens ${BILDER} eigene Fotos.`);
  for (const b of liste) {
    if (typeof b === "string" || !/^(logo\.png|eigen-[a-z0-9]{8}\.jpg)$/.test(b.name) || !b.size || b.size > 2 * MB) throw new Halt(400, "Eines der Bilder lässt sich nicht verarbeiten.");
    const d = new Uint8Array(await b.arrayBuffer()), beginnt = z => z.every((x, i) => d[i] === x);
    if (!(b.name.endsWith(".png") ? beginnt([137, 80, 78, 71, 13, 10, 26, 10]) : beginnt([255, 216, 255]))) throw new Halt(400, "Eines der Bilder lässt sich nicht verarbeiten.");
    aus.set(b.name, d);
  }
  return aus;
}
function angaben(f) {
  const name = zeile(f.wer, 80), mail = zeile(f.mail, 121);
  const text = (typeof f.text === "string" ? f.text : "").replace(/\r\n/g, "\n").replace(/[^\P{C}\n]/gu, "").trim();
  if (!name) throw new Halt(422, "Bitte tragen Sie Ihren Namen ein.", {feld: "wer"});
  if (!istMail(mail)) throw new Halt(422, "Bitte prüfen Sie Ihre E-Mail-Adresse.", {feld: "mail"});
  if (!text || text.length > 150000) throw new Halt(422, "Die Anfrage ist leer oder zu lang.");
  return {name, mail, text};
}
/* Bei IPv6 zählt das ganze /64-Netz, sonst ließe sich die Bremse durch Adresswechsel umgehen. */
const anschluss = ip => ip.includes(":") ? ip.split("::")[0].split(":").slice(0, 4).join(":") : ip;
async function bremse(umgebung, anfrage, zweck) {
  const schluessel = `${zweck} ${anschluss(anfrage.headers.get("CF-Connecting-IP") || "")}`;
  const [person, alle] = await Promise.all([umgebung.BREMSE.limit({key: schluessel}), umgebung.BREMSE_GESAMT.limit({key: zweck})]);
  if (!person.success || !alle.success) throw new Halt(429, "Das waren viele Anfragen kurz hintereinander. Bitte versuchen Sie es in ein paar Minuten noch einmal.");
}
const nummer = (art, stellen) => `${art}-${new Date().toISOString().slice(2, 10).replaceAll("-", "")}-${[...crypto.getRandomValues(new Uint8Array(stellen))].map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase()}`;

/* ---------- Einstellungen ---------- */
function einstellungen(u) {
  const an = (u.EMPFAENGER || "").trim(), von = (u.ABSENDER || "").trim(), schluessel = (u.STRIPE_SCHLUESSEL || "").trim(), waehrung = (u.WAEHRUNG || "EUR").toUpperCase(), cent = Math.round(+u.PREIS * 100) || 0;
  /* Nur für Tests am eigenen Rechner lässt sich die Adresse des Zahlungsdienstes ändern. */
  const stripe = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(u.STRIPE_TESTADRESSE || "") ? u.STRIPE_TESTADRESSE : "https://api.stripe.com";
  const mail = istMail(an) && istMail(von) && !!u.MAIL;
  const kasse = mail && !!u.ABLAGE && /^(sk|rk)_(live|test)_\w+$/.test(schluessel) && /^(EUR|CHF)$/.test(waehrung);
  /* Webseiten von Kunden auf diesem Server: unter welcher Domain, für wie lange, zu welchem Preis, und wer steht als Anbieter in deren Datenschutzerklärung? */
  const domain = (u.SEITEN_DOMAIN || "").trim().toLowerCase(), onlineCent = Math.round(+u.SEITEN_PREIS * 100) || 0, monate = Math.min(36, Math.max(1, Math.round(+u.SEITEN_MONATE) || 12)), wirt = zeile(u.SEITEN_ANBIETER, 300);
  const eigen = (u.ADRESSE || "").match(/^https?:\/\/([a-z0-9.-]+)(:\d+)?\/?$/i)?.[1].toLowerCase() || ""; /* der Baukasten selbst */
  const kauf = kasse && cent >= 50, nochmal = Math.round(+u.NACHKAUF_PREIS * 100) || 0;
  return {an, von, schluessel, waehrung, cent, stripe, mail, kasse, kauf, nachkauf: kauf && nochmal >= 50 ? nochmal : 0, zaehler: mail && !!u.ABLAGE && u.ZAEHLER === "1", domain, eigen, onlineCent, monate, wirt, online: kasse && !!eigen && onlineCent >= 50 && !!wirt && /^(localhost|([a-z0-9-]+\.)+[a-z]{2,})$/.test(domain)};
}
const geld = (cent, w) => new Intl.NumberFormat("de-DE", {style: "currency", currency: w}).format(cent / 100);

/* ---------- E-Mail ---------- */
async function sende(u, e, {an, antwort, betreff, text, name = "Web-Baukasten", dabei = new Map()}) {
  try {
    await u.MAIL.send({to: an, from: {name, email: e.von}, replyTo: antwort, subject: betreff, text,
      attachments: [...dabei].map(([filename, d]) => ({disposition: "attachment", filename, type: filename.endsWith(".png") ? "image/png" : "image/jpeg", content: d.buffer}))});
    return true;
  } catch (f) { console.error("Mailversand:", f?.code || f?.name || "Fehler"); return false; }
}

/* ---------- Stripe ---------- */
async function stripe(e, weg, daten, einmalig) {
  const flach = (o, vor = "") => Object.entries(o).flatMap(([k, w]) => { const n = vor ? `${vor}[${k}]` : k; return w && typeof w === "object" ? flach(w, n) : [[n, String(w)]]; });
  let a, r;
  try {
    a = await fetch(`${e.stripe}/v1/${weg}`, {method: daten ? "POST" : "GET", redirect: "manual", signal: AbortSignal.timeout(20000),
      headers: {Authorization: `Bearer ${e.schluessel}`, "Stripe-Version": "2024-06-20", ...(daten && {"Content-Type": "application/x-www-form-urlencoded"}), ...(einmalig && {"Idempotency-Key": einmalig})},
      body: daten && new URLSearchParams(flach(daten))});
    r = await a.json();
  } catch (f) { console.error("Stripe:", f?.name || "Fehler"); }
  if (a?.status === 200 && r && typeof r === "object") return r;
  if (a) console.error("Stripe:", a.status, r?.error?.code || r?.error?.type || "");
  throw a?.status === 404 ? new Halt(404, "Diese Bestellung gibt es nicht.") : new Halt(502, "Der Zahlungsdienst antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal.");
}

/* Legt eine Zahlung an. Der Preis kommt immer vom Server, nie aus dem Browser. */
async function zurKasse(e, {nr, mail, seite, cent, name, beschreibung, marken, frist, zurueck, einmalig = nr}) {
  const m = {quelle: "web-baukasten", nummer: nr, ...marken};
  const s = await stripe(e, "checkout/sessions", {
    mode: "payment", locale: "de", customer_email: mail, client_reference_id: nr, ...(frist && {expires_at: Math.floor(Date.now() / 1000) + frist}),
    success_url: zurueck || seite + "?bezahlt={CHECKOUT_SESSION_ID}#briefing", cancel_url: seite + "?abgebrochen=1#briefing",
    line_items: {0: {quantity: 1, price_data: {currency: e.waehrung.toLowerCase(), unit_amount: cent, product_data: {name, description: beschreibung}}}},
    metadata: m, payment_intent_data: {metadata: m}
  }, einmalig);
  if (typeof s.url !== "string" || typeof s.id !== "string") throw new Halt(502, "Der Zahlungsdienst antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal.");
  return s;
}

/* ---------- Entwurf ---------- */
/* Prüft den Entwurf. Übrig bleibt nur, was der Baukasten kennt. */
function entwurf(f) {
  const e = typeof f.entwurf === "string" && f.entwurf.length < 150000 && pruefeEntwurf(f.entwurf);
  if (!e) throw new Halt(422, "Der Entwurf ist unvollständig. Laden Sie die Seite neu und versuchen Sie es noch einmal.");
  return {...e, ton: /^[0-9a-f]{6}$/.test(f.ton || "") ? f.ton : "000000", ziel: ["einfach", "webspace"].includes(f.ablage) ? f.ablage : "cloudflare"};
}

/* ---------- Ablage der Bestellungen ---------- */
/* Name und Schlüssel entstehen beide aus der Kennung der Zahlung. Wer nur die Ablage sieht, kann nichts damit anfangen:
   Er kennt weder die Bestellung noch den Inhalt. Zugleich gehört jede Zahlung damit zu genau einem Entwurf. */
const enc = new TextEncoder();
async function fach(id) {
  const kern = await crypto.subtle.importKey("raw", enc.encode(id), "HKDF", false, ["deriveBits", "deriveKey"]);
  const art = info => ({name: "HKDF", hash: "SHA-256", salt: enc.encode("web-baukasten"), info: enc.encode(info)});
  const name = new Uint8Array(await crypto.subtle.deriveBits(art("name"), kern, 256));
  return {name: "bestellung-" + [...name].map(b => b.toString(16).padStart(2, "0")).join(""), schluessel: await crypto.subtle.deriveKey(art("inhalt"), kern, {name: "AES-GCM", length: 256}, false, ["encrypt", "decrypt"])};
}
/* ab: Beginn der Frist in Sekunden. So verlängert eine spätere Änderung die Frist nicht.
   Aufbau: 12 Byte Zufall, dann verschlüsselt: 4 Byte Länge, Angaben als JSON, die Bilder hintereinander */
async function lege(u, id, felder, dabei, ab = Date.now() / 1000) {
  const {name, schluessel} = await fach(id), tage = TAGE + 1 + (einstellungen(u).nachkauf ? LAENGER : 0), kopf = enc.encode(JSON.stringify({felder, bilder: [...dabei].map(([n, d]) => [n, d.length])}));
  const laenge = new Uint8Array(4); new DataView(laenge.buffer).setUint32(0, kopf.length);
  const klar = await new Blob([laenge, kopf, ...dabei.values()]).arrayBuffer(), iv = crypto.getRandomValues(new Uint8Array(12));
  const geheim = await crypto.subtle.encrypt({name: "AES-GCM", iv}, schluessel, klar);
  await u.ABLAGE.put(name, await new Blob([iv, geheim]).arrayBuffer(), {expirationTtl: Math.max(3600, Math.ceil(ab + tage * 86400 - Date.now() / 1000))});
}
async function nimm(u, id) {
  const {name, schluessel} = await fach(id), d = await u.ABLAGE.get(name, "arrayBuffer");
  if (!d) return null;
  const klar = new Uint8Array(await crypto.subtle.decrypt({name: "AES-GCM", iv: new Uint8Array(d, 0, 12)}, schluessel, new Uint8Array(d, 12)));
  const ende = 4 + new DataView(klar.buffer).getUint32(0), {felder, bilder: liste} = JSON.parse(new TextDecoder().decode(klar.subarray(4, ende)));
  let ort = ende; const dabei = new Map(liste.map(([n, l]) => [n, klar.slice(ort, ort += l)]));
  return {felder, dabei};
}

/* Logo und Fotos als Text, damit sich ein Entwurf in jedem Browser wieder öffnen lässt */
const alsText64 = dabei => Object.fromEntries([...dabei].map(([n, d]) => { let t = ""; for (let i = 0; i < d.length; i += 32768) t += String.fromCharCode(...d.subarray(i, i + 32768)); return [n, btoa(t)]; }));

export {MB, TAGE, KENNUNG, KOPF, json, Halt, zeile, istMail, vomSelbenHaus, lies, formular, angaben, bremse, nummer, einstellungen, geld, sende, stripe, zurKasse, entwurf, enc, fach, lege, nimm, alsText64};
