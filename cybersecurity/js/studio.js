/* ============================================================
   OBERFLÄCHE: Studio, Kapitel, Sicherheitsteil, Briefing
   ============================================================ */
{
const KUNDE = document.documentElement.classList.contains("kunde");
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* In der Einzeldatei-Fassung liegen die Dateien als data:-Adressen in window.DATEIEN. */
const quelle = pfad => window.DATEIEN?.[pfad] || pfad;
const merke = (k, w) => { try { localStorage.setItem(k, typeof w === "string" ? w : JSON.stringify(w)); } catch {} };
const hole = k => { try { return localStorage.getItem(k); } catch { return null; } };
const holeJSON = k => { try { return JSON.parse(hole(k)); } catch { return null; } };

FOTOWEG = id => EIGENE.get(id)?.url || quelle(`fotos/klein/${id}.webp`);
/*#werkstatt*/const holeDatei = async p => { try { const r = await fetch(quelle(p)); return r.ok ? new Uint8Array(await r.arrayBuffer()) : null; } catch { return null; } };/*#ende*/

/* Alle Formatvorlagen entstehen als eigene Objekte, nie als Text in der Seite. So darf der Server jedes eingeschleuste CSS und JavaScript verbieten. */
function vorlage(wurzel) { const blatt = new CSSStyleSheet(); wurzel.adoptedStyleSheets = [...wurzel.adoptedStyleSheets, blatt]; return {set textContent(t) { blatt.replaceSync(t); }}; }
/* HTML einsetzen. data-css ersetzt das style-Attribut. */
function setzHTML(el, html) { el.innerHTML = html; for (const e of el.querySelectorAll("[data-css]")) { e.style.cssText = e.dataset.css; e.removeAttribute("data-css"); } }

vorlage(document).textContent = schriftCSS(SCHRIFTEN).replace(/url\("([^"]+)"\)/g, (_, p) => `url("${quelle(p)}")`);

let meldungsuhr;
function melde(text) {
  const m = $("#meldung"); m.textContent = text; m.classList.add("da");
  clearTimeout(meldungsuhr); meldungsuhr = setTimeout(() => m.classList.remove("da"), 2200);
}
async function kopiere(text, was = "Kopiert") {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0";
    ($("dialog[open]") || document.body).append(t); t.select();
    const ok = document.execCommand("copy"); t.remove();
    if (!ok) return melde("Kopieren wurde vom Browser blockiert");
  }
  melde(was);
}
function lade(blob, name) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const ladeText = (text, name) => lade(new Blob([text], {type: "text/plain;charset=utf-8"}), name);
document.addEventListener("click", e => { const b = e.target.closest("[data-kopiere]"); if (b) kopiere($(b.dataset.kopiere).textContent); });

const wechsle = (l, w) => l.includes(w) ? l.filter(x => x !== w) : [...l, w];

/* ---------- Vorschau in einem Shadow Root: eigenes CSS, keine Vermischung ---------- */
function schatten(host) {
  const root = host.attachShadow({mode: "open"}), css = vorlage(root), inhalt = document.createElement("div");
  root.append(inhalt);
  root.addEventListener("click", e => { if (e.target.closest("a")) e.preventDefault(); });
  root.addEventListener("submit", e => e.preventDefault());
  let stop;
  return {
    root, css, inhalt,
    effekte(ids) {
      stop?.abort(); stop = new AbortController();
      for (const id of ids) finde(EFFEKTE, id).js?.(root, stop.signal);
    }
  };
}

/* ============================================================ STUDIO */
let z = ausRezept(location.hash) || pruefe(holeJSON("handbuch-entwurf") || {});
let breite = innerWidth < 640 ? 390 : 1200, form = "HTML", markup = "";
WEB = ausWebCode(location.hash)?.web || pruefeWeb(holeJSON("handbuch-web"));
let seiteNr = 0, wahl = -1, edit = true; /* offene Seite, gewählter Abschnitt */
/* WEB wird nie verändert, sondern ersetzt. So genügt für Rückgängig ein Verweis auf den alten Stand. */
let verlauf = [], stelle = 0;
/* Selbst gewählte Teile überstehen einen Stilwechsel. */
const WAHL = ["hf", "tf", "gr"], gewollt = new Set(), dazu = new Set(), weg = new Set();
function merkeWahl() {
  const s = ausStil(z.st);
  for (const m of [gewollt, dazu, weg]) m.clear();
  WAHL.filter(k => z[k] !== s[k]).forEach(k => gewollt.add(k));
  z.fx.filter(f => !s.fx.includes(f)).forEach(f => dazu.add(f));
  s.fx.filter(f => !z.fx.includes(f)).forEach(f => weg.add(f));
}
merkeWahl();
const buehne = schatten($("#vorschau"));
const inBuehne = () => buehne.root.activeElement;
const LINIEN = `.linien{position:absolute;inset:0;z-index:20;pointer-events:none;display:grid;grid-template-columns:repeat(12,1fr);gap:var(--raum);padding-inline:calc(var(--raum)*2)}.linien i{background:rgb(226 0 26/.13);box-shadow:-1px 0 rgb(226 0 26/.5),1px 0 rgb(226 0 26/.5)}`;

