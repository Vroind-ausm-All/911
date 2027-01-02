/* Server des Web-Baukastens. Keine fremden Bibliotheken, nur Web-Standards (Request, Response, Web Crypto).
   Läuft deshalb unverändert auf Cloudflare Workers und über node.js auf jedem eigenen Server.

   GET  /api/status      sagt, was eingerichtet ist
   POST /api/anfrage     schickt eine Anfrage als E-Mail an dich
   POST /api/bestellen   legt die Zahlung bei Stripe an
   POST /api/abholen     prüft die Zahlung, baut dann das ZIP oder stellt die Webseite online
   POST /api/aendern     ersetzt den bezahlten Entwurf innerhalb der Frist, ohne neue Zahlung
   POST /api/verlaengern nach der Frist noch einmal 30 Tage ändern, gegen eine kleine Zahlung. Nur mit NACHKAUF_PREIS
   POST /api/stripe      Meldung von Stripe über Zahlungen, für die Bestätigung an den Kunden
   POST /api/frei        ist eine Wunschadresse noch frei?
   POST /api/meine       eine Webseite ändern, verbinden, verlängern oder löschen, siehe online.js
   POST /api/widerruf    nimmt einen Widerruf an und bestätigt ihn sofort per E-Mail
   POST /api/vergessen   schickt den Link zum Ändern noch einmal an den Kunden
   POST /api/schritt     zählt, wie weit Besucher kommen, siehe zaehler.js. Nur mit ZAEHLER=1

   Ohne Webseiten von Kunden wird nur eins gespeichert: der Entwurf einer Bestellung, verschlüsselt und höchstens 31 Tage.
   Mit NACHKAUF_PREIS bleibt er ein Jahr länger liegen, sonst gäbe es nach der Frist nichts mehr zu ändern.
   Den Schlüssel dazu kennen nur der Käufer und das Stripe-Konto. Anfragen und IP-Adressen werden nicht gespeichert.
   Was für Webseiten von Kunden dazukommt, steht in online.js. */
import {FEHLT, PLATZ, baueWebseite, fehlendeAngaben} from "./generator.js";
import {Halt, KENNUNG, KOPF, MB, TAGE, alsText64, angaben, bremse, einstellungen, enc, entwurf, fach, formular, geld, istMail, json, lege, lies, nimm, nummer, sende, stripe, vomSelbenHaus, zeile, zurKasse} from "./gemein.js";
import {auskunft, bestelleOnline, darf, frei, meine, pflege, stelleOnline, vergessen, zeige} from "./online.js";
import {zaehle} from "./zaehler.js";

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
  const online = f.weg === "online";
  if (!(online ? e.online : e.kauf)) throw new Halt(503, "Der direkte Kauf ist noch nicht eingerichtet.");
  const {name, mail, text} = angaben(f);
  if (f.zustimmung !== true) throw new Halt(422, "Bitte bestätigen Sie die Bedingungen.", {feld: "agb"});
  const w = entwurf(f);
  /* Wer die Webseite nur noch hineinzieht, bekommt keine Gelegenheit mehr, Lücken im Impressum zu füllen. */
  if (!online && w.ziel === "einfach" && fehlendeAngaben(w).length) throw new Halt(422, `Es fehlt noch: ${fehlendeAngaben(w).map(k => FEHLT[k]).join(", ")}.`, {feld: "angaben"});
  const nr = nummer("B", 4), seite = new URL(anfrage.url).origin + "/", projekt = zeile(f.projekt, 60) || "neue Webseite", fuer = f.fuer === "privat" ? "privat" : "betrieb";
  const s = online ? await bestelleOnline(u, e, {w, nr, mail, seite, projekt, fuer}) : await zurKasse(e, {nr, mail, seite, cent: e.cent, marken: {fuer, ablage: w.ziel}, name: `Webseite als Dateien: ${projekt}`, beschreibung: `Bestellung ${nr}, Download direkt nach der Zahlung`});
  /* Erst ablegen, dann zur Zahlung: Ohne gespeicherten Entwurf darf niemand bezahlen. */
  await lege(u, s.id, {entwurf: f.entwurf, ton: f.ton, ablage: f.ablage}, dabei);
  await sende(u, e, {an: e.an, antwort: mail, dabei, betreff: `Bestellung ${nr} begonnen: ${projekt}`, text: online ?
    `Bestellung ${nr} aus dem Web-Baukasten, ${geld(e.onlineCent, e.waehrung)} für ${e.monate} Monate online\n${name} ist gerade zur Zahlung weitergegangen. Nach der Zahlung geht die Webseite von selbst online, du bekommst dann noch eine Nachricht.\n\n${text}\n\nVorgang\n${nr}\n` :
    `Bestellung ${nr} aus dem Web-Baukasten, ${geld(e.cent, e.waehrung)}\n${name} ist gerade zur Zahlung weitergegangen. Ob bezahlt wurde, siehst du bei Stripe unter der Bestellnummer. Der Download läuft danach von selbst.\nKlappt etwas nicht: diese Nachricht in der Werkstatt unter „Angebot“ einfügen und die Webseite dort als ZIP laden.\n${fuer === "privat" ? "Privat bestellt. Bedingungen und sofortiger Beginn bestätigt" : "Für einen Betrieb bestellt. Bedingungen bestätigt"} am ${new Intl.DateTimeFormat("de-DE", {dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin"}).format()} Uhr.\n\n${text}\n\nVorgang\n${nr}\n`});
  return json(200, {ok: true, nummer: nr, sitzung: s.id, url: s.url});
}

