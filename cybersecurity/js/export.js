/* ============================================================
   EXPORT: die fertige Webseite als Dateien
   Läuft in der Werkstatt und nach bezahltem Kauf auf dem Server (kunden/server/). Die Kundenfassung enthält
   diese Datei nicht, dort kommt nur das fertige ZIP an.
   ============================================================ */
/* m.url ist die spätere Adresse. Ohne sie fehlen nur die Angaben, die eine ganze Adresse brauchen. */
const KOPFZEILEN = (z, m, titel, {text = "", pfad = "", bild = "", daten = ""} = {}) => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)}</title>${text ? `
<meta name="description" content="${esc(text)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(text)}">${m.url ? `
<meta property="og:url" content="${esc(m.url + "/" + pfad)}">${bild ? `
<meta property="og:image" content="${esc(m.url + "/" + bild)}">
<meta name="twitter:card" content="summary_large_image">` : ""}
<link rel="canonical" href="${esc(m.url + "/" + pfad)}">` : ""}` : ""}${!text || verborgen(m) ? `
<meta name="robots" content="noindex">` : ""}
<meta name="theme-color" content="#${z.p}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'">
<link rel="icon" href="symbol.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">${daten}
</head>
<body>
`;
/* Angaben für Suchmaschinen und Karten. Das ist kein Code, der Browser führt es nicht aus. */
function betriebsdaten(m) {
  const a = m.a || {}; if (istPrivat(m) || verborgen(m) || !m.name || !a.strasse || !a.ort) return "";
  const [, plz = "", ort = a.ort] = a.ort.match(/^(\d{4,5})\s+(.+)$/) || [];
  return `\n<script type="application/ld+json">${JSON.stringify({"@context": "https://schema.org", "@type": "LocalBusiness", name: m.name, ...(m.url && {url: m.url + "/"}), ...(m.slogan && {slogan: m.slogan}), ...(a.tel && {telephone: a.tel}), ...(a.mail && {email: a.mail}), address: {"@type": "PostalAddress", streetAddress: a.strasse, ...(plz && {postalCode: plz}), addressLocality: ort}}).replace(/</g, "\\u003c")}</script>`;
}
const brauchtJS = z => z.fx.some(id => finde(EFFEKTE, id).js);
const FUSS = z => (brauchtJS(z) ? '\n<script src="script.js"></script>' : "") + "\n</body>\n</html>\n";

/* Im Export heißen die Bilder anders als in der Vorschau. */
const endung = id => EIGENE.has(id) ? ".jpg" : ".webp";
function mitExportwegen(tu, m) {
  const alt = FOTOWEG; FOTOWEG = id => `bilder/${id}${endung(id)}`;
  try { return tu({...m, logo: m.logo && {...m.logo, url: "bilder/logo.png"}}); } finally { FOTOWEG = alt; }
}
const baueHTML = (z, nr = 0, web = WEB, m = INHALT) => mitExportwegen(n => {
  const s = web.seiten[nr], seite = baueSeite(z, n, {web, nr}), h1 = s.teile.find(t => t.x.p)?.x.p || "";
  return KOPFZEILEN(z, m, nr ? `${s.n}, ${m.name || "Lorem ipsum"}` : suchtitel(m), {text: nr && h1 ? h1.replace(/\s+/g, " ").slice(0, 160) : (nr ? s.n + ". " : "") + suchtext(m), pfad: nr ? dateien(web).get(s.k) : "", bild: seite.match(/src="(bilder\/(?!logo)[\w-]+\.(?:webp|jpg))"/)?.[1], daten: nr ? "" : betriebsdaten(m)}) + seite + FUSS(z);
}, m);
const nebenseite = (z, web, m, name) => mitExportwegen(n => {
  const h = KOPFZEILEN(z, m, `${nebenseiten(web, m)[name].n}, ${m.name || "Lorem ipsum"}`) + baueNeben(z, web, n, name) + FUSS(z);
  /* Die Fehlerseite erscheint auch unter falschen Unterordnern und braucht deshalb ganze Wege. */
  return name === "404" ? h.replace(/(href|src)="(?!https?:|\/|#|data:|mailto:)/g, '$1="/') : h;
}, m);
const sitemap = (web, m) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...dateien(web).values()].map((d, i) => `  <url><loc>${esc(m.url + "/" + (i ? d : ""))}</loc></url>`).join("\n")}\n</urlset>\n`;

