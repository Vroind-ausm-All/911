/* Server des Web-Baukastens. Keine fremden Bibliotheken, nur Web-Standards (Request, Response, Web Crypto).
   Läuft deshalb unverändert auf Cloudflare Workers und über node.js auf jedem eigenen Server.

   GET  /api/status      sagt, was eingerichtet ist
   POST /api/anfrage     schickt eine Anfrage als E-Mail an dich
   POST /api/bestellen   legt die Zahlung bei Stripe an
   POST /api/abholen     prüft die Zahlung und baut dann das ZIP
   POST /api/stripe      Meldung von Stripe über Zahlungen, für die Bestätigung an den Kunden

   Gespeichert wird nur eins: der Entwurf einer Bestellung, verschlüsselt und höchstens 31 Tage. Den Schlüssel
   dazu kennen nur der Käufer und das Stripe-Konto. Anfragen und IP-Adressen werden nicht gespeichert. */
import {baueWebseite, pruefeEntwurf} from "./generator.js";

const MB = 1024 * 1024, GRENZE = 10 * MB, BILDER = 24, TAGE = 30, KENNUNG = /^cs_(live|test)_\w{10,200}$/;
const KOPF = {
  "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'", "Cross-Origin-Resource-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000"
};
const json = (status, daten) => new Response(JSON.stringify(daten), {status, headers: {...KOPF, "Content-Type": "application/json; charset=utf-8"}});
/* Abbruch mit einer Meldung, die der Kunde sehen darf. Alles andere endet als Fehler 500 ohne Einzelheiten. */
class Halt extends Error { constructor(status, fehler, mehr = {}) { super(fehler); this.antwort = () => json(status, {fehler, ...mehr}); } }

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
  if (liste.length > BILDER + 1) throw new Halt(422, `Bitte nimm höchstens ${BILDER} eigene Fotos.`);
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
  return {an, von, schluessel, waehrung, cent, stripe, mail, kauf: mail && !!u.ABLAGE && /^(sk|rk)_(live|test)_\w+$/.test(schluessel) && cent >= 50 && /^(EUR|CHF)$/.test(waehrung)};
}
const geld = (cent, w) => new Intl.NumberFormat("de-DE", {style: "currency", currency: w}).format(cent / 100);