/* Die Bestätigung geht nur einmal hinaus, mit einem Link, der in jedem Browser funktioniert. */
async function bestaetige(s, u, e, seite) {
  const m = s.metadata, kunde = s.customer_details?.email || s.customer_email;
  if (m.geliefert || !istMail(kunde)) return;
  await stripe(e, `checkout/sessions/${s.id}`, {metadata: {geliefert: new Date().toISOString()}});
  const nr = zeile(m.nummer, 20), text = `Danke für Ihre Bestellung.\n\nBestellung: ${nr}\nBezahlt: ${geld(s.amount_total, e.waehrung)}\n\nHier laden Sie Ihre Webseite als ZIP-Datei, auch auf einem anderen Gerät:\n${seite}?bezahlt=${s.id}#briefing\n\nUnter demselben Link können Sie ${TAGE} Tage lang noch etwas ändern und die neue Fassung laden, so oft Sie möchten und ohne neu zu bezahlen.${danach(e) ? ` Danach geht es ${danach(e)} weiter, aber nur, wenn Sie das möchten.` : ""} Wer den Link hat, kann das auch, geben Sie ihn also nicht weiter.\n\n${m.ablage === "einfach" ? `So kommt sie ins Internet:\n1. ${PLATZ.url} öffnen, am besten am Computer. Die Seite ist auf Englisch.\n2. Die Datei webseite.zip auf das Feld ziehen. Hat Ihr Gerät sie schon entpackt, nehmen Sie den Ordner.\n3. Dort gleich ein kostenloses Konto anlegen, sonst verschwindet die Webseite nach etwa einer Stunde.\n\n` : "Wie Sie sie online stellen, steht in der Datei LIESMICH.txt.\n\n"}${m.fuer === "privat" ? "Sie haben zugestimmt, dass die Lieferung sofort beginnt, und bestätigt, dass Ihr Widerrufsrecht damit erlischt.\n\n" : ""}Klappt etwas nicht, antworten Sie einfach auf diese Nachricht.\n`;
  if (!await sende(u, e, {an: kunde, antwort: e.an, betreff: `Ihre Webseite, Bestellung ${nr}`, text}))
    await sende(u, e, {an: e.an, antwort: kunde, betreff: `Bitte weiterleiten: Bestätigung für Bestellung ${nr}`, text: `Diese Bestätigung kam bei ${kunde} nicht an. Bitte schick sie selbst.\n\n${text}`});
}
const meldetStripe = u => /^whsec_\w+$/.test(u.STRIPE_MELDUNG || "");

