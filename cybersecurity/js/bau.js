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
/* Diese Werte kennen die Stile nicht. ks kursive Überschriften, tw Stärke des Textes, lw Abstand der Buchstaben. */
const VORGABE = {ks: 0, tw: 400, lw: 2};
const FELDER = [
  ["st", STILE], ["hf", SCHRIFTEN], ["tf", SCHRIFTEN], ["gr", RASTER], ["he", KOPFBEREICHE],
  ["fx", "fx"], ["p", "farbe"], ["i", "farbe"], ["a", "farbe"], ["f", "farbe"],
  ["r", [0, 48]], ["d", [8, 44]], ["b", [14, 21]], ["q", [1.15, 1.6]], ["w", [100, 900]],
  ["up", [0, 1]], ["bw", [0, 6]], ["sh", Object.keys(SCHATTEN).map(id => ({id}))], ["sp", [2, 4]], ["fo", "fo"],
  ["ks", [0, 1]], ["tw", [300, 500]], ["lw", [0, 10]]
];
function pruefe(roh) {
  const basis = finde(STILE, roh.st) || STILE[0];
  const z = {st: basis.id};
  for (const [k, regel] of FELDER.slice(1)) {
    const w = roh[k], vor = basis.z[k] ?? VORGABE[k];
    if (regel === "fx") z[k] = EFFEKTE.filter(e => (Array.isArray(w) ? w : vor).includes(e.id)).map(e => e.id);
    else if (regel === "fo") z[k] = finde(FOTOSTILE, w) ? w : vor;
    else if (regel === "farbe") z[k] = /^[0-9a-f]{6}$/i.test(w || "") ? w.toLowerCase() : vor;
    else if (typeof regel[0] === "number") z[k] = w !== "" && w != null && Number.isFinite(+w) ? Math.min(regel[1], Math.max(regel[0], +w)) : vor;
    else z[k] = finde(regel, w) ? w : vor;
  }
  for (const k of ["sp", "ks", "tw", "lw"]) z[k] = Math.round(z[k]);
  return z;
}
const ausStil = id => pruefe({st: id});

