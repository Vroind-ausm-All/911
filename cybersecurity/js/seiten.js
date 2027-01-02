/* ============================================================
   SEITEN: Webseite aus Seiten und Abschnitten
   Eine Webseite (WEB) besteht aus Seiten, eine Seite aus Abschnitten (Teilen).
   Gespeichert wird nur, was vom Standard abweicht. Alles andere kommt aus TEILE.
   ============================================================ */
const LOREM = ["Lorem ipsum", "Ut labore", "Magna aliquyam", "Diam voluptua", "Vero eos", "Takimata", "Sanctus est", "Kasd gubergren", "Stet clita", "Dolor sit", "Nonumy eirmod", "Erat sed"];
const SATZ = ["Dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.", "At vero eos et accusam et justo duo dolores et ea rebum.", "Stet clita kasd gubergren, no sea takimata sanctus est.", "Consetetur sadipscing elitr, sed diam nonumy eirmod.", "Et accusam et justo duo dolores, stet clita kasd gubergren.", "Sanctus est lorem ipsum dolor sit amet, sed diam erat."];
const ABSATZ = "Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.";
const PERSON = `<circle cx="200" cy="118" r="58" fill="${A}"/><path d="M84 300c0-70 50-112 116-112s116 42 116 112z" fill="${T}"/>`;
const FOTOSTILE = [{id: "natur", name: "Natürlich"}, {id: "sw", name: "Schwarzweiß"}, {id: "duo", name: "In der Hauptfarbe"}, {id: "grafik", name: "Grafik statt Fotos"}];
const GRUENDE = ["Hell", "Fläche", "Dunkel", "Akzent"];

/* Eigene Inhalte: {name, slogan, branche, logo, a}. a sind die Angaben zum Betrieb, siehe ANGABEN. Alles Fehlende bleibt Lorem ipsum.
   Freie Eingaben laufen immer durch esc(). */
var INHALT = {}, WEB = null;
/* Eigene Fotos: Kennung -> {url, blob}. Fehlt eines, erscheint ein Platzhalterfoto. */
const EIGENE = new Map();
var FOTOWEG = id => EIGENE.get(id)?.url || `fotos/klein/${id}.webp`;

/* Angaben zum Betrieb mit der größten Länge. Daraus entstehen Impressum, Datenschutz, Suchtreffer und Adresse. */
const ANGABEN = {inhaber: 90, strasse: 80, ort: 80, tel: 40, mail: 120, register: 120, ustid: 40, aufsicht: 200, titel: 60, beschreibung: 160, wunsch: 40, domain: 100, suche: 3};
const pruefeAngaben = a => Object.fromEntries(Object.entries(ANGABEN).map(([k, max]) => [k, typeof a?.[k] === "string" ? [...a[k].replace(/[\p{C}\s]+/gu, " ").trim()].slice(0, max).join("") : ""]).filter(([, w]) => w));
/* Beispiele stehen dort nur, bis die echten Angaben kommen. Was dann noch fehlt, fällt weg. */
const anschrift = m => m.a?.strasse || m.a?.ort ? [m.a.strasse, m.a.ort].filter(Boolean).join("\n") : m.a?.mail ? "" : "Musterstraße 1\n12345 Musterstadt";
const telefon = m => m.a?.tel ? "Telefon " + m.a.tel : m.a?.mail ? "" : "Telefon 01234 567890";
const istPrivat = m => !!finde(BRANCHEN, m.branche)?.privat;
/* Soll die Webseite Suchmaschinen verborgen bleiben? Eine eigene Entscheidung zählt mehr als die Vorgabe des Anlasses. */
const verborgen = m => m.a?.suche ? m.a.suche === "aus" : !!finde(BRANCHEN, m.branche)?.still;
/* „einfach“ ist eine Webseite nur aus Dateien. Ein Formular braucht einen Server, dort öffnet ein Knopf das Mailprogramm. */
const mitFormular = m => m.ablage !== "einfach";

const reihe = (n, f) => Array.from({length: n}, (_, i) => f(i)).join("");

/* ---------- Abschnitte ----------
   v: Varianten, g: Untergrund (Platz in GRUENDE), n: [kleinste, übliche, größte Anzahl], bau: HTML, css: nur bei Bedarf im Export */
const TEILE = [
  {id: "kopfbild", name: "Kopfbereich", g: 0, bau: c => `<section${c.attr("hero")}>
    <div class="hero-text">
      ${c.titel(c.m.slogan || c.b?.slogan || "Lorem ipsum dolor sit", c.z.he === "plakat" ? 8 : 11)}
      ${c.el("p", "p", ABSATZ.split(". ")[0] + ".", ' class="vorspann"')}
      <p class="knoepfe">${c.knopf("k", c.b?.knopf[0] || "Lorem ipsum", "kontakt")}${c.knopf("k2", c.b?.knopf[1] || "Dolor sit", "zweite", " still")}</p>
    </div>
    ${c.foto("f")}
  </section>`},
  {id: "titel", name: "Seitentitel", g: 0, v: ["Links", "Mittig", "Mit Foto"], bau: c => `<section${c.attr("titel")}>
    <div>${c.titel(c.seite.n, 13)}
    ${c.el("p", "p", SATZ[0], ' class="vorspann"')}</div>${c.v === 2 ? "\n    " + c.foto("f") : ""}
  </section>`,
   css: `.titel h1{font-size:calc(clamp(calc(var(--h1)*.4),9cqi,calc(var(--h1)*.8))*var(--mass,1)*var(--gh,1));max-width:none}
.titel.v1{text-align:center}.titel.v1 .vorspann{margin-inline:auto}
.titel.v2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*2);align-items:center}
.titel .bild{aspect-ratio:3/2;border-radius:var(--radius)}
@container (max-width:700px){.titel.v2{grid-template-columns:minmax(0,1fr)}}`},
  {id: "karten", name: "Karten", g: 0, v: ["Mit Fotos", "Nur Text"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b?.h2 || "Sed diam nonumy")}
    <div class="raster">
${reihe(c.n, i => `      <article class="karte">
        ${c.v ? "" : c.foto("f" + i) + "\n        "}<div class="karte-text">${c.el("h3", "t" + i, c.b?.karten[i % 6] || LOREM[i])}${c.el("p", "p" + i, SATZ[i % 6])}${c.link("l" + i, "Mehr lesen")}</div>
      </article>\n`)}    </div>
  </section>`},
  {id: "textbild", name: "Text mit Foto", g: 0, v: ["Foto rechts", "Foto links", "Foto groß"], bau: c => `<section${c.attr("paar")}>
    <div>${c.h2(c.b?.ueber || "At vero eos et accusam")}
    ${c.el("p", "p", ABSATZ)}
    ${c.el("p", "p2", SATZ[2] + " " + SATZ[4])}</div>
    ${c.foto("f")}
  </section>`,
   css: `.paar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*2.5);align-items:center}
