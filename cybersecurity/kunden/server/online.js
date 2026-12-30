/* Webseiten von Kunden auf diesem Server.
   Nach der Zahlung geht die Webseite von selbst unter name.SEITEN_DOMAIN online. Der Zeitraum endet von allein, nichts verlängert sich.

   In der Ablage liegen dafür
   seite-NAME           Adresse, Laufzeit, E-Mail des Kunden, Entwurf und die fertigen Seiten
   bild-NAME-DATEI      Logo und eigene Fotos. Schriften und Platzhalterfotos kommen aus dem gemeinsamen Bestand.
   zugang-PRUEFSUMME    führt vom geheimen Link des Kunden zu seiner Webseite
   adresse-DOMAIN       führt von der eigenen Domain des Kunden zu seiner Webseite
   platz-NAME           hält eine Adresse frei, während jemand bezahlt
   zahlung-PRUEFSUMME   merkt sich, welche Zahlung schon zählt
   60 Tage nach dem Ende der Laufzeit löscht sich alles davon selbst. */
import {FEHLT, SICHERKOPF, alsAdresse, baueOnline, baueWebseite, fehlendeAngaben} from "./generator.js";
import {Halt, KOPF, bremse, einstellungen, enc, entwurf, fach, formular, geld, istMail, json, lies, nimm, nummer, sende, stripe, zeile, zurKasse} from "./gemein.js";