const optionen = liste => liste.map(e => `<option value="${e.id}">${e.name}</option>`).join("");
const nachArt = [...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<optgroup label="${a}">${optionen(SCHRIFTEN.filter(s => s.art === a))}</optgroup>`).join("");
$("#w-hf").innerHTML = $("#w-tf").innerHTML = nachArt;
$("#w-he").innerHTML = optionen(KOPFBEREICHE);
$("#w-gr").innerHTML = optionen(RASTER);
$("#w-sh").innerHTML = Object.entries(SCHATTEN).map(([id, s]) => `<option value="${id}">${s.name}</option>`).join("");
setzHTML($("#w-stil"), STILE.map(s => `<button type="button" data-stil="${s.id}" aria-label="${s.name}" title="${s.name}" data-css="background:#${s.z.p};color:#${s.z.i};font-family:'${finde(SCHRIFTEN, s.z.hf).name}';font-weight:${staerke(finde(SCHRIFTEN, s.z.hf), s.z.w)}">Aa<i data-css="background:#${s.z.a}"></i></button>`).join("") + `<p class="stilname" id="stilname"></p>`);
$("#w-farben").innerHTML = [["p", "Grund"], ["i", "Text"], ["a", "Akzent"], ["f", "Karten"]].map(([k, n]) => `<div><span>${n}</span><input type="color" id="w-${k}" aria-label="${n} wählen"><input type="text" id="h-${k}" maxlength="7" spellcheck="false" aria-label="${n} als Hexwert"></div>`).join("");
$("#w-fo").innerHTML = FOTOSTILE.map(f => `<button type="button" data-fo="${f.id}">${f.name}</button>`).join("");
$("#w-fo").addEventListener("click", e => { const b = e.target.closest("[data-fo]"); if (b) setze({fo: b.dataset.fo}); });
$("#w-fx").innerHTML = EFFEKTE.map(e => `<button type="button" data-fx="${e.id}">${e.name}</button>`).join("");

/*#werkstatt*/
const FORMATE = {HTML: ["index.html", z => baueHTML(z, seiteNr)], CSS: ["style.css", z => startCSS(z)], JavaScript: ["script.js", baueJS], "KI-Prompt": ["prompt.txt", z => bauePrompt(z, brief.funktionen)], Tokens: ["tokens.json", baueTokens]};
$("#reiter").innerHTML = Object.keys(FORMATE).map(f => `<button type="button" role="tab" data-form="${f}">${f}</button>`).join("");
/*#ende*/
const EINHEIT = {w: v => v, b: v => v + " px", q: v => "× " + v.toFixed(2).replace(".", ","), d: v => v + " px", r: v => v + " px", bw: v => v + " px", sp: v => v};
function zeichne() {
  const hf = finde(SCHRIFTEN, z.hf), s = finde(STILE, z.st);
  for (const k of ["hf", "tf", "he", "gr", "sh"]) $("#w-" + k).value = z[k];
  $("#w-w").min = hf.min; $("#w-w").max = hf.max; $("#w-w").disabled = hf.min === hf.max;
  for (const k in EINHEIT) { $("#w-" + k).value = k === "w" ? staerke(hf, z.w) : z[k]; $("#o-" + k).textContent = EINHEIT[k](k === "w" ? staerke(hf, z.w) : z[k]); }
  $("#w-up").checked = !!z.up;
  for (const k of "piaf") { $("#w-" + k).value = "#" + z[k]; if (document.activeElement !== $("#h-" + k)) $("#h-" + k).value = "#" + z[k]; }
  $("#l-sp").hidden = finde(RASTER, z.gr).fest;
  $$("[data-stil]").forEach(b => b.setAttribute("aria-pressed", b.dataset.stil === z.st));
  $$("[data-fx]").forEach(b => b.setAttribute("aria-pressed", z.fx.includes(b.dataset.fx)));
  $$("[data-fo]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fo === z.fo));
  const eigen = rezept(z) !== rezept(ausStil(z.st));
  $("#stilname").innerHTML = `<b>${s.name}</b>${eigen ? ", angepasst" : ""}. ${s.text || "Passt zu: " + s.gut}`;
  $$(".effekt").forEach(a => { const an = z.fx.includes(a.dataset.id); a.classList.toggle("drin", an); $("[data-fx]", a).textContent = an ? "Herausnehmen" : "In den Baukasten"; });
  $("#reset").disabled = !eigen;
  const p = pruefungen(z);
  $("#kontraste").innerHTML = KUNDE ? `<li><span class="${p.every(k => k.wert >= k.ziel) ? "ja" : "nein"}">${p.every(k => k.wert >= k.ziel) ? "Alles gut lesbar" : "Diese Farben sind zusammen schlecht lesbar"}</span></li>` : p.map(k => { const ok = k.wert >= k.ziel; return `<li><span>${k.name}</span><b>${(Math.floor(k.wert * 10) / 10).toFixed(1).replace(".", ",")}</b><span class="${ok ? "ja" : "nein"}">${ok ? "lesbar" : "zu schwach"}</span></li>`; }).join("");
  $("#reparieren").hidden = p.every(k => k.wert >= k.ziel);

  buehne.css.textContent = baueCSS(z) + LINIEN + (edit ? ANFASSER : "");
  const neu = malbar();
  if (neu !== markup) {
    markup = neu; buehne.inhalt.innerHTML = neu; nachZeichnen();
  } else if (gemalt !== z.fx.join()) buehne.effekte(z.fx);
  gemalt = z.fx.join();
  zeichneAufbau();
  $("#zurueck").disabled = stelle === 0; $("#vor").disabled = stelle === verlauf.length - 1;
  /*#werkstatt*/zeichneCode();/*#ende*/ zeichneBriefing();
  merke("handbuch-entwurf", z); merke("handbuch-web", WEB);
}
let gemalt = "";
function nachZeichnen() {
  const l = document.createElement("div"); l.className = "linien"; l.innerHTML = "<i></i>".repeat(12);
  l.style.display = $("#linien").getAttribute("aria-pressed") === "true" ? "" : "none";
  $(".seite", buehne.inhalt).append(l);
  bestuecke(); markiere(); buehne.effekte(z.fx);
}
let ruhe;
function sichere(sofort = true) {
  clearTimeout(ruhe);
  const sichern = () => { const v = verlauf[stelle]; if (!v || rezept(v.z) !== rezept(z) || v.web !== WEB) { verlauf.splice(stelle + 1); verlauf.push({z, web: WEB}); if (verlauf.length > 80) verlauf.shift(); stelle = verlauf.length - 1; $("#zurueck").disabled = stelle === 0; $("#vor").disabled = true; } };
  if (sofort) sichern(); else ruhe = setTimeout(sichern, 350); /* Schieberegler und Tippen: eine Bewegung ist ein Schritt */
}
function setze(teil, {sofort = true} = {}) { z = pruefe({...z, ...teil}); sichere(sofort); zeichne(); }
/* Logofarbe als Akzent, bei Bedarf so weit nachgedunkelt oder aufgehellt, dass sie lesbar bleibt */
const mitLogofarbe = s => brief.logofarbe && logo?.farbe ? repariere({...s, a: logo.farbe}) : s;
function ladeStil(id) { const neu = mitLogofarbe(ausStil(id)); for (const k of gewollt) neu[k] = z[k]; neu.fx = [...neu.fx, ...dazu].filter(f => !weg.has(f)); setze(neu); }
function schalteEffekt(id) { const an = !z.fx.includes(id); (an ? dazu : weg).add(id); (an ? weg : dazu).delete(id); setze({fx: wechsle(z.fx, id)}); }
function waehle(teil) { for (const k in teil) if (WAHL.includes(k)) gewollt.add(k); setze(teil); }
function springe(n) { sichere(); if (!verlauf[stelle + n]) return; stelle += n; ({z, web: WEB} = verlauf[stelle]); seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; zeichne(); }

function passeAn() {
  const r = $("#rahmen"), v = $("#vorschau"), m = Math.min(1, r.clientWidth / breite);
  v.style.width = breite + "px"; v.style.height = r.clientHeight / m + "px";
  v.style.transform = `translateX(${Math.max(0, (r.clientWidth - breite * m) / 2)}px) scale(${m})`; v.style.setProperty("--m", m);
}
const rahmenWache = new ResizeObserver(passeAn); rahmenWache.observe($("#rahmen"));

for (const k of ["hf", "tf", "he", "gr", "sh"]) $("#w-" + k).addEventListener("change", e => waehle({[k]: e.target.value}));
for (const k in EINHEIT) $("#w-" + k).addEventListener("input", e => setze({[k]: +e.target.value}, {sofort: false}));
for (const k of "piaf") {
  $("#w-" + k).addEventListener("input", e => setze({[k]: e.target.value.slice(1)}, {sofort: false}));
  $("#h-" + k).addEventListener("input", e => { const h = e.target.value.trim().replace("#", ""); if (/^[0-9a-f]{6}$/i.test(h)) setze({[k]: h}, {sofort: false}); });
  $("#h-" + k).addEventListener("blur", () => $("#h-" + k).value = "#" + z[k]);
}
$("#w-up").addEventListener("change", e => setze({up: +e.target.checked}));
$("#regler").addEventListener("submit", e => e.preventDefault());
$("#reparieren").addEventListener("click", () => setze(repariere(z)));
$("#zurueck").addEventListener("click", () => springe(-1));
$("#vor").addEventListener("click", () => springe(1));
$("#reset").addEventListener("click", () => { setze(ausStil(z.st)); merkeWahl(); });
$("#zufall").addEventListener("click", () => {
  for (const m of [gewollt, dazu, weg]) m.clear();
  const w = l => l[Math.floor(Math.random() * l.length)], s = w(STILE), farben = w(STILE).z, kopf = w(SCHRIFTEN.filter(x => x.art !== "Handschrift"));
  const text = finde(SCHRIFTEN, kopf.paar), ruhigText = text.art === "Display" ? finde(SCHRIFTEN, "hanken") : text;
  setze(repariere(pruefe({...s.z, st: s.id, p: farben.p, i: farben.i, a: farben.a, f: farben.f, hf: kopf.id, tf: ruhigText.id, w: w([400, 600, 700, 800]), gr: w(RASTER).id, he: w(KOPFBEREICHE).id, r: w([0, 0, 8, 20, 32]), fx: [w(EFFEKTE).id, w(EFFEKTE).id]})));
});
$("#breiten").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; breite = +b.dataset.b; $$("#breiten button").forEach(x => x.setAttribute("aria-pressed", x === b)); passeAn(); });
$("#linien").addEventListener("click", e => { const an = e.currentTarget.getAttribute("aria-pressed") !== "true"; e.currentTarget.setAttribute("aria-pressed", an); $(".linien", buehne.inhalt).style.display = an ? "" : "none"; });
document.addEventListener("click", e => {
  const s = e.target.closest("[data-stil]"), f = e.target.closest("[data-fx]") || e.target.closest(".effekt .feld")?.parentElement.querySelector("[data-fx]");
  if (s) { ladeStil(s.dataset.stil); if (!s.closest("#regler")) zumStudio(`Stil „${finde(STILE, s.dataset.stil).name}“ liegt im Baukasten`); }
  if (f) { const id = f.dataset.fx; schalteEffekt(id); if (!f.closest("#regler")) melde(`${finde(EFFEKTE, id).name} ${z.fx.includes(id) ? "liegt im Baukasten" : "ist herausgenommen"}`); }
});
function zumStudio(text) { $("#studio").scrollIntoView(); seiteNr = 0; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; melde(text); }
addEventListener("keydown", e => {
  if ((/input|textarea|select/i.test(e.target.tagName) && e.target.type !== "range") || inBuehne()?.isContentEditable) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); springe(e.shiftKey ? 1 : -1); }
});

/* ============================================================ WEBSEITE BAUEN
   Seiten, Abschnitte, Texte und Fotos. Links die Liste, in der Vorschau direkt am Objekt. */
const ANFASSER = `
[data-teil]{--1:calc(1px/var(--m,1));cursor:default}
[data-teil]:hover{outline:calc(2*var(--1)) dashed color-mix(in srgb,var(--tinte) 45%,transparent);outline-offset:calc(-2*var(--1))}
[data-teil].gewaehlt{outline:calc(3*var(--1)) solid #e2001a;outline-offset:calc(-3*var(--1))}
[data-t]{cursor:text;min-width:1ch;border-radius:calc(2*var(--1));transition:none}
[data-t]:hover,[data-t]:focus{outline:calc(2*var(--1)) solid #e2001a;outline-offset:calc(4*var(--1))}
[data-t]:hover:not(:focus){outline-style:dashed}
[data-t]:empty::before{content:"Text einfügen";opacity:.55}
[data-b]{cursor:pointer}
.bild[data-b]::after{content:"Foto tauschen";position:absolute;inset:auto auto calc(10*var(--1)) calc(10*var(--1));padding:calc(7*var(--1)) calc(11*var(--1));background:#e2001a;color:#fff;font:600 calc(14*var(--1))/1.2 "Inter Tight",Arial,sans-serif;opacity:0;pointer-events:none;z-index:2;mix-blend-mode:normal}
.bild[data-b]:is(:hover,:focus-visible)::after{opacity:1}
.bild[data-b]:not(.hero>*,.aufruf>*){position:relative}
.werkzeug{position:absolute;top:calc(8*var(--1));right:calc(8*var(--1));z-index:30;display:flex;transform:none}
.werkzeug button{display:grid;place-items:center;width:calc(40*var(--1));height:calc(40*var(--1));margin:0;padding:0;border:0;background:#111114;color:#fff;cursor:pointer}
.werkzeug button:hover{background:#e2001a}.werkzeug button:disabled{opacity:.45;background:#111114}
.werkzeug svg{width:calc(18*var(--1));height:calc(18*var(--1));fill:none;stroke:currentColor;stroke-width:2}
@container (max-width:759px){.werkzeug{top:auto;bottom:0;right:0}}`;
const BILDER = {hoch: "M10 16V4M4 10l6-6 6 6", runter: "M10 4v12M4 10l6 6 6-6", doppelt: "M7 7h10v10H7zM13 7V3H3v10h4", weg: "M4 4l12 12M16 4 4 16", neu: "M10 3v14M3 10h14"};
const TATEN = {hoch: "Nach oben", runter: "Nach unten", doppelt: "Duplizieren", neu: "Abschnitt darunter einfügen", weg: "Entfernen"};
const taste = (tat, i, zu, extra = "") => `<button type="button" data-tat="${tat}" data-i="${i}" title="${TATEN[tat]}" aria-label="${TATEN[tat]}"${zu ? " disabled" : ""}${extra}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${BILDER[tat]}"/></svg></button>`;
const malbar = () => baueSeite(z, INHALT, {nr: seiteNr, edit});
const seite = () => WEB.seiten[seiteNr];

/* Jede Änderung ersetzt WEB durch eine neue Fassung. Ab dann gehört der Aufbau dir und wandert nicht mehr mit den drei Fragen mit. */
function bauWeb(tu, {still = false} = {}) {
  const neu = structuredClone(WEB); tu(neu, neu.seiten[seiteNr]); neu.frei = true; WEB = neu;
  if (still) markup = malbar();
  sichere(!still); zeichne(); frischeProben(700);
}
function zeigeSeite(n) { seiteNr = n; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; }

/* Nach jedem Zeichnen: Texte beschreibbar, Fotos erreichbar machen */
function bestuecke() {
  if (!edit) return;
  for (const t of $$("[data-t]", buehne.root)) {
    try { t.contentEditable = "plaintext-only"; } catch { t.contentEditable = "true"; }
    t.spellcheck = false; t.setAttribute("role", "textbox"); t.setAttribute("aria-label", "Text bearbeiten");
  }
  for (const b of $$("[data-b]", buehne.root)) { b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", "Foto tauschen"); }
}
function markiere() {
  $(".werkzeug", buehne.root)?.remove();
  $$("[data-teil]", buehne.root).forEach((t, i) => {
    t.classList.toggle("gewaehlt", edit && i === wahl);
    if (!edit || i !== wahl) return;
    const w = document.createElement("div"), n = seite().teile.length; w.className = "werkzeug"; w.role = "toolbar"; w.ariaLabel = "Abschnitt";
    w.innerHTML = taste("hoch", i, i === 0) + taste("runter", i, i === n - 1) + taste("doppelt", i, n >= HOECHSTENS.teile) + taste("neu", i, n >= HOECHSTENS.teile) + taste("weg", i, n === 1);
    t.append(w);
  });
}
function waehleTeil(i, hin = false) {
  wahl = i; markiere(); zeichneAufbau();
  const t = $$("[data-teil]", buehne.root)[i], r = $(".regler"), zeile = $(`#teileliste [data-zeile="${i}"]`);
  if (hin && t) $("#vorschau").scrollTo({top: Math.max(0, t.offsetTop - 60), behavior: RUHIG ? "auto" : "smooth"});
  if (!hin && zeile && r.scrollHeight > r.clientHeight + 4 && getComputedStyle(r).overflowY === "auto") r.scrollTop += zeile.getBoundingClientRect().top - r.getBoundingClientRect().top - 90;
}
function tat(was, i) {
  const n = {hoch: i - 1, runter: i + 1}[was];
  if (was === "neu") return oeffneTeile(i + 1);
  if (n !== undefined) { wahl = n; bauWeb((w, s) => s.teile.splice(n, 0, ...s.teile.splice(i, 1))); }
  if (was === "doppelt") { wahl = i + 1; bauWeb((w, s) => s.teile.splice(i + 1, 0, {...structuredClone(s.teile[i]), k: w.lauf++})); }
  if (was === "weg") { wahl = -1; bauWeb((w, s) => s.teile.splice(i, 1)); melde("Abschnitt entfernt. Mit Rückgängig holst du ihn zurück."); }
  if (wahl >= 0) waehleTeil(wahl, true);
}

/* ---------- Liste links ---------- */
const auswahl = (name, attr, werte, jetzt) => `<label>${name}<select ${attr}>${werte.map(([w, t]) => `<option value="${esc(w)}"${String(w) === String(jetzt) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
function einstellungen(t, i) {
  const art = finde(TEILE, t.t), anzahl = art.n && (t.n || art.n[1]), ziele = [["", "Automatisch"], ...WEB.seiten.map(s => [s.k, s.n])];
  const links = edit ? $$("a[data-t]", $$("[data-teil]", buehne.root)[i] || buehne.inhalt) : [];
  return `<div class="einstellung">
    ${art.v ? auswahl("Variante", 'data-e="v"', art.v.map((n, k) => [k, n]), t.v) : ""}${t.t === "kopfbild" ? auswahl("Aufbau", 'data-kopf="1"', KOPFBEREICHE.map(k => [k.id, k.name]), z.he) : ""}
    <div><span class="feldname">Untergrund</span><div class="gruende">${GRUENDE.map((n, k) => `<button type="button" data-grund="${k}" aria-pressed="${k === t.g}" title="${n}" aria-label="Untergrund ${n}" data-css="background:#${z["pfia"[k]]}"></button>`).join("")}</div></div>
    ${art.n ? `<div><span class="feldname">Anzahl</span><div class="zaehler"><button type="button" data-zahl="-1" aria-label="Weniger"${anzahl <= art.n[0] ? " disabled" : ""}>−</button><output>${anzahl}</output><button type="button" data-zahl="1" aria-label="Mehr"${anzahl >= art.n[2] ? " disabled" : ""}>+</button></div></div>` : ""}
    ${links.length ? `<details><summary>Links</summary>${links.map(a => auswahl(`„${esc(a.textContent || "leer")}“${a.closest(".karte") ? ` bei „${esc($("h3", a.closest(".karte"))?.textContent || "")}“` : ""} führt zu`, `data-ziel="${a.dataset.t}"`, ziele, t.l[a.dataset.t] ?? "")).join("")}</details>` : ""}
  </div>`;
}
function zeichneAufbau() {
  const sn = WEB.seiten.length, tn = seite().teile.length;
  const tippt = document.activeElement?.matches?.("#aufbau input");
  $("#seitenreiter").innerHTML = WEB.seiten.map((s, i) => `<button type="button" role="tab" data-nr="${i}" aria-selected="${i === seiteNr}">${esc(s.n)}</button>`).join("");
  $("#seite-neu").hidden = sn >= HOECHSTENS.seiten; $("#teil-neu").disabled = tn >= HOECHSTENS.teile;
  if (tippt) return;
  const offen = !!$("#teileliste details[open]"), aktiv = document.activeElement?.closest?.("#aufbau") && document.activeElement;
  const merker = aktiv && [["i", "tat"], ["grund"], ["zahl"], ["e"], ["ziel"], ["kopf"], ["nr"]].map(l => l.every(k => k in aktiv.dataset) && l.map(k => `[data-${k}="${aktiv.dataset[k]}"]`).join("")).find(Boolean), inSeiten = aktiv?.closest?.("#seitenliste");
  $("#seitenliste").innerHTML = WEB.seiten.map((s, i) => `<li data-zeile="${i}"${i ? ' draggable="true"' : ""}><div class="zeile"><button type="button" class="wahl" data-nr="${i}" aria-current="${i === seiteNr}">${esc(s.n)}</button>${i === seiteNr && i ? taste("hoch", i, i === 1) + taste("runter", i, i === sn - 1) + taste("weg", i) : ""}</div>${i === seiteNr ? `<div class="einstellung"><label>Name der Seite<input type="text" id="seitenname" maxlength="30" value="${esc(s.n)}"></label></div>` : ""}</li>`).join("");
  $("#teiletitel").textContent = "Abschnitte auf „" + seite().n + "“";
  setzHTML($("#teileliste"), seite().teile.map((t, i) => `<li data-zeile="${i}" draggable="true"${i === wahl ? ' class="gewaehlt"' : ""}><div class="zeile"><button type="button" class="wahl" data-teilwahl="${i}" aria-expanded="${i === wahl}">${finde(TEILE, t.t).name}</button>${i === wahl ? ["hoch", "runter", "doppelt", "weg"].map(a => taste(a, i, {hoch: i === 0, runter: i === tn - 1, doppelt: tn >= HOECHSTENS.teile, weg: tn === 1}[a])).join("") : ""}</div>${i === wahl ? einstellungen(t, i) : ""}</li>`).join(""));
  if (offen && $("#teileliste details")) $("#teileliste details").open = true;
  if (merker) ($((inSeiten ? "#seitenliste " : "#teileliste ") + merker) || $(`${inSeiten ? "#seitenliste" : "#teileliste"} .gewaehlt .wahl, #seitenliste [aria-current=true]`))?.focus({preventScroll: true});
}
$("#seitenvorlagen").innerHTML = [...Object.keys(VORLAGEN).filter(n => n !== "Startseite"), "Leere Seite"].map(n => `<button type="button" data-vorlage="${n}">${n}</button>`).join("");
$("#seitenvorlagen").addEventListener("click", e => {
  const v = e.target.closest("[data-vorlage]")?.dataset.vorlage; if (!v || WEB.seiten.length >= HOECHSTENS.seiten) return;
  $("#seite-neu").open = false; const n = WEB.seiten.length;
  seiteNr = n; wahl = -1; bauWeb(w => { neueSeite(w, v === "Leere Seite" ? "Neue Seite" : v, v); if (v === "Leere Seite") w.seiten[n].teile.length = 2; });
  $("#vorschau").scrollTop = 0; $("#seitenname").focus(); $("#seitenname").select();
});
$("#seitenreiter").addEventListener("click", e => { const b = e.target.closest("[data-nr]"); if (b) { const n = +b.dataset.nr; zeigeSeite(n); $(`#seitenreiter [data-nr="${n}"]`).focus({preventScroll: true}); } });
function schiebeSeite(von, nach) {
  const offen = seite().k, n = Math.max(1, Math.min(WEB.seiten.length - 1, nach));
  bauWeb(w => { w.seiten.splice(n, 0, ...w.seiten.splice(von, 1)); seiteNr = w.seiten.findIndex(s => s.k === offen); });
}
$("#seitenliste").addEventListener("click", e => {
  const nr = e.target.closest("[data-nr]"), t = e.target.closest("[data-tat]");
  if (nr) return zeigeSeite(+nr.dataset.nr);
  if (!t) return; const i = +t.dataset.i;
  if (t.dataset.tat === "weg") { seiteNr = i - 1; wahl = -1; bauWeb(w => w.seiten.splice(i, 1)); melde("Seite entfernt. Mit Rückgängig holst du sie zurück."); }
  else schiebeSeite(i, i + (t.dataset.tat === "hoch" ? -1 : 1));
});
$("#seitenliste").addEventListener("input", e => { if (e.target.id !== "seitenname") return; const n = e.target.value.trim() || "Seite"; bauWeb((w, s) => { s.n = n; }, {still: true}); buehne.inhalt.innerHTML = markup; nachZeichnen(); $("#teiletitel").textContent = "Abschnitte auf „" + n + "“"; });
$("#seitenliste").addEventListener("focusout", e => { if (e.target.id === "seitenname") setTimeout(zeichneAufbau); });
$("#seitenliste").addEventListener("keydown", e => { if (e.target.id === "seitenname" && e.key === "Enter") e.target.blur(); });

$("#teileliste").addEventListener("click", e => {
  const w = e.target.closest("[data-teilwahl]"), t = e.target.closest("[data-tat]"), g = e.target.closest("[data-grund]"), n = e.target.closest("[data-zahl]"), art = () => finde(TEILE, seite().teile[wahl].t);
  if (w) return waehleTeil(+w.dataset.teilwahl === wahl ? -1 : +w.dataset.teilwahl, true);
  if (t) return tat(t.dataset.tat, +t.dataset.i);
  if (g) bauWeb((x, s) => { s.teile[wahl].g = +g.dataset.grund; });
  if (n) { const [min, vor, max] = art().n; bauWeb((x, s) => { const p = s.teile[wahl]; p.n = Math.min(max, Math.max(min, (p.n || vor) + +n.dataset.zahl)); }); }
});
$("#teileliste").addEventListener("change", e => {
  const {e: feld, ziel, kopf} = e.target.dataset, w = e.target.value;
  if (kopf) return waehle({he: w});
  if (feld === "v") bauWeb((x, s) => { s.teile[wahl].v = +w; });
  if (ziel) bauWeb((x, s) => { if (w === "") delete s.teile[wahl].l[ziel]; else s.teile[wahl].l[ziel] = +w; });
});
/* Ziehen mit der Maus. Tastatur und Touch nutzen die Pfeile. */
let gezogen = null;
for (const [liste, tu] of [["#teileliste", (a, b) => { wahl = b; bauWeb((w, s) => s.teile.splice(b, 0, ...s.teile.splice(a, 1))); waehleTeil(b, true); }], ["#seitenliste", schiebeSeite]]) {
  const l = $(liste), reihe = e => e.target.closest?.("[data-zeile]");
  l.addEventListener("dragstart", e => { gezogen = {l, von: +reihe(e).dataset.zeile}; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); });
  l.addEventListener("dragover", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); r.classList.add("ziel"); r.classList.toggle("danach", +r.dataset.zeile > gezogen.von); });
  l.addEventListener("drop", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); const nach = +r.dataset.zeile; if (nach !== gezogen.von) tu(gezogen.von, nach); });
  l.addEventListener("dragend", () => { gezogen = null; $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); });
}
$$("[data-tafel]").forEach(b => b.addEventListener("click", () => $$("[data-tafel]").forEach(x => { x.setAttribute("aria-selected", x === b); $("#" + x.dataset.tafel).hidden = x !== b; })));
$("#web-neu").addEventListener("click", () => { WEB = vorlageWeb(brief); seiteNr = 0; wahl = -1; sichere(); zeichne(); frischeProben(0); melde("Aufbau zurückgesetzt. Mit Rückgängig holst du ihn zurück."); });

/* ---------- Direkt in der Vorschau ---------- */
function tippe(el) {
  const i = +el.closest("[data-teil]").dataset.teil, k = el.dataset.t, t = el.innerText.replace(/\u00a0/g, " ").replace(/\r/g, "").replace(/\n$/, "").slice(0, 900), h1 = el.closest("h1");
  if (h1) h1.dataset.text = t;
  bauWeb((w, s) => { s.teile[i].x[k] = t; }, {still: true});
}
buehne.root.addEventListener("input", e => { const el = e.target.closest?.("[data-t]"); if (el) tippe(el); });
buehne.root.addEventListener("focusin", e => { const t = e.target.closest?.("[data-t]")?.closest("[data-teil]"); if (t && +t.dataset.teil !== wahl) waehleTeil(+t.dataset.teil); });
buehne.root.addEventListener("focusout", e => {
  const el = e.target.closest?.("[data-t]"); if (!el) return;
  if (!el.innerText.trim() && el.innerHTML) { el.textContent = ""; tippe(el); }
  const h1 = el.closest("h1"); if (h1) h1.className = masse(el.innerText, z, +h1.dataset.platz).slice(8, -1);
  sichere();
});
buehne.root.addEventListener("keydown", e => {
  const el = e.target.closest?.("[data-t]"), b = e.target.closest?.("[data-b]");
  if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); b.click(); }
  if (el && (e.key === "Escape" || (e.key === "Enter" && !el.matches("p")))) { e.preventDefault(); e.stopPropagation(); el.blur(); }
});
buehne.root.addEventListener("keyup", e => { if (e.key === " " && e.target.closest?.("summary [data-t]")) e.preventDefault(); });
buehne.root.addEventListener("paste", e => { const el = e.target.closest?.("[data-t]"); if (!el || el.contentEditable === "plaintext-only") return; e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); });
buehne.root.addEventListener("click", e => {
  const a = e.target.closest("a"), f = e.target.closest("[data-b]"), t = e.target.closest("[data-teil]"), w = e.target.closest("[data-tat]");
  if (a?.dataset.seite) return zeigeSeite(WEB.seiten.findIndex(s => s.k === +a.dataset.seite));
  if (!edit) {
    const n = a ? [...dateien(WEB).values()].indexOf(a.getAttribute("href")) : -1;
    if (n >= 0) zeigeSeite(n); else if (a && /^(impressum|datenschutz)/.test(a.getAttribute("href"))) melde("Diese Seite ist im fertigen Paket dabei");
    return;
  }
  if (e.target.closest(".fragen summary")) e.preventDefault();
  if (w) return tat(w.dataset.tat, +w.dataset.i);
  if (!t) return;
  if (+t.dataset.teil !== wahl) waehleTeil(+t.dataset.teil);
  if (f) oeffneFoto(+t.dataset.teil, f.dataset.b);
});
$("#probelauf").addEventListener("click", e => { edit = !edit; wahl = -1; e.currentTarget.setAttribute("aria-pressed", !edit); zeichne(); });
function schalteGross(an) { $(".buehne").classList.toggle("voll", an); document.documentElement.classList.toggle("fest", an); $("#gross").setAttribute("aria-pressed", an); passeAn(); }
$("#gross").addEventListener("click", () => schalteGross(!$(".buehne").classList.contains("voll")));
addEventListener("keydown", e => { if (e.key === "Escape" && $(".buehne.voll") && !$("dialog[open]")) schalteGross(false); });