/* Sucht die bezahlte Bestellung, sonst bricht der Vorgang ab. Die Kennung der Zahlung kennt nur der Käufer.
   Wurde die Frist später verlängert, zählt sie ab der letzten bezahlten Verlängerung. */
const UNTERWEGS = "Ihre Zahlung ist unterwegs, aber noch nicht bestätigt. Schauen Sie später noch einmal hier vorbei.";
async function bestellung(id, e) {
  if (!e.kasse) throw new Halt(503, "Der direkte Kauf ist noch nicht eingerichtet.");
  if (typeof id !== "string" || !KENNUNG.test(id)) throw new Halt(400, "Diese Bestellung gibt es nicht.");
  const s = await stripe(e, `checkout/sessions/${id}`), m = s.metadata || {}, nr = {nummer: zeile(m.nummer, 20)};
  if (m.quelle !== "web-baukasten" || m.art === "nachkauf") throw new Halt(404, "Diese Bestellung gibt es nicht.");
  if (s.payment_status !== "paid") throw new Halt(402, s.status === "complete" ? UNTERWEGS : "Diese Bestellung ist noch nicht bezahlt.", {offen: s.status === "open", verfallen: s.status === "expired", ...nr});
  let ab = s.created; const v = KENNUNG.test(m.nachkauf || "") ? await stripe(e, `checkout/sessions/${m.nachkauf}`) : null;
  if (v?.metadata?.zu === s.id && v.payment_status === "paid") ab = Math.max(ab, v.created);
  return {s, m, nr, ab, v, bis: (ab + TAGE * 86400) * 1000};
}
async function bezahlte(id, u, e) {
  const b = await bestellung(id, e); if (b.bis > Date.now()) return b;
  if (b.v?.status === "complete" && b.v.payment_status !== "paid") throw new Halt(402, UNTERWEGS, b.nr);
  /* Angeboten wird eine Verlängerung nur, solange der Entwurf noch da ist. */
  const geht = e.nachkauf && !b.m.art && await nimm(u, b.s.id);
  throw new Halt(410, geht ? `Ändern und laden ging ${TAGE} Tage lang. Auf Wunsch geht es noch einmal ${TAGE} Tage weiter.` : `Ändern und laden ging ${TAGE} Tage lang. Bitte melden Sie sich kurz, dann bekommen Sie die Dateien noch einmal.`, {...b.nr, ...(geht && {nachkauf: nachkauf(e)})});
}
const nachkauf = e => ({preis: e.nachkauf / 100, tage: TAGE, waehrung: e.waehrung});

