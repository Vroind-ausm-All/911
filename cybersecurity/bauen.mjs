/* Erzeugt aus kunde.html und js/ die Fassung für Kundinnen und Kunden. Die Werkstatt ist index.html.

   node bauen.mjs                      schreibt kunden/seite/ und kunden/server/generator.js
                                       (kunden/seite/config.js und kunden/server/server.js bleiben unberührt)
   node bauen.mjs --eine-datei x.html  Kundenfassung samt config.js in einer Datei, zum Verschicken
   node bauen.mjs --werkstatt x.html   deine Werkstatt mit allem Code in einer Datei, nur für dich

   Marken in den Quellen:
   #werkstatt … #ende   fällt in der Kundenfassung weg
   #kunde.js            hier kommt js/kunde.js hinein
   Aus daten.js fallen Fachnamen und Erklärungen weg. Kunden sehen nur die Worte aus js/worte.js. */
import {readFileSync, writeFileSync, readdirSync, existsSync, copyFileSync, mkdirSync} from "node:fs";
import {createHash} from "node:crypto";
import vm from "node:vm";
const ort = p => new URL(p, import.meta.url);
const text = p => readFileSync(ort(p), "utf8");
const [art, ziel] = process.argv.slice(2);
if (art && (!["--eine-datei", "--werkstatt"].includes(art) || !ziel)) { console.error("Aufruf: node bauen.mjs [--eine-datei ziel.html | --werkstatt ziel.html]"); process.exit(1); }
const kunde = art !== "--werkstatt";

const schriften = Object.fromEntries(readdirSync(ort("fonts/")).filter(n => !kunde || n.endsWith(".woff2")).map(n => ["fonts/" + n,
  `data:${n.endsWith(".woff2") ? "font/woff2" : "text/plain;charset=utf-8"};base64,` + readFileSync(ort("fonts/" + n)).toString("base64")]));

/* Fotos für die Einzeldatei: nur die kleinen, sonst wird sie zu schwer zum Verschicken. */
if (existsSync(ort("fotos/klein/"))) for (const n of readdirSync(ort("fotos/klein/"))) schriften["fotos/klein/" + n] = "data:image/webp;base64," + readFileSync(ort("fotos/klein/" + n)).toString("base64");

/* Zeichen und Schriften von Querstrich, nur für die Kundenfassung */
if (kunde) for (const n of readdirSync(ort("marke/")).filter(n => /\.(webp|woff2)$/.test(n))) schriften["marke/" + n] = `data:${n.endsWith(".woff2") ? "font/woff2" : "image/webp"};base64,` + readFileSync(ort("marke/" + n)).toString("base64");

