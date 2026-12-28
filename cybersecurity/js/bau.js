/* ============================================================
   GENERATOR: Zustand -> CSS, HTML, JS, Prompt, Tokens, Rezept
   Vorschau und Export nutzen dieselben Funktionen. Was du siehst,
   ist deshalb genau das, was du mitnimmst.
   ============================================================ */
const finde = (liste, id) => liste.find(e => e.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));

const KOPFBEREICHE = [
  {id:"geteilt", name:"Geteilt"}, {id:"zentriert", name:"Zentriert"},
  {id:"voll", name:"Vollbild"}, {id:"plakat", name:"Plakat"}
];
const SCHATTEN = {
  keine:{name:"Ohne", css:"none"},
  weich:{name:"Weich", css:"0 24px 50px -28px color-mix(in srgb,var(--tinte) 55%,transparent)"},
  hart:{name:"Hart", css:"7px 7px 0 var(--tinte)"}
};

/* ---------- Zustand prüfen ----------
   Ein Rezept kann aus einem fremden Link stammen. Deshalb kommt hier nur
   durch, was auf einer Liste steht oder eine Zahl im erlaubten Bereich ist. */
const FELDER = [
  ["st", STILE], ["hf", SCHRIFTEN], ["tf", SCHRIFTEN], ["gr", RASTER], ["he", KOPFBEREICHE],
  ["fx", "fx"], ["p", "farbe"], ["i", "farbe"], ["a", "farbe"], ["f", "farbe"],
  ["r", [0, 48]], ["d", [8, 44]], ["b", [14, 21]], ["q", [1.15, 1.6]], ["w", [100, 900]],
  ["up", [0, 1]], ["bw", [0, 6]], ["sh", Object.keys(SCHATTEN).map(id => ({id}))], ["sp", [2, 4]]
];
function pruefe(roh) {
  const basis = finde(STILE, roh.st) || STILE[0];
  const z = {st: basis.id};
  for (const [k, regel] of FELDER.slice(1)) {
    const w = roh[k], vor = basis.z[k];
    if (regel === "fx") z[k] = EFFEKTE.filter(e => (Array.isArray(w) ? w : vor).includes(e.id)).map(e => e.id);
    else if (regel === "farbe") z[k] = /^[0-9a-f]{6}$/i.test(w || "") ? w.toLowerCase() : vor;
    else if (typeof regel[0] === "number") z[k] = w !== "" && w != null && Number.isFinite(+w) ? Math.min(regel[1], Math.max(regel[0], +w)) : vor;
    else z[k] = finde(regel, w) ? w : vor;
  }
  z.sp = Math.round(z.sp);
  return z;
}
const ausStil = id => pruefe({st: id});