const einruecken = t => t.replace(/\n {5}/g, "\n  ").replace(/\n {3}\}$/, "\n}");
const effektJS = e => `(${einruecken(e.js.toString())})(document);`;
const baueJS = z => z.fx.map(id => finde(EFFEKTE, id)).filter(e => e.js).map(e => `/* ${e.name} */\n${effektJS(e)}`).join("\n\n") || "/* Dieser Entwurf braucht kein JavaScript. */";
const startCSS = (z, web = WEB) => baueCSS(z, {fonts: true, web}) + "\nbody{margin:0}\n";

/* Formular: verschickt eine Mail und speichert nichts */
const KONTAKTPHP = `<?php
/* Kontaktformular. Tragen Sie hier zwei Adressen ein, dann funktioniert es. Braucht PHP 8.1 oder neuer. */
declare(strict_types=1);
const EMPFAENGER = '';   // hierhin gehen die Nachrichten
const ABSENDER   = '';   // eine Adresse Ihrer eigenen Domain, z. B. webseite@example.com

function zurueck(int $status, string $text): never {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    exit('<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Nachricht nicht gesendet</title><p>' . $text . '</p><p><a href="javascript:history.back()">Zurück</a></p></html>');
}
function zeile(mixed $w, int $max): string {
    $w = trim(preg_replace('/[\\p{C}\\s]+/u', ' ', is_string($w) ? $w : '') ?? '');
    return preg_match('/^.{0,' . $max . '}/us', $w, $t) ? $t[0] : '';
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: index.html'); exit; }
$teile = parse_url($_SERVER['HTTP_ORIGIN'] ?? '') ?: [];
$host = ($teile['host'] ?? '') . (isset($teile['port']) ? ':' . $teile['port'] : '');
if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) zurueck(403, 'Diese Nachricht kommt nicht von dieser Webseite.');
if (($_POST['firma2'] ?? '') !== '') { header('Location: danke.html', true, 303); exit; }
$name = zeile($_POST['name'] ?? '', 80);
$mail = filter_var(zeile($_POST['mail'] ?? '', 120), FILTER_VALIDATE_EMAIL);
$text = trim(preg_replace('/[^\\P{C}\\n]+/u', '', is_string($_POST['nachricht'] ?? null) ? $_POST['nachricht'] : '') ?? '');
if ($name === '' || !$mail || $text === '' || strlen($text) > 16000) zurueck(422, 'Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.');
if (!filter_var(EMPFAENGER, FILTER_VALIDATE_EMAIL) || !filter_var(ABSENDER, FILTER_VALIDATE_EMAIL)) zurueck(503, 'Das Formular ist noch nicht eingerichtet.');
$ok = @mail(EMPFAENGER, '=?UTF-8?B?' . base64_encode("Nachricht von $name") . '?=', chunk_split(base64_encode("Name: $name\\nE-Mail: $mail\\n\\n$text\\n")), [
    'From' => ABSENDER, 'Reply-To' => $mail, 'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8', 'Content-Transfer-Encoding' => 'base64',
], '-f' . ABSENDER);
if (!$ok) zurueck(502, 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.');
header('Location: danke.html', true, 303);
`;