.paar p{max-width:36em}.paar p+p{margin-top:var(--raum)}
.paar .bild{aspect-ratio:5/4;border-radius:var(--radius)}
.paar.v1 .bild{order:-1}
.paar.v2{grid-template-columns:minmax(0,1fr)}.paar.v2 .bild{order:-1;aspect-ratio:21/9}
@container (max-width:700px){.paar{grid-template-columns:minmax(0,1fr)}.paar.v2 .bild{aspect-ratio:3/2}}`},
  {id: "galerie", name: "Fotogalerie", g: 0, v: ["Gleichmäßig", "Verschieden hoch", "Eines groß"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Einblicke" : "Duo dolores")}
    <div class="galerie">
${reihe(c.n, i => `      ${c.foto("f" + i)}\n`)}    </div>
  </section>`,
   css: `.galerie{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--raum)*.6)}
.galerie .bild{aspect-ratio:4/3;border-radius:calc(var(--radius)*.6)}
.v1 .galerie{display:block;columns:3;column-gap:calc(var(--raum)*.6)}
.v1 .galerie .bild{break-inside:avoid;margin-bottom:calc(var(--raum)*.6)}
.v1 .galerie .bild:nth-child(3n+1){aspect-ratio:4/5}.v1 .galerie .bild:nth-child(3n){aspect-ratio:1}
.v2 .galerie .bild:first-child{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}
@container (max-width:620px){.galerie{grid-template-columns:repeat(2,minmax(0,1fr))}.v1 .galerie{columns:2}.v2 .galerie .bild:first-child{aspect-ratio:3/2}}`},
  {id: "produkte", name: "Produkte", g: 0, n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.branche === "laden" ? c.b.h2 : c.b ? "Unser Angebot" : "Magna aliquyam")}
    <div class="waren">
${reihe(c.n, i => `      <article class="karte ware">${c.foto("f" + i)}<div class="karte-text">${c.el("h3", "t" + i, c.b ? "Produkt " + (i + 1) : LOREM[i])}${c.el("p", "p" + i, "00,00 €", ' class="preis"')}</div></article>\n`)}    </div>
  </section>`,
   css: `.waren{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:var(--raum)}
.ware .bild{aspect-ratio:1}.preis{font-weight:600}
@container (max-width:540px){.waren{grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*.6)}.ware .karte-text{padding:calc(var(--raum)*.6)}.ware h3{font-size:var(--basis)}}`},
  {id: "preise", name: "Preise", g: 1, v: ["Liste", "Pakete"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.branche === "gastro" ? "Speisekarte" : "Preise")}
    ${c.v ? `<div class="pakete">
${reihe(Math.min(c.n, c.s.n ? 12 : 3), i => `      <article class="karte paket"><div class="karte-text">${c.el("h3", "t" + i, c.b ? ["Klein", "Mittel", "Groß"][i] || "Paket " + (i + 1) : LOREM[i])}${c.el("p", "e" + i, "00 €", ' class="betrag"')}${c.el("p", "p" + i, SATZ[i % 6])}${c.knopf("k" + i, "Auswählen", "kontakt")}</div></article>\n`)}    </div>` : `<div class="liste">
${reihe(c.n, i => `      <div>${c.el("h3", "t" + i, LOREM[i])}${c.el("p", "e" + i, "00,00 €", ' class="preis"')}${c.el("p", "p" + i, SATZ[(i + 1) % 6])}</div>\n`)}    </div>`}
  </section>`,
   css: `.pakete{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:var(--raum)}
.preis{font-weight:600}.karte .betrag{overflow-wrap:anywhere;font:var(--lage) var(--staerke) var(--h2)/1 var(--kopf);color:inherit}.paket .knopf{margin-top:.6em}
.liste{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 calc(var(--raum)*2)}
.liste>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.3em var(--raum);padding:calc(var(--raum)*.7) 0;border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.liste p:last-child{grid-column:1/-1;color:var(--leise)}
@container (max-width:700px){.liste{grid-template-columns:minmax(0,1fr)}}`},
  {id: "ablauf", name: "Ablauf", g: 1, v: ["Nebeneinander", "Untereinander"], n: [2, 4, 8], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? c.b.eigen?.ablauf[0] || "So läuft es ab" : "Et justo duo")}
    <ol class="schritte">
