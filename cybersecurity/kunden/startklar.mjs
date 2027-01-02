/* Prüft vor dem Verkaufsstart, ob alles eingerichtet ist. Es liest nur, es ändert und verschickt nichts.
   node cybersecurity/kunden/startklar.mjs https://baukasten.example.com --mail example.com
   --mail ist die Domain, von der die Bestätigungen kommen. */
import {resolve4, resolve6, resolveTxt} from "node:dns/promises";
import vm from "node:vm";

const [ziel, ...rest] = process.argv.slice(2), mail = rest[0] === "--mail" ? rest[1] : "";
let O; try { O = new URL(ziel).origin; } catch { console.error("Aufruf: node startklar.mjs https://baukasten.example.com --mail example.com"); process.exit(2); }
let offen = 0;
const zeile = (gut, was, tun = "") => { if (gut === false) offen++; console.log(`${gut === null ? "  selbst " : gut ? "  gut    " : "  FEHLT  "} ${was}${gut !== true && tun ? "\n          " + tun : ""}`); };
const hole = async (pfad, art = {}) => { try { return await fetch(O + pfad, {signal: AbortSignal.timeout(10000), redirect: "manual", ...art}); } catch { return null; } };
const teil = t => console.log("\n" + t);

teil("Erreichbar und sicher");
const seite = await hole("/"), k = n => seite?.headers.get(n) || "";
zeile(!!seite?.ok, `${O} antwortet`, "Läuft der Server, und zeigt die Domain auf ihn?");
if (!seite?.ok) process.exit(1);
const lokal = /^http:\/\/(localhost|127\.)/.test(O);
zeile(O.startsWith("https:"), "Verschlüsselte Verbindung", lokal ? "Am eigenen Rechner normal, im Internet Pflicht." : "ADRESSE muss mit https:// beginnen.");
if (O.startsWith("https:")) { let r; try { r = await fetch(O.replace("https:", "http:"), {redirect: "manual", signal: AbortSignal.timeout(10000)}); } catch {} zeile(!r || [301, 302, 307, 308].includes(r.status), "http leitet auf https um", "Beim Webserver oder bei Cloudflare einschalten."); }
zeile(/default-src 'none'/.test(k("content-security-policy")) && !!k("strict-transport-security") && k("x-content-type-options") === "nosniff", "Schutz-Kopfzeilen", "Die Datei seite/_headers fehlt, oder ein Server dazwischen entfernt sie.");
zeile((await hole("/.env"))?.status === 404 && (await hole("/server/server.js"))?.status === 404, "Interne Dateien sind nicht abrufbar", "Nur den Ordner seite/ als Webseite ausliefern.");
zeile((await hole("/.well-known/security.txt"))?.ok || null, "Kontakt für Sicherheitshinweise", "Empfohlen: SICHERHEITSKONTAKT setzen.");

teil("Verkauf");
const s = await (await hole("/api/status"))?.json().catch(() => null) || {};
let a = {}; try { a = vm.runInNewContext(await (await hole("/config.js")).text() + ";ANBIETER", {}, {timeout: 500}); } catch {}
zeile(!!s.anfrage, "Mailversand ist eingerichtet", "EMPFAENGER, ABSENDER und SMTP setzen.");
zeile(!!a.name, "Dein Name steht im Baukasten", "name in config.js");
zeile(!!a.impressum && !!a.datenschutz, "Impressum und Datenschutz sind verlinkt", "impressum und datenschutz in config.js");
zeile(!!a.agb, "Geschäftsbedingungen sind verlinkt", "agb in config.js. Ohne sie bleibt der Sofortkauf aus.");
zeile(!!s.kauf || !!s.online, "Sofort kaufen ist möglich", "STRIPE_SCHLUESSEL und PREIS setzen. Bis dahin kommt jeder Kauf als Anfrage.");
zeile(s.online ? true : null, s.online ? "Webseiten online stellen ist möglich" : "Du stellst keine Webseiten von Kunden online", "Das ist die Vorgabe. Kunden legen ihre Webseite auf ein eigenes Konto, du bist nicht ihr Anbieter.");
zeile(a.widerruf ? true : null, a.widerruf ? "Verkauf auch an Privatleute, mit Knopf „Vertrag widerrufen“" : "Sofortkauf nur für Betriebe und Vereine", "Für Privatleute widerruf in config.js verlinken und vorher fachlich prüfen lassen.");
if (s.online && a.widerruf) zeile(false, "Online stellen wird angeboten", "widerruf in config.js ist gesetzt, der Verkauf richtet sich also auch an Privatleute. Online stellen gibt es nur für Betriebe und Vereine, deshalb bleibt es aus.");
if (s.kauf) zeile(s.nachkauf ? true : null, s.nachkauf ? "Nach den 30 Tagen lässt sich die Zeit zum Ändern verlängern" : "Nach den 30 Tagen ist Ändern nicht mehr möglich", "Auf Wunsch NACHKAUF_PREIS setzen und in Bedingungen und Datenschutzerklärung ergänzen.");
zeile(s.zaehler ? true : null, s.zaehler ? "Zähler je Schritt läuft" : "Du erfährst nicht, bei welchem Schritt Besucher aufhören", "Auf Wunsch ZAEHLER=1 setzen.");
if (s.kauf || s.online) zeile(!s.testbetrieb, "Echte Zahlungen", "Es ist noch ein Testschlüssel von Stripe hinterlegt. Erst mit einer Testkarte kaufen, dann tauschen.");
const meldung = await hole("/api/stripe", {method: "POST", body: "{}"});
zeile(!!meldung && meldung.status !== 404, "Stripe kann Zahlungen melden", "Webhook anlegen und STRIPE_MELDUNG setzen. Sonst geht nichts online, wenn jemand nach der Zahlung den Browser schließt.");