/* Dasselbe Formular ohne PHP, für Cloudflare Workers */
const KONTAKTWORKER = `/* Kontaktformular: schickt eine Mail und speichert nichts.
   Die Adressen EMPFAENGER und ABSENDER werden bei Cloudflare als Geheimnis hinterlegt, siehe LIESMICH.txt. */
const zeile = (w, max) => [...(typeof w === "string" ? w : "").replace(/[\\p{C}\\s]+/gu, " ").trim()].slice(0, max).join("");
const istMail = w => w.length <= 120 && /^[^\\s@<>",;:()]+@[^\\s@<>",;:()]+\\.[a-z]{2,63}$/i.test(w);
const KOPF = {"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'"};
const hinweis = (status, text) => new Response(\`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nachricht nicht gesendet</title><p>\${text}</p><p>Mit der Zurück-Taste kommen Sie wieder zum Formular.</p></html>\`, {status, headers: {...KOPF, "Content-Type": "text/html; charset=utf-8"}});
const weiter = (anfrage, ziel) => new Response(null, {status: 303, headers: {...KOPF, Location: new URL(ziel, anfrage.url).href}});

export default {
  async fetch(anfrage, umgebung) {
    try {
      const adresse = new URL(anfrage.url);
      if (adresse.pathname !== "/api/kontakt") return hinweis(404, "Diese Seite gibt es nicht.");
      if (anfrage.method !== "POST") return weiter(anfrage, "/");
      if (anfrage.headers.get("Origin") !== adresse.origin) return hinweis(403, "Diese Nachricht kommt nicht von dieser Webseite.");
      if (!(await umgebung.BREMSE.limit({key: anfrage.headers.get("CF-Connecting-IP") || ""})).success) return hinweis(429, "Das waren viele Nachrichten kurz hintereinander. Bitte warten Sie eine Minute.");
      if (!(+anfrage.headers.get("Content-Length") <= 60000)) return hinweis(413, "Die Nachricht ist zu lang.");
      const f = await anfrage.formData();
      if (f.get("firma2")) return weiter(anfrage, "/danke");
      const name = zeile(f.get("name"), 80), mail = zeile(f.get("mail"), 121);
      const text = String(f.get("nachricht") || "").replace(/\\r\\n/g, "\\n").replace(/[^\\P{C}\\n]/gu, "").trim();
      if (!name || !istMail(mail) || !text || text.length > 4000) return hinweis(422, "Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.");
      if (!umgebung.EMPFAENGER || !umgebung.ABSENDER) return hinweis(503, "Das Formular ist noch nicht eingerichtet.");
      await umgebung.MAIL.send({to: umgebung.EMPFAENGER, from: {name: "Webseite", email: umgebung.ABSENDER}, replyTo: mail, subject: \`Nachricht von \${name}\`, text: \`Name: \${name}\\nE-Mail: \${mail}\\n\\n\${text}\\n\`});
      return weiter(anfrage, "/danke");
    } catch (fehler) {
      console.error("Kontaktformular:", fehler?.name || "Fehler");
      return hinweis(502, "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.");
    }
  }
};
`;
/* Sicherheitsangaben, die nur der Server mitschicken kann */
const SICHERKOPF = {
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()", "Cross-Origin-Opener-Policy": "same-origin", "Strict-Transport-Security": "max-age=31536000"
};
const HEADERS = `/*\n${Object.entries(SICHERKOPF).map(([k, w]) => `  ${k}: ${w}`).join("\n")}\n`;
/* Für die einfache Fassung liegt die Anleitung mit im Netz, soll dort aber niemand finden. */
const HEADERS_EINFACH = HEADERS + "/LIESMICH.txt\n  X-Robots-Tag: noindex\n";
const HTACCESS = `# Sicherheitsangaben für jede Seite. Meldet Ihr Webspace einen Fehler 500, löschen Sie diese Datei.\nErrorDocument 404 /404.html\n<IfModule mod_headers.c>\n${Object.entries(SICHERKOPF).map(([k, w]) => `  Header always set ${k} "${w}"`).join("\n")}\n</IfModule>\n`;
const wranglerDatei = (m, formular) => JSON.stringify({
  name: alsAdresse(m.a?.wunsch || m.name || "") || "meine-webseite",
  compatibility_date: "2026-12-01", preview_urls: false,
  assets: {directory: "./webseite", not_found_handling: "404-page", ...(formular && {binding: "ASSETS", run_worker_first: ["/api/*"]})},
  ...(formular && {main: "server/kontakt.js", send_email: [{name: "MAIL"}], ratelimits: [{name: "BREMSE", namespace_id: "9113", simple: {limit: 5, period: 60}}]})
}, null, 2) + "\n";

/* Welche Fotos kommen auf der Webseite vor? */
const benutzteFotos = (z, web, m) => [...new Set(web.seiten.flatMap((_, nr) => [...mitExportwegen(n => baueSeite(z, n, {web, nr}), m).matchAll(/src="bilder\/([\w-]+)\.(?:webp|jpg)"/g)].map(t => t[1])))].filter(id => id !== "logo");