/* Rezept: kurzer Code aus Buchstaben, Ziffern und Bindestrichen, passt in jeden Link. */
const rezept = z => "rezept-" + FELDER.map(([k]) => k === "fx" ? (z.fx.join("_") || "0") : k === "q" ? Math.round(z.q * 100) : z[k]).join("-");
/* Kundenlinks tragen dasselbe Rezept in kodierter Form. Das macht es unleserlich, nicht geheim. */
const kundencode = z => "entwurf-" + btoa(rezept(z).slice(7)).replace(/\+/g, ".").replace(/\//g, "_").replace(/=+$/, "");
function ausRezept(code) {
  let roher = String(code).trim().replace(/^[^]*#/, "").replace(/^rezept-/, "");
  if (roher.startsWith("entwurf-")) try { roher = atob(roher.slice(8).replace(/\./g, "+").replace(/_/g, "/")); } catch { return null; }
  const t = roher.split("-");
  if (t.length !== FELDER.length || !finde(STILE, t[0])) return null;
  const roh = {};
  FELDER.forEach(([k], n) => roh[k] = k === "fx" ? t[n].split("_") : k === "q" ? t[n] / 100 : t[n]);
  return pruefe(roh);
}

/* ---------- Farbe und Kontrast (WCAG 2) ---------- */
const rgb = h => [0, 2, 4].map(n => parseInt(h.slice(n, n + 2), 16));
const hell = h => rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, n) => s + v * [.2126, .7152, .0722][n], 0);
const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const mische = (a, b, t) => rgb(a).map((v, n) => Math.round(v + (rgb(b)[n] - v) * t).toString(16).padStart(2, "0")).join("");
const aufFarbe = h => kontrast(h, "ffffff") >= kontrast(h, "111111") ? "ffffff" : "111111";
/* Nebentext: so weit in Richtung Papier gemischt, wie der Kontrast auf beiden Flächen reicht. */
function nebenton(z) {
  for (let t = .38; t > 0; t -= .04) { const m = mische(z.i, z.p, t); if (Math.min(kontrast(m, z.p), kontrast(m, z.f)) >= 4.6) return m; }
  return z.i;
}
/* Farbe so lange Richtung Schwarz oder Weiß schieben, bis alle Ziele erreicht sind. */
function bisLesbar(farbe, gegen, ziel) {
  const ok = h => gegen.every(g => kontrast(h, g) >= ziel);
  for (let t = 0; t <= 1.001; t += .04) for (const pol of ["000000", "ffffff"]) { const m = mische(farbe, pol, Math.min(1, t)); if (ok(m)) return m; }
  return farbe;
}
const pruefungen = z => [
  {id:"text",   name:"Text auf Grund",    wert:kontrast(z.i, z.p), ziel:4.5},
  {id:"karte",  name:"Text auf Karte",    wert:kontrast(z.i, z.f), ziel:4.5},
  {id:"knopf",  name:"Schrift im Knopf",  wert:kontrast(z.a, aufFarbe(z.a)), ziel:4.5},
  {id:"akzent", name:"Akzent auf Grund",  wert:kontrast(z.a, z.p), ziel:3}
];
function repariere(z) {
  const i = Math.min(kontrast(z.i, z.p), kontrast(z.i, z.f)) >= 4.5 ? z.i : bisLesbar(z.i, [z.p, z.f], 4.5);
  let a = kontrast(z.a, z.p) >= 3 ? z.a : bisLesbar(z.a, [z.p], 3);
  return pruefe({...z, i, a});
}

/* ---------- CSS ---------- */
const familie = s => `"${s.name}", ${s.ersatz}`;
const benutzt = z => [...new Set([z.hf, z.tf])].map(id => finde(SCHRIFTEN, id));
const staerke = (s, w) => Math.min(s.max, Math.max(s.min, w));

function schriftCSS(liste, pfad = "fonts/") {
  return liste.map(s => ["", ...(s.kursiv ? ["-kursiv"] : [])].map(k =>
`@font-face{font-family:"${s.name}";src:url("${pfad}${s.datei}${k}.woff2") format("woff2");font-weight:${s.min === s.max ? s.min : s.min + " " + s.max};font-style:${k ? "italic" : "normal"};font-display:swap}`).join("\n")).join("\n");
}

function rasterCSS(gr, z) {
  const r = finde(RASTER, gr);
  const eine = {mauer:".raster{columns:1}", reihe:""}[gr] ?? ".raster{grid-template-columns:minmax(0,1fr)}\n.raster>:nth-child(n){grid-column:auto;grid-row:auto;translate:0 0}";
  const zwei = {mauer:".raster{columns:2}", reihe:"", auto:"", split:"", modul:".raster{grid-template-columns:repeat(2,minmax(0,1fr))}"}[gr]
    ?? ".raster{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto}\n.raster>:nth-child(n){grid-column:auto;grid-row:auto;translate:0 0}\n.raster>:nth-child(n) .bild{flex:none;aspect-ratio:3/2;height:auto}";
  return r.css(z)
    + (zwei ? `\n@container (max-width:820px){\n${zwei}\n}` : "")
    + (eine && gr !== "modul" ? `\n@container (max-width:540px){\n${eine}\n}` : "");
}