/* ---------- Abschnitt hinzufügen ---------- */
let einfuegen = 0;
$("#teilwahl").innerHTML = TEILE.map(t => `<button type="button" data-neu="${t.id}"><span class="teilbild"><div></div></span><b>${t.name}</b></button>`).join("");
const teilproben = $$("[data-neu]").map(b => { const d = $("div", b); d.inert = true; return {b, d, v: schatten(d)}; });
function oeffneTeile(stelle) {
  if (seite().teile.length >= HOECHSTENS.teile) return;
  einfuegen = stelle; $("#teildialog").showModal(); $("#teildialog").scrollTop = 0;
  const ruhig = {...z, fx: []}, css = baueCSS(ruhig) + ".kopf,.fuss{display:none!important}.hero{min-height:0}";
  for (const {b, d, v} of teilproben) {
    const web = {lauf: 7, seiten: [{k: 0, n: "Seitentitel", teile: []}]}; web.seiten[0].teile = [neuerTeil(web, b.dataset.neu)];
    v.css.textContent = css; v.inhalt.innerHTML = baueSeite(ruhig, INHALT, {web, kurz: true}); d.style.transform = `scale(${d.parentElement.clientWidth / 1100})`;
  }
}
$("#teil-neu").addEventListener("click", () => oeffneTeile(wahl >= 0 ? wahl + 1 : seite().teile.length));
$("#teilwahl").addEventListener("click", e => {
  const b = e.target.closest("[data-neu]"); if (!b) return;
  $("#teildialog").close(); wahl = einfuegen;
  bauWeb((w, s) => s.teile.splice(einfuegen, 0, neuerTeil(w, b.dataset.neu))); waehleTeil(einfuegen, true);
});
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-zu]")) d.close(); }));