/* Weitere 30 Tage ändern, gegen eine eigene Zahlung. Es verlängert sich nichts von selbst. */
async function verlaengern(anfrage, u, e) {
  const {felder: f} = await formular(anfrage), {s, m, nr, v, bis} = await bestellung(f.sitzung, e);
  if (!e.nachkauf || m.art) throw new Halt(503, "Verlängern ist hier nicht möglich. Bitte melden Sie sich kurz.", nr);
  if (bis > Date.now()) return json(200, {ok: true, ...nr, bis});
  if (v?.status === "complete" && v.payment_status !== "paid") throw new Halt(402, UNTERWEGS, nr);
  if (f.zustimmung !== true) throw new Halt(422, "Bitte bestätigen Sie die Bedingungen.", {feld: "agb"});
  /* Eine angefangene Zahlung geht weiter, statt dass eine zweite entsteht. Sonst könnte jemand doppelt zahlen. */
  if (v?.status === "open" && v.url) return json(200, {ok: true, ...nr, url: v.url});
  const da = await nimm(u, s.id), seite = new URL(anfrage.url).origin + "/";
  if (!da) throw new Halt(410, "Dieser Entwurf ist nicht mehr gespeichert. Bitte melden Sie sich kurz.", nr);
  await lege(u, s.id, da.felder, da.dabei); /* bleibt liegen, bis die neue Frist sicher vorbei ist */
  const x = await zurKasse(e, {nr: nr.nummer, mail: s.customer_details?.email || s.customer_email, seite, cent: e.nachkauf, name: `Webseite weitere ${TAGE} Tage ändern`, beschreibung: `Zu Bestellung ${nr.nummer}, einmalig`,
    marken: {art: "nachkauf", zu: s.id, fuer: m.fuer || ""}, zurueck: `${seite}?bezahlt=${s.id}#briefing`, einmalig: `nachkauf-${s.id}-${m.nachkauf || "erster"}`});
  await stripe(e, `checkout/sessions/${s.id}`, {metadata: {nachkauf: x.id}});
  return json(200, {ok: true, ...nr, url: x.url});
}
async function bestaetigeNachkauf(v, u, e, seite) {
  const m = v.metadata, kunde = v.customer_details?.email || v.customer_email;
  if (m.geliefert || !istMail(kunde)) return;
  await stripe(e, `checkout/sessions/${v.id}`, {metadata: {geliefert: new Date().toISOString()}});
  const nr = zeile(m.nummer, 20);
  await sende(u, e, {an: kunde, antwort: e.an, betreff: `${TAGE} weitere Tage für Ihre Webseite, Bestellung ${nr}`, text: `Danke. Sie können Ihre Webseite jetzt bis ${datum((v.created + TAGE * 86400) * 1000)} wieder ändern und neu laden, so oft Sie möchten.\n\nBestellung: ${nr}\nBezahlt: ${geld(v.amount_total, e.waehrung)}\n\nHier geht es weiter:\n${seite}?bezahlt=${m.zu}#briefing\n\nEs verlängert sich nichts von selbst.\n${m.fuer === "privat" ? "\nSie haben zugestimmt, dass es sofort weitergeht, und bestätigt, dass Ihr Widerrufsrecht damit erlischt.\n" : ""}`});
}
const datum = ms => new Intl.DateTimeFormat("de-DE", {dateStyle: "long", timeZone: "Europe/Berlin"}).format(ms);
const danach = e => e.nachkauf ? `für ${geld(e.nachkauf, e.waehrung)} weitere ${TAGE} Tage` : "";