function liesmich(z, web, m) {
  const formular = hatFormular(web, m);
  const wolke = m.ablage === "cloudflare", offen = fehlendeAngaben(m).length;
  if (m.ablage === "einfach") return liesmichKopf(m) + `${offen ? "Vorher: impressum.html und datenschutz.html öffnen und alles in eckigen Klammern ergänzen.\n\n" : ""}1. ${PLATZ.url} öffnen, am besten am Computer. Die Seite ist auf Englisch.
2. Die Datei webseite.zip auf das Feld ziehen. Hat Ihr Gerät sie schon entpackt, nehmen Sie den ganzen Ordner.
3. Dort gleich ein kostenloses Konto anlegen. Ohne Konto verschwindet die Webseite nach etwa einer Stunde, und bis dahin schützt sie ein Passwort.

Die Webseite liegt dann auf Ihrem eigenen Konto. Sie können sie dort jederzeit austauschen oder löschen.${m.url ? "" : "\n\nTeilen mit Bild\nDamit beim Verschicken des Links ein Foto erscheint, muss Ihre Webseite ihre Adresse kennen. Tragen Sie die Adresse im Baukasten im Schritt „Adresse“ ein und laden Sie die Webseite noch einmal."}

Eigene Adresse
Eine eigene Adresse wie www.beispiel.de verbinden Sie später im selben Konto. Sie kostet beim Domainanbieter extra.
Der kostenlose Platz hat eine Obergrenze für Besuche im Monat. Für kleine Seiten reicht er in der Regel. Die Regeln dafür legt ${PLATZ.name} fest.

Impressum und Datenschutz sind Vorlagen und keine Rechtsberatung. Lassen Sie sie prüfen.
` + liesmichFuss(m);
  return liesmichKopf(m) + `1. ${wolke ? "Im Ordner webseite " : ""}impressum.html und datenschutz.html öffnen und alles in eckigen Klammern ergänzen. Beides ist für geschäftliche Seiten Pflicht. Lassen Sie die Texte prüfen, sie sind eine Vorlage und keine Rechtsberatung.
${wolke ? `2. Node.js installieren (nodejs.org) und in diesem Ordner ein Terminal öffnen.
3. "npx wrangler@4 login" eingeben und sich bei Cloudflare anmelden.
4. "npx wrangler@4 deploy" eingeben. Danach steht die Adresse Ihrer Seite da.
5. Ihre eigene Domain verbinden Sie bei Cloudflare unter Workers, Settings, Domains.
${formular ? `6. Für das Kontaktformular bei Cloudflare unter Email Ihre Domain einrichten und Ihre Adresse bestätigen. Dann:
   "npx wrangler@4 secret put EMPFAENGER"   hierhin gehen die Nachrichten, die bestätigte Adresse
   "npx wrangler@4 secret put ABSENDER"     eine Adresse Ihrer eigenen Domain
   Danach das Formular einmal selbst ausprobieren.
` : ""}` : `2. Alles in diesem Ordner auf Ihren Webspace laden, am besten per SFTP. Dazu gehört auch die Datei .htaccess, manche Programme blenden sie aus.
3. Beim Anbieter das kostenlose SSL-Zertifikat einschalten, damit die Seite mit https:// läuft.
${formular ? "4. In kontakt.php oben zwei E-Mail-Adressen eintragen. Danach das Formular einmal selbst ausprobieren.\n" : ""}`}` + liesmichFuss(m);
}
const liesmichKopf = m => `${m.name || "Ihre Webseite"}\n\nSo geht die Seite online\n`;
/* m.aendern: {bis, danach} bei einer Bestellung im Baukasten. Der Link dorthin steht nur in der E-Mail, denn diese Datei kann mit ins Internet geraten. */
const liesmichFuss = m => `
Etwas ändern
${m.aendern ? `Bis ${m.aendern.bis} ändern Sie Texte, Fotos und Aussehen im Baukasten, so oft Sie möchten und ohne neu zu bezahlen. Den Link dazu haben Sie per E-Mail bekommen. Danach laden Sie die neue Fassung und ersetzen damit die alte.${m.aendern.danach ? ` Später geht es über denselben Link weiter, ${m.aendern.danach}.` : ""}