/* ---------- Fotos ---------- */
let eigeneDa = null; /* erledigt, sobald eigene Fotos geladen sind */
let fotoZiel = null, thema = "";
const MEINE = "meine", GRAFIK = "grafik";
function oeffneFoto(i, k) {
  fotoZiel = {i, k}; const t = seite().teile[i], jetzt = t.b[k];
  thema = EIGENE.has(jetzt) ? MEINE : z.fo === "grafik" ? GRAFIK : FOTOS.some(f => f.b.includes(brief.branche)) ? brief.branche : FOTOS.length ? "alle" : GRAFIK;
  zeichneFotos(); $("#fotodialog").showModal();
}
function zeichneFotos() {
  const t = seite().teile[fotoZiel.i], k = fotoZiel.k, jetzt = fotoVon(z, INHALT, t, k, t.t === "team" ? "person" : "", seite());
  const themen = [EIGENE.size && [MEINE, "Meine Fotos"], ...BRANCHEN.filter(b => FOTOS.some(f => f.b.includes(b.id))).map(b => [b.id, b.name]), FOTOS.some(f => f.b.includes("alle")) && ["alle", "Allgemein"], [GRAFIK, "Grafik"]].filter(Boolean);
  $("#fotothemen").innerHTML = themen.map(([id, n]) => `<button type="button" data-thema="${id}" aria-pressed="${id === thema}">${n}</button>`).join("");
  const kachel = (id, innen, name) => `<button type="button" data-foto="${id}" aria-pressed="${id === jetzt}" aria-label="${esc(name)}">${innen}</button>`;
  setzHTML($("#fotowahl"), thema === MEINE ? [...EIGENE].map(([id, f], n) => kachel(id, `<img src="${f.url}" alt="">`, `Eigenes Foto ${n + 1}`)).join("")
    : thema === GRAFIK ? [0, 1, 2, 3, 4, 5, 6].map(n => kachel("motiv-" + n, `<span data-css="--akzent:#${z.a};--tinte:#${z.i};--papier:#${z.p};background:#${z.f}">${motiv(n)}</span>`, `Grafik ${n + 1}`)).join("")
    : FOTOS.filter(f => f.b.includes(thema)).map(f => kachel(f.id, `<img src="${quelle(`fotos/klein/${f.id}.webp`)}" alt="" loading="lazy">`, f.d)).join(""));
  $("#foto-alt").value = t.x["a" + k] ?? finde(FOTOS, jetzt)?.d ?? ""; $("#foto-alt").disabled = /^motiv/.test(jetzt);
}
/* Ein neues Foto bringt seine eigene Beschreibung mit. */
const setzeFoto = id => { const {i, k} = fotoZiel; bauWeb((w, s) => { s.teile[i].b[k] = id; delete s.teile[i].x["a" + k]; }); };
$("#fotothemen").addEventListener("click", e => { const b = e.target.closest("[data-thema]"); if (b) { thema = b.dataset.thema; zeichneFotos(); $(`[data-thema="${thema}"]`).focus(); } });
$("#fotowahl").addEventListener("click", e => { const b = e.target.closest("[data-foto]"); if (b) { setzeFoto(b.dataset.foto); $("#fotodialog").close(); } });
$("#foto-alt").addEventListener("input", e => { const {i, k} = fotoZiel; bauWeb((w, s) => { s.teile[i].x["a" + k] = e.target.value; }); });
$("#foto-datei").addEventListener("change", async e => {
  const d = e.target.files[0]; e.target.value = ""; if (!d) return;
  if (!/^image\/(png|jpeg|webp)$/.test(d.type)) return melde("Bitte ein Foto als JPG, PNG oder WebP wählen");
  if (d.size > 40e6) return melde("Das Foto ist größer als 40 MB");
  try {
    const id = "eigen-" + Array.from(crypto.getRandomValues(new Uint8Array(8)), b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
    await nimmFoto(id, d); setzeFoto(id); thema = MEINE; zeichneFotos(); $("#foto-alt").focus(); melde("Foto eingesetzt");
  } catch { melde("Dieses Foto lässt sich nicht lesen"); }
});
/* Neu zeichnen macht die Datei klein und entfernt alles Unsichtbare darin, auch den Aufnahmeort. */
async function nimmFoto(id, datei) {
  const url = URL.createObjectURL(datei);
  try {
    const b = new Image(); b.src = url; await b.decode();
    let blob; const c = document.createElement("canvas");
    for (const [kante, guete] of [[1600, .84], [1600, .72], [1300, .7], [1000, .66]]) {
      const m = Math.min(1, kante / Math.max(b.naturalWidth, b.naturalHeight)); c.width = Math.max(1, Math.round(b.naturalWidth * m)); c.height = Math.max(1, Math.round(b.naturalHeight * m));
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
      blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", guete)); if (!blob) throw new Error("leer"); if (blob.size < 380e3) break;
    }
    EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); const daten = await blob.arrayBuffer(); await lager("readwrite", s => s.put({id, daten}));
  } finally { URL.revokeObjectURL(url); }
}
/* Fotos liegen in der Datenbank des Browsers, für localStorage wären sie zu groß. Fehlt sie, gelten sie bis zum Neuladen.
   Gespeichert werden die reinen Daten, denn Safari legt in privaten Fenstern keine Blobs ab. */
const lager = (art, tu) => new Promise(ok => { try {
  const o = indexedDB.open("web-baukasten", 1); o.onupgradeneeded = () => o.result.createObjectStore("fotos", {keyPath: "id"}); o.onerror = o.onblocked = () => ok(null);
  o.onsuccess = () => { try { const t = o.result.transaction("fotos", art), r = tu(t.objectStore("fotos")); t.oncomplete = () => { ok(r.result); o.result.close(); }; t.onerror = t.onabort = () => ok(null); } catch { ok(null); } };
} catch { ok(null); } });
async function ladeEigene() {
  const da = await lager("readonly", s => s.getAll()) || [], gebraucht = JSON.stringify([WEB, holeJSON("handbuch-bestellung")]);
  for (const {id, daten, blob: alt} of da) {
    if (!FOTOKENNUNG.test(id) || !(daten || alt)) continue;
    const blob = alt || new Blob([daten], {type: "image/jpeg"});
    if (gebraucht.includes(id)) EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); else lager("readwrite", s => s.delete(id));
  }
  if (EIGENE.size) { zeichne(); frischeProben(0); }
}
/*#werkstatt*/
/* Anhang einer Kundenmail: Der Dateiname sagt, wohin das Bild gehört. */
async function nimmBild(d) {
  const id = d.name.match(/^eigen-[a-z0-9]{8}/)?.[0];
  try {
    if (id && JSON.stringify(WEB).includes(id)) { await nimmFoto(id, d); zeichne(); return true; }
    if (/^logo/.test(d.name)) { const url = URL.createObjectURL(d), b = new Image(); b.src = url; await b.decode(); setzeLogo(liesLogo(b)); URL.revokeObjectURL(url); return true; }
  } catch {}
  return false;
}
/*#ende*/

/* ---------- Export ---------- */
/*#werkstatt*/
function zeichneCode() {
  $$("[data-form]").forEach(b => { const an = b.dataset.form === form; b.setAttribute("aria-selected", an); b.tabIndex = an ? 0 : -1; });
  $("#code").textContent = FORMATE[form][1](z);
}
$("#reiter").addEventListener("click", e => { const b = e.target.closest("[data-form]"); if (b) { form = b.dataset.form; zeichneCode(); $("#code").scrollTop = 0; } });
$("#reiter").addEventListener("keydown", e => {
  const n = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!n) return;
  const k = Object.keys(FORMATE); form = k[(k.indexOf(form) + n + k.length) % k.length]; zeichneCode(); $(`[data-form="${form}"]`).focus();
});
$("#code-kopieren").addEventListener("click", () => kopiere($("#code").textContent, `${form} kopiert`));
$("#code-laden").addEventListener("click", () => ladeText($("#code").textContent, FORMATE[form][0]));
/*#ende*/
/* In einer eingebetteten Vorschau hat die Seite keine eigene Adresse, dann genügt der Code. */
const EINGEBETTET = !/^(https?|file):$/.test(location.protocol);
const linkZum = () => (/^http/.test(location.protocol) ? location.href.split("#")[0] + "#" : "") + (KUNDE ? kundencode(z) : rezept(z)) + "~" + webCode(WEB, INHALT);
/*#werkstatt*/
$("#link").addEventListener("click", () => kopiere(linkZum(), "Link kopiert"));
$("#paket").addEventListener("click", async () => {
  const b = $("#paket"); b.disabled = true;
  const {dateien: teile, fehlt} = await packe({z, web: WEB, m: {...INHALT, ablage: brief.ablage}, hole: holeDatei});
  for (const n of ["KI-Prompt", "Tokens"]) teile.push({name: "werkstatt/" + FORMATE[n][0], daten: new TextEncoder().encode(FORMATE[n][1](z))});
  lade(baueZip(teile), "webseite.zip");
  $("#paket-info").textContent = fehlt.length ? `Das Paket ist geladen, aber es fehlen: ${fehlt.join(", ")}. Der Browser gibt Dateien nicht frei, wenn die Seite direkt von der Festplatte geöffnet ist.` : `Das Paket enthält ${WEB.seiten.length} Seiten in ${teile.length} Dateien. Vor der Weitergabe den Ordner werkstatt löschen.`;
  b.disabled = false;
});
/*#ende*/
/* ============================================================ KAPITEL */
/* Stile */
$("#stilliste").innerHTML = STILE.map(s => `<article class="stil"><button type="button" class="probe" data-stil="${s.id}" aria-label="${s.name} in den Baukasten legen"><div></div></button><h3>${s.name}</h3>${s.text ? `<p>${s.text}</p>` : ""}<dl><dt>Passt zu</dt><dd>${s.gut}</dd>${""/*#werkstatt*/ + `<dt>Eher nicht für</dt><dd>${s.nicht}</dd><dt>Schriften</dt><dd>${[...new Set([s.z.hf, s.z.tf])].map(i => finde(SCHRIFTEN, i).name).join(" und ")}</dd>`/*#ende*/}</dl></article>`).join("");
const proben = [];
const probenmass = new ResizeObserver(l => l.forEach(({target: t}) => { const d = t.firstElementChild, m = t.clientWidth / 1200; d.style.transform = `scale(${m})`; t.style.setProperty("--fahrt", Math.max(0, d.offsetHeight * m - t.clientHeight)); }));
const probenwache = new IntersectionObserver(l => l.forEach(e => {
  if (!e.isIntersecting) return; probenwache.unobserve(e.target);
  const v = schatten(e.target.firstElementChild); e.target.firstElementChild.inert = true;
  const male = () => { const s = mitLogofarbe(ausStil(e.target.dataset.stil)); v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s, INHALT, {kurz: true}); };
  male(); proben.push(male);
  probenmass.observe(e.target); document.fonts.ready.then(() => { probenmass.unobserve(e.target); probenmass.observe(e.target); });
}), {rootMargin: "900px"});
$$(".probe[data-stil]").forEach(p => probenwache.observe(p));

/* Schriften */
let art = "Alle";
$("#schriftart").innerHTML = ["Alle", ...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<button type="button">${a}</button>`).join("");
setzHTML($("#schriftliste"), SCHRIFTEN.map(s => `<article class="schrift" data-art="${s.art}"><p class="muster" data-css="font-family:'${s.name}',${s.ersatz.replace(/"/g, "'")}"></p><div><h3>${s.name}</h3>${s.text ? `<p>${s.text}</p>` : ""}<p><span data-css="color:var(--leise-h)">Passt zu:</span> ${s.gut}</p><div class="marken"><button type="button" data-als="hf" data-s="${s.id}">Als Überschrift</button><button type="button" data-als="tf" data-s="${s.id}">Als Fließtext</button><button type="button" data-als="paar" data-s="${s.id}">Paar mit ${finde(SCHRIFTEN, s.paar).name}</button></div></div></article>`).join(""));
function zeichneSchriften() {
  const g = $("#pg").value, w = +$("#ps").value, t = $("#probe").value || "Lorem ipsum";
  $("#o-pg").textContent = g + " px"; $("#o-ps").textContent = w;
  $$(".schrift").forEach((a, n) => { const m = $(".muster", a), s = SCHRIFTEN[n]; m.textContent = t; m.style.setProperty("--gr", g + "px"); m.style.fontSize = g + "px"; m.style.fontWeight = staerke(s, w); a.hidden = art !== "Alle" && s.art !== art; });
  $$("#schriftart button").forEach(b => b.setAttribute("aria-pressed", b.textContent === art));
}
for (const i of ["probe", "pg", "ps"]) $("#" + i).addEventListener("input", zeichneSchriften);
$("#schriftart").addEventListener("click", e => { if (e.target.matches("button")) { art = e.target.textContent; zeichneSchriften(); } });
$("#schriftliste").addEventListener("click", e => {
  const b = e.target.closest("[data-als]"); if (!b) return; const s = finde(SCHRIFTEN, b.dataset.s);
  /* Beim Paar übernimmt die auffälligere Schrift die Überschrift. */
  const rang = x => ["Mono", "Grotesk", "Serife", "Handschrift", "Display"].indexOf(x.art), p = finde(SCHRIFTEN, s.paar);
  const [k, t] = rang(s) >= rang(p) ? [s, p] : [p, s];
  waehle(b.dataset.als === "paar" ? {hf: k.id, tf: t.id} : {[b.dataset.als]: s.id});
  melde(b.dataset.als === "paar" ? `${k.name} und ${t.name} liegen im Baukasten` : `${s.name} liegt im Baukasten`);
});