const HERO = {
  geteilt:`.hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:calc(var(--raum)*2);align-items:center}
.hero .bild{aspect-ratio:4/5;border-radius:var(--radius)}
@container (max-width:820px){.hero{grid-template-columns:minmax(0,1fr)}.hero .bild{aspect-ratio:3/2}}`,
  zentriert:`.hero{text-align:center}
.hero h1,.hero .vorspann{margin-inline:auto}
.hero .knoepfe{justify-content:center}
.hero .bild{aspect-ratio:21/9;border-radius:var(--radius);margin-top:calc(var(--raum)*2)}
@container (max-width:540px){.hero .bild{aspect-ratio:3/2}}`,
  voll:`.hero{position:relative;isolation:isolate;overflow:clip;display:grid;align-items:end;min-height:min(44rem,78cqi);padding-top:calc(var(--raum)*6)}
.hero .bild{position:absolute;inset:-26px 0;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,var(--papier) 12%,color-mix(in srgb,var(--papier) 72%,transparent) 55%,transparent)}
@container (max-width:540px){.hero{min-height:36rem}}`,
  plakat:`.hero{padding-block:calc(var(--raum)*2.5)}
.hero h1{font-size:calc(clamp(calc(var(--h1)*.62),17.5cqi,calc(var(--h1)*2.1))*var(--mass,1));max-width:none}
.hero-text{display:grid;gap:var(--raum)}
.hero .bild{display:none}`
};

function baueCSS(z, {fonts = false} = {}) {
  const hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf);
  const rem = n => +(n / 16).toFixed(3) + "rem";
  const breit = {unbounded:.62, syne:.78, jetbrains:.74, bigshoulders:1.28, anton:1.12}[hf.id] || 1;
  const h1 = z.b * z.q ** 5 * breit;
  const eng = {unbounded:-.03, jetbrains:-.05, bigshoulders:0, anton:0, caveat:0, instrument:-.015, playfair:-.015}[hf.id] ?? -.032;
  return `${fonts ? schriftCSS(benutzt(z)) + "\n\n" : ""}/* Tokens */
.seite{
  --papier:#${z.p}; --tinte:#${z.i}; --akzent:#${z.a}; --flaeche:#${z.f};
  --auf-akzent:#${aufFarbe(z.a)}; --leise:#${nebenton(z)};
  --kopf:${familie(hf)};
  --text:${familie(tf)};
  --staerke:${staerke(hf, z.w)};
  --basis:${rem(z.b)}; --h3:${rem(z.b * z.q)}; --h2:${rem(z.b * z.q ** 3 * breit)}; --h1:${rem(h1)};
  --raum:${rem(z.d)}; --radius:${rem(z.r)}; --rahmen:${z.bw}px;
  --schatten:${SCHATTEN[z.sh].css};
}

/* Grundlage */
.seite,.seite *,.seite ::before{box-sizing:border-box}
.seite{position:relative;container-type:inline-size;overflow-x:clip;background:var(--papier);color:var(--tinte);font:400 var(--basis)/1.6 var(--text)}
h1,h2,h3{font-family:var(--kopf);font-weight:var(--staerke);letter-spacing:${eng}em;line-height:1.04;margin:0;text-wrap:balance${z.up ? ";text-transform:uppercase" : ""}}
h1{font-size:calc(clamp(calc(var(--h1)*.42),${(h1 / 11.4).toFixed(2)}cqi,var(--h1))*var(--mass,1));overflow-wrap:break-word;line-height:.98;max-width:12em}
h2{font-size:clamp(calc(var(--h2)*.66),${(z.b * z.q ** 3 * breit / 10).toFixed(2)}cqi,var(--h2))}
h3{font-size:var(--h3);line-height:1.15}
p{margin:0;text-wrap:pretty}
a{color:inherit}
:focus-visible{outline:3px solid var(--akzent);outline-offset:3px}

/* Bausteine */
.kopf{display:flex;align-items:center;gap:var(--raum);padding:calc(var(--raum)*.75) calc(var(--raum)*2)${z.bw ? ";border-bottom:var(--rahmen) solid var(--tinte)" : ""}}
.kopf .marke{font-family:var(--kopf);font-weight:var(--staerke);font-size:var(--h3);line-height:1.1;text-decoration:none;margin-right:auto;min-width:0;overflow-wrap:break-word}
.kopf nav{display:flex;gap:var(--raum)}
.logo{display:block;height:calc(var(--h3)*1.8);width:auto;max-width:min(15rem,60cqi);object-fit:contain}
.logo.platte{padding:.35rem .6rem;background:#fff;border-radius:min(var(--radius),.5rem)}
.logo.platte.dunkel{background:#111}
.kopf nav a{text-decoration:none;padding:.3em 0}
.knopf{display:inline-block;padding:.8em 1.4em;background:var(--akzent);color:var(--auf-akzent);font-weight:600;text-decoration:none;border:max(var(--rahmen),1px) solid ${z.bw ? "var(--tinte)" : "var(--akzent)"};border-radius:min(var(--radius),2em)}
.knopf.still{background:transparent;color:inherit;border-color:currentColor}
.hero,.inhalt,.zitat{padding:calc(var(--raum)*3) calc(var(--raum)*2)}
.vorspann{font-size:calc(var(--basis)*1.18);max-width:34em;color:var(--leise);margin-top:var(--raum)}
.knoepfe{display:flex;flex-wrap:wrap;gap:calc(var(--raum)*.6);margin-top:calc(var(--raum)*1.2)}
.bild{overflow:hidden;background:var(--flaeche)}
.bild svg{display:block;width:100%;height:100%}
.inhalt h2{margin-bottom:calc(var(--raum)*1.5)}
.karte{display:flex;flex-direction:column;overflow:hidden;background:var(--flaeche);border-radius:var(--radius);border:var(--rahmen) solid var(--tinte);box-shadow:var(--schatten)}
.karte .bild{aspect-ratio:3/2;background:color-mix(in srgb,var(--akzent) 14%,var(--flaeche))}
.karte-text{display:grid;gap:.6em;justify-items:start;padding:var(--raum)}
.karte p{color:var(--leise)}
.verweis{font-weight:600}
.zitat blockquote{margin:0;max-width:22em;font:var(--staerke) var(--h2)/1.12 var(--kopf);letter-spacing:${eng}em;text-wrap:balance}
.zitat p{margin-top:var(--raum);color:var(--leise)}
.fuss{display:flex;flex-wrap:wrap;gap:var(--raum);justify-content:space-between;padding:calc(var(--raum)*2);background:var(--tinte);color:var(--papier)}
@container (max-width:540px){
.kopf,.hero,.inhalt,.zitat,.fuss{padding-inline:max(1.1rem,calc(var(--raum)*.9))}
.kopf nav{display:none}
}

/* Kopfbereich: ${finde(KOPFBEREICHE, z.he).name} */
${HERO[z.he]}

/* Raster: ${finde(RASTER, z.gr).name} */
${rasterCSS(z.gr, z)}
${z.fx.map(id => { const e = finde(EFFEKTE, id); return `\n/* Effekt: ${e.name} */\n${e.css}\n`; }).join("")}${["heben", "invert", "kippen"].filter(id => z.fx.includes(id)).length > 1 ? "\n/* Mehrere Karteneffekte zusammen */\n.karte{transition:translate .35s ease,box-shadow .35s ease,background-color .2s,color .2s,transform .25s ease-out}\n" : ""}
@media (prefers-reduced-motion:reduce){.seite *,.seite ::before{animation:none!important;transition:none!important}}
`;
}

