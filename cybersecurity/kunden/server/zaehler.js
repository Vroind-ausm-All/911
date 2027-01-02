/* Zählt, wie weit Besucher im Baukasten kommen. Nur Summen je Woche: keine Cookies, keine Namen, keine IP-Adressen, keine einzelnen Besuche.
   Ausgeschaltet, solange ZAEHLER nicht 1 ist. Jeden Montag kommt die Woche davor als E-Mail, danach ist sie gelöscht.
   Kommen zwei Meldungen im selben Augenblick, kann eine verloren gehen. Die Zahlen sind deshalb ungefähr. */
import {Halt, einstellungen, enc, formular, json, sende} from "./gemein.js";

const PUNKTE = {betrieb: "Thema", eindruck: "Eindruck", farbe: "Farbe", schrift: "Schrift", anordnung: "Anordnung", bewegung: "Bewegung", inhalt: "Inhalt", kontakt: "Kontakt", adresse: "Adresse", briefing: "Fertig"};
const DAZU = {schnell: "Schnellen Entwurf genommen", texte: "Texte vorschlagen lassen", anfrage: "Anfrage geschickt", bestellung: "Zur Bezahlung gegangen"};
const TAG = 864e5, woche = ms => Math.floor((ms / TAG + 3) / 7); /* beginnt montags */
const tag = ms => new Intl.DateTimeFormat("de-DE", {day: "numeric", month: "long", timeZone: "UTC"}).format(ms);
const lies = async (u, name) => { const d = await u.ABLAGE.get(name, "arrayBuffer"); try { return d ? JSON.parse(new TextDecoder().decode(d)) : {}; } catch { return {}; } };

async function zaehle(anfrage, u, e) {
  if (!e.zaehler) throw new Halt(404, "Das gibt es hier nicht.");
  const {felder: f} = await formular(anfrage), neu = [...new Set(Array.isArray(f.punkte) ? f.punkte.slice(0, 20) : [])].filter(p => typeof p === "string" && (Object.hasOwn(PUNKTE, p) || Object.hasOwn(DAZU, p)));
  if (neu.length) {
    const name = "zaehler-" + woche(Date.now()), z = await lies(u, name); for (const p of neu) z[p] = (z[p] || 0) + 1;
    await u.ABLAGE.put(name, enc.encode(JSON.stringify(z)).buffer, {expirationTtl: 30 * 86400});
  }
  return json(200, {ok: true});
}
async function berichte(u, jetzt = Date.now()) {
  const e = einstellungen(u); if (!e.zaehler) return;
  for (const {name} of (await u.ABLAGE.list({prefix: "zaehler-"})).keys) {
    const w = +name.slice(8); if (!(w < woche(jetzt))) continue;
    const z = await lies(u, name), von = (w * 7 - 3) * TAG, l = Object.entries(PUNKTE).map(([p, n]) => [n, z[p] || 0]), breit = Math.max(1, ...l.map(([, n]) => n));
    const weg = l.slice(1).map(([n, m], i) => [l[i][1] - m, l[i][0], n]).sort((a, b) => b[0] - a[0])[0];
    const text = `So oft wurde jeder Schritt im Baukasten geöffnet:\n\n${l.map(([n, m]) => `${n.padEnd(10)} ${String(m).padStart(5)}  ${"#".repeat(Math.round(m / breit * 30))}`).join("\n")}\n\n${weg[0] > 0 ? `Die meisten gehen zwischen „${weg[1]}“ und „${weg[2]}“ verloren: ${weg[0]}.\n\n` : ""}${Object.entries(DAZU).map(([p, n]) => `${n}: ${z[p] || 0}`).join("\n")}\n\nDie Zahlen sind ungefähr. Wer über den schnellen Entwurf kommt, springt direkt zu „Inhalt“.\nGespeichert waren nur diese Summen, sie sind jetzt gelöscht.\n`;
    if (await sende(u, e, {an: e.an, antwort: e.an, betreff: `Baukasten: Besucher vom ${tag(von)} bis ${tag(von + 6 * TAG)}`, text})) await u.ABLAGE.delete(name);
  }
}
export {zaehle, berichte};