/* ---------- E-Mail ---------- */
async function sende(u, e, {an, antwort, betreff, text, dabei = new Map()}) {
  try {
    await u.MAIL.send({to: an, from: {name: "Web-Baukasten", email: e.von}, replyTo: antwort, subject: betreff, text,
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

/* ---------- Entwurf ---------- */
/* Prüft den Entwurf. Übrig bleibt nur, was der Baukasten kennt. */
function entwurf(f) {
  const e = typeof f.entwurf === "string" && f.entwurf.length < 150000 && pruefeEntwurf(f.entwurf);
  if (!e) throw new Halt(422, "Der Entwurf ist unvollständig. Lade die Seite neu und versuche es noch einmal.");
  return {...e, ton: /^[0-9a-f]{6}$/.test(f.ton || "") ? f.ton : "000000", ziel: f.ablage === "webspace" ? "webspace" : "cloudflare"};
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
/* Aufbau: 12 Byte Zufall, dann verschlüsselt: 4 Byte Länge, Angaben als JSON, die Bilder hintereinander */
async function lege(u, id, felder, dabei) {
  const {name, schluessel} = await fach(id), kopf = enc.encode(JSON.stringify({felder, bilder: [...dabei].map(([n, d]) => [n, d.length])}));
  const laenge = new Uint8Array(4); new DataView(laenge.buffer).setUint32(0, kopf.length);
  const klar = await new Blob([laenge, kopf, ...dabei.values()]).arrayBuffer(), iv = crypto.getRandomValues(new Uint8Array(12));
  const geheim = await crypto.subtle.encrypt({name: "AES-GCM", iv}, schluessel, klar);
  await u.ABLAGE.put(name, await new Blob([iv, geheim]).arrayBuffer(), {expirationTtl: (TAGE + 1) * 86400});
}
async function nimm(u, id) {
  const {name, schluessel} = await fach(id), d = await u.ABLAGE.get(name, "arrayBuffer");
  if (!d) return null;
  const klar = new Uint8Array(await crypto.subtle.decrypt({name: "AES-GCM", iv: new Uint8Array(d, 0, 12)}, schluessel, new Uint8Array(d, 12)));
  const ende = 4 + new DataView(klar.buffer).getUint32(0), {felder, bilder: liste} = JSON.parse(new TextDecoder().decode(klar.subarray(4, ende)));
  let ort = ende; const dabei = new Map(liste.map(([n, l]) => [n, klar.slice(ort, ort += l)]));
  return {felder, dabei};
}

/* ---------- Wege ---------- */
async function anfragen(anfrage, u, e) {
  const {felder: f, bilder: dabei} = await formular(anfrage);
  /* Unsichtbares Feld: Menschen lassen es leer, Spamprogramme füllen es aus. */
  if (f.firma2) return json(200, {ok: true, nummer: "A-0"});
  if (!e.mail) throw new Halt(503, "Der Versand ist noch nicht eingerichtet.");
  const {name, mail, text} = angaben(f), nr = nummer("A", 3), kauf = f.weg === "kauf";
  const ok = await sende(u, e, {an: e.an, antwort: mail, dabei, betreff: `${kauf ? "Kaufanfrage" : "Anfrage"} ${nr}: ${zeile(f.projekt, 60)}`, text:
    `${kauf ? "Neue Kaufanfrage" : "Neue Anfrage"} aus dem Web-Baukasten, Vorgang ${nr}\nMit „Antworten“ schreibst du direkt an ${name}.\n`
    + (kauf ? "Diese ganze Nachricht in der Werkstatt unter „Angebot“ einfügen, Rechnung schicken und nach der Zahlung die Webseite als ZIP laden.\n" : "Für das Angebot: diese ganze Nachricht kopieren und in der Werkstatt unter „Angebot“ einfügen.\n")
    + (dabei.size ? "Die Bilder im Anhang dort unter „Bilder aus der Mail laden“ auswählen.\n" : "") + `\n${text}\n\nVorgang\n${nr}\n`});
  if (!ok) throw new Halt(502, "Der Server konnte die Nachricht nicht versenden.");
  return json(200, {ok: true, nummer: nr, bilder: dabei.size});
}

async function bestellen(anfrage, u, e) {
  const {felder: f, bilder: dabei} = await formular(anfrage);
  if (f.firma2) throw new Halt(403, "Die Bestellung wurde nicht angenommen.");
  if (!e.kauf) throw new Halt(503, "Der direkte Kauf ist noch nicht eingerichtet.");
  const {name, mail, text} = angaben(f);
  if (f.zustimmung !== true) throw new Halt(422, "Bitte bestätige die Bedingungen.", {feld: "agb"});
  entwurf(f);
  const nr = nummer("B", 4), seite = new URL(anfrage.url).origin + "/", projekt = zeile(f.projekt, 60) || "neue Webseite";
  const marken = {quelle: "web-baukasten", nummer: nr};
  const s = await stripe(e, "checkout/sessions", {
    mode: "payment", locale: "de", customer_email: mail, client_reference_id: nr,
    success_url: seite + "?bezahlt={CHECKOUT_SESSION_ID}#briefing", cancel_url: seite + "?abgebrochen=1#briefing",
    line_items: {0: {quantity: 1, price_data: {currency: e.waehrung.toLowerCase(), unit_amount: e.cent, product_data: {name: `Webseite als Code: ${projekt}`, description: `Bestellung ${nr}, Download direkt nach der Zahlung`}}}},
    metadata: marken, payment_intent_data: {metadata: marken}
  }, nr);
  if (typeof s.url !== "string" || typeof s.id !== "string") throw new Halt(502, "Der Zahlungsdienst antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal.");
  /* Erst ablegen, dann zur Zahlung: Ohne gespeicherten Entwurf darf niemand bezahlen. */
  await lege(u, s.id, {entwurf: f.entwurf, ton: f.ton, ablage: f.ablage}, dabei);
  await sende(u, e, {an: e.an, antwort: mail, dabei, betreff: `Bestellung ${nr} begonnen: ${projekt}`, text:
    `Bestellung ${nr} aus dem Web-Baukasten, ${geld(e.cent, e.waehrung)}\n${name} ist gerade zur Zahlung weitergegangen. Ob bezahlt wurde, siehst du bei Stripe unter der Bestellnummer. Der Download läuft danach von selbst.\nKlappt etwas nicht: diese Nachricht in der Werkstatt unter „Angebot“ einfügen und die Webseite dort als ZIP laden.\nBedingungen und sofortiger Beginn bestätigt am ${new Intl.DateTimeFormat("de-DE", {dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin"}).format()} Uhr.\n\n${text}\n\nVorgang\n${nr}\n`});
  return json(200, {ok: true, nummer: nr, sitzung: s.id, url: s.url});
}

/* Die Bestätigung geht nur einmal hinaus, mit einem Link, der in jedem Browser funktioniert. */
async function bestaetige(s, u, e, seite) {
  const m = s.metadata, kunde = s.customer_details?.email || s.customer_email;
  if (m.geliefert || !istMail(kunde)) return;
  await stripe(e, `checkout/sessions/${s.id}`, {metadata: {geliefert: new Date().toISOString()}});
  const nr = zeile(m.nummer, 20), text = `Danke für Ihre Bestellung.\n\nBestellung: ${nr}\nBezahlt: ${geld(s.amount_total, e.waehrung)}\n\nHier laden Sie Ihre Webseite als ZIP-Datei, auch auf einem anderen Gerät:\n${seite}?bezahlt=${s.id}#briefing\n\nDer Link gilt ${TAGE} Tage. Wer ihn hat, kann die Dateien laden, geben Sie ihn also nicht weiter.\n\nSie haben zugestimmt, dass die Lieferung sofort beginnt, und bestätigt, dass Ihr Widerrufsrecht damit erlischt.\n\nKlappt etwas nicht, antworten Sie einfach auf diese Nachricht.\n`;
  if (!await sende(u, e, {an: kunde, antwort: e.an, betreff: `Ihre Webseite, Bestellung ${nr}`, text}))
    await sende(u, e, {an: e.an, antwort: kunde, betreff: `Bitte weiterleiten: Bestätigung für Bestellung ${nr}`, text: `Diese Bestätigung kam bei ${kunde} nicht an. Bitte schick sie selbst.\n\n${text}`});
}
const meldetStripe = u => /^whsec_\w+$/.test(u.STRIPE_MELDUNG || "");

async function abholen(anfrage, u, e) {
  const {felder: {sitzung: id}} = await formular(anfrage), adresse = new URL(anfrage.url);
  if (!e.kauf) throw new Halt(503, "Der direkte Kauf ist noch nicht eingerichtet.");
  if (typeof id !== "string" || !KENNUNG.test(id)) throw new Halt(400, "Diese Bestellung gibt es nicht.");
  const s = await stripe(e, `checkout/sessions/${id}`), m = s.metadata || {}, nr = {nummer: zeile(m.nummer, 20)};
  if (m.quelle !== "web-baukasten") throw new Halt(404, "Diese Bestellung gibt es nicht.");
  if (s.payment_status !== "paid") throw new Halt(402, s.status === "complete" ? "Ihre Zahlung ist unterwegs, aber noch nicht bestätigt. Schauen Sie später noch einmal hier vorbei." : "Diese Bestellung ist noch nicht bezahlt.", {offen: s.status === "open", verfallen: s.status === "expired", ...nr});
  if (!(s.created > Date.now() / 1000 - TAGE * 86400)) throw new Halt(410, `Der Download war ${TAGE} Tage lang möglich. Bitte melden Sie sich kurz, dann bekommen Sie die Dateien noch einmal.`, nr);
  const da = await nimm(u, id);
  if (!da) throw new Halt(503, "Ihre Zahlung ist da, Ihre Webseite wird noch bereitgestellt. Bitte versuchen Sie es in einer Minute noch einmal. Klappt es dann nicht, melden Sie sich kurz mit der Bestellnummer.", nr);
  const w = entwurf(da.felder), logo = da.dabei.get("logo.png"), hole = async pfad => { const a = await u.ASSETS.fetch(new URL("/" + pfad, adresse)); return a.ok ? new Uint8Array(await a.arrayBuffer()) : null; };
  const fertig = await baueWebseite({...w, logo: logo && {daten: logo, ton: w.ton}, fotos: new Map([...da.dabei].filter(([n]) => n !== "logo.png").map(([n, d]) => [n.slice(0, -4), d])), hole});
  if (fertig.fehlt.length) { console.error("Dateien fehlen:", fertig.fehlt.join(", ")); throw new Halt(500, "Ihre Webseite ließ sich nicht vollständig packen. Bitte melden Sie sich kurz, dann bekommen Sie die Dateien.", nr); }
  if (!meldetStripe(u)) await bestaetige(s, u, e, adresse.origin + "/");
  return new Response(fertig.blob, {headers: {...KOPF, "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="webseite.zip"', "X-Seiten": String(fertig.seiten), "X-Nummer": nr.nummer}});
}

/* Stripe meldet jede Zahlung auch direkt. So kommt die Bestätigung an, selbst wenn der Käufer den Browser gleich schließt.
   Echt ist eine Meldung nur mit gültiger Unterschrift, die höchstens fünf Minuten alt ist. */
async function meldung(anfrage, u, e) {
  if (!e.kauf || !meldetStripe(u)) throw new Halt(404, "Das gibt es hier nicht.");
  const roh = await (await lies(anfrage, MB)).text(), teile = (anfrage.headers.get("Stripe-Signature") || "").split(",").map(t => t.trim().split("="));
  const zeit = teile.find(([k]) => k === "t")?.[1] || "", kern = await crypto.subtle.importKey("raw", enc.encode(u.STRIPE_MELDUNG), {name: "HMAC", hash: "SHA-256"}, false, ["verify"]);
  let echt = false;
  if (Math.abs(Date.now() / 1000 - +zeit) < 300)
    for (const [k, w] of teile) if (k === "v1" && /^[0-9a-f]{64}$/.test(w)) echt ||= await crypto.subtle.verify("HMAC", kern, Uint8Array.from(w.match(/../g), x => parseInt(x, 16)), enc.encode(`${zeit}.${roh}`));
  if (!echt) throw new Halt(400, "Unterschrift ungültig");
  let m; try { m = JSON.parse(roh); } catch { throw new Halt(400, "Kein JSON"); }
  const id = m?.data?.object?.id;
  if (typeof id !== "string" || !KENNUNG.test(id) || !/^checkout\.session\.(completed|async_payment_succeeded|expired)$/.test(m.type)) return json(200, {ok: true});
  /* Dem Inhalt der Meldung wird nicht geglaubt, der Stand kommt noch einmal frisch von Stripe. */
  const s = await stripe(e, `checkout/sessions/${id}`);
  if (s.metadata?.quelle !== "web-baukasten") return json(200, {ok: true});
  if (s.status === "expired") await u.ABLAGE.delete((await fach(id)).name);
  else if (s.payment_status === "paid") await bestaetige(s, u, e, new URL(anfrage.url).origin + "/");
  return json(200, {ok: true});
}

const WEGE = {anfrage: anfragen, bestellen, abholen};
export default {
  async fetch(anfrage, u) {
    try {
      const {pathname} = new URL(anfrage.url), e = einstellungen(u);
      if (pathname === "/.well-known/security.txt" && /^(mailto:|https:\/\/)\S+$/.test(u.SICHERHEITSKONTAKT || ""))
        return new Response(`Contact: ${u.SICHERHEITSKONTAKT}\nExpires: ${new Date(Date.now() + 180 * 864e5).toISOString()}\nPreferred-Languages: de, en\n`, {headers: {...KOPF, "Content-Type": "text/plain; charset=utf-8"}});
      const name = pathname.startsWith("/api/") ? pathname.slice(5) : "";
      if (name === "status") {
        if (anfrage.method !== "GET") throw new Halt(405, "Methode nicht erlaubt");
        return json(200, {anfrage: e.mail, kauf: e.kauf, ...(e.kauf && {preis: e.cent / 100, waehrung: e.waehrung, testbetrieb: e.schluessel.includes("_test_")})});
      }
      if (!Object.hasOwn(WEGE, name) && name !== "stripe") throw new Halt(404, "Das gibt es hier nicht.");
      if (anfrage.method !== "POST") throw new Halt(405, "Methode nicht erlaubt");
      if (name === "stripe") return await meldung(anfrage, u, e);
      vomSelbenHaus(anfrage);
      await bremse(u, anfrage, name);
      return await WEGE[name](anfrage, u, e);
    } catch (f) {
      if (f instanceof Halt) return f.antwort();
      console.error("Unerwartet:", f?.name || "Fehler");
      return json(500, {fehler: "Da ist etwas schiefgegangen. Bitte versuchen Sie es gleich noch einmal."});
    }
  }
};