/* Raster */
let rasterId = "bento";
const BLOCK = `.seite{container-type:inline-size;--radius:0}.raster>*{display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:var(--zelle,112px);padding:14px;background:var(--tinte-h);color:var(--grund);font:400 15px/1.35 "Inter Tight",Arial,sans-serif}.raster>*:first-child{background:#e2001a;color:#fff}.raster b{font-size:26px;line-height:1;letter-spacing:-.03em}.raster p{margin:0}`;
const rasterRegler = () => ({sp: +$("#rs").value});
function rasterBau(v, id, opt, raum, klein) {
  v.css.textContent = BLOCK + `.seite{--raum:${raum}px;--zelle:${klein ? 190 : 112}px}` + rasterCSS(id, opt).replace("minmax(15rem,auto)", klein ? "190px" : "minmax(9.5rem,auto)").replace("gap:3px", klein ? "gap:20px" : "gap:3px").replace("gap:0", klein ? "gap:0 14px" : "gap:0") + (id === "mauer" ? ".raster>:nth-child(3n+1){min-height:210px}.raster>:nth-child(3n){min-height:150px}" : "") + (id === "asym" || id === "split" || id === "spalten" || id === "auto" || id === "versatz" ? `.raster>*{min-height:${klein ? 250 : 180}px}` : "");
}
const zellen = klein => `<div class="seite"><div class="raster">${KARTEN.map((k, n) => klein ? "<div></div>" : `<div><b>${n + 1}</b><p>${k[1]}</p></div>`).join("")}</div></div>`;
const demo = schatten($("#rasterdemo")); demo.inhalt.innerHTML = zellen(false);
$("#rasterwahl").innerHTML = RASTER.map(r => `<button type="button" data-raster="${r.id}"><span aria-hidden="true"><div></div></span>${r.name}</button>`).join("");
$$("[data-raster]").forEach(b => { const v = schatten($("div", b)); v.inhalt.innerHTML = zellen(true); rasterBau(v, b.dataset.raster, {sp: 3}, 28, true); });
function zeichneRaster() {
  const r = finde(RASTER, rasterId), o = rasterRegler(), raum = +$("#ra").value;
  $("#l-rs").hidden = r.fest;
  $("#o-rb").textContent = $("#rb").value + " %"; $("#o-ra").textContent = raum + " px"; $("#o-rs").textContent = o.sp;
  $("#rasterdemo").style.width = $("#rb").value + "%";
  rasterBau(demo, rasterId, o, raum);
  $("#rastertext").innerHTML = `<h3>${r.name}</h3>${r.text ? `<p>${r.text}</p>` : ""}<dl><dt>Gut für</dt><dd>${r.gut}</dd>${r.nicht ? `<dt>Nicht für</dt><dd>${r.nicht}</dd>` : ""}</dl>`;
  /*#werkstatt*/$("#rastercode").textContent = `/* Das umgebende Element braucht: container-type:inline-size */\n:root{--raum:${raum}px}\n${rasterCSS(rasterId, o)}`;/*#ende*/
  $$("[data-raster]").forEach(b => b.setAttribute("aria-pressed", b.dataset.raster === rasterId));
}
$("#rasterwahl").addEventListener("click", e => { const b = e.target.closest("[data-raster]"); if (b) { rasterId = b.dataset.raster; zeichneRaster(); } });
for (const i of ["rb", "ra", "rs"]) $("#" + i).addEventListener("input", zeichneRaster);
$("#raster-nutzen").addEventListener("click", () => { waehle({gr: rasterId, sp: rasterRegler().sp, d: +$("#ra").value}); zumStudio(`Raster „${finde(RASTER, rasterId).name}“ liegt im Baukasten`); });

/* Effekte: jedes Beispiel nutzt die Farben eines Stils, der diesen Effekt mitbringt */
const DEMOS = {
  karte: () => `<div class="mitte"><article class="karte">${bild(1)}<div class="karte-text"><h3>Lorem ipsum</h3><a class="verweis" href="#">Dolor sit</a></div></article></div>`,
  links: () => `<div class="mitte"><header class="kopf"><nav data-css="display:flex"><a href="#">Lorem</a><a href="#">Ipsum</a><a href="#">Dolor</a></nav></header></div>`,
  knopf: () => `<div class="mitte"><a class="knopf" href="#">Lorem ipsum</a></div>`,
  titel: () => `<div class="mitte"><h1 data-text="Lorem ipsum"><span>Lorem ipsum</span></h1></div>`,
  flaeche: () => `<section class="hero mitte"><h1 data-text="Lorem ipsum"><span>Lorem ipsum</span></h1></section>`,
  scroll: e => e.id === "parallax" ? `<section class="hero mitte">${bild(2)}<h1><span>Lorem ipsum</span></h1></section>` : `<div class="mitte drei">${[0, 1, 2].map(n => `<article class="karte">${bild(n)}<div class="karte-text"><b>Lorem</b></div></article>`).join("")}</div>`,
  band: () => `<div class="mitte">${BAND}</div>`
};
const DEMOCSS = `.seite{height:290px;overflow:hidden}.mitte.mitte{height:290px;display:grid;place-content:center;justify-items:center;padding:20px;min-height:0}.mitte h1{font-size:3.4rem;text-align:center}.mitte .karte{width:230px}.mitte .bild{aspect-ratio:3/2}.mitte .kopf{background:none;border:0}.mitte .knopf{font-size:1.25rem}.mitte nav a{font:700 1.5rem var(--text)}.mitte .band{width:100cqi;font-size:2rem}.mitte.drei{grid-template-columns:repeat(3,96px);gap:12px;align-items:center}.drei .karte{width:auto}.drei .karte-text{padding:10px}.hero.mitte>.bild{position:absolute;width:190px;aspect-ratio:1;left:50%;top:50%;margin:-95px;border-radius:50%}.hero.mitte h1{position:relative}`;
$("#effektliste").innerHTML = EFFEKTE.map(e => `<article class="effekt" data-id="${e.id}"><div class="feld" data-demo="${e.id}"></div><h3>${e.name}</h3>${""/*#werkstatt*/ + `<p>${e.text}</p><p class="tipp">${e.tipp}</p>`/*#ende*/}<div class="marken"><button type="button" data-fx="${e.id}" aria-label="${e.name} im Baukasten"></button>${""/*#werkstatt*/ + `<button type="button" data-code="${e.id}">Code ansehen</button>`/*#ende*/}</div></article>`).join("");
$$("[data-demo]").forEach(d => {
  const e = finde(EFFEKTE, d.dataset.demo), s = finde(STILE, {korn: "plakat", linie: "pop", marker: "bento"}[e.id]) || STILE.find(s => s.z.fx.includes(e.id)), v = schatten(d);
  const zs = pruefe({...s.z, st: s.id, he: "plakat", fx: [e.id], d: 20});
  v.css.textContent = baueCSS(zs) + (e.id === "parallax" ? ".hero .bild{display:block}.hero .bild path,.hero .bild circle{fill:var(--akzent)}" : "") + DEMOCSS;
  setzHTML(v.inhalt, `<div class="seite">${DEMOS[e.demo](e)}</div>`);
  $$("a", v.root).forEach(a => a.tabIndex = -1);
  v.effekte([e.id]);
  if (e.id === "einblenden") d.addEventListener("pointerenter", () => { $$(".karte", v.root).forEach(k => k.classList.remove("kommt")); v.effekte([e.id]); });
});
/*#werkstatt*/
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-code]"); if (!b) return; const e = finde(EFFEKTE, b.dataset.code);
  $("#cd-titel").textContent = e.name; $("#cd-text").textContent = e.tipp;
  $("#cd-code").textContent = `/* CSS. --akzent, --tinte, --papier, --flaeche sind die Farben deiner Seite. */\n${e.css}` + (e.js ? `\n\n/* JavaScript, am Ende der Seite einbinden */\n${effektJS(e)}` : "");
  $("#codedialog").showModal();
});
$("#cd-zu").addEventListener("click", () => $("#codedialog").close());
$("#codedialog").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
/*#ende*/
/* ============================================================ SICHERHEIT */
/*#werkstatt*/
const code = (art, c) => `<section class="halb ${art}"><h4>${esc(c.label)}</h4><pre tabindex="0">${esc(c.code)}</pre></section>`;
const genau = e => `
<section><h4>So erkennst du es</h4><p>${esc(e.symptom)}</p></section><section><h4>Warum die KI das tut</h4><p>${esc(e.why)}</p></section><section><h4>Was passieren kann</h4><p>${esc(e.risk)}</p></section>
${code("falsch", e.bad)}${code("richtig", e.good)}
<section class="halb check"><h4>Schnelltest</h4><p>${esc(e.check)}</p></section><section class="halb"><h4>Satz für deinen Prompt</h4><p id="satz-${e.anchor}">${esc(e.prompt)}</p><div class="marken" data-css="margin-top:10px"><button type="button" data-kopiere="#satz-${e.anchor}">Kopieren</button></div></section>`;
/*#ende*/
setzHTML($("#hblist"), HANDBUCH.map(e => `<details class="hb" id="${e.anchor}"><summary><span>${esc(e.id.replace("—", " "))}</span><b>${esc(e.title)}</b><span>${e.zone}</span><span class="${e.sev}">${e.sev}</span></summary><div>${KUNDE ? `<section class="ganz"><h4>Was passieren kann</h4><p>${esc(e.risk)}</p></section>` : ""}${""/*#werkstatt*/ + genau(e)/*#ende*/}</div></details>`).join(""));
const volltext = HANDBUCH.map(e => Object.values(e).map(w => w.code || w).join(" ").toLowerCase());
const gewaehlt = new Set();
$("#funktionsfilter").innerHTML = FUNKTIONEN.map(f => `<button type="button" data-f="${f.id}" aria-pressed="false">${f.name}</button>`).join("");
function filtere() {
  const t = $("#hbsuche").value.trim().toLowerCase(), zone = $("#hbzone").value, krit = $("#hbkritisch").checked;
  const nur = gewaehlt.size ? new Set(risiken([...gewaehlt]).map(e => e.anchor)) : null; let n = 0;
  HANDBUCH.forEach((e, i) => { const ok = (!nur || nur.has(e.anchor)) && (!zone || e.zone === zone) && (!krit || e.sev === "kritisch") && (!t || volltext[i].includes(t)); document.getElementById(e.anchor).hidden = !ok; n += ok; });
  $("#hbzahl").textContent = `${n} von ${HANDBUCH.length}`; $("#hbleer").hidden = n > 0;
}
$("#funktionsfilter").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; const id = b.dataset.f; gewaehlt.has(id) ? gewaehlt.delete(id) : gewaehlt.add(id); b.setAttribute("aria-pressed", gewaehlt.has(id)); filtere(); });
for (const i of ["hbsuche", "hbzone", "hbkritisch"]) $("#" + i).addEventListener("input", filtere);
filtere();

/*#werkstatt*/
let haken = holeJSON("ki-sec-check-v1") || {};
$("#ckliste").innerHTML = PRUEFLISTE.map(p => `<label class="ck"><input type="checkbox" data-n="${p.n}"><span>${p.t}</span><a href="#${p.f}">Erklärung</a></label>`).join("");
function zaehle() { const n = $$("[data-n]").filter(b => b.checked).length; $("#ckn").textContent = n; $("#ckbar").style.cssText = `width:${n / 12 * 100}%;background:var(${n === 12 ? "--gut" : "--rot"})`; }
$$("[data-n]").forEach(b => { b.checked = !!haken[b.dataset.n]; b.addEventListener("change", () => { haken[b.dataset.n] = b.checked; merke("ki-sec-check-v1", haken); zaehle(); }); });
$("#ckreset").addEventListener("click", () => { haken = {}; merke("ki-sec-check-v1", haken); $$("[data-n]").forEach(b => b.checked = false); zaehle(); });
zaehle();
$("#promptliste").innerHTML = PROMPTS.map((p, n) => `<article><h3>${esc(p.t)}</h3><p id="pr-${n}">${esc(p.z)}</p><div class="marken"><button type="button" data-kopiere="#pr-${n}">Kopieren</button></div></article>`).join("");
/*#ende*/
/* ============================================================ BRIEFING */
const leer = () => ({branche: "", wirkung: "", zweck: "", slogan: "", logofarbe: true, name: "", ziel: "", termin: "", wer: "", mail: "", tel: "", weg: "", funktionen: ["kontakt"]});
const text = w => typeof w === "string" ? w : "";
var ABLAGEN = {webspace: "normaler Webspace", cloudflare: "Cloudflare, ohne PHP"};
function pruefeBrief(b) { const l = leer(); return b ? {branche: finde(BRANCHEN, b.branche)?.id || "", wirkung: finde(WIRKUNGEN, b.wirkung)?.id || "", zweck: finde(ZIELE, b.zweck)?.id || "", slogan: text(b.slogan).slice(0, 60), logofarbe: b.logofarbe !== false, name: text(b.name), ziel: text(b.ziel), termin: text(b.termin), wer: text(b.wer), mail: text(b.mail), tel: text(b.tel), weg: ["kauf", "angebot"].includes(b.weg) ? b.weg : "", ablage: b.ablage in ABLAGEN ? b.ablage : l.ablage, funktionen: FUNKTIONEN.map(f => f.id).filter(f => (b.funktionen || l.funktionen).includes(f))} : l; }
var brief = pruefeBrief(holeJSON("handbuch-briefing"));
$("#b-funktionen").innerHTML = FUNKTIONEN.map(f => `<button type="button" data-funktion="${f.id}">${f.name}</button>`).join("");