/* Rezept: kurzer Code aus Buchstaben, Ziffern und Bindestrichen, passt in jeden Link. */
const rezept = z => "rezept-" + FELDER.map(([k]) => k === "fx" ? (z.fx.join("_") || "0") : k === "q" ? Math.round(z.q * 100) : z[k]).join("-");
/* Kundenlinks tragen dasselbe Rezept in kodierter Form. Das macht es unleserlich, nicht geheim. */
const kundencode = z => "entwurf-" + btoa(rezept(z).slice(7)).replace(/\+/g, ".").replace(/\//g, "_").replace(/=+$/, "");
function ausRezept(code) {
  let roher = String(code).trim().replace(/^[^]*#/, "").split("~")[0].replace(/^rezept-/, "");
  if (roher.startsWith("entwurf-")) try { roher = atob(roher.slice(8).replace(/\./g, "+").replace(/_/g, "/")); } catch { return null; }
  const t = roher.split("-");
  /* Ältere Entwürfe kennen die Schriftschnitte noch nicht, noch ältere auch den Fotostil nicht. */
  if (![0, 3, 4].includes(FELDER.length - t.length) || !finde(STILE, t[0])) return null;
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

/* Kursiv nur, wo es einen echten Schnitt gibt. Schräg gerechnete Buchstaben sehen schlecht aus. */
const istKursiv = z => !!(z.ks && finde(SCHRIFTEN, z.hf).kursiv);
const weiter = z => (z.lw - VORGABE.lw) * .014;
/* Schriftdateien, die ein Entwurf wirklich braucht */
const schnitte = z => benutzt(z).map(s => ({...s, kursiv: s.id === z.hf && istKursiv(z), gerade: s.id === z.tf || !istKursiv(z)}));
const schriftDateien = s => [...(s.gerade === false ? [] : [""]), ...(s.kursiv ? ["-kursiv"] : [])];
function schriftCSS(liste, pfad = "fonts/") {
  return liste.map(s => schriftDateien(s).map(k =>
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
  voll:`.hero{position:relative;isolation:isolate;overflow:clip;display:grid;grid-template-columns:minmax(0,1fr);align-items:end;min-height:min(44rem,78cqi);padding-top:calc(var(--raum)*6)}
.hero .bild{position:absolute;inset:-26px 0;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,var(--papier) 12%,color-mix(in srgb,var(--papier) 72%,transparent) 55%,transparent)}
@container (max-width:540px){.hero{min-height:36rem}}`,
  plakat:`.hero{padding-block:calc(var(--raum)*2.5)}
.hero h1{font-size:calc(clamp(calc(var(--h1)*.62),17.5cqi,calc(var(--h1)*2.1))*var(--mass,1)*var(--gh,1));max-width:none}
.hero-text{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--raum)}
.hero .bild{display:none}`
};

/* Fotos im Ton des Stils */
const FOTOCSS = {
  natur: "", grafik: "",
  sw: "\n.foto img{filter:grayscale(1) contrast(1.08)}",
  duo: "\n.seite .bild.foto{isolation:isolate;background:var(--akzent)}\n.foto img{filter:grayscale(1) contrast(1.15);mix-blend-mode:${hell}}"
};
/* Untergründe: jeder Abschnitt kann die Farben tauschen, der Kontrast wird dabei nachgerechnet */
function gruende(z) {
  const satz = (n, p, i, a, f) => { const x = {...z, p, i, f}; return `.g${n}{--papier:#${p};--tinte:#${i};--akzent:#${a};--auf-akzent:#${aufFarbe(a)};--flaeche:#${f};--leise:#${nebenton(x)};background:var(--papier);color:var(--tinte)}`; };
  const auf = aufFarbe(z.a), tief = mische(z.i, z.p, .12);
  return [
    satz(1, z.f, bisLesbar(z.i, [z.f, z.p], 4.5), kontrast(z.a, z.f) >= 3 ? z.a : bisLesbar(z.a, [z.f], 3), z.p),
    satz(2, z.i, bisLesbar(z.p, [z.i, tief], 4.5), kontrast(z.a, z.i) >= 3 ? z.a : bisLesbar(z.a, [z.i], 3), tief),
    satz(3, z.a, auf, auf, mische(z.a, auf === "ffffff" ? "000000" : "ffffff", .16))
  ].join("\n");
}
/* ---------- Feinschliff: eigene Maße für einzelne Abschnitte ----------
   Kurzname -> [kleinster, größter Wert]. a Ausrichtung, b Breite, o und u Abstand oben und unten, h Größe der Überschrift, s Spalten, f Form der Fotos.
   Daraus werden Klassen wie fo3. Style-Attribute gehen nicht, die verbietet der Schutz der fertigen Webseite. */
const FEIN = {a: [0, 2], b: [0, 3], o: [0, 8], u: [0, 8], h: [0, 6], s: [1, 4], f: [0, 3]};
const FEIN_NUR = {a: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "preise", "ablauf", "team", "zitat", "text", "aufruf"], s: ["karten", "galerie", "produkte", "preise", "ablauf", "team"], f: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "team", "zeiten"]};
const RANDLOS = ["galerie", "karten", "produkte"];
/* Passt diese Einstellung zu diesem Abschnitt? Ein Foto im Hintergrund hat zum Beispiel keine eigene Form. */
const feinGeht = (k, t, z) => (!FEIN_NUR[k] || FEIN_NUR[k].includes(t.t)) && !(k === "f" && (t.t === "kopfbild" ? ["voll", "plakat"].includes(z.he) : t.t === "titel" ? t.v !== 2 : t.t === "karten" ? t.v === 1 : t.t === "zeiten" && !t.v));
const feinKlassen = (t, z) => Object.keys(FEIN).filter(k => t.o?.[k] !== undefined && feinGeht(k, t, z) && !(k === "b" && t.o.b === 3 && !RANDLOS.includes(t.t))).map(k => ` f${k}${t.o[k]}`).join("");
const pruefeFein = o => Object.fromEntries(Object.entries(FEIN).filter(([k, [von, bis]]) => Number.isInteger(o?.[k]) && o[k] >= von && o[k] <= bis).map(([k]) => [k, o[k]]));
function feinRegel(k, n) {
  const c = `.teil.f${k}${n}`, c2 = ".teil" + c, rand = "calc(var(--raum)*2)", schmal = "max(1.1rem,calc(var(--raum)*.9))";
  if (k === "o") return `${c}{padding-top:calc(var(--raum)*${n * .75})}`;
  if (k === "u") return `${c}{padding-bottom:calc(var(--raum)*${n * .75})}`;
  if (k === "h") return `${c}{--gh:${[.55, .7, .85, 1, 1.12, 1.24, 1.36][n]}}`;
  if (k === "b") return n === 3 ? `${c}{padding-inline:0}\n${c}>h2{padding-inline:${rand}}\n@container (max-width:540px){${c}>h2{padding-inline:${schmal}}}`
    : n === 2 ? `${c}{padding-inline:${rand}}\n@container (max-width:540px){${c}{padding-inline:${schmal}}}`
    : `${c}{padding-inline:max(${rand},calc(50cqi - ${[21, 33][n]}rem))}\n@container (max-width:540px){${c}{padding-inline:${schmal}}}`;
  if (k === "a") return `${c2}{text-align:${["left", "center", "right"][n]}}\n${c2} :is(h1,h2,p,blockquote,.lesen>div){margin-inline:${["0", "auto", "auto 0"][n]}}\n${c2} .knoepfe{justify-content:${["flex-start", "center", "flex-end"][n]}}\n${c2} .karte-text{justify-items:${["start", "center", "end"][n]}}`;
  if (k === "f") return `.teil${c2} .bild{aspect-ratio:${["21/9", "3/2", "1", "4/5"][n]};height:auto;min-height:0;flex:none}`;
  const alle = `${c2} :is(.raster,.galerie,.waren,.pakete,.liste,.schritte,.leute)`, sp = m => `repeat(${m},minmax(0,1fr))`;
  return `${alle}{display:grid;columns:auto;grid-template-columns:${sp(n)};grid-auto-rows:auto;overflow:visible}
${c2} .raster>:nth-child(n){grid-column:auto;grid-row:auto}\n${c2} .raster>:nth-child(n):not(:hover){translate:0 0}\n${c2} .raster .bild{flex:none;aspect-ratio:3/2;height:auto}
${c2}.v1 .galerie{display:block;columns:${n}}${n === 1 ? `\n${c2} .galerie .bild:nth-child(n){grid-column:auto;grid-row:auto}\n${c2}.v2 .galerie .bild:first-child{aspect-ratio:3/2}` : ""}${n > 2 ? `\n@container (max-width:820px){${alle}{grid-template-columns:${sp(2)}}${c2}.v1 .galerie{columns:2}}` : ""}${n > 1 ? `\n@container (max-width:540px){${c2} :is(.raster,.pakete,.liste,.schritte){grid-template-columns:${sp(1)}}}` : ""}`;
}
/* Nur die Maße, die vorkommen. Ohne Angabe alle, für die Vorschau. */
function feinCSS(z, web) {
  const da = web && new Set(web.seiten.flatMap(s => s.teile.flatMap(t => feinKlassen(t, z).trim().split(" "))));
  const l = Object.entries(FEIN).flatMap(([k, [von, bis]]) => Array.from({length: bis - von + 1}, (_, i) => [k, von + i])).filter(([k, n]) => !da || da.has(`f${k}${n}`));
  return l.length ? `\n/* Maße einzelner Abschnitte */\n${l.map(x => feinRegel(...x)).join("\n")}\n` : "";
}
/* Nur die Abschnitte, die eine Webseite wirklich nutzt. Ohne Angabe alle, für die Vorschau. */
function teileCSS(web) {
  const da = web && new Set(["titel", "text", ...web.seiten.flatMap(s => s.teile.map(t => t.t))]), schon = new Set();
  return TEILE.filter(t => t.css && (!da || da.has(t.id))).map(t => `/* Abschnitt: ${t.name} */\n${t.css.split("\n").filter(z => !schon.has(z) && schon.add(z)).join("\n")}\n`).join("");
}
function baueCSS(z, {fonts = false, web = null} = {}) {
  const hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf);
  const rem = n => +(n / 16).toFixed(3) + "rem";
  const breit = {unbounded:.62, syne:.78, jetbrains:.74, bigshoulders:1.28, anton:1.12}[hf.id] || 1;
  const h1 = z.b * z.q ** 5 * breit, schmaler = 1 / (1 + Math.max(0, weiter(z)) / .55);
  const eng = +(({unbounded:-.03, jetbrains:-.05, bigshoulders:0, anton:0, caveat:0, instrument:-.015, playfair:-.015}[hf.id] ?? -.032) + weiter(z)).toFixed(3);
  return `${fonts ? schriftCSS(schnitte(z)) + "\n\n" : ""}/* Tokens */
.seite{
  --papier:#${z.p}; --tinte:#${z.i}; --akzent:#${z.a}; --flaeche:#${z.f};
  --auf-akzent:#${aufFarbe(z.a)}; --leise:#${nebenton(z)};
  --kopf:${familie(hf)};
  --text:${familie(tf)};
  --staerke:${staerke(hf, z.w)}; --lage:${istKursiv(z) ? "italic" : "normal"};
  --basis:${rem(z.b)}; --h3:${rem(z.b * z.q)}; --h2:${rem(z.b * z.q ** 3 * breit * schmaler)}; --h1:${rem(h1)};
  --raum:${rem(z.d)}; --radius:${rem(z.r)}; --rahmen:${z.bw}px;
  --schatten:${SCHATTEN[z.sh].css};
}

/* Grundlage */
.seite,.seite *,.seite ::before{box-sizing:border-box}
.seite{position:relative;container-type:inline-size;overflow-x:clip;background:var(--papier);color:var(--tinte);font:${staerke(tf, z.tw)} var(--basis)/1.6 var(--text);overflow-wrap:break-word}
h1,h2,h3{font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);letter-spacing:${eng}em;line-height:1.04;margin:0;text-wrap:balance${z.up ? ";text-transform:uppercase" : ""}}
h1{font-size:max(calc(var(--basis)*1.5),calc(clamp(calc(var(--h1)*.42),${(h1 / 11.4).toFixed(2)}cqi,var(--h1))*var(--mass,1)*var(--gh,1)));overflow-wrap:break-word;line-height:.98;max-width:12em}
h2{font-size:calc(clamp(calc(var(--h2)*.66),${(z.b * z.q ** 3 * breit * schmaler / 10).toFixed(2)}cqi,var(--h2))*var(--gh,1))}
h3{font-size:var(--h3);line-height:1.15}
p{margin:0;text-wrap:pretty}
a{color:inherit}
:focus-visible{outline:3px solid var(--akzent);outline-offset:3px}

/* Bausteine */
.kopf{display:flex;align-items:center;gap:var(--raum);padding:calc(var(--raum)*.75) calc(var(--raum)*2)${z.bw ? ";border-bottom:var(--rahmen) solid var(--tinte)" : ""}}
.kopf .marke{font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);font-size:var(--h3);line-height:1.1;text-decoration:none;margin-right:auto;min-width:0;overflow-wrap:break-word}
.kopf nav{display:flex;flex-wrap:wrap;gap:0 var(--raum)}
.kopf{position:relative;z-index:5}
.kopf [aria-current]{color:var(--akzent)}
.mobil{display:none}
.mobil summary{padding:.6em 0;font-weight:600;cursor:pointer;list-style:none}
.mobil summary::-webkit-details-marker{display:none}
.mobil div{position:absolute;inset:100% 0 auto;display:grid;padding:.4em max(1.1rem,calc(var(--raum)*.9)) 1em;background:var(--papier);border-bottom:max(1px,var(--rahmen)) solid var(--tinte)}
.mobil div a{padding:.7em 0;font:var(--lage) var(--staerke) var(--h3)/1.2 var(--kopf);text-decoration:none}
.logo{display:block;height:calc(var(--h3)*1.8);width:auto;max-width:min(15rem,60cqi);object-fit:contain}
.logo.platte{padding:.35rem .6rem;background:#fff;border-radius:min(var(--radius),.5rem)}
.logo.platte.dunkel{background:#111}
.kopf nav a{text-decoration:none;padding:.3em 0}
.knopf{display:inline-block;padding:.8em 1.4em;background:var(--akzent);color:var(--auf-akzent);font-weight:600;text-decoration:none;border:max(var(--rahmen),1px) solid ${z.bw ? "var(--tinte)" : "var(--akzent)"};border-radius:min(var(--radius),2em)}
.knopf.still{background:transparent;color:inherit;border-color:currentColor}
.teil{position:relative;padding:calc(var(--raum)*3) calc(var(--raum)*2)}
${gruende(z)}
.vorspann{font-size:calc(var(--basis)*1.18);max-width:34em;color:var(--leise);margin-top:var(--raum)}
.knoepfe{display:flex;flex-wrap:wrap;gap:calc(var(--raum)*.6);margin-top:calc(var(--raum)*1.2)}
.bild{overflow:hidden;background:var(--flaeche)}
.bild :is(svg,img){display:block;width:100%;height:100%;object-fit:cover}${FOTOCSS[z.fo].replace("${hell}", hell(z.p) > .3 ? "multiply" : "luminosity")}
.inhalt h2,.paar h2,.ort h2,.kontakt h2{margin-bottom:var(--raum)}
.inhalt h2{margin-bottom:calc(var(--raum)*1.5)}
h2,h3{hyphens:auto;hyphenate-limit-chars:14 5 5}
${[3, 4, 5, 6, 7, 8, 9].map(n => `.m${n}{--mass:.${n}}`).join("")}
.karte{display:flex;flex-direction:column;overflow:hidden;background:var(--flaeche);border-radius:var(--radius);border:var(--rahmen) solid var(--tinte);box-shadow:var(--schatten)}
.karte .bild{aspect-ratio:3/2;background:color-mix(in srgb,var(--akzent) 14%,var(--flaeche))}
.karte-text{display:grid;grid-template-columns:minmax(0,1fr);gap:.6em;justify-items:start;padding:var(--raum)}
.karte-text>*{max-width:100%}
.karte p{color:var(--leise)}
.verweis{font-weight:600}
.fuss{display:flex;flex-wrap:wrap;gap:var(--raum);justify-content:space-between;padding:calc(var(--raum)*2);background:var(--tinte);color:var(--papier)}
.fuss a{margin-left:var(--raum)}
@container (max-width:540px){
.kopf,.teil,.fuss{padding-inline:max(1.1rem,calc(var(--raum)*.9))}
}
@container (max-width:760px){.kopf nav{display:none}.mobil{display:block}}

/* Kopfbereich: ${finde(KOPFBEREICHE, z.he).name} */
${HERO[z.he]}

.amtlich .lesen{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:.5em calc(var(--raum)*2);padding-block:calc(var(--raum)*1.1)}
.amtlich .lesen h2{font-size:var(--h3);line-height:1.25;margin:0}.amtlich{min-height:60vh}.amtlich .lesen p:first-of-type{margin-top:0}.amtlich .lesen:last-child{padding-bottom:calc(var(--raum)*4)}
@container (max-width:700px){.amtlich .lesen{grid-template-columns:minmax(0,1fr)}}
${teileCSS(web)}
/* Raster: ${finde(RASTER, z.gr).name} */
${rasterCSS(z.gr, z)}
${feinCSS(z, web)}${z.fx.map(id => { const e = finde(EFFEKTE, id); return `\n/* Effekt: ${e.name} */\n${e.css}\n`; }).join("")}${["heben", "invert", "kippen"].filter(id => z.fx.includes(id)).length > 1 ? "\n/* Mehrere Karteneffekte zusammen */\n.karte{transition:translate .35s ease,box-shadow .35s ease,background-color .2s,color .2s,transform .25s ease-out}\n" : ""}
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
const BAND = `<div class="band"><div>${`<span>Lorem ipsum</span><span>Dolor sit amet</span><span>Consetetur</span><span>Sadipscing elitr</span>`.repeat(6)}</div></div>`;
const risiken = funktionen => [...new Set([...funktionen.flatMap(id => finde(FUNKTIONEN, id)?.f || []), ...IMMER])].sort().map(a => HANDBUCH.find(e => e.anchor === a));