` : ""}Ein Foto tauschen Sie auch ohne Baukasten: Die Fotos liegen im Ordner „bilder“. Speichern Sie Ihr eigenes unter demselben Namen dort ab, dann erscheint es überall.

Wer sich mit Webseiten auskennt, kann alle Dateien frei bearbeiten. Farben, Schriften und Abstände stehen ganz oben in style.css.

Was Ihnen gehört
Die Webseite gehört Ihnen, Sie dürfen sie verändern und weitergeben. Die Schriften stehen unter der SIL Open Font License, siehe fonts/LIZENZEN.txt.
Die Beispielfotos sind frei verwendbar (CC0), siehe bilder/NACHWEIS.txt.
`;
/* Alle Dateien der Webseite. hole(pfad) liefert ein Uint8Array oder null. m.ablage: "einfach" (nur Dateien, zum Hineinziehen), "webspace" (mit PHP) oder "cloudflare" (ohne)
   EIGENE wird nur vor dem ersten Warten gelesen. Auf dem Server laufen mehrere Bestellungen zugleich. */
async function packe({z, web, m, hole}) {
  const host = alsHost(m.a?.domain); if (!m.url && host) m = {...m, url: "https://" + host};
  const enc = new TextEncoder(), aus = [], fehlt = [], namen = [...dateien(web).values()];
  const text = (name, t) => aus.push({name, daten: enc.encode(t)});
  web.seiten.forEach((_, nr) => text(namen[nr], baueHTML(z, nr, web, m)));
  for (const n of ["impressum", "datenschutz", "404", ...(hatFormular(web, m) ? ["danke"] : [])]) text(n + ".html", nebenseite(z, web, m, n));
  text("symbol.svg", symbolSVG(z, m)); text("robots.txt", "User-agent: *\nAllow: /\n" + (m.url && !verborgen(m) ? `\nSitemap: ${m.url}/sitemap.xml\n` : ""));
  if (m.url && !verborgen(m)) text("sitemap.xml", sitemap(web, m));
  text("style.css", startCSS(z, web));
  if (brauchtJS(z)) text("script.js", baueJS(z));
  const wolke = m.ablage === "cloudflare", formular = hatFormular(web, m);
  if (wolke) text("_headers", HEADERS); else if (m.ablage === "einfach") text("_headers", HEADERS_EINFACH); else text(".htaccess", HTACCESS);
  if (formular && !wolke) text("kontakt.php", KONTAKTPHP);
  text("LIESMICH.txt", liesmich(z, web, m));
  const fotos = benutzteFotos(z, web, m), nachweis = [];
  await Promise.all(fotos.map(async id => {
    const eigen = EIGENE.get(id);
    if (eigen) return aus.push({name: `bilder/${id}.jpg`, daten: new Uint8Array(await eigen.blob.arrayBuffer())});
    const d = await hole(`fotos/gross/${id}.webp`) || await hole(`fotos/klein/${id}.webp`);
    if (d) aus.push({name: `bilder/${id}.webp`, daten: d}); else fehlt.push(id);
    const f = finde(FOTOS, id); nachweis.push(`${id}.webp: ${f.d}. Herkunft: ${f.von || "unbekannt"}. ${f.quelle}`);
  }));
  if (m.logo) aus.push({name: "bilder/logo.png", daten: m.logo.daten || Uint8Array.from(atob(m.logo.url.split(",")[1]), c => c.charCodeAt(0))});
  if (nachweis.length) text("bilder/NACHWEIS.txt", "Platzhalterfotos, freigegeben mit CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/deed.de)\nEine Nennung ist nicht nötig. Manche Bilder sind mit KI erzeugt oder vergrößert. Für abgebildete Marken, Bauwerke und Personen können eigene Rechte gelten.\n\n" + nachweis.sort().join("\n") + "\n");
  const schriften = [...schnitte(z).flatMap(s => schriftDateien(s).map(k => `fonts/${s.datei}${k}.woff2`)), "fonts/LIZENZEN.txt"];
  await Promise.all(schriften.map(async p => { const d = await hole(p); d ? aus.push({name: p, daten: d}) : fehlt.push(p); }));
  if (wolke) { for (const d of aus) if (d.name !== "LIESMICH.txt") d.name = "webseite/" + d.name; text("wrangler.json", wranglerDatei(m, formular)); if (formular) text("server/kontakt.js", KONTAKTWORKER); }
  aus.sort((a, b) => a.name.includes("/") - b.name.includes("/") || a.name.localeCompare(b.name));
  return {dateien: aus, fehlt};
}
/* Für Webseiten, die auf diesem Server liegen: nur Texte. Schriften und Platzhalterfotos kommen aus dem gemeinsamen Bestand. */
function packeOnline(z, web, m) {
  const aus = {}, namen = [...dateien(web).values()];
  web.seiten.forEach((_, nr) => { aus[namen[nr]] = baueHTML(z, nr, web, m); });
  for (const n of ["impressum", "datenschutz", "404", "danke"]) aus[n + ".html"] = nebenseite(z, web, m, n);
  return {...aus, "style.css": startCSS(z, web), "script.js": baueJS(z), "symbol.svg": symbolSVG(z, m), "robots.txt": "User-agent: *\nAllow: /\n" + (verborgen(m) ? "" : `\nSitemap: ${m.url}/sitemap.xml\n`), ...(!verborgen(m) && {"sitemap.xml": sitemap(web, m)})};
}
/*#nurwerkstatt*/