const TAG = 864e5, NACHFRIST = 60;
const VERGEBEN = new Set("www mail smtp imap pop ftp ns1 ns2 mx1 api app admin baukasten werkstatt status hilfe support login konto cdn static assets autodiscover autoconfig webmail vpn intern".split(" "));
const gueltig = n => /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(n) && !n.includes("--") && !VERGEBEN.has(n);
const datum = ms => new Intl.DateTimeFormat("de-DE", {dateStyle: "long", timeZone: "Europe/Berlin"}).format(ms);
const hex = d => [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
const summe = async t => hex(await crypto.subtle.digest("SHA-256", enc.encode(t)));

/* ---------- Ablage ---------- */
const liesText = async (u, k) => { const d = await u.ABLAGE.get(k, "arrayBuffer"); return d && new TextDecoder().decode(d); };
const lade = async (u, name) => { const t = gueltig(name) && await liesText(u, "seite-" + name); return t ? JSON.parse(t) : null; };
const frist = s => ({expirationTtl: Math.max(3600, Math.ceil((s.bis - Date.now()) / 1000) + NACHFRIST * 86400)});
const lege = (u, s) => u.ABLAGE.put("seite-" + s.name, enc.encode(JSON.stringify(s)).buffer, frist(s));
const bild = (s, datei) => `bild-${s.name}-${datei}`;
const url = s => s.domain ? "https://" + s.domain : s.basis;
async function holeBilder(u, s) { const m = new Map(); for (const b of s.bilder) { const d = await u.ABLAGE.get(bild(s, b), "arrayBuffer"); if (d) m.set(b, new Uint8Array(d)); } return m; }

/* Was der Kunde über seine Webseite wissen darf. Der Schlüssel steckt im Link aus seiner Bestätigung. */
export const auskunft = s => ({adresse: url(s), name: s.name, bis: s.bis, an: s.an, domain: s.domain, mail: s.mail, schluessel: s.schluessel});

/* ---------- Adresse ---------- */
async function istFrei(u, e, name, nr = "") { if (!gueltig(name) || `${name}.${e.domain}` === e.eigen) return false; const platz = await liesText(u, "platz-" + name); return !await u.ABLAGE.get("seite-" + name, "arrayBuffer") && (!platz || platz === nr); }
export async function frei(anfrage, u, e) {
  const {felder: {name}} = await formular(anfrage);
  if (!e.online) throw new Halt(503, "Das ist noch nicht eingerichtet.");
  const n = alsAdresse(zeile(name, 80));
  return json(200, {ok: true, name: n, frei: await istFrei(u, e, n), kurz: n.length < 3});
}

/* ---------- Bestellen ---------- */
function pruefeAngaben(w) {
  const f = fehlendeAngaben(w); if (f.length) throw new Halt(422, `Für das Impressum fehlt noch: ${f.map(k => FEHLT[k]).join(", ")}.`, {feld: "angaben"});
}
export async function bestelleOnline(u, e, {w, nr, mail, seite, projekt, fuer}) {
  const name = alsAdresse(w.a.wunsch || "");
  if (!gueltig(name)) throw new Halt(422, "Bitte wählen Sie eine Adresse mit mindestens drei Buchstaben.", {feld: "wunsch"});
  pruefeAngaben(w);
  if (!await istFrei(u, e, name)) throw new Halt(422, `Die Adresse ${name} ist inzwischen vergeben. Bitte wählen Sie eine andere.`, {feld: "wunsch"});
  await u.ABLAGE.put("platz-" + name, enc.encode(nr).buffer, {expirationTtl: 7200});
  return zurKasse(e, {nr, mail, seite, cent: e.onlineCent, marken: {art: "online", name, fuer}, frist: 3600, name: `Webseite online: ${projekt}`, beschreibung: `Bestellung ${nr}, ${e.monate} Monate unter ${name}.${e.domain}, endet von selbst`});
}

/* ---------- Online stellen ---------- */
/* Baut die Webseite neu und tauscht sie aus. Erst die Bilder, dann die Seiten, zuletzt fällt Altes weg. */
async function veroeffentliche(u, e, s, felder, dabei) {
  const w = entwurf(felder), alt = s.bilder || [], logo = dabei.get("logo.png"); pruefeAngaben(w);
  s.dateien = baueOnline({...w, url: url(s), wirt: e.wirt, logo: logo && {ton: w.ton}, fotos: [...dabei.keys()].filter(n => n !== "logo.png").map(n => n.slice(0, -4))});
  Object.assign(s, {entwurf: felder.entwurf, ton: w.ton, titel: zeile(w.name, 60) || s.name, bilder: [...dabei.keys()], stand: Date.now().toString(36)});
  for (const [n, d] of dabei) await u.ABLAGE.put(bild(s, n), d.buffer.slice(d.byteOffset, d.byteOffset + d.length), frist(s));
  await lege(u, s);
  for (const n of alt) if (!dabei.has(n)) await u.ABLAGE.delete(bild(s, n));
}
const linkZum = s => `${s.heim}/#meine-${s.schluessel}`;
const plusMonate = (ms, n) => { const d = new Date(ms), t = d.getUTCDate(); d.setUTCMonth(d.getUTCMonth() + n); if (d.getUTCDate() !== t) d.setUTCDate(0); return +d; };

/* Stripe und der Browser des Käufers melden dieselbe Zahlung oft gleichzeitig. Sie zählt trotzdem nur einmal. */
const laeuft = new Map();
export function stelleOnline(s, u, e, heim) {
  if (!laeuft.has(s.id)) laeuft.set(s.id, buche(s, u, e, heim).finally(() => laeuft.delete(s.id)));
  return laeuft.get(s.id);
}
async function buche(s, u, e, heim) {
  const m = s.metadata, nr = zeile(m.nummer, 20), kunde = s.customer_details?.email || s.customer_email, zahlung = "zahlung-" + await summe(s.id), schon = await liesText(u, zahlung), da = await lade(u, schon || m.name);
  if (schon) { if (da) return da; throw new Halt(410, "Diese Webseite ist gelöscht oder ihre Zeit ist abgelaufen.", {nummer: nr}); }
  const einmal = async tu => { if (m.geliefert) return; await stripe(e, `checkout/sessions/${s.id}`, {metadata: {geliefert: new Date().toISOString()}}); await tu(); };
  if (m.art === "verlaengern") {
    if (!da) throw new Halt(503, "Ihre Zahlung ist da, die Webseite dazu fehlt. Bitte melden Sie sich kurz mit der Bestellnummer.", {nummer: nr});
    da.bis = plusMonate(Math.max(Date.now(), da.bis), e.monate); da.erinnert = 0;
    for (const [n, d] of await holeBilder(u, da)) await u.ABLAGE.put(bild(da, n), d.buffer, frist(da));
    await u.ABLAGE.put("zugang-" + await summe(da.schluessel), enc.encode(da.name).buffer, frist(da));
    if (da.domain) await u.ABLAGE.put("adresse-" + da.domain, enc.encode(da.name).buffer, frist(da));
    await lege(u, da); await u.ABLAGE.put(zahlung, enc.encode(da.name).buffer, frist(da));
    await einmal(() => sende(u, e, {an: da.mail, antwort: e.an, betreff: `Ihre Webseite bleibt online, Bestellung ${nr}`, text: `Danke für Ihre Verlängerung.\n\nBezahlt: ${geld(s.amount_total, e.waehrung)}\n${url(da)} ist jetzt bis ${datum(da.bis)} online.\n\nTexte und Bilder ändern Sie hier:\n${linkZum(da)}\n`}));
    return da;
  }
  const inhalt = await nimm(u, s.id);
  if (!inhalt) throw new Halt(503, "Ihre Zahlung ist da, Ihre Webseite wird noch vorbereitet. Bitte versuchen Sie es in einer Minute noch einmal.", {nummer: nr});
  /* Die Adresse war während der Zahlung freigehalten. Ist sie doch vergeben, gibt es die nächste freie. */
  let name = m.name; for (let n = 2; !await istFrei(u, e, name, nr); n++) name = `${m.name.slice(0, 36)}-${n}`;
  const {protocol, port} = new URL(heim), jetzt = Date.now();
  const neu = {name, nr, mail: kunde, heim, basis: `${protocol}//${name}.${e.domain}${port ? ":" + port : ""}`, seit: jetzt, bis: plusMonate(jetzt, e.monate), an: true, domain: "", erinnert: 0, schluessel: (await summe("verwaltung " + s.id)).slice(0, 48)};
  await u.ABLAGE.put("zugang-" + await summe(neu.schluessel), enc.encode(name).buffer, frist(neu));
  await veroeffentliche(u, e, neu, inhalt.felder, inhalt.dabei);
  await u.ABLAGE.put(zahlung, enc.encode(name).buffer, frist(neu));
  await u.ABLAGE.delete("platz-" + m.name); await u.ABLAGE.delete((await fach(s.id)).name);
  const text = `Danke für Ihre Bestellung.\n\nIhre Webseite ist online:\n${neu.basis}\n\nTexte, Bilder und Gestaltung ändern Sie jederzeit hier:\n${linkZum(neu)}\nWer diesen Link hat, kann Ihre Webseite ändern. Heben Sie ihn gut auf und geben Sie ihn nicht weiter.\n\nBestellung: ${nr}\nBezahlt: ${geld(s.amount_total, e.waehrung)}\nOnline bis: ${datum(neu.bis)}. Danach endet alles von selbst. Vorher bekommen Sie eine Erinnerung und können verlängern.\n${m.fuer === "privat" ? "\nSie haben gewünscht, dass Ihre Webseite sofort online geht, noch vor Ablauf der Widerrufsfrist.\n" : ""}\nKlappt etwas nicht, antworten Sie einfach auf diese Nachricht.\n`;
  await einmal(async () => {
  const kam = istMail(kunde) && await sende(u, e, {an: kunde, antwort: e.an, betreff: `Ihre Webseite ist online, Bestellung ${nr}`, text});
  await sende(u, e, {an: e.an, antwort: kunde, betreff: `Neu online: ${neu.basis}`, text: `${neu.basis}\nBestellung ${nr}, online bis ${datum(neu.bis)}.\nBitte wirf einen Blick darauf. Zum Sperren den Namen ${name} bei GESPERRT eintragen.\n${kam ? "" : `\nDie Bestätigung kam bei ${kunde} nicht an. Bitte schick sie selbst:\n\n${text}`}`});
  });
  return neu;
}

/* ---------- Eigene Webseite verwalten ---------- */
async function meineSeite(u, schluessel) {
  const name = typeof schluessel === "string" && /^[0-9a-f]{48}$/.test(schluessel) && await liesText(u, "zugang-" + await summe(schluessel)), s = name && await lade(u, name);
  if (!s || s.schluessel !== schluessel) throw new Halt(404, "Dieser Link gehört zu keiner Webseite. Vielleicht ist er unvollständig oder die Zeit ist abgelaufen.");
  return s;
}
const alsDomain = w => { let d = zeile(w, 120).toLowerCase().replace(/^https?:\/\//, "").replace(/[/?#:].*$/, "").replace(/\.$/, ""); if (/^[a-z0-9-]+\.[a-z]{2,}$/.test(d)) d = "www." + d; return /^(?=.{4,100}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d) ? d : ""; };
const TATEN = {
  async lies(s, {u}) {
    /* Der Entwurf öffnet sich in jedem Browser, deshalb gehen Logo und Fotos mit. */
    const bilder = {}; for (const [n, d] of await holeBilder(u, s)) { let t = ""; for (let i = 0; i < d.length; i += 32768) t += String.fromCharCode(...d.subarray(i, i + 32768)); bilder[n] = btoa(t); }
    return {entwurf: s.entwurf, ton: s.ton, bilder};
  },
  async aendern(s, {u, e, felder, dabei}) { await veroeffentliche(u, e, s, felder, dabei); },
  async pause(s, {u}) { s.an = !s.an; await lege(u, s); },
  async domain(s, {u, e, felder}) {
    if (!u.CNAME) throw new Halt(503, "Eine eigene Adresse richten wir für Sie ein. Bitte melden Sie sich kurz.");
    const d = alsDomain(felder.domain), ziel = `${s.name}.${e.domain}`;
    if (!d || d === e.eigen || d.endsWith("." + e.domain) || d === e.domain) throw new Halt(422, "Bitte prüfen Sie die Schreibweise, z. B. www.beispiel.de.", {feld: "domain"});
    /* Nur wer die Domain verwaltet, kann diesen Eintrag setzen. Das schützt vor fremden Ansprüchen. */
    if (!(await u.CNAME(d)).some(x => x.toLowerCase().replace(/\.$/, "") === ziel)) return {warte: true, eintrag: {domain: d, name: d.split(".").slice(0, -2).join(".") || "www", ziel}};
    if (s.domain && s.domain !== d) await u.ABLAGE.delete("adresse-" + s.domain);
    s.domain = d; await u.ABLAGE.put("adresse-" + d, enc.encode(s.name).buffer, frist(s));
    await veroeffentliche(u, e, s, {entwurf: s.entwurf, ton: s.ton}, await holeBilder(u, s));
  },
  async zip(s, {u, anfrage, felder}) {
    const w = entwurf({entwurf: s.entwurf, ton: s.ton, ablage: felder.ablage}), dabei = await holeBilder(u, s), logo = dabei.get("logo.png");
    const hole = async pfad => { const a = await u.ASSETS.fetch(new URL("/" + pfad, anfrage.url)); return a.ok ? new Uint8Array(await a.arrayBuffer()) : null; };
    const fertig = await baueWebseite({...w, logo: logo && {daten: logo, ton: w.ton}, fotos: new Map([...dabei].filter(([n]) => n !== "logo.png").map(([n, d]) => [n.slice(0, -4), d])), hole});
    return new Response(fertig.blob, {headers: {...KOPF, "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="webseite.zip"'}});
  },
  async verlaengern(s, {e, eigenerOrt}) {
    const nr = nummer("V", 4), k = await zurKasse(e, {nr, mail: s.mail, seite: eigenerOrt + "/", cent: e.onlineCent, marken: {art: "verlaengern", name: s.name}, name: `Verlängerung: ${s.titel}`, beschreibung: `${nr}, weitere ${e.monate} Monate, endet von selbst`});
    return {url: k.url, sitzung: k.id, nummer: nr};
  },
  async loeschen(s, {u, e}) {
    for (const k of [...s.bilder.map(b => bild(s, b)), "zugang-" + await summe(s.schluessel), ...(s.domain ? ["adresse-" + s.domain] : []), "seite-" + s.name]) await u.ABLAGE.delete(k);
    await sende(u, e, {an: s.mail, antwort: e.an, betreff: "Ihre Webseite ist gelöscht", text: `${url(s)} ist gelöscht, mit allen Texten und Bildern.\n\nWaren Sie das nicht, antworten Sie bitte sofort auf diese Nachricht.\n`});
    return {geloescht: true};
  }
};
export async function meine(anfrage, u, e) {
  const {felder, bilder: dabei} = await formular(anfrage);
  if (!e.online) throw new Halt(503, "Das ist noch nicht eingerichtet.");
  const s = await meineSeite(u, felder.schluessel);
  if (!Object.hasOwn(TATEN, felder.tat)) throw new Halt(400, "Das gibt es hier nicht.");
  if (gesperrt(u, s.name) && !["lies", "zip", "loeschen"].includes(felder.tat)) throw new Halt(403, "Diese Webseite ist gesperrt. Bitte melden Sie sich.");
  const {origin} = new URL(anfrage.url), mehr = await TATEN[felder.tat](s, {u, e, felder, dabei, anfrage, eigenerOrt: origin});
  return mehr instanceof Response ? mehr : json(200, {ok: true, ...auskunft(s), ...mehr});
}
/* Der Link geht nur an die Adresse, die bei der Bestellung angegeben war. Die Antwort verrät nicht, ob es die Webseite gibt. */
export async function vergessen(anfrage, u, e) {
  const {felder: {name}} = await formular(anfrage), s = e.online && await lade(u, alsAdresse(zeile(name, 120).toLowerCase().replace(/^https?:\/\//, "").split(/[./]/)[0]));
  if (s) await sende(u, e, {an: s.mail, antwort: e.an, betreff: `Der Link zu Ihrer Webseite ${s.titel}`, text: `Hier ändern Sie ${url(s)}:\n${linkZum(s)}\n\nHaben Sie das nicht angefordert, können Sie diese Nachricht löschen.\n`});
  return json(200, {ok: true});
}

/* Erinnert 30 und 7 Tage vor dem Ende */
export async function pflege(u, jetzt = Date.now()) {
  const e = einstellungen(u); if (!e.online) return;
  for (let cursor, mehr = true; mehr;) {
    const l = await u.ABLAGE.list({prefix: "seite-", cursor}); cursor = l.cursor; mehr = !l.list_complete;
    for (const {name} of l.keys) {
      const s = await lade(u, name.slice(6)), tage = s && (s.bis - jetzt) / TAG, stufe = tage <= 7 ? 2 : tage <= 30 ? 1 : 0;
      if (!s || tage < 0 || stufe <= s.erinnert) continue;
      if (await sende(u, e, {an: s.mail, antwort: e.an, betreff: `Ihre Webseite ist noch bis ${datum(s.bis)} online`, text: `${url(s)} ist bis ${datum(s.bis)} online. Danach endet alles von selbst, Sie müssen nichts kündigen.\n\nSoll sie online bleiben? Hier verlängern Sie um ${e.monate} Monate für ${geld(e.onlineCent, e.waehrung)}:\n${linkZum(s)}\n`})) { s.erinnert = stufe; await lege(u, s); }
    }
  }
}

/* ---------- Ausliefern ---------- */
const gesperrt = (u, name) => (u.GESPERRT || "").toLowerCase().split(/[\s,]+/).includes(name);
const ARTEN = {html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", txt: "text/plain; charset=utf-8", xml: "application/xml; charset=utf-8", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", webp: "image/webp", woff2: "font/woff2"};
const zettel = (status, text) => new Response(`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${text}</title><h1>${text}</h1></html>`, {status, headers: {...KOPF, "Content-Type": ARTEN.html}});
async function nameZu(u, e, host) {
  if (host.endsWith("." + e.domain)) { const n = host.slice(0, -e.domain.length - 1); return gueltig(n) ? n : null; }
  return /^[a-z0-9.-]{4,100}$/.test(host) && host !== "127.0.0.1" ? await liesText(u, "adresse-" + host) : null;
}
/* Darf für diesen Namen ein Zertifikat entstehen? Das fragt Caddy, bevor es eins holt. */
export async function darf(u, e, host) { const n = e.online && await nameZu(u, e, host.toLowerCase()); return !!n && !!await lade(u, n); }

/* Antwortet nur auf Adressen von Kundenseiten, sonst null */
export async function zeige(anfrage, u, e, host) {
  const adresse = new URL(anfrage.url); if (host === e.eigen) return null;
  const name = await nameZu(u, e, host); if (!name) return null;
  const s = await lade(u, name);
  if (!s || gesperrt(u, name)) return zettel(404, "Diese Webseite gibt es nicht.");
  if (!s.an || s.bis < Date.now()) return zettel(503, "Diese Webseite macht gerade Pause.");
  let pfad; try { pfad = decodeURIComponent(adresse.pathname).slice(1); } catch { pfad = "404"; }
  if (pfad === "api/kontakt") return kontakt(anfrage, u, e, s, host);
  if (!/^(GET|HEAD)$/.test(anfrage.method)) return zettel(405, "Das geht hier nicht.");
  const gib = (inhalt, art, status = 200, dauer = "no-cache") => {
    const kopf = {...SICHERKOPF, "Content-Type": ARTEN[art], "Cache-Control": dauer, ...(status === 200 && {ETag: `"${s.stand}"`})};
    return status === 200 && anfrage.headers.get("If-None-Match")?.replace(/^W\//, "") === kopf.ETag ? new Response(null, {status: 304, headers: kopf}) : new Response(anfrage.method === "HEAD" ? null : inhalt, {status, headers: kopf});
  };
  const art = pfad.split(".").pop(), vorrat = pfad.match(/^(?:bilder\/([\w-]+\.webp)|(fonts\/[\w-]+\.woff2|fonts\/LIZENZEN\.txt))$/);
  if (vorrat) { const a = await u.ASSETS.fetch(new Request(new URL("/" + (vorrat[1] ? "fotos/gross/" + vorrat[1] : vorrat[2]), adresse))); if (a.ok) return gib(a.body, art, 200, "public, max-age=604800"); }
  if (pfad.startsWith("bilder/") && s.bilder.includes(pfad.slice(7))) { const d = await u.ABLAGE.get(bild(s, pfad.slice(7)), "arrayBuffer"); if (d) return gib(d, art); }
  for (const n of [pfad || "index.html", pfad + ".html"]) if (n !== "404.html" && Object.hasOwn(s.dateien, n)) return gib(s.dateien[n], n.split(".").pop());
  return gib(s.dateien["404.html"], "html", 404);
}

/* Kontaktformular einer Kundenseite: geht als Mail an den Kunden, gespeichert wird nichts. */
async function kontakt(anfrage, u, e, s, host) {
  try {
    const weiter = () => new Response(null, {status: 303, headers: {...KOPF, Location: "/danke"}});
    if (anfrage.method !== "POST") return new Response(null, {status: 303, headers: {...KOPF, Location: "/"}});
    let woher = ""; try { woher = new URL(anfrage.headers.get("Origin")).hostname; } catch {}
    if (woher !== host) throw new Halt(403, "Diese Nachricht kommt nicht von dieser Webseite.");
    await bremse(u, anfrage, "kontakt-" + s.name);
    const art = anfrage.headers.get("Content-Type") || ""; let f;
    if (!/^(application\/x-www-form-urlencoded|multipart\/form-data)\b/i.test(art)) throw new Halt(415, "Falsches Format");
    const roh = await lies(anfrage, 60000);
    try { f = await new Response(roh, {headers: {"Content-Type": art}}).formData(); } catch { throw new Halt(400, "Die Nachricht ist unvollständig."); }
    if (f.get("firma2")) return weiter();
    const name = zeile(f.get("name"), 80), mail = zeile(f.get("mail"), 121), text = String(f.get("nachricht") || "").replace(/\r\n/g, "\n").replace(/[^\P{C}\n]/gu, "").trim();
    if (!name || !istMail(mail) || !text || text.length > 4000) throw new Halt(422, "Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.");
    if (!await sende(u, e, {an: s.mail, antwort: mail, name: s.titel.replace(/[<>"]/g, ""), betreff: `Nachricht von ${name}`, text: `Über das Formular auf ${url(s)}:\n\nName: ${name}\nE-Mail: ${mail}\n\n${text}\n\nMit „Antworten“ schreiben Sie direkt an ${name}.\n`})) throw new Halt(502, "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.");
    return weiter();
  } catch (f) { if (f instanceof Halt) return zettel(f.status, f.message); throw f; }
}