async function packe({felder, dabei}, {bis, ...nr}, u, adresse) {
  const w = entwurf(felder), logo = dabei.get("logo.png"), hole = async pfad => { const a = await u.ASSETS.fetch(new URL("/" + pfad, adresse)); return a.ok ? new Uint8Array(await a.arrayBuffer()) : null; };
  const fertig = await baueWebseite({...w, logo: logo && {daten: logo, ton: w.ton}, fotos: new Map([...dabei].filter(([n]) => n !== "logo.png").map(([n, d]) => [n.slice(0, -4), d])), aendern: {bis: datum(bis), danach: danach(einstellungen(u))}, hole});
  if (fertig.fehlt.length) { console.error("Dateien fehlen:", fertig.fehlt.join(", ")); throw new Halt(500, "Ihre Webseite ließ sich nicht vollständig packen. Bitte melden Sie sich kurz, dann bekommen Sie die Dateien.", nr); }
  return new Response(fertig.blob, {headers: {...KOPF, "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="webseite.zip"', "X-Seiten": String(fertig.seiten), "X-Nummer": nr.nummer, "X-Ablage": w.ziel, "X-Bis": String(bis)}});
}
const NOCH_NICHT_DA = "Ihre Zahlung ist da, Ihre Webseite wird noch bereitgestellt. Bitte versuchen Sie es in einer Minute noch einmal. Klappt es dann nicht, melden Sie sich kurz mit der Bestellnummer.";

async function abholen(anfrage, u, e) {
  const {felder: f} = await formular(anfrage), {s, m, nr, bis, v} = await bezahlte(f.sitzung, u, e), adresse = new URL(anfrage.url);
  if (m.art) return json(200, {ok: true, online: true, ...nr, ...auskunft(await stelleOnline(s, u, e, adresse.origin))});
  const da = await nimm(u, s.id);
  if (!da) throw new Halt(503, NOCH_NICHT_DA, nr);
  /* oeffnen: den bestellten Entwurf zum Weiterbearbeiten, auch auf einem anderen Gerät */
  if (f.oeffnen === true) return json(200, {ok: true, ...nr, bis, entwurf: da.felder.entwurf, ton: da.felder.ton, ablage: da.felder.ablage, bilder: alsText64(da.dabei)});
  const zip = await packe(da, {...nr, bis}, u, adresse);
  if (!meldetStripe(u)) { await bestaetige(s, u, e, adresse.origin + "/"); if (v?.payment_status === "paid") await bestaetigeNachkauf(v, u, e, adresse.origin + "/"); }
  return zip;
}

/* Wer bezahlt hat, darf bis zum Ende der Frist ändern, ohne noch einmal zu zahlen. Die neue Fassung ersetzt die alte. */
async function aendern(anfrage, u, e) {
  const {felder: f, bilder: dabei} = await formular(anfrage), {s, m, nr, ab, bis} = await bezahlte(f.sitzung, u, e);
  if (m.art) throw new Halt(400, "Diese Webseite ändern Sie über den Link aus Ihrer Bestätigung.", nr);
  const w = entwurf(f), felder = {entwurf: f.entwurf, ton: f.ton, ablage: f.ablage};
  if (w.ziel === "einfach" && fehlendeAngaben(w).length) throw new Halt(422, `Es fehlt noch: ${fehlendeAngaben(w).map(k => FEHLT[k]).join(", ")}.`, {feld: "angaben"});
  /* Erst packen, dann ablegen: Geht beim Packen etwas schief, bleibt die bisherige Fassung erhalten. */
  const zip = await packe({felder, dabei}, {...nr, bis}, u, new URL(anfrage.url));
  await lege(u, s.id, felder, dabei, ab);
  return zip;
}

/* Widerruf: eine Nachricht an dich, eine Bestätigung mit Inhalt, Datum und Uhrzeit an den Käufer. Gespeichert wird nichts.
   Ob ein Widerrufsrecht besteht, entscheidet nicht das Programm. Es bestätigt nur den Eingang.
   Name und Nummer verlieren alles, woraus ein Link werden könnte. So taugt der Weg nicht zum Verschicken von Werbung. */
async function widerrufen(anfrage, u, e) {
  const {felder: f} = await formular(anfrage), sauber = (w, max) => zeile(zeile(w, max).replace(/[^\p{L}\p{M}\p{N} ,'’&()-]/gu, m => m === "." ? ". " : " "), max);
  if (!e.mail) throw new Halt(503, "Das Formular ist gerade nicht erreichbar. Bitte nutzen Sie die Kontaktwege im Impressum.");
  const wer = sauber(f.wer, 80), bestellung = sauber(f.bestellung, 40), mail = zeile(f.mail, 121);
  if (!wer) throw new Halt(422, "Bitte tragen Sie Ihren Namen ein.", {feld: "wer"});
  if (!bestellung) throw new Halt(422, "Bitte tragen Sie die Bestellnummer ein.", {feld: "bestellung"});
  if (!istMail(mail)) throw new Halt(422, "Bitte prüfen Sie Ihre E-Mail-Adresse.", {feld: "mail"});
  const nr = nummer("W", 3), wann = new Intl.DateTimeFormat("de-DE", {dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Berlin"}).format();
  const inhalt = `„Hiermit widerrufe ich den Vertrag über meine Webseite.“\n\nName: ${wer}\nBestellnummer: ${bestellung}\nE-Mail: ${mail}\nEingegangen: ${wann} Uhr, deutsche Zeit\nVorgang: ${nr}\n`;
  if (!await sende(u, e, {an: e.an, antwort: mail, betreff: `Widerruf ${nr}, Bestellung ${bestellung}`, text: `Ein Widerruf ist eingegangen. Bitte prüfe ihn und antworte.\n\n${inhalt}`})) throw new Halt(502, "Ihr Widerruf ließ sich nicht übermitteln. Bitte versuchen Sie es noch einmal oder nutzen Sie die Kontaktwege im Impressum.");
  const bestaetigt = await sende(u, e, {an: mail, antwort: e.an, betreff: `Ihr Widerruf ist eingegangen, Vorgang ${nr}`, text: `Ihr Widerruf ist eingegangen.\n\n${inhalt}\nWie es weitergeht, erfahren Sie in einer eigenen Nachricht. Haben Sie nichts widerrufen, antworten Sie bitte kurz auf diese E-Mail.\n`});
  if (!bestaetigt) await sende(u, e, {an: e.an, antwort: mail, betreff: `Bitte weiterleiten: Bestätigung für Widerruf ${nr}`, text: `Die Bestätigung kam bei ${mail} nicht an. Bitte schick sie selbst.\n\n${inhalt}`});
  return json(200, {ok: true, nummer: nr, wann, bestaetigt});
}

/* Stripe meldet jede Zahlung auch direkt. So kommt die Bestätigung an, selbst wenn der Käufer den Browser gleich schließt.
   Echt ist eine Meldung nur mit gültiger Unterschrift, die höchstens fünf Minuten alt ist. */
async function meldung(anfrage, u, e) {
  if (!e.kasse || !meldetStripe(u)) throw new Halt(404, "Das gibt es hier nicht.");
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
  else if (s.payment_status === "paid") await (s.metadata.art === "nachkauf" ? bestaetigeNachkauf(s, u, e, new URL(anfrage.url).origin + "/") : s.metadata.art ? stelleOnline(s, u, e, new URL(anfrage.url).origin) : bestaetige(s, u, e, new URL(anfrage.url).origin + "/"));
  return json(200, {ok: true});
}

const WEGE = {anfrage: anfragen, bestellen, abholen, aendern, verlaengern, schritt: zaehle, frei, meine, vergessen, widerruf: widerrufen};
export default {
  async fetch(anfrage, u) {
    try {
      const {pathname, hostname, searchParams} = new URL(anfrage.url), e = einstellungen(u);
      /* Webseiten von Kunden liegen unter eigenen Adressen und haben mit den Wegen des Baukastens nichts zu tun. */
      if (e.online) { const seite = await zeige(anfrage, u, e, u.WIRT || hostname); if (seite) return seite; }
      if (pathname === "/.well-known/security.txt" && /^(mailto:|https:\/\/)\S+$/.test(u.SICHERHEITSKONTAKT || ""))
        return new Response(`Contact: ${u.SICHERHEITSKONTAKT}\nExpires: ${new Date(Date.now() + 180 * 864e5).toISOString()}\nPreferred-Languages: de, en\n`, {headers: {...KOPF, "Content-Type": "text/plain; charset=utf-8"}});
      if (!pathname.startsWith("/api/") && pathname !== "/.well-known/security.txt") return await u.ASSETS.fetch(anfrage);
      const name = pathname.startsWith("/api/") ? pathname.slice(5) : "";
      if (name === "status") {
        if (anfrage.method !== "GET") throw new Halt(405, "Methode nicht erlaubt");
        return json(200, {anfrage: e.mail, kauf: e.kauf, ...(e.kasse && {waehrung: e.waehrung, testbetrieb: e.schluessel.includes("_test_")}), ...(e.kauf && {preis: e.cent / 100}), ...(e.nachkauf && {nachkauf: nachkauf(e)}), ...(e.zaehler && {zaehler: true}), ...(e.online && {online: {preis: e.onlineCent / 100, monate: e.monate, domain: e.domain, eigene: !!u.CNAME}})});
      }
      if (name === "darf" && u.INTERN) return new Response(null, {status: await darf(u, e, searchParams.get("domain") || "") ? 200 : 404});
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
  },
  /* Einmal am Tag: an Webseiten erinnern, deren Zeit bald endet, und montags die Zahlen der Woche schicken */
  async scheduled(_, u) { await pflege(u); }
};