/* ---------- Tokens und KI-Prompt ---------- */
function baueTokens(z) {
  const t = (type, value) => ({$type: type, $value: value});
  return JSON.stringify({
    farbe: {papier: t("color", "#" + z.p), tinte: t("color", "#" + z.i), akzent: t("color", "#" + z.a), flaeche: t("color", "#" + z.f), aufAkzent: t("color", "#" + aufFarbe(z.a)), leise: t("color", "#" + nebenton(z))},
    schrift: {ueberschrift: t("fontFamily", finde(SCHRIFTEN, z.hf).name), text: t("fontFamily", finde(SCHRIFTEN, z.tf).name), staerke: t("fontWeight", staerke(finde(SCHRIFTEN, z.hf), z.w)), textstaerke: t("fontWeight", staerke(finde(SCHRIFTEN, z.tf), z.tw)), lage: {$type: "string", $value: istKursiv(z) ? "italic" : "normal"}},
    groesse: {basis: t("dimension", z.b + "px"), stufe: t("number", z.q)},
    form: {radius: t("dimension", z.r + "px"), abstand: t("dimension", z.d + "px"), rahmen: t("dimension", z.bw + "px")}
  }, null, 2);
}
function bauePrompt(z, funktionen = []) {
  const st = finde(STILE, z.st), hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf), gr = finde(RASTER, z.gr);
  return `Baue eine Website nach dieser Vorgabe. Weiche nicht davon ab und frage nach, wenn etwas fehlt.

GESTALTUNG
Stil: ${st.name}. ${st.text}
Farben: Grund #${z.p}, Text #${z.i}, Akzent #${z.a}, Flächen #${z.f}, Schrift auf Akzent #${aufFarbe(z.a)}. Keine weiteren Farben.
Überschriften: ${hf.name}, Stärke ${staerke(hf, z.w)}${istKursiv(z) ? ", kursiv" : ""}${z.up ? ", Großbuchstaben" : ""}${z.lw === VORGABE.lw ? "" : `, Buchstabenabstand ${z.lw > VORGABE.lw ? "weiter" : "enger"} als üblich`}. Fließtext: ${tf.name}, Stärke ${staerke(tf, z.tw)}, ${z.b} px, Zeilenhöhe 1,6.
Größenstufen: jede Stufe mal ${String(z.q).replace(".", ",")}.
Raster: ${gr.name}. ${gr.text}
Kopfbereich: ${finde(KOPFBEREICHE, z.he).name}.
Fotos: ${finde(FOTOSTILE, z.fo).name}.
Form: Eckenradius ${z.r} px, Grundabstand ${z.d} px, Rahmen ${z.bw} px, Schatten: ${SCHATTEN[z.sh].name.toLowerCase()}.
Effekte: ${z.fx.map(id => finde(EFFEKTE, id).name).join(", ") || "keine"}. Bei prefers-reduced-motion alle Bewegungen abschalten.

SEITEN
${WEB.seiten.map(s => `- ${s.n}: ${s.teile.map(t => finde(TEILE, t.t).name).join(", ")}`).join("\n")}

TECHNIK
Schriften lokal einbinden, nicht von fremden Servern laden. Kontrast mindestens 4,5:1 für Text. Bedienbar per Tastatur. Ab 360 px Breite ohne seitliches Scrollen.

SICHERHEIT
${risiken(funktionen).map(e => "- " + e.prompt).join("\n")}`;
}