/* ---------- Bilder: sechs geometrische Platzhalter in den Farben des Stils ---------- */
const A = "var(--akzent)", T = "var(--tinte)", P = "var(--papier)";
const MOTIVE = [
  `<circle cx="262" cy="138" r="104" fill="${A}"/><path d="M0 232h286v18H0zM0 262h180v18H0z" fill="${T}"/><circle cx="104" cy="112" r="58" fill="none" stroke="${T}" stroke-width="18"/>`,
  `<path d="M0 0h200v150A150 150 0 0 1 0 150z" fill="${T}"/><path d="M200 300V150a150 150 0 0 1 200 0v150z" fill="${A}"/><circle cx="300" cy="66" r="40" fill="${T}"/>`,
  `<path d="M0 300 300 0h60L60 300zM100 300 400 0v60L160 300zM200 300l200-200v60L260 300z" fill="${A}"/><circle cx="112" cy="102" r="66" fill="${T}"/>`,
  `<path d="M0 300v-60h80v-60h80v-60h80V60h80V0h80v300z" fill="${T}"/><circle cx="92" cy="86" r="52" fill="${A}"/>`,
  `<g fill="none" stroke-width="22"><circle cx="200" cy="300" r="60" stroke="${A}"/><circle cx="200" cy="300" r="110" stroke="${T}"/><circle cx="200" cy="300" r="160" stroke="${A}"/><circle cx="200" cy="300" r="210" stroke="${T}"/></g>`,
  `<path d="M200 40a110 110 0 0 1 0 220z" fill="${A}"/><path d="M200 40a110 110 0 0 0 0 220z" fill="${T}"/><path d="M0 144h400v12H0z" fill="${P}"/>`
];
const bild = n => `<div class="bild"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MOTIVE[n % MOTIVE.length]}</svg></div>`;