${reihe(c.n, i => `      <li>${c.el("h3", "t" + i, c.b ? (c.b.eigen?.ablauf.slice(1) || ["Sie melden sich", "Ein kurzes Gespräch", "Es geht los", "Fertig"])[i] || "Schritt " + (i + 1) : LOREM[i])}${c.el("p", "p" + i, SATZ[i % 6])}</li>\n`)}    </ol>
  </section>`,
   css: `.schritte{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:calc(var(--raum)*1.5) var(--raum)}
.schritte li{counter-increment:s;display:grid;grid-template-columns:minmax(0,1fr);gap:.6em;align-content:start}
.schritte li::before{content:counter(s);font:var(--lage) var(--staerke) var(--h2)/1 var(--kopf);color:var(--akzent)}
.schritte p{color:var(--leise)}
.v1 .schritte{grid-template-columns:minmax(0,1fr)}.v1 .schritte li{grid-template-columns:minmax(2.4em,14%) minmax(0,1fr)}.v1 .schritte li::before{grid-row:span 2}`},
  {id: "team", name: "Team", g: 0, n: [1, 3, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Das Team" : "Sanctus est")}
    <div class="leute">
${reihe(c.n, i => `      <div>${c.foto("f" + i, "person")}${c.el("h3", "t" + i, "Lorem Ipsum")}${c.el("p", "p" + i, "Dolor sit amet")}</div>\n`)}    </div>
  </section>`,
   css: `.leute{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,13rem),1fr));gap:calc(var(--raum)*1.4) var(--raum)}
.leute .bild{aspect-ratio:1;border-radius:var(--radius);margin-bottom:.9em;background:color-mix(in srgb,var(--akzent) 14%,var(--flaeche))}
.leute>div{min-width:0}.leute p{color:var(--leise)}
@container (max-width:540px){.leute{grid-template-columns:repeat(2,minmax(0,1fr))}}`},
  {id: "zitat", name: "Zitat", g: 2, v: ["Links", "Mittig"], bau: c => `<section${c.attr("zitat")}>
    ${c.el("blockquote", "q", "At vero eos et accusam et justo duo dolores et ea rebum.")}
    ${c.el("p", "p", "Stet Clita, Kasd Gubergren")}
  </section>`,
   css: `.zitat blockquote{margin:0;max-width:22em;font:var(--lage) var(--staerke) calc(var(--h2)*var(--gh,1))/1.12 var(--kopf);letter-spacing:inherit;text-wrap:balance}
.zitat p{margin-top:var(--raum);color:var(--leise)}
.zitat.v1{text-align:center}.zitat.v1 blockquote{margin-inline:auto}`},
  {id: "zeiten", name: "Zeiten und Anfahrt", g: 1, v: ["Ohne Foto", "Mit Foto"], n: [1, 3, 7], bau: c => `<section${c.attr("ort")}>
    <div>${c.h2(c.b?.eigen?.zeiten?.[0] || "Öffnungszeiten")}
    <dl>${reihe(c.n, i => `<div>${c.el("dt", "t" + i, (c.b?.eigen?.zeiten?.slice(1) || ["Montag bis Freitag", "Samstag", "Sonntag"])[i] || "Nach Absprache")}${c.el("dd", "e" + i, (c.b?.eigen?.zeiten ? ["00 Uhr", "00 Uhr", "00 Uhr"] : ["00 bis 00 Uhr", "00 bis 00 Uhr", "geschlossen"])[i] || "00 bis 00 Uhr")}</div>`)}</dl></div>
    <div>${c.el("h3", "o", c.b?.eigen?.ort?.[0] || "So finden Sie uns")}
    ${c.el("p", "p", c.b?.eigen?.ort?.[1] || anschrift(c.m))}
    ${c.el("p", "p2", c.b?.eigen?.ort ? "" : telefon(c.m))}</div>${c.v ? "\n    " + c.foto("f") : ""}
  </section>`,
   css: `.ort{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:calc(var(--raum)*2);align-items:end}
.ort dl{margin:0}.ort dl div{display:flex;justify-content:space-between;gap:var(--raum);padding:.6em 0;border-top:1px solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.ort dt,.liste h3{overflow-wrap:anywhere}.ort dd{margin:0;font-weight:600}.ort p{margin-top:.7em}
.ort .bild{grid-column:1/-1;aspect-ratio:21/9;border-radius:var(--radius)}
@container (max-width:700px){.ort{grid-template-columns:minmax(0,1fr)}.ort .bild{aspect-ratio:3/2}}`},
  {id: "fragen", name: "Häufige Fragen", g: 0, n: [2, 4, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Häufige Fragen" : "Quis nostrud?")}
    <div class="fragen">
${reihe(c.n, i => `      <details${c.edit ? " open" : ""}><summary>${c.el("span", "t" + i, c.b ? (c.b.eigen?.fragen || ["Wie läuft es ab?", "Was kostet es?", "Wie schnell geht es?", "Wie erreiche ich Sie?"])[i] || "Noch eine Frage?" : LOREM[i] + " dolor sit?")}</summary>${c.el("p", "p" + i, SATZ[i % 6])}</details>\n`)}    </div>
  </section>`,
   css: `.fragen{max-width:52rem}.fragen details{border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.fragen summary{display:flex;justify-content:space-between;gap:var(--raum);padding:.9em 0;font:var(--lage) var(--staerke) var(--h3)/1.25 var(--kopf);cursor:pointer;list-style:none}
.fragen summary span{min-width:0;overflow-wrap:anywhere}
.fragen summary::-webkit-details-marker{display:none}
.fragen summary::after{content:"";flex:none;width:.8em;height:.8em;margin-top:.2em;background:linear-gradient(currentColor,currentColor) 50%/100% 2px no-repeat,linear-gradient(currentColor,currentColor) 50%/2px 100% no-repeat}
.fragen [open] summary::after{background-size:100% 2px,0 0}
.fragen p{padding-bottom:1.2em;max-width:40em;color:var(--leise)}`},
  {id: "text", name: "Text", g: 0, v: ["Eine Spalte", "Zwei Spalten"], bau: c => `<section${c.attr("inhalt lesen")}>
    ${c.h2(c.b ? "Worum es geht" : "Nonumy eirmod")}
    <div>${c.el("p", "p", ABSATZ)}
    ${c.el("p", "p2", SATZ.join(" "))}</div>
  </section>`,
   css: `.lesen p+p{margin-top:1em}.lesen div{max-width:40em}
.lesen.v1 div{max-width:none;columns:2;column-gap:calc(var(--raum)*2)}
@container (max-width:700px){.lesen.v1 div{columns:1}}`},
  {id: "kontakt", name: "Kontakt", g: 0, v: ["Mit Adresse", "Nur Formular"], bau: c => `<section${c.attr("kontakt")}>
    <div>${c.h2(c.b ? c.b.eigen?.kontakt || "Schreiben Sie uns" : "Consetetur")}
    ${c.el("p", "p", SATZ[1])}${c.v ? "" : `
    ${c.el("p", "p2", [anschrift(c.m), telefon(c.m)].filter(Boolean).join("\n"))}`}</div>
    ${mitFormular(c.m) ? "" : `<div class="direkt">${c.edit ? c.el("span", "k", "E-Mail schreiben", ' class="knopf"') : `<a class="knopf" href="mailto:${esc(encodeURI(c.m.a?.mail || ""))}?subject=${encodeURIComponent((c.b?.eigen?.betreff || "Nachricht über die Webseite") + (c.m.name ? ": " + c.m.name : ""))}">${esc(c.s.x.k || "E-Mail schreiben")}</a>`}${c.m.a?.mail ? `<p>${esc(c.m.a.mail)}</p>` : ""}</div>
  </section>`}${!mitFormular(c.m) ? "" : `<form action="${c.m.ablage === "cloudflare" ? "api/kontakt" : "kontakt.php"}" method="post">
      <label>Name<input name="name" autocomplete="name" required maxlength="80"></label>
      <label>E-Mail<input type="email" name="mail" autocomplete="email" required maxlength="120"></label>
      <label>Nachricht<textarea name="nachricht" rows="5" required maxlength="4000"></textarea></label>
      <label class="falle" aria-hidden="true">Firma 2<input name="firma2" tabindex="-1" autocomplete="off"></label>
      <p class="hinweis">Ihre Angaben nutzen wir nur für die Antwort. Mehr dazu unter <a href="datenschutz.html">Datenschutz</a>.</p>
      ${c.edit ? c.el("span", "k", "Absenden", ' class="knopf"') : `<button class="knopf">${esc(c.s.x.k || "Absenden")}</button>`}
    </form>
  </section>`}`,
   css: `.kontakt{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:calc(var(--raum)*2.5)}
.kontakt.v1{grid-template-columns:minmax(0,44rem)}
.kontakt p+p{margin-top:var(--raum)}
.kontakt form{display:grid;gap:var(--raum);justify-items:start}
.kontakt label{display:grid;gap:.35em;width:100%;font-weight:600}
.kontakt :is(input,textarea){font:400 max(1rem,var(--basis))/1.4 var(--text);width:100%;padding:.75em .9em;background:var(--flaeche);color:var(--tinte);border:max(1px,var(--rahmen)) solid var(--leise);border-radius:min(var(--radius),1em)}
.kontakt .hinweis{font-size:.88em;color:var(--leise)}
.kontakt button{font:600 var(--basis)/1.6 var(--text);cursor:pointer}
.kontakt .direkt{display:grid;gap:var(--raum);align-content:center;justify-items:start;min-width:0}.kontakt .direkt p{margin:0;overflow-wrap:anywhere;color:var(--leise)}
.falle{position:absolute!important;left:-9999px}
@container (max-width:700px){.kontakt{grid-template-columns:minmax(0,1fr)}}`},
  {id: "aufruf", name: "Aufruf mit Knopf", g: 3, v: ["Links", "Mittig", "Mit Foto"], bau: c => `<section${c.attr("aufruf")}>${c.v === 2 ? "\n    " + c.foto("f") : ""}
    ${c.h2(c.b?.ruf || "Lorem ipsum dolor?")}
    <p class="knoepfe">${c.knopf("k", c.b?.knopf[0] || "Consetetur", "kontakt")}</p>
  </section>`,
   css: `.aufruf h2{margin:0;max-width:16em}
.aufruf.v1{text-align:center}.aufruf.v1 h2{margin-inline:auto}.aufruf.v1 .knoepfe{justify-content:center}
.aufruf.v2{isolation:isolate;overflow:clip;padding-block:calc(var(--raum)*5)}
.aufruf .bild{position:absolute;inset:0;z-index:-2}
.aufruf.v2::before{content:"";position:absolute;inset:0;z-index:-1;background:color-mix(in srgb,var(--papier) 76%,transparent)}`}
];

/* ---------- Webseite anlegen und prüfen ---------- */
const HOECHSTENS = {seiten: 12, teile: 20};
const neuerTeil = (web, t) => ({t, k: web.lauf++, v: 0, g: finde(TEILE, t).g, n: 0, x: {}, b: {}, l: {}, o: {}});
function neueSeite(web, name, vorlage = name) {
  const s = {k: web.lauf++, n: name, teile: []};
  s.teile = (VORLAGEN[vorlage] || ["titel", "textbild", "text"]).map(t => neuerTeil(web, t));
  if (vorlage === "Über uns") s.teile[0].v = 2;
  if (vorlage === "Kontakt") s.teile.at(-1).v = 1;
  web.seiten.push(s); return s;
}
/* frei: false heißt, die Struktur ist noch die der Vorlage und darf mit den drei Fragen mitwandern. */
function vorlageWeb({branche, zweck} = {}) {
  const b = finde(BRANCHEN, branche), ziel = finde(ZIELE, zweck), web = {frei: false, lauf: 0, seiten: []};
  const start = [...(b?.start || VORLAGEN.Startseite)];
  if (ziel && !start.includes(ziel.teil)) start.splice(ziel.teil === "kontakt" ? start.length : 1, 0, ziel.teil);
  const erste = {k: web.lauf++, n: "Startseite", teile: []}; web.seiten.push(erste);
  erste.teile = start.map(t => neuerTeil(web, t));
  if (branche === "technik") erste.teile.find(t => t.t === "preise").v = 1;
  const liste = b?.seiten || [["Leistungen", "Leistungen"], ["Über uns", "Über uns"], ["Kontakt", "Kontakt"]];
  const mehr = (ziel?.seiten || []).filter(([, v]) => !liste.some(l => l[1] === v));
  [...liste.slice(0, -1), ...mehr, liste.at(-1)].forEach(([n, v]) => neueSeite(web, n, v));
  return web;
}
/* Webseite nur aus einer Liste von Seitennamen */
function webAusNamen(namen) {
  const web = {frei: true, lauf: 0, seiten: []};
  namen.slice(0, HOECHSTENS.seiten).forEach(n => neueSeite(web, kurztext(n, 30)));
  return web.seiten.length ? web : null;
}
const FOTOKENNUNG = /^(eigen-[a-z0-9]{8}|motiv-[0-6])$/;
const kurztext = (w, max) => typeof w === "string" ? w.replace(/[^\P{C}\n]/gu, "").slice(0, max) : "";
/* Webseiten können aus fremden Links kommen: nur Bekanntes, nur in erlaubten Grenzen. */
function pruefeWeb(roh) {
  if (!roh || !Array.isArray(roh.seiten) || !roh.seiten.length) return null;
  const web = {frei: roh.frei !== false, lauf: 0, seiten: []}, benutzt = new Set();
  const kennung = k => { k = Number.isInteger(k) && k >= 0 && k < 1e6 && !benutzt.has(k) ? k : Math.max(-1, ...benutzt) + 1; benutzt.add(k); return k; };
  const karte = (o, regel) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k]) => /^[a-z]{1,3}\d{0,2}$/.test(k)).slice(0, 60).map(([k, w]) => [k, regel(w)]).filter(([, w]) => w !== null));
  for (const s of roh.seiten.slice(0, HOECHSTENS.seiten)) {
    if (!s || !Array.isArray(s.teile)) continue;
    const seite = {k: kennung(s.k), n: kurztext(s.n, 30).replace(/\n/g, " ").trim() || "Seite", teile: []};
    for (const t of s.teile.slice(0, HOECHSTENS.teile)) {
      const art = finde(TEILE, t?.t); if (!art) continue;
      seite.teile.push({t: art.id, k: kennung(t.k), v: art.v?.[t.v] ? +t.v : 0, g: GRUENDE[t.g] ? +t.g : art.g, n: art.n && t.n >= art.n[0] && t.n <= art.n[2] ? Math.round(t.n) : 0,
        x: karte(t.x, w => typeof w === "string" ? kurztext(w, 900) : null), b: karte(t.b, w => FOTOKENNUNG.test(w) || finde(FOTOS, w) ? w : null), l: karte(t.l, w => Number.isInteger(w) ? w : null), o: pruefeFein(t.o)});
    }
    web.seiten.push(seite);
  }
  web.lauf = Math.max(-1, ...benutzt) + 1;
  return web.seiten.length ? web : null;
}

/* ---------- Kurzform für Links und Anfragen ---------- */
const packe64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const entpacke64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
function webCode(web, m) {
  const leer = o => Object.keys(o).length ? o : 0;
  return packe64(JSON.stringify([m.name || "", m.slogan || "", m.branche || "", web.frei ? 1 : 0, web.seiten.map(s => [s.k, s.n, s.teile.map(t => { const r = [t.t, t.k, t.v, t.g, t.n, leer(t.x), leer(t.b), leer(t.l), leer(t.o || {})]; while (r.length > 4 && !r.at(-1)) r.pop(); return r; })]), ...(m.a && Object.keys(m.a).length ? [m.a] : [])]));
}
/* Liefert {web, name, slogan, branche, a} oder null */
function ausWebCode(code) {
  const teil = String(code).trim().split("~")[1]; if (!teil || teil.length > 120000) return null;
  try {
    const [name, slogan, branche, frei, seiten, a] = JSON.parse(entpacke64(teil));
    const web = pruefeWeb({frei: !!frei, seiten: seiten.map(([k, n, teile]) => ({k, n, teile: teile.map(([t, k, v, g, n, x, b, l, o]) => ({t, k, v, g, n, x, b, l, o}))}))});
    return web && {web, name: kurztext(name, 80), slogan: kurztext(slogan, 60), branche: finde(BRANCHEN, branche)?.id || "", a: pruefeAngaben(a)};
  } catch { return null; }
}

/* ---------- Dateinamen ---------- */
function dateien(web) {
  const da = new Set(["impressum", "datenschutz", "danke", "404", "kontakt.php"]), aus = new Map();
  web.seiten.forEach((s, i) => {
    let n = i ? s.n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "seite" : "index";
    const stamm = n; for (let z = 2; da.has(n); z++) n = `${stamm}-${z}`;
    da.add(n); aus.set(s.k, n + ".html");
  });
  return aus;
}

/* ---------- Fotos ---------- */
/* Erst die Fotos, die vor allem zu dieser Branche gehören, dann die, die auch passen, zuletzt die allgemeinen */
const fotosFuer = branche => { const fest = finde(BRANCHEN, branche)?.fotos; if (fest) return [...fest.map(id => finde(FOTOS, id)), ...FOTOS.filter(f => f.b.includes("alle") && !fest.includes(f.id))]; const rang = f => f.b[0] === branche ? 0 : f.b.includes(branche) ? 1 : f.b.includes("alle") ? 2 : 3; return [0, 1, 2].flatMap(r => FOTOS.filter(f => rang(f) === r)); };
/* Jeder Abschnitt bekommt eigene Fotos, in der Reihenfolge, in der er entstanden ist. So wiederholt sich auf einer Seite nichts, und beim Verschieben bleibt jedes Foto bei seinem Abschnitt. */
const VIELE = ["karten", "galerie", "produkte"], EINZELN = {titel: 2, aufruf: 2, zeiten: 1};
function ersterPlatz(seite, teil) {
  const reihe = [...seite.teile].sort((a, b) => a.k - b.k), alle = [...VIELE, "textbild"];
  const liste = [...reihe.filter(t => alle.includes(t.t)), ...reihe.filter(t => t.v === EINZELN[t.t])]; let n = 0;
  let platz = 0;
  for (const t of liste) { if (t.k === teil.k) platz = n; n += VIELE.includes(t.t) ? t.n || finde(TEILE, t.t).n[1] : 1; }
  return [platz, n];
}
function fotoVon(z, m, teil, k, art, seite) {
  const eigen = teil.b[k];
  if (eigen && (!eigen.startsWith("eigen-") || EIGENE.has(eigen))) return eigen;
  if (art === "person") return "motiv-6";
  const slot = +(k.match(/\d+/)?.[0] || 0);
  if (z.fo === "grafik") return "motiv-" + (teil.k + slot) % 6;
  /* Der Kopfbereich bekommt das stärkste Foto. */
  const b = finde(BRANCHEN, m.branche), alle = fotosFuer(m.branche), eigene = alle.filter(f => f.b.includes(m.branche) || b?.fotos?.includes(f.id)), [platz, bedarf] = ersterPlatz(seite, teil);
  /* Unterseiten beginnen versetzt, solange die Fotos der Branche reichen. */
  const reicht = eigene.length > bedarf, l = reicht ? eigene : alle; return l.length ? l[teil.t === "kopfbild" || l.length < 2 ? 0 : 1 + ((reicht ? seite.k * 5 : 0) + platz + slot) % (l.length - 1)].id : "motiv-" + (teil.k + slot) % 6;
}
const motiv = n => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[...MOTIVE, PERSON][n]}</svg>`;

/* Lange Wörter und lange Sätze bekommen eine kleinere Schrift, damit nichts übersteht. */
function masse(t, z, platz) {
  const wort = Math.max(1, ...t.split(/[\s-]+/).map(w => w.length));
  const m = Math.min(1, platz * (z.up ? .9 : 1) / (1 + Math.max(0, weiter(z)) / .55) / wort) * (t.length > 44 ? .72 : t.length > 26 ? .86 : 1);
  return m < .97 ? ` class="m${Math.max(3, Math.floor(m * 10))}"` : "";
}

/* Im Laufband steht, was es gibt: die Titel vom ersten Abschnitt mit mehreren Einträgen, sonst die der Branche. */
function band(web, b) {
  const t = web.seiten[0].teile.find(t => ["karten", "produkte", "preise"].includes(t.t) && t.x.t0), n = t && (t.n || finde(TEILE, t.t).n[1]);
  const worte = (t ? Array.from({length: n}, (_, i) => t.x["t" + i]) : b?.karten || []).filter(Boolean).slice(0, 6);
  return worte.length ? `<div class="band"><div>${worte.map(w => `<span>${esc(w)}</span>`).join("").repeat(worte.length < 4 ? 12 : 6)}</div></div>` : BAND;
}

/* ---------- Eine Seite als HTML ----------
   edit: mit Anfassern für den Baukasten. kurz: nur der Anfang, für kleine Vorschauen. */
function baueSeite(z, m = INHALT, {web = WEB, nr = 0, edit = false, kurz = false} = {}) {
  web ||= vorlageWeb(m);
  const seite = web.seiten[nr] || web.seiten[0], namen = dateien(web), b = finde(BRANCHEN, m.branche);
  const adresse = k => edit || kurz ? "#" : namen.get(k), html = t => esc(t).replace(/\n/g, "<br>");
  const kontaktseite = web.seiten.find(s => s.teile.some(t => t.t === "kontakt") && s !== seite) || seite, zweite = web.seiten[1] || seite;
  const abschnitt = (s, i) => {
    const art = finde(TEILE, s.t), an = (k, w) => edit ? ` data-${w}="${k}"` : "";
    const c = {z, m, b, s, seite, edit, branche: m.branche, v: s.v, n: art.n ? s.n || art.n[1] : 0,
      attr: k => ` class="teil ${k}${s.v ? " v" + s.v : ""}${s.g ? " g" + s.g : ""}${feinKlassen(s, z)}"${edit ? ` data-teil="${i}"` : ""}`,
      /* Leere Texte verschwinden auf der fertigen Seite und bleiben im Baukasten anklickbar. */
      el: (tag, k, vor, attr = "") => (s.x[k] ?? vor) === "" && !edit ? "" : edit && /^(d[dt]|h3)$/.test(tag) ? `<${tag}${attr}><span${an(k, "t")}>${html(s.x[k] ?? vor)}</span></${tag}>` : `<${tag}${attr}${an(k, "t")}>${html(s.x[k] ?? vor)}</${tag}>`,
      h2: vor => s.x.h === "" && !edit ? "" : `<h2><span${an("h", "t")}>${html(s.x.h ?? vor)}</span></h2>`,
      titel: (vor, platz) => { const t = s.x.h ?? vor; return `<h1${masse(t, z, platz)}${edit ? ` data-platz="${platz}"` : ""} data-text="${esc(t)}"><span${an("h", "t")}>${html(t)}</span></h1>`; },
      knopf: (k, vor, ziel, cls = "") => { const auf = web.seiten.find(x => x.k === s.l[k]) || (ziel === "kontakt" ? kontaktseite : zweite); return s.x[k] === "" && !edit ? "" : `<a class="knopf${cls}" href="${adresse(auf.k)}"${an(k, "t")}>${html(s.x[k] ?? vor)}</a>`; },
      link: (k, vor) => s.x[k] === "" && !edit ? "" : `<a class="verweis" href="${adresse((web.seiten.find(x => x.k === s.l[k]) || zweite).k)}"${an(k, "t")}>${html(s.x[k] ?? vor)}</a>`,
      foto: (k, artF) => {
        const id = fotoVon(z, m, s, k, artF, seite), mo = id.match(/^motiv-(\d)$/), f = finde(FOTOS, id);
        return `<div class="bild${mo ? "" : " foto"}"${an(k, "b")}>${mo ? motiv(mo[1]) : `<img src="${FOTOWEG(id)}" alt="${esc(s.x["a" + k] ?? f?.d ?? "")}"${i || kurz ? ' loading="lazy"' : ""}>`}</div>`;
      }};
    return "  " + art.bau(c);
  };
  const matt = m.logo && kontrast(m.logo.ton, z.p) < 2.2 ? " platte" + (hell(m.logo.ton) > .4 ? " dunkel" : "") : "";
  const marke = m.logo ? `<img class="logo${matt}" src="${m.logo.url}" alt="${esc(m.name || "Logo")}">` : esc(m.name || "Lorem");
  const menue = web.seiten.slice(1).map(s => `<a href="${adresse(s.k)}"${s === seite ? ' aria-current="page"' : ""}${edit ? ` data-seite="${s.k}"` : ""}>${esc(s.n)}</a>`).join("");
  const teile = (kurz ? seite.teile.slice(0, 3) : seite.teile).map(abschnitt);
  if (z.fx.includes("laufband") && nr === 0) teile.splice(1, 0, "  " + band(web, b).replace('class="band"', 'class="band" aria-hidden="true"'));
  return `<div class="seite">
  <header class="kopf">
    <a class="marke" href="${adresse(web.seiten[0].k)}"${edit ? ` data-seite="${web.seiten[0].k}"` : ""}>${marke}</a>
    ${menue ? `<nav aria-label="Hauptmenü">${menue}</nav>
    <details class="mobil"><summary>Menü</summary><div>${menue}</div></details>` : ""}
  </header>
  <main>
${teile.join("\n")}
  </main>
  <footer class="fuss"><span>${esc(m.name || "Lorem ipsum")}</span><span><a href="${edit || kurz ? "#" : "impressum.html"}">Impressum</a> <a href="${edit || kurz ? "#" : "datenschutz.html"}">Datenschutz</a></span></footer>
</div>`;
}

/* ---------- Seiten, die jede Webseite braucht ----------
   Impressum und Datenschutz entstehen aus den Angaben. Fehlt etwas, steht dort eine eckige Klammer.
   m.wirt: wo die Webseite liegt, z. B. "Studio Muster, Musterweg 1, 12345 Musterstadt" */
const hatFormular = (web, m = {}) => mitFormular(m) && web.seiten.some(s => s.teile.some(t => t.t === "kontakt"));
function nebenseiten(web, m) {
  const a = m.a || {}, da = (k, sonst) => a[k] || `[${sonst}]`, text = (h, p, p2 = "") => ({t: "text", x: {h, p, p2}});
  const privat = istPrivat(m), wer = [da("inhaber", privat ? "Vor- und Nachname" : "Name oder Firma mit Rechtsform"), ...(privat ? [a.strasse, a.ort].filter(Boolean) : [da("strasse", "Straße und Hausnummer"), da("ort", "Postleitzahl und Ort")])].join("\n");
  const wirt = m.wirt || (m.ablage === "einfach" ? PLATZ.anschrift : ""), protokoll = m.wirt ? " Ein Protokoll der Besuche wird nicht angelegt." : wirt ? ` Dabei können Daten in die USA gelangen. Wie lange Protokolle aufbewahrt werden, steht unter ${PLATZ.regeln}.` : " Protokolle werden gelöscht nach: [Dauer bei Ihrem Anbieter]";
  const wie = [a.tel && "Telefon: " + a.tel, "E-Mail: " + da("mail", "E-Mail-Adresse")].filter(Boolean).join("\n");
  return {
    impressum: {n: "Impressum", teile: [{t: "titel", x: {h: "Impressum", p: ""}}, text(m.name && a.inhaber && m.name !== a.inhaber ? m.name : "Anbieter", wer), text("Kontakt", wie),
      ...(a.register ? [text("Register", a.register)] : []), ...(a.ustid ? [text("Umsatzsteuer", "Identifikationsnummer: " + a.ustid)] : []), ...(a.aufsicht ? [text("Aufsicht und Beruf", a.aufsicht)] : [])]},
    datenschutz: {n: "Datenschutz", teile: [{t: "titel", x: {h: "Datenschutz", p: "Diese Webseite kommt mit wenigen Daten aus. Hier steht, welche das sind."}},
      text("Verantwortlich", wer, wie),
      text("Besuch der Webseite", `Diese Webseite liegt bei ${wirt || "[Name und Anschrift Ihres Anbieters]"}. Beim Aufruf verarbeitet der Server Ihre IP-Adresse, den Zeitpunkt und die aufgerufene Seite. Das ist nötig, um die Webseite anzuzeigen und vor Angriffen zu schützen.`, "Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren Webseite, Art. 6 Abs. 1 lit. f DSGVO." + protokoll),
      ...(!mitFormular(m) ? [text("E-Mail", "Schreiben Sie uns, bekommen wir Ihre E-Mail-Adresse und alles, was in Ihrer Nachricht steht.", "Wir nutzen die Angaben nur, um Ihnen zu antworten, Art. 6 Abs. 1 lit. b und f DSGVO. Wir löschen sie, sobald alles geklärt ist und keine Aufbewahrungspflicht besteht.")] : []),
      ...(hatFormular(web, m) ? [text("Kontaktformular", "Schreiben Sie uns über das Formular, bekommen wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht als E-Mail. Auf der Webseite selbst wird davon nichts gespeichert.", "Wir nutzen die Angaben nur, um Ihnen zu antworten, Art. 6 Abs. 1 lit. b und f DSGVO. Wir löschen sie, sobald alles geklärt ist und keine Aufbewahrungspflicht besteht.")] : []),
      text("Cookies und fremde Dienste", "Diese Webseite setzt keine Cookies. Schriften und Bilder kommen von ihr selbst, andere Anbieter erfahren nichts von Ihrem Besuch."),
      text("Ihre Rechte", "Sie können Auskunft über Ihre Daten verlangen und sie berichtigen, löschen, einschränken oder sich herausgeben lassen. Der Verarbeitung aus berechtigtem Interesse können Sie widersprechen. Eine Nachricht genügt.", "Außerdem können Sie sich bei einer Datenschutzbehörde beschweren.")]},
    danke: {n: "Danke", teile: [{t: "titel", x: {h: "Danke", p: "Ihre Nachricht ist angekommen. Wir melden uns bald."}}]},
    "404": {n: "Nicht gefunden", teile: [{t: "titel", x: {h: "Hier ist nichts", p: "Diese Seite gibt es nicht oder nicht mehr. Über das Menü oben geht es weiter."}}]}
  };
}
/* Zeichnet eine dieser Seiten im Rahmen der Webseite. Im Menü steht sie nicht. */
function baueNeben(z, web, m, name) {
  const {n, teile} = nebenseiten(web, m)[name];
  const s = {k: 1e6, n, teile: teile.map((t, i) => ({v: 0, g: 0, n: 0, b: {}, l: {}, ...t, k: 1e6 + 1 + i}))}, ganz = {...web, seiten: [...web.seiten, s]};
  return baueSeite(z, m, {web: ganz, nr: web.seiten.length}).split(`<a href="${dateien(ganz).get(s.k)}" aria-current="page">${esc(n)}</a>`).join("").replace('<main>', '<main class="amtlich">');
}
/* Macht aus allem, was jemand als Adresse eintippt oder kopiert, den reinen Namen: „https://www.beispiel.de/start“ wird www.beispiel.de. Unbrauchbares wird leer. */
function alsHost(w) {
  let d = String(w || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/[/?#:].*$/, "").replace(/\.$/, "");
  if (/[^\x20-\x7e]/.test(d)) try { d = new URL("https://" + d).hostname; } catch { return ""; }
  return /^(?=.{4,100}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(d) ? d : "";
}
/* So heißt die Webseite in Suchmaschinen, im Browser und beim Teilen. Ohne eigene Worte entsteht ein Vorschlag. */
const ortsname = m => (m.a?.ort || "").replace(/^(?:[A-Z]{1,2}-)?\d{4,5}\s+/, "");
const suchtitel = m => m.a?.titel || (m.name || "Lorem ipsum") + (ortsname(m) ? " in " + ortsname(m) : "");
const suchtext = m => {
  if (m.a?.beschreibung) return m.a.beschreibung;
  const b = finde(BRANCHEN, m.branche), ort = ortsname(m), satz = t => t && t.replace(/[^.!?]$/, "$&.");
  return [satz(m.slogan || b?.slogan || "Lorem ipsum dolor sit amet"), ort && satz(`${b ? b.name : m.name || "Willkommen"} in ${ort}`), m.a?.tel && satz("Telefon " + m.a.tel)].filter(Boolean).join(" ").slice(0, 160);
};
/* Kleines Zeichen für den Reiter im Browser: der erste Buchstabe in den eigenen Farben */
const symbolSVG = (z, m) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${Math.min(32, z.r)}" fill="#${z.a}"/><text x="32" y="46" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="40" fill="#${aufFarbe(z.a)}">${esc([...(m.name || "L").trim()][0]?.toUpperCase() || "L")}</text></svg>`;
/* Aus einem Namen wird eine Adresse: „Bäckerei Übel & Söhne“ zu baeckerei-uebel-soehne */
const alsAdresse = t => String(t).toLowerCase().replace(/[äöüß]/g, b => ({ä: "ae", ö: "oe", ü: "ue", ß: "ss"})[b]).normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 40).replace(/-+$/, "");
/* Ohne diese Angaben darf eine geschäftliche Webseite nicht online gehen. */
const FEHLT = {inhaber: "Name oder Firma", strasse: "Straße", ort: "Ort", mail: "E-Mail"};
/* Bei privaten Anlässen ist die Anschrift freiwillig. */
const fehlendeAngaben = m => Object.keys(FEHLT).filter(k => !(istPrivat(m) && (k === "strasse" || k === "ort"))).filter(k => !m.a?.[k] || (k === "mail" && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(m.a.mail)));