if (s.online) {
  teil("Webseiten von Kunden");
  const probe = `probe-${Math.random().toString(36).slice(2, 8)}.${s.online.domain}`, ip = async h => (await Promise.allSettled([resolve4(h), resolve6(h)])).flatMap(x => x.value || []);
  const da = await ip(probe), eigen = await ip(new URL(O).hostname);
  zeile(lokal || da.length > 0, `*.${s.online.domain} zeigt auf einen Server`, `Beim Domainanbieter einen Eintrag für *.${s.online.domain} anlegen.`);
  if (da.length && eigen.length) zeile(da.some(x => eigen.includes(x)), "Es ist derselbe Server wie beim Baukasten", `Gefunden: ${da.join(", ")}, erwartet: ${eigen.join(", ")}`);
  zeile(lokal || !new URL(O).hostname.endsWith("." + s.online.domain), "Eigene Domain nur für Kundenseiten", "Besser eine getrennte Domain nehmen. Sonst schadet eine missbrauchte Kundenseite auch dem Ruf deiner Hauptdomain.");
}

teil("E-Mail kommt an");
if (mail) {
  const txt = async h => { try { return (await resolveTxt(h)).map(x => x.join("")); } catch { return []; } };
  zeile((await txt(mail)).some(t => t.startsWith("v=spf1")), `SPF für ${mail}`, "TXT-Eintrag nach Anleitung deines Mailanbieters setzen.");
  zeile((await txt("_dmarc." + mail)).some(t => t.startsWith("v=DMARC1")), `DMARC für ${mail}`, `TXT-Eintrag _dmarc.${mail}, zum Beispiel v=DMARC1; p=quarantine`);
} else zeile(null, "SPF und DMARC", "Mit --mail deine-domain.de prüfen lassen.");
zeile(null, "DKIM", "Schalte es beim Mailanbieter ein. Von außen lässt es sich ohne den Namen des Schlüssels nicht prüfen.");

teil("Das kann nur ein Mensch prüfen");
for (const [w, t] of [["Testkauf von Anfang bis Ende", "Mit Stripe-Testkarte kaufen, Webseite öffnen, ändern, löschen."], ["Rechtstexte", "Bedingungen, Datenschutz und Vertrag zur Auftragsverarbeitung von einer Fachperson ansehen lassen."], ["Rechnung und Umsatzsteuer", "Festlegen, wer die Rechnung schreibt, und die Preise netto oder brutto auszeichnen."], ["Sicherung", "Ordner daten/ täglich sichern und das Zurückspielen einmal üben."], ["Zugänge", "Zwei-Faktor-Anmeldung bei Domain, Server, Stripe, Mail und GitHub."], ["Notfall", "Wer sperrt eine Webseite, und wie schnell? GESPERRT setzen und neu starten."], ["Echte Handys", "Einmal auf einem iPhone und einem Android-Gerät durchspielen."]]) zeile(null, w, t);
console.log(offen ? `\nNoch ${offen} ${offen === 1 ? "Punkt" : "Punkte"} offen.` : "\nAlles Prüfbare ist eingerichtet.");
process.exitCode = offen ? 1 : 0;