const ohneWerkstatt = t => t.replace(/\/\*#werkstatt\*\/[\s\S]*?\/\*#ende\*\//g, "").replace(/<!--#werkstatt-->[\s\S]*?<!--#ende-->/g, "");
const knapp = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^[ \t]+/gm, "").trim();
function quelltext(p) {
  if (!kunde) return text(p);
  let t = ohneWerkstatt(text(p));
  if (p === "js/daten.js") t = t.replace(/(\{id:"[a-z]+", )name:"[^"]*", (?=(?:text|fest|gruppe):)/g, "$1").replace(/\b(?:text|tipp|nicht|gut):"[^"]*",?/g, "");
  if (/^js\/(bau|seiten)\.js$/.test(p)) t = t.replace(/(\{id: ?"[a-z]+"), name: ?"[^"]*"(?=\})/g, "$1");
  if (p === "js/studio.js") t = t.replace("/*#kunde.js*/", () => text("js/kunde.js") + "\n" + text("js/schnell.js"));
  return knapp(t);
}

let html = text(kunde ? "kunde.html" : "index.html").replace(/<!--[\s\S]*?-->\n?/g, "");
/* Eine Datei: alles eingebettet. Als Webseite: JavaScript und CSS liegen als eigene Dateien daneben, damit der Server jeden Code im HTML verbieten kann. */
const ALT = `/* Läuft auch in sehr alten Browsern und erkennt, ob der Baukasten hier funktioniert. */
(function () {
  var gut = "adoptedStyleSheets" in document && "structuredClone" in window && "noModule" in document.createElement("script") && window.CSS && CSS.supports("color", "color-mix(in srgb, red, blue)") && CSS.supports("container-type", "inline-size") && CSS.supports("selector(:has(a))");
  if (!gut) document.getElementById("altbrowser").hidden = false;
})();
`;
const app = [];
let css = "";
html = html
  .replace(/<link rel="preload"[^>]*>\n/g, ganz => art ? "" : ganz)
  .replace(/(?:<link rel="stylesheet" href="[^"]+">\n)+/, l => { css = [...l.matchAll(/href="([^"]+)"/g)].map(x => quelltext(x[1])).join("\n").replace(/\.\.\/(marke\/[\w.-]+)/g, (_, p) => art ? schriften[p] : p); return art ? `<style>\n${css}\n</style>\n` : '<link rel="stylesheet" href="app.css?MARKE">\n'; })
  .replace(/<script src="([^"]+)"><\/script>/g, (ganz, p) => {
    if (p === "kunden/seite/config.js") return !art ? '<script src="config.js"></script>' : `<script>\n${text(p)}</script>\n<script>window.DATEIEN=${JSON.stringify(schriften)}</script>`;
    if (p === "alt.js") return art ? `<script>\n${ALT}</script>` : ganz;
    if (!art) { app.push(quelltext(p)); return ""; }
    return `<script>\n${quelltext(p).replace(/<\/script/g, "<\\/script")}\n</script>`;
  });
const js = app.join("\n");
if (!art) { const marke = t => createHash("sha256").update(t).digest("hex").slice(0, 10);
  html = html.replace("app.css?MARKE", "app.css?" + marke(css)).replace(/\n+<\/body>/, `\n<script src="app.js?${marke(js)}"></script>\n</body>`); }