/* ---------- Baukasten: Leiste am unteren Rand mit allem, was gewählt ist ---------- */
function posten() {
  const p = ANBIETER.preise || {}, w = x => Number.isFinite(x) ? x : null, seiten = WEB.seiten.map(s => s.n);
  if (brief.weg === "kauf") return [{name: `Fertige Webseite als Code, Stil ${finde(STILE, z.st).name}. Seiten: ${seiten.join(", ")}`, menge: 1, einzel: w(p.code)}];
  return [{name: `Webseite im Stil ${finde(STILE, z.st).name}`, menge: 1, einzel: w(p.grund)}, {name: "Seiten: " + seiten.join(", "), menge: seiten.length, einzel: w(p.seite)}, {name: "Effekte: " + z.fx.map(f => finde(EFFEKTE, f).name).join(", "), menge: z.fx.length, einzel: w(p.effekt)},
    ...brief.funktionen.map(f => ({name: finde(FUNKTIONEN, f).name, menge: 1, einzel: w(p.funktion?.[f])}))].filter(x => x.menge);
}
function preis() {
  const p = ANBIETER.preise; if (!Number.isFinite(brief.weg === "kauf" ? p?.code : p?.grund)) return null;
  const liste = posten().map(x => ({name: /^(Seiten|Effekte):/.test(x.name) ? x.name.split(":")[0] + ": " + x.menge : x.name.split(",")[0], wert: x.einzel === null ? null : x.einzel * x.menge}));
  const geld = n => n.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
  const offen = liste.some(x => x.wert === null), summe = liste.reduce((s, x) => s + (x.wert || 0), 0);
  return {kurz: (offen ? "ab " : "") + geld(summe), text: (offen ? "ab " : "") + geld(summe) + (p.hinweis ? " " + p.hinweis : "") + (brief.weg === "kauf" ? "" : ", unverbindlich"), posten: liste.map(x => [x.name, x.wert === null ? "auf Anfrage" : x.wert === 0 ? "enthalten" : geld(x.wert)])};
}
const klein = schatten($("#bau-vorschau")); $("#bau-vorschau").inert = true;
function zeichneBau() {
  const s = finde(STILE, z.st), hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf), n = z.fx.length, p = preis();
  $("#bau-kurz").textContent = `${s.name}, ${n} ${n === 1 ? "Effekt" : "Effekte"}`;
  $("#bau-preis").textContent = p ? p.kurz : "";
  if ($("#bau-inhalt").hidden) return;
  const zeile = (name, wert, ziel) => `<dt>${name}</dt><dd>${wert}</dd><a href="#${ziel}">Ändern</a>`;
  $("#bau-liste").innerHTML = `<dl>${zeile("Seiten", WEB.seiten.map(x => esc(x.n)).join(", "), "studio")}${zeile("Stil", s.name, "stile")}${zeile("Schriften", hf === tf ? hf.name : `${hf.name} und ${tf.name}`, "schriften")}${zeile("Raster", finde(RASTER, z.gr).name, "raster")}${zeile("Effekte", `<span class="marken">${z.fx.map(f => `<button type="button" data-weg="${f}" aria-label="${finde(EFFEKTE, f).name} herausnehmen">${finde(EFFEKTE, f).name}<svg viewBox="0 0 10 10" width="10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button>`).join("") || "Noch keine gewählt"}</span>`, "effekte")}${zeile("Funktionen", brief.funktionen.map(f => finde(FUNKTIONEN, f).name).join(", ") || "Keine", "briefing")}</dl>${p ? `<table>${p.posten.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}<tr><th>${brief.weg === "kauf" ? "Preis" : "Richtpreis"}</th><th>${esc(p.text)}</th></tr></table>` : ""}`;
  klein.css.textContent = baueCSS(z); klein.inhalt.innerHTML = baueSeite(z, INHALT, {kurz: true});
  $("#bau-vorschau").style.transform = `scale(${$("#bau-bild").clientWidth / 1200})`;
}
function klappe(auf) { $("#bau-inhalt").hidden = !auf; $("#bau-auf").setAttribute("aria-expanded", auf); zeichneBau(); }
$("#bau-auf").addEventListener("click", () => klappe($("#bau-inhalt").hidden));
$("#bau-ansehen").addEventListener("click", () => { klappe(false); $("#studio").scrollIntoView(); });
$("#bau").addEventListener("click", e => {
  const b = e.target.closest("[data-weg]");
  if (b) { schalteEffekt(b.dataset.weg); ($("[data-weg]") || $("#bau-auf")).focus(); }
  if (e.target.closest("a")) klappe(false);
});
addEventListener("keydown", e => { if (e.key === "Escape" && !$("#bau-inhalt").hidden) { klappe(false); $("#bau-auf").focus(); } });

/* Was zum Auftritt gesagt wurde, für Anfrage und Briefing */
const auftritt = () => [brief.branche && "Branche: " + finde(BRANCHEN, brief.branche).name, brief.wirkung && "Wirkung: " + finde(WIRKUNGEN, brief.wirkung).name, brief.zweck && "Zweck: " + finde(ZIELE, brief.zweck).name, brief.slogan.trim() && "Slogan: " + brief.slogan.trim(), logo && "Logo: " + (bilderDabei ? "im Anhang" : "vorhanden, Datei folgt"), eigeneFotos().length && `Eigene Fotos: ${eigeneFotos().length}, ${!bilderDabei ? "Dateien folgen" : eigeneFotos().length > 14 ? "14 davon im Anhang" : "im Anhang"}`].filter(Boolean);
const DIREKT = KUNDE && !!ANBIETER.server && /^http/.test(location.protocol); /* kann diese Seite selbst senden? */
let bilderDabei = DIREKT, verkauf = null; /* verkauf: {preis, waehrung}, sobald der Server direkt verkaufen kann */
const eigeneFotos = () => [...new Set(WEB.seiten.flatMap(s => s.teile.flatMap(t => Object.values(t.b))))].filter(id => EIGENE.has(id));
const seitentext = () => punkte(WEB.seiten.map(s => `${s.n}: ${s.teile.map(t => finde(TEILE, t.t).name).join(", ")}`));
const punkte = l => l.map(t => "• " + t).join("\n") || "• noch offen";
function briefText(mit = DIREKT) {
  bilderDabei = mit;
  const s = finde(STILE, z.st), eigen = rezept(z) !== rezept(ausStil(z.st));
  if (KUNDE) return `${brief.weg === "kauf" ? "Bestellung" : "Anfrage"}: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}${brief.weg === "kauf" ? `\n\nWunsch\n• Den Code der Webseite kaufen\n• Läuft auf: ${ABLAGEN[brief.ablage]}` : `

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}`}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}
${brief.weg === "kauf" ? "" : `
Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}
`}
Baukasten
• Stil: ${s.name}${eigen ? ", angepasst" : ""}
• Effekte: ${z.fx.map(f => finde(EFFEKTE, f).name).join(", ") || "keine"}
${preis() ? `• ${brief.weg === "kauf" ? "Preis" : "Richtpreis"}: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
  return `Briefing: ${brief.name || "Projekt ohne Namen"}

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}

Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}

Gestaltung
• Stil: ${s.name}${eigen ? ", angepasst" : ""}
• Schriften: ${z.hf === z.tf ? finde(SCHRIFTEN, z.hf).name + " für alles" : `${finde(SCHRIFTEN, z.hf).name} für Überschriften, ${finde(SCHRIFTEN, z.tf).name} für Text`}
• Farben: Grund #${z.p}, Text #${z.i}, Akzent #${z.a}, Karten #${z.f}
• Aufbau: Kopfbereich ${finde(KOPFBEREICHE, z.he).name}, Raster ${finde(RASTER, z.gr).name}
• Effekte: ${z.fx.map(f => finde(EFFEKTE, f).name).join(", ") || "keine"}
• Entwurf öffnen: ${linkZum()}

Vor dem Livegang prüfen
${punkte(risiken(brief.funktionen).map(e => `${e.title} (${e.id.replace("—", " ")})`))}`;
}
/* Der Entwurf steckt als langer Code am Ende. Er bleibt vollständig im Text, zu sehen ist nur sein Anfang. */
function zeigeBrief(t) { const i = t.search(/(#|entwurf-|rezept-)[\w.-]*~/), j = i < 0 ? t.length : t.slice(i).search(/\s|$/) + i, c = document.createElement("span"); c.className = "lang"; c.textContent = t.slice(i < 0 ? j : i, j); $("#btext").replaceChildren(t.slice(0, i < 0 ? j : i), c, t.slice(j)); }
/* Kaufen oder anfragen: nur zeigen, was zum gewählten Weg gehört */
function zeigeWeg() {
  if (!KUNDE) return;
  const kauf = brief.weg === "kauf", direkt = kauf && !!verkauf, p = ANBIETER.preise;
  $$("[data-nur]").forEach(e => e.hidden = e.dataset.nur !== (kauf ? "kauf" : "angebot"));
  $$('[name="weg"]').forEach(r => r.checked = r.value === (kauf ? "kauf" : "angebot"));
  $("#kaufpreis").textContent = Number.isFinite(p?.code) ? p.code.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR"}) + (p.hinweis ? " " + p.hinweis : "") : "";
  $("#agb-zeile").hidden = !direkt;
  $("#b-senden").textContent = direkt ? "Zahlungspflichtig bestellen" : kauf ? "Kauf anfragen" : "Angebot anfordern";
  $("#b-was").textContent = direkt ? (verkauf.testbetrieb ? "Testbetrieb: Es wird nichts abgebucht. " : "") + "Du bezahlst auf der gesicherten Seite von Stripe. Danach startet hier der Download." : kauf ? "Noch unverbindlich. Du bekommst eine Rechnung und nach der Zahlung deine Webseite als ZIP-Datei." : "Unverbindlich und kostenlos.";
}
function zeichneBriefing() {
  zeigeWeg(); $("#ablage").value = brief.ablage;
  const t = briefText(); zeigeBrief(t); zeichneBau();
  $$("[data-funktion]").forEach(b => b.setAttribute("aria-pressed", brief.funktionen.includes(b.dataset.funktion)));
}
function aendereBrief(teil) { brief = pruefeBrief({...brief, ...teil}); merke("handbuch-briefing", brief); if (["name", "slogan", "branche", "wirkung", "zweck", "logofarbe"].some(k => k in teil)) zeichneInhalt(); zeichneBriefing(); /*#werkstatt*/if (form === "KI-Prompt") zeichneCode();/*#ende*/ }
$("#ablage").addEventListener("change", e => aendereBrief({ablage: e.target.value}));
const EINGABEN = {name: "#b-name", slogan: "#s-slogan", ziel: "#b-ziel", termin: "#b-termin", ...(KUNDE && {wer: "#b-wer", mail: "#b-mail2", tel: "#b-tel"})};
const fuelle = () => { for (const k in EINGABEN) $(EINGABEN[k]).value = brief[k]; $("#s-name").value = brief.name; };
for (const k in EINGABEN) $(EINGABEN[k]).addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); aendereBrief({[k]: e.target.value}); if (k === "name") $("#s-name").value = brief.name; });
$("#bform").addEventListener("click", e => {
  const f = e.target.closest("[data-funktion]");
  if (f) aendereBrief({funktionen: wechsle(brief.funktionen, f.dataset.funktion)});
});
$("#bform").addEventListener("submit", e => e.preventDefault());
$("#b-leeren").addEventListener("click", () => { aendereBrief({...leer(), branche: brief.branche, wirkung: brief.wirkung, zweck: brief.zweck, slogan: brief.slogan, logofarbe: brief.logofarbe}); fuelle(); });
$("#b-laden").addEventListener("click", () => ladeText($("#btext").textContent, "briefing.txt"));
fuelle();