/* ---------- HTML ---------- */
const KARTEN = [
  ["Lorem ipsum", "Dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt."],
  ["Ut labore", "At vero eos et accusam et justo duo dolores et ea rebum."],
  ["Magna aliquyam", "Stet clita kasd gubergren, no sea takimata sanctus est."],
  ["Diam voluptua", "Consetetur sadipscing elitr, sed diam nonumy eirmod."],
  ["Vero eos", "Et accusam et justo duo dolores, stet clita kasd gubergren."],
  ["Takimata", "Sanctus est lorem ipsum dolor sit amet, sed diam erat."]
];
const karte = (k, n) => `      <article class="karte">
        ${bild(n + 1)}
        <div class="karte-text"><h3>${k[0]}</h3><p>${k[1]}</p><a class="verweis" href="#">Mehr lesen</a></div>
      </article>`;
const BAND = `<div class="band"><div>${`<span>Lorem ipsum</span><span>Dolor sit amet</span><span>Consetetur</span><span>Sadipscing elitr</span>`.repeat(6)}</div></div>`;
/* Eigene Inhalte: {name, slogan, branche, logo}. Alles Fehlende bleibt Lorem ipsum.
   Name und Slogan sind freie Eingaben und laufen immer durch esc(). */
var INHALT = {};
function baueSeite(z, m = INHALT) {
  const b = finde(BRANCHEN, m.branche), titel = esc(m.slogan || b?.slogan || "Lorem ipsum dolor sit"), roh = m.slogan || b?.slogan || "";
  const menue = b?.menue || ["Ipsum", "Dolor", "Sit amet"], knopf = b?.knopf || ["Lorem ipsum", "Dolor sit"];
  /* Lange Wörter und lange Sätze bekommen eine kleinere Schrift, damit nichts übersteht. */
  const wort = Math.max(1, ...roh.split(/[\s-]+/).map(w => w.length)), platz = (z.he === "plakat" ? 8 : 11) * (z.up ? .9 : 1);
  const mass = roh ? Math.min(1, platz / wort) * (roh.length > 44 ? .72 : roh.length > 26 ? .86 : 1) : 1;
  const matt = m.logo && kontrast(m.logo.ton, z.p) < 2.2 ? " platte" + (hell(m.logo.ton) > .4 ? " dunkel" : "") : "";
  const marke = m.logo ? `<img class="logo${matt}" src="${m.logo.url}" alt="${esc(m.name || "Logo")}">` : esc(m.name || "Lorem");
  return `<div class="seite"${mass < 1 ? ` style="--mass:${mass.toFixed(2)}"` : ""}>
  <header class="kopf">
    <a class="marke" href="#">${marke}</a>
    <nav aria-label="Hauptmenü">${menue.map(t => `<a href="#">${t}</a>`).join("")}</nav>
  </header>
  <main>
  <section class="hero">
    <div class="hero-text">
      <h1 data-text="${titel}"><span>${titel}</span></h1>
      <p class="vorspann">Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.</p>
      <p class="knoepfe"><a class="knopf" href="#">${knopf[0]}</a><a class="knopf still" href="#">${knopf[1]}</a></p>
    </div>
    ${bild(0)}
  </section>
${z.fx.includes("laufband") ? "  " + BAND.replace('class="band"', 'class="band" aria-hidden="true"') + "\n" : ""}  <section class="inhalt">
    <h2><span>${b?.h2 || "Sed diam nonumy"}</span></h2>
    <div class="raster">
${KARTEN.map((k, n) => karte([b?.karten[n] || k[0], k[1]], n)).join("\n")}
    </div>
  </section>
  <section class="zitat">
    <blockquote>At vero eos et accusam et justo duo dolores et ea rebum.</blockquote>
    <p>Stet Clita, Kasd Gubergren</p>
  </section>
  </main>
  <footer class="fuss"><span>${esc(m.name || "Lorem ipsum")}</span><span>Impressum, Datenschutz</span></footer>
</div>`;
}
/*#werkstatt*/
const baueHTML = z => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(INHALT.name || "Lorem ipsum")}</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'">
<link rel="stylesheet" href="style.css">
</head>
<body>
${baueSeite(z)}
${z.fx.some(id => finde(EFFEKTE, id).js) ? '<script src="script.js"></script>\n' : ""}</body>
</html>
`;

/* ---------- JavaScript ---------- */
const einruecken = t => t.replace(/\n {5}/g, "\n  ").replace(/\n {3}\}$/, "\n}");
const effektJS = e => `(${einruecken(e.js.toString())})(document);`;
const baueJS = z => z.fx.map(id => finde(EFFEKTE, id)).filter(e => e.js).map(e => `/* ${e.name} */\n${effektJS(e)}`).join("\n\n") || "/* Dieses Rezept braucht kein JavaScript. */";
const startCSS = z => baueCSS(z, {fonts: true}) + "\nbody{margin:0}\n";

/* ---------- Tokens und KI-Prompt ---------- */
function baueTokens(z) {
  const t = (type, value) => ({$type: type, $value: value});
  return JSON.stringify({
    farbe: {papier: t("color", "#" + z.p), tinte: t("color", "#" + z.i), akzent: t("color", "#" + z.a), flaeche: t("color", "#" + z.f), aufAkzent: t("color", "#" + aufFarbe(z.a)), leise: t("color", "#" + nebenton(z))},
    schrift: {ueberschrift: t("fontFamily", finde(SCHRIFTEN, z.hf).name), text: t("fontFamily", finde(SCHRIFTEN, z.tf).name), staerke: t("fontWeight", staerke(finde(SCHRIFTEN, z.hf), z.w))},
    groesse: {basis: t("dimension", z.b + "px"), stufe: t("number", z.q)},
    form: {radius: t("dimension", z.r + "px"), abstand: t("dimension", z.d + "px"), rahmen: t("dimension", z.bw + "px")}
  }, null, 2);
}
/*#ende*/
const risiken = funktionen => [...new Set([...funktionen.flatMap(id => finde(FUNKTIONEN, id)?.f || []), ...IMMER])].sort().map(a => HANDBUCH.find(e => e.anchor === a));
/*#werkstatt*/
function bauePrompt(z, funktionen = []) {
  const st = finde(STILE, z.st), hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf), gr = finde(RASTER, z.gr);
  return `Baue eine Website nach dieser Vorgabe. Weiche nicht davon ab und frage nach, wenn etwas fehlt.

