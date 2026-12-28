/* Erzeugt aus der Werkstatt (index.html) die Fassung für Kundinnen und Kunden.

   node bauen.mjs                      schreibt kunden/index.html (kunden/config.js bleibt unberührt)
   node bauen.mjs --eine-datei x.html  Kundenfassung samt config.js in einer Datei, zum Verschicken
   node bauen.mjs --werkstatt x.html   deine Werkstatt mit allem Code in einer Datei, nur für dich

   Marken in den Quellen:
   #werkstatt … #ende   fällt in der Kundenfassung weg
   #kunde … #ende       steht nur in der Kundenfassung */
import {readFileSync, writeFileSync, readdirSync, existsSync, copyFileSync, mkdirSync} from "node:fs";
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

const ohneWerkstatt = t => t.replace(/\/\*#werkstatt\*\/[\s\S]*?\/\*#ende\*\//g, "").replace(/<!--#werkstatt-->[\s\S]*?<!--#ende-->/g, "");
const knapp = t => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^[ \t]+/gm, "").trim();
function quelltext(p) {
  if (!kunde) return text(p);
  if (p === "js/sicherheit.js") {
    const liste = vm.runInNewContext(text(p) + ";HANDBUCH");
    return "const HANDBUCH=" + JSON.stringify(liste.map(({id, anchor, zone, sev, title, risk}) => ({id, anchor, zone, sev, title, risk}))) + ";";
  }
  let t = ohneWerkstatt(text(p));
  if (p === "js/daten.js") t = t.replace(/\b(?:text|tipp|nicht):"[^"]*",?/g, "");
  return knapp(t);
}

let html = text("index.html");
if (kunde) html = ohneWerkstatt(html).replace(/<!--#kunde([\s\S]*?)#ende-->/g, "$1").replace(/<!--[\s\S]*?-->\n?/g, "").replace('<html lang="de">', '<html lang="de" class="kunde">');
html = html
  .replace(/<link rel="preload"[^>]*>\n/, ganz => art ? "" : ganz)
  .replace(/<link rel="stylesheet" href="([^"]+)">/, (_, p) => `<style>\n${quelltext(p)}\n</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (ganz, p) => {
    if (p === "kunden/config.js") return !art ? '<script src="config.js"></script>' : `<script>\n${text(p)}</script>\n<script>window.DATEIEN=${JSON.stringify(schriften)}</script>`;
    return `<script>\n${quelltext(p).replace(/<\/script/g, "<\\/script")}\n</script>`;
  });

/* Sicherung: Diese Stücke dürfen in der Kundenfassung nie auftauchen. */
if (kunde) {
  const verboten = ["#werkstatt", "baueHTML", "baueTokens", "bauePrompt", "effektJS", "baueZip", "startCSS", "KONTAKTPHP", "packe(", "nimmBild", "<?php", "PROMPTS", "PRUEFLISTE", "tipp:", "symptom", "data-code", "rastercode", "WERKSTATT", "a-posten"].filter(w => html.includes(w));
  if (verboten.length) { console.error("Abgebrochen, die Kundenfassung enthält noch: " + verboten.join(", ")); process.exit(1); }
}
/* Vorlage für die Empfängeradresse anlegen, eine ausgefüllte Datei bleibt unberührt. */
if (!art && !existsSync(ort("kunden/empfaenger.php"))) copyFileSync(ort("kunden/empfaenger.beispiel.php"), ort("kunden/empfaenger.php"));
/* Das Exportmodul für bezahlte Bestellungen. Es liegt als PHP-Datei daneben und zeigt direkt aufgerufen nichts.
   Nur kaufen.php gibt es heraus, und erst nach der Zahlung. */
if (!art) {
  const quellen = ["daten", "fotos", "bau", "seiten", "zip", "export"].map(n => ohneWerkstatt(text(`js/${n}.js`)).split("/*#nurwerkstatt*/")[0]).join("\n");
  const code = `${quellen}\nreturn async ({z, web, m, hole, fotos}) => { fotos.forEach((f, id) => EIGENE.set(id, f)); const {dateien, fehlt} = await packe({z, web, m, hole}); return {blob: baueZip(dateien), fehlt, seiten: web.seiten.length}; };`;
  new vm.Script(`(function(){${code}\n})`);
  writeFileSync(ort("kunden/export.inc.php"), `<?php\n/* Automatisch erzeugt mit node bauen.mjs. Enthält den Generator, deshalb nur über kaufen.php erreichbar. */\nif (!function_exists('stripe')) { http_response_code(404); exit; }\nreturn <<<'ENDE_DES_MODULS'\n${code}\nENDE_DES_MODULS;\n`);
}
/* Im Ordner liegen die Schriften und Fotos einzeln, so lädt die Seite schneller und der Browser merkt sie sich. */
if (!art) { mkdirSync(ort("kunden/fonts/"), {recursive: true}); for (const n of readdirSync(ort("fonts/"))) copyFileSync(ort("fonts/" + n), ort("kunden/fonts/" + n)); }
if (!art) for (const g of ["klein", "gross"]) if (existsSync(ort(`fotos/${g}/`))) { mkdirSync(ort(`kunden/fotos/${g}/`), {recursive: true}); for (const n of readdirSync(ort(`fotos/${g}/`))) copyFileSync(ort(`fotos/${g}/${n}`), ort(`kunden/fotos/${g}/${n}`)); }
const datei = ziel || ort("kunden/index.html");
writeFileSync(datei, html);
console.log(`${ziel || "kunden/index.html"}: ${(html.length / 1024).toFixed(0)} KB`);