/* Sicherung: Diese Stücke dürfen in der Kundenfassung nie auftauchen. */
if (kunde) {
  const verboten = ["#werkstatt", "baueHTML", "baueTokens", "bauePrompt", "effektJS", "baueZip", "startCSS", "KONTAKTPHP", "KONTAKTWORKER", "new Function", "packe(", "nimmBild", "<?php", "PROMPTS", "PRUEFLISTE", "tipp:", "symptom", "data-code", "rastercode", "WERKSTATT", "a-posten"].filter(w => (html + js + css).includes(w));
  /* Fachnamen verraten, wonach man suchen müsste. Kunden bekommen nur die Worte aus worte.js. */
  const namen = vm.runInNewContext(["daten", "bau", "seiten"].map(n => text(`js/${n}.js`)).join("\n") + ";[...STILE, ...EFFEKTE, ...RASTER, ...KOPFBEREICHE, ...FOTOSTILE].map(e => e.name)");
  verboten.push(...namen.filter(n => (html + js).includes(`"${n}"`)));
  if (verboten.length) { console.error("Abgebrochen, die Kundenfassung enthält noch: " + verboten.join(", ")); process.exit(1); }
}
if (!art) {
  const HTMLFEHLER = html.match(/<script>|<style|\sstyle="|\son[a-z]+="/g);
  if (HTMLFEHLER) { console.error("Abgebrochen, im HTML steht noch Code: " + HTMLFEHLER.join(", ")); process.exit(1); }
  /* Der Generator für bezahlte Bestellungen. Er läuft nur auf dem Server und wird nie ausgeliefert. */
  const quellen = ["daten", "fotos", "bau", "seiten", "zip", "export"].map(n => ohneWerkstatt(text(`js/${n}.js`)).split("/*#nurwerkstatt*/")[0]).join("\n");
  mkdirSync(ort("kunden/server/"), {recursive: true});
  writeFileSync(ort("kunden/server/generator.js"), `/* Automatisch erzeugt mit node bauen.mjs, nicht von Hand ändern. */
${quellen}

/* Liest den Kurzcode eines Entwurfs. Übrig bleibt nur, was der Baukasten kennt. */
export function pruefeEntwurf(code) {
  const z = ausRezept(code), w = ausWebCode(code);
  return z && w ? {z, web: w.web, name: w.name, slogan: w.slogan, branche: w.branche, a: w.a} : null;
}
/* Mehrere Bestellungen können zugleich laufen. EIGENE ist deshalb nur gefüllt, solange packe() ohne Pause arbeitet. */
export async function baueWebseite({z, web, name, slogan, branche, a, ziel, logo, fotos, aendern, hole}) {
  let lauf;
  try {
    fotos.forEach((d, id) => EIGENE.set(id, {blob: new Blob([d])}));
    lauf = packe({z, web, m: {name, slogan, branche, a, ablage: ziel, aendern, logo: logo && {url: "bilder/logo.png", ton: logo.ton, daten: logo.daten}}, hole});
  } finally { EIGENE.clear(); }
  const {dateien: liste, fehlt} = await lauf;
  return {blob: baueZip(liste), fehlt, seiten: web.seiten.length};
}
/* Dieselbe Webseite für diesen Server: Dateiname → Text. fotos sind nur die Kennungen der eigenen Fotos. */
export function baueOnline({z, web, name, slogan, branche, a, logo, fotos, url, wirt}) {
  try { fotos.forEach(id => EIGENE.set(id, {})); return packeOnline(z, web, {name, slogan, branche, a, url, wirt, ablage: "cloudflare", logo: logo && {url: "bilder/logo.png", ton: logo.ton}}); }
  finally { EIGENE.clear(); }
}
export {FEHLT, PLATZ, SICHERKOPF, alsAdresse, fehlendeAngaben};
`);
  const einbetten = vm.runInNewContext(text("kunden/seite/config.js") + ";ANBIETER.einbetten || ''").split(/\s+/).filter(Boolean);
  if (einbetten.some(e => !/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(e))) { console.error("Abgebrochen: einbetten in config.js braucht Adressen wie https://www.example.com"); process.exit(1); }
  const kopf = {
    "Content-Security-Policy": `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors ${["'self'", ...einbetten].join(" ")}`,
    "Strict-Transport-Security": "max-age=31536000", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()", "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Resource-Policy": "same-origin",
    ...(!einbetten.length && {"X-Frame-Options": "SAMEORIGIN"})
  };
  writeFileSync(ort("kunden/seite/_headers"), `/*\n${Object.entries(kopf).map(([k, w]) => `  ${k}: ${w}`).join("\n")}\n/fonts/*\n  Cache-Control: public, max-age=604800\n/marke/*\n  Cache-Control: public, max-age=604800\n/fotos/*\n  Cache-Control: public, max-age=604800\n`);
  writeFileSync(ort("kunden/seite/app.js"), js + "\n"); writeFileSync(ort("kunden/seite/app.css"), css + "\n"); writeFileSync(ort("kunden/seite/alt.js"), ALT);
  /* Schriften und Fotos liegen einzeln daneben, so lädt die Seite schneller und der Browser merkt sie sich. */
  for (const o of ["fonts", "marke", "fotos/klein", "fotos/gross"]) { mkdirSync(ort(`kunden/seite/${o}/`), {recursive: true}); for (const n of readdirSync(ort(o + "/"))) copyFileSync(ort(`${o}/${n}`), ort(`kunden/seite/${o}/${n}`)); }
}
const datei = ziel || ort("kunden/seite/index.html");
writeFileSync(datei, html);
console.log(`${ziel || "kunden/seite/index.html"}: ${(html.length / 1024).toFixed(0)} KB${art ? "" : `, app.js ${(js.length / 1024).toFixed(0)} KB`}`);