GESTALTUNG
Stil: ${st.name}. ${st.text}
Farben: Grund #${z.p}, Text #${z.i}, Akzent #${z.a}, Flächen #${z.f}, Schrift auf Akzent #${aufFarbe(z.a)}. Keine weiteren Farben.
Überschriften: ${hf.name}, Stärke ${staerke(hf, z.w)}${z.up ? ", Großbuchstaben" : ""}. Fließtext: ${tf.name}, ${z.b} px, Zeilenhöhe 1,6.
Größenstufen: jede Stufe mal ${String(z.q).replace(".", ",")}.
Raster: ${gr.name}. ${gr.text}
Kopfbereich: ${finde(KOPFBEREICHE, z.he).name}.
Form: Eckenradius ${z.r} px, Grundabstand ${z.d} px, Rahmen ${z.bw} px, Schatten: ${SCHATTEN[z.sh].name.toLowerCase()}.
Effekte: ${z.fx.map(id => finde(EFFEKTE, id).name).join(", ") || "keine"}. Bei prefers-reduced-motion alle Bewegungen abschalten.

TECHNIK
Schriften lokal einbinden, nicht von fremden Servern laden. Kontrast mindestens 4,5:1 für Text. Bedienbar per Tastatur. Ab 360 px Breite ohne seitliches Scrollen.

SICHERHEIT
${risiken(funktionen).map(e => "- " + e.prompt).join("\n")}`;
}
/*#ende*/