/* ============================================================ SCHNELLSTART */
var logo = (l => l && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(l.url) && /^[0-9a-f]{6}$/.test(l.ton) ? {url: l.url, ton: l.ton, farbe: /^[0-9a-f]{6}$/.test(l.farbe) ? l.farbe : null} : null)(holeJSON("handbuch-logo"));
const knoepfe = (ort, liste) => $(ort).innerHTML = liste.map(e => `<button type="button" data-wert="${e.id}">${e.name}</button>`).join("");
knoepfe("#s-branche", BRANCHEN); knoepfe("#s-wirkung", WIRKUNGEN); knoepfe("#s-zweck", ZIELE);
/* Stil-Rangliste: die Wirkung zählt mehr als die Branche. Ohne Angaben drei deutlich verschiedene Stile. */
function vorschlaege() {
  const punkteFuer = (liste, id, gewicht) => { const n = liste ? liste.indexOf(id) : -1; return n < 0 ? 0 : gewicht - n; };
  const b = finde(BRANCHEN, brief.branche), w = finde(WIRKUNGEN, brief.wirkung), ziel = finde(ZIELE, brief.zweck);
  const rang = b || w ? STILE.map(s => [s.id, punkteFuer(b?.stile, s.id, 5) + punkteFuer(w?.stile, s.id, 7)]).sort((x, y) => y[1] - x[1]).map(x => x[0]) : ["swiss", "organisch", "kino"];
  return rang.slice(0, 3).map((id, n) => { const s = ausStil(id); if (ziel?.raster[n]) s.gr = ziel.raster[n]; return mitLogofarbe(s); });
}
$("#entwuerfe").innerHTML = [1, 2, 3].map(n => `<article><button type="button" class="probe" data-entwurf="${n - 1}"><div></div></button><h3></h3></article>`).join("");
const entwuerfe = $$("[data-entwurf]").map(b => { b.firstElementChild.inert = true; probenmass.observe(b); return {b, v: schatten(b.firstElementChild)}; });
let probenuhr;
/* Übernimmt eine Webseite aus einem Link samt Name, Slogan und Branche */
function oeffneWeb(w) { if (!w) return; WEB = w.web; seiteNr = 0; wahl = -1; aendereBrief({name: w.name, slogan: w.slogan, branche: w.branche}); fuelle(); }
function zeichneInhalt() {
  if (!WEB?.frei) { /* Solange nichts umgebaut ist, folgt der Aufbau den drei Fragen. */
    const neu = vorlageWeb(brief); if (JSON.stringify(neu) !== JSON.stringify(WEB)) { WEB = neu; seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; if (verlauf[stelle]) verlauf[stelle].web = WEB; }
  }
  INHALT = {name: brief.name.trim(), slogan: brief.slogan.trim(), branche: brief.branche, logo};
  for (const k of ["branche", "wirkung", "zweck"]) $$(`#s-${k} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.wert === brief[k]));
  $("#s-slogan").placeholder = finde(BRANCHEN, brief.branche)?.slogan || "Ein kurzer Satz";
  $("#s-logobild").hidden = $("#s-logoweg").hidden = !logo; $("#s-logotext").textContent = logo ? "Anderes Logo" : "Logo auswählen";
  $("#s-logobild").innerHTML = logo ? `<img src="${logo.url}" alt="Dein Logo">` : "";
  $("#s-farbzeile").hidden = !logo?.farbe; $("#s-logofarbe").checked = brief.logofarbe;
  maleEntwuerfe(); frischeProben(250); zeichne();
}
function maleEntwuerfe() {
  vorschlaege().forEach((s, n) => {
    const {b, v} = entwuerfe[n], name = finde(STILE, s.st).name;
    v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s, INHALT, {kurz: true}); b.setAttribute("aria-label", `Entwurf ${name} übernehmen`); b.parentElement.lastElementChild.textContent = name;
  });
}
/* Kleine Vorschauen ziehen nach, wenn eine Weile nichts mehr passiert. */
function frischeProben(warte) { clearTimeout(probenuhr); probenuhr = setTimeout(() => { maleEntwuerfe(); proben.forEach(f => f()); }, warte); }
$("#start").addEventListener("click", e => {
  const w = e.target.closest("[data-wert]"), en = e.target.closest("[data-entwurf]");
  if (en) { setze(vorschlaege()[en.dataset.entwurf]); merkeWahl(); zumStudio("Entwurf übernommen, jetzt kannst du ihn anpassen"); }
  if (!w) return;
  const k = w.parentElement.id.slice(2), wert = brief[k] === w.dataset.wert ? "" : w.dataset.wert, teil = {[k]: wert};
  if (k === "zweck") { /* Der Zweck bringt passende Funktionen mit und nimmt die des vorigen wieder heraus. Die Seiten folgen in zeichneInhalt(). */
    const alt = finde(ZIELE, brief.zweck), neu = finde(ZIELE, wert);
    teil.funktionen = [...brief.funktionen.filter(x => !alt?.funktionen.includes(x) || x === "kontakt"), ...(neu?.funktionen || [])];
  }
  aendereBrief(teil);
});
/* Wer oben einen Slogan eingibt, will ihn im Kopfbereich sehen, auch wenn dort schon etwas getippt war. */
$("#s-slogan").addEventListener("input", () => { const i = WEB.seiten[0].teile.findIndex(t => t.t === "kopfbild"); if (i >= 0 && "h" in WEB.seiten[0].teile[i].x) bauWeb(w => { delete w.seiten[0].teile[i].x.h; }); });
$("#s-name").addEventListener("input", e => { aendereBrief({name: e.target.value}); $("#b-name").value = brief.name; });
/* Führt den Wechsel aus und zieht die Akzentfarbe des Studios mit, solange sie nicht von Hand gewählt ist. */
function mitFarbwechsel(tu) {
  const folgte = z.a === mitLogofarbe(z).a || z.a === ausStil(z.st).a; tu();
  if (folgte) setze(mitLogofarbe({...z, a: ausStil(z.st).a}));
}
$("#s-logofarbe").addEventListener("change", e => mitFarbwechsel(() => aendereBrief({logofarbe: e.target.checked})));
const setzeLogo = l => mitFarbwechsel(() => { logo = l; merke("handbuch-logo", l); zeichneInhalt(); });
$("#s-logoweg").addEventListener("click", () => { setzeLogo(null); $("#s-logo").focus(); });
$("#s-logo").addEventListener("change", async e => {
  const d = e.target.files[0]; e.target.value = ""; if (!d) return;
  if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(d.type)) return melde("Bitte ein Bild als PNG, JPG, WebP oder SVG wählen");
  if (d.size > 8e6) return melde("Das Bild ist größer als 8 MB");
  const url = URL.createObjectURL(d);
  try { const b = new Image(); b.src = url; await b.decode(); setzeLogo(liesLogo(b)); melde("Logo eingesetzt"); }
  catch { melde("Dieses Bild lässt sich nicht lesen"); }
  finally { URL.revokeObjectURL(url); }
});
/* Logo neu zeichnen: kleiner, ohne leeren Rand und garantiert ein reines Bild ohne Skripte */
function liesLogo(b) {
  const w = b.naturalWidth || 400, h = b.naturalHeight || 200, m = Math.min(1, 600 / Math.max(w, h)) * (w < 200 && h < 200 ? 2 : 1);
  const c = document.createElement("canvas"), x = c.getContext("2d", {willReadFrequently: true}); c.width = Math.max(1, Math.round(w * m)); c.height = Math.max(1, Math.round(h * m));
  x.drawImage(b, 0, 0, c.width, c.height);
  const p = x.getImageData(0, 0, c.width, c.height).data, faecher = Array.from({length: 18}, () => [0, 0, 0, 0]), alle = [0, 0, 0, 0];
  let l = c.width, r = -1, o = c.height, u = -1;
  for (let i = 0; i < p.length; i += 4) {
    if (p[i + 3] < 40) continue;
    const n = i / 4, px = n % c.width, py = (n - px) / c.width, [R, G, B] = [p[i], p[i + 1], p[i + 2]], max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min;
    l = Math.min(l, px); r = Math.max(r, px); o = Math.min(o, py); u = Math.max(u, py);
    [R, G, B, 1].forEach((v, k) => alle[k] += v);
    if (d < 45 || d / max < .3) continue;
    const ton = (max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4) / 6;
    [R, G, B, 1].forEach((v, k) => faecher[Math.min(17, Math.floor(ton * 18))][k] += v);
  }
  if (r < 0) throw new Error("leer");
  const hex = f => [0, 1, 2].map(k => Math.round(f[k] / f[3]).toString(16).padStart(2, "0")).join(""), bester = faecher.sort((a, b) => b[3] - a[3])[0];
  const z2 = document.createElement("canvas"); z2.width = r - l + 1; z2.height = u - o + 1; z2.getContext("2d").drawImage(c, -l, -o);
  return {url: z2.toDataURL("image/png"), ton: hex(alle), farbe: bester[3] > alle[3] * .03 ? hex(bester) : null};
}

/* ---------- Anfragen, kaufen, abholen (Kundenfassung) ---------- */
if (KUNDE) {
  const BESTELLUNG = "handbuch-bestellung", knopf = $("#b-senden");
  const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; const el = feld === "agb" ? $("#b-agb") : feld && $(EINGABEN[feld]); if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } };
  const verweis = (text, ziel) => { const l = document.createElement("a"); l.href = ziel; l.target = "_blank"; l.rel = "noopener"; l.textContent = text; return l; };
  $("#agb-text").append("Ich akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), " und möchte die Dateien sofort nach der Zahlung bekommen. Mir ist klar, dass mein ", verweis("Widerrufsrecht", ANBIETER.widerruf || "#"), " damit erlischt.");
  $("#b-agb").addEventListener("change", e => { e.target.removeAttribute("aria-invalid"); fehler(""); });
  if (ANBIETER.datenschutz) $("#b-hinweis").append(" Wie deine Angaben verarbeitet werden, steht in der ", verweis("Datenschutzerklärung", ANBIETER.datenschutz), ".");
  $$('[name="weg"]').forEach(r => r.addEventListener("change", () => { fehler(""); $("#b-ersatz").hidden = true; aendereBrief({weg: r.value}); }));

  /* Klappt der direkte Versand nicht, geht nichts verloren: Mailprogramm, Kopie oder Datei. */
  function ersatz(grund) {
    const e = $("#b-ersatz"), text = briefText(false); e.hidden = false;
    e.innerHTML = `<p><b>${esc(grund)}</b> Deine Angaben sind noch da. ${ANBIETER.mail ? "Du kannst sie über dein Mailprogramm schicken." : "Du kannst sie kopieren oder als Datei sichern."}${logo || eigeneFotos().length ? " Logo und eigene Fotos hängst du bitte selbst an." : ""}</p><div class="knoepfe">${ANBIETER.mail ? `<a class="knopf" id="b-mail" target="_blank" rel="noopener">Im Mailprogramm öffnen</a>` : ""}<button type="button" class="knopf leer" id="b-kopie">Anfrage kopieren</button><button type="button" class="knopf leer" id="b-sichern">Als Datei sichern</button></div>`;
    if (ANBIETER.mail) {
      /* Der Entwurf ist für eine Mailadresse mit eingebautem Text meist zu lang. Dann kommt er über die Zwischenablage. */
      const lang = encodeURIComponent(text).length > 1800;
      $("#b-mail").href = `mailto:${ANBIETER.mail}?subject=${encodeURIComponent("Anfrage: " + (brief.name || "neue Webseite"))}&body=${encodeURIComponent(lang ? "Bitte hier einfügen, die Anfrage ist schon kopiert (Strg+V, auf dem Mac Cmd+V):\n\n" : text)}`;
      if (lang) $("#b-mail").addEventListener("click", () => kopiere(text, "Kopiert. Füge den Text jetzt in die Mail ein."));
    }
    $("#b-kopie").addEventListener("click", () => kopiere(text));
    $("#b-sichern").addEventListener("click", () => ladeText(text, "anfrage.txt"));
    e.scrollIntoView({block: "nearest"});
  }
  function danke(nummer, kauf, ohneBilder) {
    const d = $("#b-danke"); $("#bform").hidden = true; d.hidden = false;
    d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Deine ${kauf ? "Kaufanfrage" : "Anfrage"} ist verschickt.</h3><p>${kauf ? "Die Rechnung" : "Das Angebot"} bekommst du an <b>${esc(brief.mail)}</b>. ${kauf ? "Nach der Zahlung kommt deine Webseite als ZIP-Datei. " : ""}Deine Vorgangsnummer ist <b>${esc(nummer)}</b>.</p>${ohneBilder ? `<p><b>${logo ? "Logo und Fotos waren" : "Deine Fotos waren"} zu groß und fehlen in der Anfrage.</b> Schick sie bitte einfach als Antwort auf die nächste Mail.</p>` : ""}<p>Dein Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
    $("button", d).addEventListener("click", () => { d.hidden = true; $("#bform").hidden = false; $("#b-name").focus(); });
    d.focus({preventScroll: true}); d.scrollIntoView({block: "center"});
  }

  /* Alles, was zum Entwurf gehört: Kurzcode, Logo und eigene Fotos */
  const entwurf = () => ({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", ablage: brief.ablage, logo, fotos: eigeneFotos()});
  const ausText64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  async function sende(weg, felder, bilder) {
    const {logo: l, fotos = []} = bilder || {}, f = new FormData(); f.append("felder", JSON.stringify(felder));
    if (l) f.append("bild", new Blob([ausText64(l.url.split(",")[1])], {type: "image/png"}), "logo.png");
    for (const id of fotos) if (EIGENE.has(id)) f.append("bild", EIGENE.get(id).blob, id + ".jpg");
    /* Die eigene Kopfzeile kann keine fremde Seite mitschicken, ohne dass der Browser vorher beim Server nachfragt. */
    return fetch(ANBIETER.server + weg, {method: "POST", headers: {"X-Baukasten": "1"}, body: f, signal: AbortSignal.timeout?.(90000)});
  }
  async function schicke(weg, felder, e) {
    const auf = async mit => {
      const r = await sende(weg, {...felder, wer: brief.wer, mail: brief.mail, weg: brief.weg, projekt: brief.name || "neue Webseite", text: briefText(!!mit), firma2: $("#b-firma2").value}, mit);
      return {status: r.status, ...await r.json().catch(() => ({}))};
    };
    const bilder = e.logo || e.fotos.length ? e : null, r = await auf(bilder);
    /* Sind die Bilder dem Server zu groß, geht eine Anfrage ohne sie hinaus. Eine Bestellung nie. */
    return bilder && weg === "anfrage" && [400, 413].includes(r.status) ? {...await auf(null), ohneBilder: true} : r;
  }
  knopf.addEventListener("click", async () => {
    fehler(""); $("#b-ersatz").hidden = true;
    const kauf = brief.weg === "kauf", direkt = kauf && !!verkauf;
    if (!brief.wer.trim()) return fehler("Bitte trage deinen Namen ein.", "wer");
    if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler(`Bitte prüfe deine E-Mail-Adresse, dorthin ${kauf ? "geht die Rechnung" : "kommt das Angebot"}.`, "mail");
    if (direkt && !$("#b-agb").checked) return fehler("Bitte bestätige die Bedingungen.", "agb");
    if (eigeneFotos().length > 24) return fehler("Bitte nimm höchstens 24 eigene Fotos.");
    if (!DIREKT) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
    knopf.disabled = true; knopf.textContent = direkt ? "Weiter zur Zahlung" : "Wird gesendet";
    try {
      await eigeneDa;
      if (direkt) {
        const auftrag = {...entwurf(), zeit: Date.now()};
        merke(BESTELLUNG, auftrag);
        const gesichert = auftrag.fotos.length ? await lager("readonly", s => s.getAllKeys()) || [] : [];
        if (holeJSON(BESTELLUNG)?.zeit !== auftrag.zeit || !auftrag.fotos.every(f => gesichert.includes(f))) { localStorage.removeItem(BESTELLUNG); ersatz("Dein Browser merkt sich nichts, vielleicht ist es ein privates Fenster. Der Kauf braucht das für den Download."); }
        else {
          const r = await schicke("bestellen", {entwurf: auftrag.entwurf, ton: auftrag.ton, ablage: auftrag.ablage, zustimmung: true}, auftrag);
          if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {...auftrag, sitzung: r.sitzung, nummer: r.nummer, url: r.url}); location.assign(r.url); return; }
          localStorage.removeItem(BESTELLUNG);
          if (r.status === 422) fehler(r.fehler, r.feld); else ersatz(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
        }
      } else {
        const r = await schicke("anfrage", {}, entwurf());
        if (r.ok) danke(r.nummer, kauf, r.ohneBilder);
        else if (r.status === 422) fehler(r.fehler, r.feld);
        else ersatz(r.fehler || "Der direkte Versand ist gerade nicht erreichbar.");
      }
    } catch { ersatz("Der direkte Versand ist gerade nicht erreichbar."); }
    knopf.disabled = false; zeigeWeg();
  });

  /* ---------- Bestellung abholen ---------- */
  const kasten = $("#b-bestellung");
  function zeigeKasten(titel, text, knoepfe) {
    kasten.hidden = false; kasten.innerHTML = `<h3>${esc(titel)}</h3><p>${esc(text)}</p><div class="knoepfe"></div>`;
    for (const [name, tu, voll] of knoepfe) { const b = document.createElement("button"); b.type = "button"; b.className = "knopf" + (voll ? "" : " leer"); b.textContent = name; b.addEventListener("click", tu); kasten.lastElementChild.append(b); }
  }
  const verwerfe = () => { localStorage.removeItem(BESTELLUNG); kasten.hidden = true; };
  async function hole(b) {
    zeigeKasten("Einen Moment", "Deine Zahlung wird geprüft.", []); kasten.scrollIntoView({block: "center", behavior: "instant"});
    const nochmal = ["Noch einmal prüfen", () => hole(b), true];
    try {
      await eigeneDa;
      if (b.fotos?.some(id => !EIGENE.has(id))) return zeigeKasten(`Bestellung ${b.nummer}`, "Dieser Browser hat deine eigenen Fotos inzwischen gelöscht. Melde dich kurz mit der Bestellnummer, dann bekommst du deine Webseite zugeschickt.", []);
      const a = await sende("abholen", {sitzung: b.sitzung, entwurf: b.entwurf, ton: b.ton, ablage: b.ablage}, b), r = a.ok ? {ok: true} : await a.json();
      if (r.verfallen) return zeigeKasten(`Bestellung ${b.nummer} ist abgelaufen`, "Es wurde nichts abgebucht. Dein Entwurf ist noch da, du kannst ihn neu bestellen.", [["Schließen", verwerfe]]);
      if (!r.ok) return zeigeKasten(`Bestellung ${b.nummer}`, r.fehler || "Der Server antwortet gerade nicht.", [...(r.offen ? [["Weiter zur Zahlung", () => location.assign(b.url), true], ["Bestellung verwerfen", verwerfe]] : [nochmal])]);
      const zip = await a.blob(), los = () => lade(zip, "webseite.zip"); los();
      merke(BESTELLUNG, {...b, geliefert: true});
      zeigeKasten("Danke, deine Webseite ist fertig", `Bestellung ${b.nummer}. Die ZIP-Datei enthält ${+a.headers.get("X-Seiten")} Seiten mit allen Bildern und Schriften. Wie du sie online stellst, steht in der Datei LIESMICH.txt.`, [["ZIP noch einmal laden", los, true], ["Weiter am Entwurf arbeiten", () => { kasten.hidden = true; $("#studio").scrollIntoView(); }]]);
      kasten.focus({preventScroll: true});
    } catch { zeigeKasten(`Bestellung ${b.nummer}`, "Der Server antwortet gerade nicht. Deine Bestellung ist gespeichert.", [nochmal]); }
  }
  addEventListener("load", async () => {
    if (!DIREKT) return;
    const p = new URLSearchParams(location.search), bezahlt = p.get("bezahlt"), b = holeJSON(BESTELLUNG);
    if (bezahlt || p.has("abgebrochen")) { p.delete("bezahlt"); p.delete("abgebrochen"); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "") + location.hash); }
    if (b?.sitzung && b.geliefert && !bezahlt) {
      if (Date.now() - b.zeit > 30 * 864e5) verwerfe();
      else zeigeKasten(`Deine Bestellung ${b.nummer}`, "Du kannst deine gekaufte Webseite 30 Tage lang noch einmal laden.", [["ZIP laden", () => hole(b), true], ["Ausblenden", () => { kasten.hidden = true; }]]);
    } else if (b?.sitzung) hole(b);
    else if (bezahlt) zeigeKasten("Deine Bestellung liegt in einem anderen Browser", "Öffne diese Seite in dem Browser, in dem du bestellt hast. Dort startet der Download. Geht das nicht, melde dich kurz, dann bekommst du die Dateien.", []);
        try {
      const r = await (await fetch(ANBIETER.server + "status")).json();
      if (r.kauf && ANBIETER.agb && ANBIETER.widerruf) { verkauf = r; ANBIETER.preise = {...ANBIETER.preise, code: r.preis, waehrung: r.waehrung}; zeichneBriefing(); }
    } catch {}
  });
}

/* ============================================================ RAHMEN DER SEITE */
if (KUNDE) { const r = [["Impressum", ANBIETER.impressum], ["Datenschutz", ANBIETER.datenschutz]].filter(x => x[1]); r.forEach(([t, u], n) => { const l = document.createElement("a"); l.href = u; l.textContent = t; $("#recht").append(n ? ", " : "", l); }); $("#recht").hidden = !r.length; }
$("#anbieter").textContent = KUNDE ? "Web-Baukasten" : "Werkstatt, nur für dich";
/*#werkstatt*/
/* Schnittstelle für js/angebot.js */
var WERKSTATT = {
  schatten, melde, kopiere, posten, z: () => z, brief: () => brief,
  bild: nimmBild, kurz: () => baueSeite(z, INHALT, {kurz: true}),
  oeffne(entwurf, q) {
    logo = null; merke("handbuch-logo", null); /* ein eigenes Testlogo gehört nicht in einen Kundenentwurf */
    /* Ältere Anfragen nennen nur die Namen der Seiten. */
    WEB = q.web?.web || (q.seiten ? webAusNamen(q.seiten) : null); seiteNr = 0; wahl = -1;
    aendereBrief({name: q.projekt, slogan: q.slogan, branche: BRANCHEN.find(b => b.name === q.branche)?.id, ziel: q.ziel, termin: q.termin, weg: q.art, ...(q.ablage && {ablage: q.ablage}), ...(q.funktionen && {funktionen: FUNKTIONEN.filter(f => q.funktionen.includes(f.name)).map(f => f.id)})}); fuelle(); setze(entwurf); merkeWahl();
  }
};
/*#ende*/
if (ANBIETER.name) { $("#markenname").textContent = ANBIETER.name; const a = $("#anbieter"); a.textContent = "Ein Angebot von "; const l = document.createElement(ANBIETER.webseite ? "a" : "span"); if (ANBIETER.webseite) l.href = ANBIETER.webseite; l.textContent = ANBIETER.name; a.append(l); }
if (window.DATEIEN) $('a[href="fonts/LIZENZEN.txt"]').href = "https://openfontlicense.org";
if (new URLSearchParams(location.search).get("nur") === "studio") document.documentElement.classList.add("nur-studio");

const gemerkt = hole("ki-sec-theme"); if (/^(dark|light)$/.test(gemerkt)) document.documentElement.dataset.theme = gemerkt;
$("#thema").addEventListener("click", () => {
  const d = document.documentElement, dunkel = d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  d.dataset.theme = dunkel ? "light" : "dark"; merke("ki-sec-theme", d.dataset.theme);
});

/* Parallax der Kapitelüberschriften, dazu eine leichte Reaktion auf die Maus */
if (!RUHIG) {
  const tief = $$(".tief"); let wartet = false;
  const los = () => { wartet = false; for (const t of tief) { const r = t.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) continue; const p = t.closest(".auftakt") ? Math.min(1, scrollY / innerHeight) * -1 : (r.top + r.height / 2) / innerHeight - .5; t.style.setProperty("--t", (Math.max(-1, Math.min(1, p)) * Math.min(26, innerWidth / 55)).toFixed(1)); } };
  addEventListener("scroll", () => { if (!wartet) { wartet = true; requestAnimationFrame(los); } }, {passive: true}); los();
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") { const x = ((e.clientX / innerWidth - .5) * 18 * Math.min(1, innerWidth / 1200)).toFixed(1); for (const t of tief) t.style.setProperty("--mx", x); } }, {passive: true});
}
const kapitelwache = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) $$(".leiste nav a").forEach(a => { if (a.getAttribute("href") !== "#" + e.target.id) return a.removeAttribute("aria-current"); a.setAttribute("aria-current", "true"); a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 60; }); }), {rootMargin: "-40% 0px -55% 0px"});
$$("main>section[id]").forEach(s => kapitelwache.observe(s));

if (EINGEBETTET) document.addEventListener("click", e => {
  /* Ohne eigene Adresse würde ein Sprunglink die Seite verlassen. */
  const l = e.target.closest('a[href^="#"]'); if (!l) return;
  e.preventDefault(); document.getElementById(l.getAttribute("href").slice(1))?.scrollIntoView();
});
function oeffneAnker() {
  const h = location.hash.slice(1), r = ausRezept(h);
  if (/^(rezept|entwurf)-/.test(h)) { if (r) { oeffneWeb(ausWebCode(h)); setze(r); merkeWahl(); zumStudio("Entwurf aus dem Link geladen"); } else melde("Dieser Link enthält keinen gültigen Entwurf"); return; }
  const d = /^f-\d\d$/.test(h) && document.getElementById(h);
  if (d) { if (d.hidden) { gewaehlt.clear(); $$("[data-f]").forEach(b => b.setAttribute("aria-pressed", "false")); $("#hbsuche").value = $("#hbzone").value = ""; $("#hbkritisch").checked = false; filtere(); } d.open = true; d.scrollIntoView(); }
}
addEventListener("hashchange", oeffneAnker);
$$("#breiten button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.b === breite));
zeichneSchriften(); zeichneRaster(); zeichneInhalt(); sichere(); zeichne(); passeAn(); oeffneAnker();
eigeneDa = ladeEigene();
}
