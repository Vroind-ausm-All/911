/* ============================================================
   KUNDENFASSUNG: in acht Schritten zur Webseite, danach anfragen, kaufen, abholen.
   bauen.mjs setzt diese Datei in studio.js ein. Sie nutzt alles, was dort steht.
   ============================================================ */
const SCHRITTE = $$("[data-schritt]").map(e => ({id: e.dataset.schritt, kurz: e.dataset.kurz, e}));
const zuletzt = holeJSON("handbuch-schritt") || {};
let schritt = 0, weit = Math.min(SCHRITTE.length - 1, Math.max(0, parseInt(zuletzt.weit) || 0));
/* Solange niemand selbst einen Eindruck gewählt hat, zeigt die Vorschau den besten Vorschlag. */
let selbst = !!zuletzt.selbst;
$("#ablauf").addEventListener("click", e => { if (!selbst && e.target.closest("#s-branche,#s-wirkung") && e.target.closest("[data-wert]") && (brief.branche || brief.wirkung)) ladeStil(rangliste()[0]); });
const hier = id => SCHRITTE[schritt].id === id;
$("#schritte").innerHTML = SCHRITTE.map((s, n) => `<li><button type="button" data-geh="${s.id}"><i>${n + 1}</i>${s.kurz}</button></li>`).join("");

const merkeSchritt = () => merke("handbuch-schritt", {id: SCHRITTE[schritt].id, weit, selbst});
function geh(id, {neu = true, fokus = true} = {}) {
  const n = SCHRITTE.findIndex(s => s.id === id); if (n < 0) return;
  schritt = n; weit = Math.max(weit, n); merkeSchritt();
  SCHRITTE.forEach((s, i) => { s.e.hidden = i !== n; });
  $("#ablauf").dataset.jetzt = id; $("#hinweis").textContent = "";
  schalteGross(false); edit = id === "inhalt"; wahl = -1; if (!edit) seiteNr = 0;
  if (neu && !EINGEBETTET) history.pushState(null, "", "#" + id);
  $$("#schritte button").forEach((b, i) => { b.classList.toggle("war", i <= weit && i !== n); i === n ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
  const jetzt = $("#schritte [aria-current]"), leiste = $("#schritte"); leiste.scrollLeft = jetzt.offsetLeft - leiste.offsetLeft - 60;
  $("#f-zurueck").disabled = n === 0; $("#f-weiter").hidden = n === SCHRITTE.length - 1;
  $("#f-weiter").innerHTML = "Weiter" + (SCHRITTE[n + 1] ? `<span>: ${SCHRITTE[n + 1].kurz}</span>` : "");
  $("#f-stand").textContent = `Schritt ${n + 1} von ${SCHRITTE.length}`; document.documentElement.style.setProperty("--fortschritt", (n + 1) / SCHRITTE.length);
  zeichne(); $("#vorschau").scrollTop = 0; maleKacheln();
  if (fokus) { scrollTo({top: 0, behavior: "instant"}); $("h1", SCHRITTE[n].e).focus({preventScroll: true}); }
}
/* Einstieg: über die Adresse, sonst dort weiter, wo man aufgehört hat */
let gestartet = false;
function aufSchritt(h) {
  const id = SCHRITTE.some(s => s.id === h) ? h : gestartet ? SCHRITTE[0].id : zuletzt.id || SCHRITTE[0].id, erstes = !gestartet; gestartet = true;
  if (!erstes && hier(id)) return;
  geh(SCHRITTE.some(s => s.id === id) ? id : SCHRITTE[0].id, {neu: false, fokus: !erstes});
}
function zumStudio(text) { gestartet = selbst = true; geh("inhalt"); melde(text); }
document.addEventListener("click", e => { const b = e.target.closest("[data-geh]"); if (b) geh(b.dataset.geh); });
$("#f-weiter").addEventListener("click", () => geh(SCHRITTE[schritt + 1].id));
$("#f-zurueck").addEventListener("click", () => geh(SCHRITTE[schritt - 1].id));
$("#f-ansehen").addEventListener("click", () => { schalteGross(true); $("#gross").focus(); });

/* Zeigt in der großen Vorschau die Stelle, an der sich gerade etwas geändert hat. */
function zeigeStelle(wahlort) {
  let nr = seiteNr;
  if (wahlort && !$(wahlort, buehne.inhalt)) nr = WEB.seiten.findIndex((_, i) => { const d = document.createElement("template"); d.innerHTML = baueSeite(z, INHALT, {nr: i}); return $(wahlort, d.content); });
  if (nr < 0) return false;
  if (nr !== seiteNr) zeigeSeite(nr);
  const el = wahlort && $(wahlort, buehne.inhalt), v = $("#vorschau"); let y = 0;
  for (let e = el; e && e !== buehne.inhalt; e = e.offsetParent) y += e.offsetTop;
  v.scrollTo({top: Math.max(0, y - 90), behavior: RUHIG ? "auto" : "smooth"}); return true;
}

/* ============================================================ KACHELN
   Jede Möglichkeit ist ein kleines Bild der eigenen Webseite. Darunter stehen nur Wahrnehmungsworte. */
const abschnittNur = t => { const web = {frei: true, lauf: 9, seiten: [{k: 0, n: "Start", teile: []}, ...WEB.seiten.slice(1)]}; web.seiten[0].teile = [WEB.seiten[0].teile.find(x => x.t === t) || neuerTeil(web, t)]; return web; };
const kleinbild = (s, t) => baueSeite(s, INHALT, {web: abschnittNur(t), kurz: true});
const erstesFoto = () => fotosFuer(brief.branche)[0]?.id;
const fotoHTML = (id, stil = z.fo) => stil === "grafik" || !id ? `<div class="bild">${motiv(1)}</div>` : `<div class="bild foto"><img src="${FOTOWEG(id)}" alt="" loading="lazy"></div>`;
const beispiel = () => esc(INHALT.name || "Ihr Betrieb");
const FARBEN = ["p", "i", "a", "f"], farbenVon = s => Object.fromEntries(FARBEN.map(k => [k, s[k]]));
const stilfarben = () => farbenVon(mitLogofarbe(ausStil(z.st)));
const gleich = (a, b) => FARBEN.every(k => a[k] === b[k]);

const KACHELN = {
  stil: {breite: 1200, liste: () => rangliste().map(id => finde(STILE, id)), wort: s => nenn("stil", s), vorschlag: n => (brief.branche || brief.wirkung) && n < 3, an: s => s.id === z.st, nimm: s => { selbst = true; ladeStil(s.id); zeigeStelle(); },
    male: s => { const x = stilMit(s.id); return [baueCSS(x), baueSeite(x, INHALT, {kurz: true})]; }},
  farbe: {breite: 460, liste: () => [{id: "stil", wort: "stimmig, passend zum Eindruck", ...stilfarben()}, ...PALETTEN], wort: p => p.wort, an: (p, l) => gleich(p, z) && l.find(x => gleich(x, z)) === p, nimm: p => setze(farbenVon(p)),
    male: p => [baueCSS({...z, ...farbenVon(p), fx: [], b: 16}) + `.probe{display:grid;grid-template-columns:1fr 132px;height:300px}.probe>div:first-child{display:grid;align-content:center;justify-items:start;gap:20px;padding:28px}.probe h3{font-size:34px;line-height:1.05;overflow-wrap:anywhere}.probe>div+div{display:grid;grid-template-rows:2fr 1fr 1fr}`,
      `<div class="seite"><div class="probe"><div><h3>${beispiel()}</h3><a class="knopf">Kontakt</a></div><div><i data-css="background:var(--akzent)"></i><i data-css="background:var(--flaeche)"></i><i data-css="background:var(--tinte)"></i></div></div></div>`]},
  foto: {breite: 600, liste: () => FOTOSTILE, wort: f => nenn("foto", f), an: f => f.id === z.fo, nimm: f => { setze({fo: f.id}); },
    male: f => [baueCSS({...z, fo: f.id, fx: []}) + ".seite>.bild{height:400px}", `<div class="seite">${fotoHTML(erstesFoto(), f.id)}</div>`]},
  schrift: {breite: 460, liste: () => SCHRIFTEN, wort: s => nenn("schrift", s), an: s => s.id === z.hf, nimm: s => waehle({hf: s.id, tf: lesbar(s)}),
    male: s => { const n = INHALT.name || "Ihr Betrieb"; return [baueCSS({...z, hf: s.id, tf: lesbar(s), fx: [], b: 17}) + `.probe{height:230px;display:grid;align-content:center;gap:12px;padding:22px 28px}.probe h3{font-size:${Math.max(30, Math.min(62, 760 / Math.max(8, n.length)))}px;line-height:1.05;overflow-wrap:anywhere}`,
      `<div class="seite"><div class="probe"><h3>${esc(n)}</h3><p>${esc(INHALT.slogan || finde(BRANCHEN, brief.branche)?.slogan || "Schön, dass Sie da sind.")}</p></div></div>`]; }},
  kopf: {breite: 1200, liste: () => KOPFBEREICHE, wort: k => nenn("kopf", k), an: k => k.id === z.he, nimm: k => { waehle({he: k.id}); zeigeStelle(); },
    male: k => { const x = {...z, he: k.id, fx: []}; return [baueCSS(x) + ".fuss{display:none!important}.seite{min-height:750px}", kleinbild(x, "kopfbild")]; }},
  raster: {breite: 1100, liste: () => RASTER.filter(r => r.id !== "auto"), /* sieht mit sechs Kacheln aus wie "spalten" */ wort: r => nenn("raster", r), an: r => r.id === (z.gr === "auto" ? "spalten" : z.gr), nimm: r => { waehle({gr: r.id}); if (!zeigeStelle(".raster")) $("#hinweis").textContent = "Auf Ihren Seiten gibt es noch keine Kacheln. Im Schritt Inhalt fügen Sie welche hinzu."; },
    male: r => { const x = {...z, gr: r.id, fx: []}; return [baueCSS(x) + ".kopf,.fuss,.teil>h2,.karte p,.karte .verweis{display:none!important}.teil{padding:34px}.karte-text{padding:14px 18px}.karte h3{font-size:26px}.seite{min-height:825px;display:grid;align-content:center}", kleinbild(x, "karten")]; }}
};
/* Schriften, die in langen Texten anstrengen, bekommen für den Text eine ruhige Partnerin. */
const lesbar = s => ["Display", "Handschrift", "Mono"].includes(s.art) || ["playfair", "instrument", "fraunces"].includes(s.id) ? s.paar : s.id;
const kachelmass = new ResizeObserver(l => l.forEach(({target: t}) => { if (t.clientWidth) t.firstElementChild.style.transform = `scale(${t.clientWidth / +t.dataset.breite})`; }));
const kachel = (id, breite, innen = "") => `<button type="button" class="kachel" data-kachel="${id}" aria-pressed="false"><span class="kachelbild" data-breite="${breite}"><div></div></span><b></b>${innen}</button>`;
for (const [art, k] of Object.entries(KACHELN)) {
  const ort = $("#k-" + art); ort.dataset.art = art;
  ort.innerHTML = k.liste().map(e => kachel(e.id, k.breite)).join("");
  k.b = new Map($$(".kachel", ort).map(b => { const d = $("div", b); d.inert = true; d.style.width = k.breite + "px"; kachelmass.observe(d.parentElement); return [b.dataset.kachel, {b, v: schatten(d)}]; }));
  ort.addEventListener("click", e => { const b = e.target.closest("[data-kachel]"); if (b) k.nimm(k.liste().find(x => x.id === b.dataset.kachel)); });
}
function markiereKacheln() {
  for (const k of Object.values(KACHELN)) { const l = k.liste(); for (const e of l) k.b.get(e.id).b.setAttribute("aria-pressed", !!k.an(e, l)); }
  for (const [id, {b}] of effektkacheln) { const an = z.fx.includes(id); b.setAttribute("aria-pressed", an); }
}
/* Gemalt wird nur, was gerade zu sehen ist und sich geändert hat. */
function maleKacheln() {
  for (const [art, k] of Object.entries(KACHELN)) {
    const ort = $("#k-" + art); if (ort.closest("[hidden]")) continue;
    k.liste().forEach((e, n) => {
      const t = k.b.get(e.id), [css, html] = k.male(e);
      if (ort.children[n] !== t.b) ort.insertBefore(t.b, ort.children[n]);
      if (t.css !== css) t.v.css.textContent = t.css = css;
      if (t.html !== html) setzHTML(t.v.inhalt, t.html = html);
      $("b", t.b).textContent = k.wort(e); t.b.classList.toggle("vorschlag", !!k.vorschlag?.(n));
    });
  }
  if (hier("bewegung")) maleEffekte();
}
let maluhr;
nachher.push(() => {
  merkeSchritt(); markiereKacheln(); clearTimeout(maluhr); maluhr = setTimeout(maleKacheln, 180);
  const hf = finde(SCHRIFTEN, z.hf); $("#z-w").disabled = hf.min === hf.max; $("#z-w").value = hf.min === hf.max ? 50 : (staerke(hf, z.w) - hf.min) / (hf.max - hf.min) * 100;
  for (const k of ["q", "b", "d", "r"]) $("#z-" + k).value = z[k];
  if (document.activeElement !== $("#k-eigen")) $("#k-eigen").value = "#" + z.a;
  const p = preis(); $("#f-preis").textContent = p ? p.kurz : "";
  if (hier("briefing")) zeichneSumme();
});
$("#k-eigen").addEventListener("input", e => setze(repariere({...z, a: e.target.value.slice(1)}), {sofort: false}));
$("#z-w").addEventListener("input", e => { const hf = finde(SCHRIFTEN, z.hf); setze({w: Math.round((hf.min + (hf.max - hf.min) * e.target.value / 100) / 50) * 50}, {sofort: false}); });
for (const k of ["q", "b", "d", "r"]) $("#z-" + k).addEventListener("input", e => setze({[k]: +e.target.value}, {sofort: false}));

/* ============================================================ BEWEGUNGEN
   Jede Kachel führt ihren Effekt vor: erst ohne, dann mit. Das braucht keine Maus und läuft auch am Handy. */
const STELLEN = {karte: ".karte", links: "nav a:nth-child(2)", knopf: ".knopf"}, UMSCHALTEN = ["echo", "marker", "korn", "licht", "glas", "laufband"];
const ZIELE_IM_BILD = {heben: ".raster", zoom: ".raster", invert: ".raster", kippen: ".raster", einblenden: ".raster", glas: ".raster", laufband: ".band"};
const BUEHNENCSS = `.seite{height:270px;overflow:hidden;position:relative}.mitte.mitte{height:270px;min-height:0;display:grid;place-content:center;justify-items:center;padding:16px}.mitte h1{font-size:60px;text-align:center;overflow-wrap:anywhere}.mitte .karte{width:210px}.mitte .bild{aspect-ratio:3/2}.mitte .karte-text{padding:12px 16px}.mitte .kopf{background:none;border:0;padding:0}.mitte nav{display:flex!important;gap:26px}.mitte nav a{font:700 24px var(--text)}.mitte .knopf{font-size:21px}.mitte .band{width:400px;font-size:30px}.mitte.drei{grid-template-columns:repeat(3,108px);gap:12px;align-items:center}.drei .karte{width:auto}.drei .karte-text{padding:8px 10px;font-size:14px}.hero.mitte>.bild{display:block;position:absolute;inset:auto;width:200px;aspect-ratio:1;left:50%;top:50%;margin:-100px;border-radius:50%}.hero.mitte h1{position:relative}
.tiefe :is(h1,.bild){transition:translate 1.5s cubic-bezier(.4,0,.2,1)}
.korn::after{opacity:.6!important;background-size:460px!important;filter:contrast(2.2)}
.zeiger{position:absolute;z-index:20;left:calc(50% + 34px);top:calc(50% + 26px);width:30px;height:30px;translate:110px 90px;opacity:0;transition:translate .6s cubic-bezier(.3,.7,.3,1),opacity .3s}.zeiger.da{translate:0 0;opacity:1}`;
const ZEIGER = `<svg class="zeiger" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 1.2 4 7-3.2 1.7-3.9-7L4 21z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg>`;
const KULISSE = {
  karte: () => `<div class="mitte"><article class="karte">${fotoHTML(erstesFoto())}<div class="karte-text"><h3>${esc(finde(BRANCHEN, brief.branche)?.karten[0] || "Lorem ipsum")}</h3></div></article></div>`,
  links: () => `<div class="mitte"><header class="kopf"><nav>${WEB.seiten.slice(1, 4).map(s => `<a>${esc(s.n.split(" ")[0])}</a>`).join("") || "<a>Lorem</a><a>Ipsum</a>"}</nav></header></div>`,
  knopf: () => `<div class="mitte"><a class="knopf">${esc(finde(BRANCHEN, brief.branche)?.knopf[0] || "Lorem ipsum")}</a></div>`,
  titel: () => `<div class="mitte"><h1 data-text="${beispiel()}"><span>${beispiel()}</span></h1></div>`,
  flaeche: () => `<section class="hero mitte"><h1 data-text="${beispiel()}"><span>${beispiel()}</span></h1></section>`,
  scroll: e => e.id === "parallax" ? `<section class="hero mitte tiefe">${fotoHTML(erstesFoto())}<h1><span>${beispiel()}</span></h1></section>` : `<div class="mitte drei">${fotosFuer(brief.branche).slice(0, 3).map(f => `<article class="karte">${fotoHTML(f.id)}<div class="karte-text"><b>Lorem</b></div></article>`).join("")}</div>`,
  band: () => `<div class="mitte">${BAND}</div>`
};
$("#k-effekt").innerHTML = [...new Set(EFFEKTE.map(e => e.gruppe))].map(g => `<h2>${ORTE[g][0]}</h2>${ORTE[g][1] ? `<p class="klein">${ORTE[g][1]}</p>` : ""}<div class="kacheln">${EFFEKTE.filter(e => e.gruppe === g).map(e => kachel(e.id, 400, '<i class="zustand" aria-hidden="true"></i>')).join("")}</div>`).join("");
const effektkacheln = new Map($$("#k-effekt .kachel").map(b => { const d = $("div", b); d.inert = true; d.style.width = "400px"; kachelmass.observe(d.parentElement); return [b.dataset.kachel, {b, v: schatten(d), e: finde(EFFEKTE, b.dataset.kachel)}]; }));
/* Vorher (an = false) und nachher (an = true). Statt der Maus schaltet die Klasse .an. */
function zeigeEffekt(k, an) {
  const {e, v, b} = k, w = v.root;
  if (UMSCHALTEN.includes(e.id)) { v.css.textContent = an ? k.mit : k.ohne; const l = $(".band", w); if (l) l.style.visibility = an ? "" : "hidden"; }
  else if (e.id === "parallax") { $("h1", w).style.setProperty("--weg", an ? "-46px" : "46px"); $(".bild", w).style.setProperty("--weg", an ? "26px" : "-20px"); }
  else if (e.id === "einblenden") $$(".karte", w).forEach((x, n) => { x.classList.toggle("wartet", !an); x.classList.toggle("kommt", an); x.style.animationDelay = n * 160 + "ms"; x.style.animationFillMode = "backwards"; });
  else { const x = $(STELLEN[e.demo], w); x.classList.toggle("an", an); $(".zeiger", w).classList.toggle("da", an); if (e.id === "kippen") { x.style.setProperty("--rx", an ? "10deg" : "0deg"); x.style.setProperty("--ry", an ? "-16deg" : "0deg"); } }
  $(".zustand", b).textContent = an ? "mit" : "ohne"; b.classList.toggle("mit", an);
}
function maleEffekte() {
  for (const k of effektkacheln.values()) {
    const s = pruefe({...z, he: "plakat", fx: [k.e.id], d: 20}), farbe = k.e.id === "parallax" ? ".hero .bild{display:block}" : "";
    const mit = baueCSS(s).replace(/:hover/g, ".an") + farbe + BUEHNENCSS, html = `<div class="seite${k.e.id === "korn" ? " korn" : ""}">${KULISSE[k.e.demo](k.e)}${STELLEN[k.e.demo] && k.e.id !== "glas" ? ZEIGER : ""}</div>`;
    if (k.mit === mit && k.html === html) continue;
    k.mit = mit; k.ohne = baueCSS({...s, fx: []}) + BUEHNENCSS; k.html = html;
    v0(k); $("b", k.b).textContent = nenn("effekt", k.e); effektwache.observe(k.b);
  }
}
function v0(k) { k.v.css.textContent = k.mit; setzHTML(k.v.inhalt, k.html); zeigeEffekt(k, true); }
function spiele(k, immer = false) {
  clearTimeout(k.uhr); if (RUHIG) return;
  zeigeEffekt(k, false); k.uhr = setTimeout(() => { zeigeEffekt(k, true); if (immer) k.uhr = setTimeout(() => spiele(k, true), 2200); }, 1000);
}
const effektwache = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; effektwache.unobserve(e.target); const k = effektkacheln.get(e.target.dataset.kachel), n = $$(".kachel", e.target.parentElement).indexOf(e.target); setTimeout(() => spiele(k), 300 + n * 250); }), {threshold: .6});
for (const k of effektkacheln.values()) {
  k.b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") spiele(k, true); });
  k.b.addEventListener("focus", () => { if (k.b.matches(":focus-visible")) spiele(k, true); });
  for (const t of ["pointerleave", "blur"]) k.b.addEventListener(t, () => { clearTimeout(k.uhr); zeigeEffekt(k, true); });
  k.b.addEventListener("click", () => {
    schalteEffekt(k.e.id); const an = z.fx.includes(k.e.id), maus = matchMedia("(hover:hover)").matches;
    if (!matchMedia("(hover:hover)").matches) spiele(k);
    $("#hinweis").textContent = !an ? "" : k.e.gruppe === "Hover" && !maus ? "Zu sehen am Computer, sobald die Maus die Stelle berührt." : PROBIEREN[k.e.id] || "";
    zeigeStelle(ZIELE_IM_BILD[k.e.id]);
  });
}

/* ============================================================ LETZTER SCHRITT */
const farbwort = () => { const l = KACHELN.farbe.liste(); return l.slice(1).concat(l[0]).find(p => gleich(p, z))?.wort || "eigene Mischung"; };
const wahlworte = () => [["Eindruck", nenn("stil", finde(STILE, z.st)), "eindruck"], ["Farben", farbwort(), "farbe"], ["Fotos", nenn("foto", finde(FOTOSTILE, z.fo)), "farbe"], ["Schrift", nenn("schrift", finde(SCHRIFTEN, z.hf)), "schrift"], ["Erster Blick", nenn("kopf", finde(KOPFBEREICHE, z.he)), "anordnung"], ["Anordnung", nenn("raster", finde(RASTER, z.gr)), "anordnung"], ["Bewegung", z.fx.map(f => nenn("effekt", finde(EFFEKTE, f))).join("; ") || "ruhig, still", "bewegung"]];
function zeichneSumme() { const h = [...wahlworte(), ["Seiten", WEB.seiten.map(s => s.n).join(", "), "inhalt"]].map(([n, w, id]) => `<dt>${n}</dt><dd>${esc(w)}</dd><dd><button type="button" data-geh="${id}" aria-label="${n} ändern">Ändern</button></dd>`).join(""); if ($("#k-summe").innerHTML !== h) $("#k-summe").innerHTML = h; }

/* Der Text, der beim Anbieter ankommt. js/angebot.js liest ihn wieder ein, die Überschriften müssen deshalb gleich bleiben. */
function briefText(mit = DIREKT) {
  bilderDabei = mit; const kauf = brief.weg === "kauf";
  return `${kauf ? "Bestellung" : "Anfrage"}: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}${kauf ? `\n\nWunsch\n• Die Webseite als Dateien kaufen\n• Läuft auf: ${ABLAGEN[brief.ablage]}` : `

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}`}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}
${kauf ? "" : `
Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}
`}
Gestaltung
${punkte(wahlworte().map(([n, w]) => `${n}: ${w}`))}
${preis() ? `• ${kauf ? "Preis" : "Richtpreis"}: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
}
/* Kaufen oder anfragen: nur zeigen, was zum gewählten Weg gehört */
function zeigeWeg() {
  const kauf = brief.weg === "kauf", direkt = kauf && !!verkauf, p = ANBIETER.preise;
  $$("[data-nur]").forEach(e => e.hidden = e.dataset.nur !== (kauf ? "kauf" : "angebot"));
  $$('[name="weg"]').forEach(r => r.checked = r.value === (kauf ? "kauf" : "angebot"));
  $("#kaufpreis").textContent = Number.isFinite(p?.code) ? p.code.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR"}) + (p.hinweis ? " " + p.hinweis : "") : "";
  $("#agb-zeile").hidden = !direkt;
  $("#b-senden").textContent = direkt ? "Zahlungspflichtig bestellen" : kauf ? "Kauf anfragen" : "Angebot anfordern";
  $("#b-was").textContent = direkt ? (verkauf.testbetrieb ? "Testbetrieb: Es wird nichts abgebucht. " : "") + "Sie bezahlen auf der gesicherten Seite von Stripe. Danach startet hier der Download." : kauf ? "Noch unverbindlich. Sie bekommen eine Rechnung und nach der Zahlung Ihre Webseite als ZIP-Datei." : "Unverbindlich und kostenlos.";
}

/* ---------- Anfragen, kaufen, abholen ---------- */
{
const BESTELLUNG = "handbuch-bestellung", knopf = $("#b-senden");
const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; const el = feld === "agb" ? $("#b-agb") : feld && $(EINGABEN[feld]); if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } };
const verweis = (text, ziel) => { const l = document.createElement("a"); l.href = ziel; l.target = "_blank"; l.rel = "noopener"; l.textContent = text; return l; };
$("#agb-text").append("Ich akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), " und möchte die Dateien sofort nach der Zahlung bekommen. Mir ist klar, dass mein ", verweis("Widerrufsrecht", ANBIETER.widerruf || "#"), " damit erlischt.");
$("#b-agb").addEventListener("change", e => { e.target.removeAttribute("aria-invalid"); fehler(""); });
if (ANBIETER.datenschutz) $("#b-hinweis").append(" Wie Ihre Angaben verarbeitet werden, steht in der ", verweis("Datenschutzerklärung", ANBIETER.datenschutz), ".");
$$('[name="weg"]').forEach(r => r.addEventListener("change", () => { fehler(""); $("#b-ersatz").hidden = true; aendereBrief({weg: r.value}); }));

/* Klappt der direkte Versand nicht, geht nichts verloren: Mailprogramm, Kopie oder Datei. */
function ersatz(grund) {
  const e = $("#b-ersatz"), text = briefText(false); e.hidden = false;
  e.innerHTML = `<p><b>${esc(grund)}</b> Ihre Angaben sind noch da. ${ANBIETER.mail ? "Sie können sie über Ihr Mailprogramm schicken." : "Sie können sie kopieren oder als Datei sichern."}${logo || eigeneFotos().length ? " Logo und eigene Fotos hängen Sie bitte selbst an." : ""}</p><div class="knoepfe">${ANBIETER.mail ? `<a class="knopf" id="b-mail" target="_blank" rel="noopener">Im Mailprogramm öffnen</a>` : ""}<button type="button" class="knopf leer" id="b-kopie">Anfrage kopieren</button><button type="button" class="knopf leer" id="b-sichern">Als Datei sichern</button></div>`;
  if (ANBIETER.mail) {
    /* Der Entwurf ist für eine Mailadresse mit eingebautem Text meist zu lang. Dann kommt er über die Zwischenablage. */
    const lang = encodeURIComponent(text).length > 1800;
    $("#b-mail").href = `mailto:${ANBIETER.mail}?subject=${encodeURIComponent("Anfrage: " + (brief.name || "neue Webseite"))}&body=${encodeURIComponent(lang ? "Bitte hier einfügen, die Anfrage ist schon kopiert (Strg+V, auf dem Mac Cmd+V):\n\n" : text)}`;
    if (lang) $("#b-mail").addEventListener("click", () => kopiere(text, "Kopiert. Fügen Sie den Text jetzt in die Mail ein."));
  }
  $("#b-kopie").addEventListener("click", () => kopiere(text));
  $("#b-sichern").addEventListener("click", () => ladeText(text, "anfrage.txt"));
  e.scrollIntoView({block: "nearest"});
}
function danke(nummer, kauf, ohneBilder) {
  const d = $("#b-danke"); $("#bform").hidden = true; d.hidden = false;
  d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Ihre ${kauf ? "Kaufanfrage" : "Anfrage"} ist verschickt.</h3><p>${kauf ? "Die Rechnung" : "Das Angebot"} bekommen Sie an <b>${esc(brief.mail)}</b>. ${kauf ? "Nach der Zahlung kommt Ihre Webseite als ZIP-Datei. " : ""}Ihre Vorgangsnummer ist <b>${esc(nummer)}</b>.</p>${ohneBilder ? `<p><b>${logo ? "Logo und Fotos waren" : "Ihre Fotos waren"} zu groß und fehlen in der Anfrage.</b> Schicken Sie sie bitte einfach als Antwort auf die nächste Mail.</p>` : ""}<p>Ihr Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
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
  if (!brief.wer.trim()) return fehler("Bitte tragen Sie Ihren Namen ein.", "wer");
  if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler(`Bitte prüfen Sie Ihre E-Mail-Adresse, dorthin ${kauf ? "geht die Rechnung" : "kommt das Angebot"}.`, "mail");
  if (direkt && !$("#b-agb").checked) return fehler("Bitte bestätigen Sie die Bedingungen.", "agb");
  if (eigeneFotos().length > 24) return fehler("Bitte nehmen Sie höchstens 24 eigene Fotos.");
  if (!DIREKT) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
  knopf.disabled = true; knopf.textContent = direkt ? "Weiter zur Zahlung" : "Wird gesendet";
  try {
    await eigeneDa;
    if (direkt) {
      const {logo: l, fotos, ...felder} = entwurf(), r = await schicke("bestellen", {...felder, zustimmung: true}, {logo: l, fotos});
      if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {sitzung: r.sitzung, nummer: r.nummer, url: r.url, zeit: Date.now()}); location.assign(r.url); return; }
      if (r.status === 422) fehler(r.fehler, r.feld); else ersatz(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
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
  if (!hier("briefing")) geh("briefing"); gestartet = true;
  zeigeKasten("Einen Moment", "Ihre Zahlung wird geprüft.", []); kasten.scrollIntoView({block: "center", behavior: "instant"});
  const nochmal = ["Noch einmal prüfen", () => hole(b), true];
  try {
    const a = await sende("abholen", {sitzung: b.sitzung}), r = a.ok ? {ok: true, nummer: a.headers.get("X-Nummer")} : await a.json();
    if (r.nummer) b = {...b, nummer: r.nummer};
    if (r.verfallen) return zeigeKasten(`Bestellung ${b.nummer || ""} ist abgelaufen`, "Es wurde nichts abgebucht. Ihr Entwurf ist noch da, Sie können ihn neu bestellen.", [["Schließen", verwerfe]]);
    if (!r.ok) return zeigeKasten(`Bestellung ${b.nummer || ""}`, r.fehler || "Der Server antwortet gerade nicht.", [...(r.offen && b.url ? [["Weiter zur Zahlung", () => location.assign(b.url), true], ["Bestellung verwerfen", verwerfe]] : [nochmal])]);
    const zip = await a.blob(), los = () => lade(zip, "webseite.zip"); los();
    merke(BESTELLUNG, {...b, geliefert: true});
    zeigeKasten("Danke, Ihre Webseite ist fertig", `Bestellung ${b.nummer}. Die ZIP-Datei enthält ${+a.headers.get("X-Seiten")} Seiten mit allen Bildern und Schriften. Wie Sie sie online stellen, steht in der Datei LIESMICH.txt. Den Link zum Download bekommen Sie auch per E-Mail.`, [["ZIP noch einmal laden", los, true], ["Weiter am Entwurf arbeiten", () => { kasten.hidden = true; geh("inhalt"); }]]);
    kasten.focus({preventScroll: true});
  } catch { zeigeKasten(`Bestellung ${b.nummer || ""}`, "Der Server antwortet gerade nicht. Ihre Bestellung ist gespeichert, den Link zum Download bekommen Sie auch per E-Mail.", [nochmal]); }
}
addEventListener("load", async () => {
  if (!DIREKT) return;
  const p = new URLSearchParams(location.search), bezahlt = p.get("bezahlt"), b = holeJSON(BESTELLUNG);
  if (bezahlt || p.has("abgebrochen")) { p.delete("bezahlt"); p.delete("abgebrochen"); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "") + location.hash); }
  /* Der Link aus der Bestätigung funktioniert in jedem Browser, auch ohne gemerkte Bestellung. */
  if (bezahlt && /^cs_\w+$/.test(bezahlt) && b?.sitzung !== bezahlt) hole({sitzung: bezahlt, zeit: Date.now()});
  else if (b?.sitzung && b.geliefert && !bezahlt) {
    if (Date.now() - b.zeit > 30 * 864e5) verwerfe();
    else zeigeKasten(`Ihre Bestellung ${b.nummer}`, "Sie können Ihre gekaufte Webseite 30 Tage lang noch einmal laden.", [["ZIP laden", () => hole(b), true], ["Ausblenden", () => { kasten.hidden = true; }]]);
  } else if (b?.sitzung) hole(b);
  try {
    const r = await (await fetch(ANBIETER.server + "status")).json();
    if (r.kauf && ANBIETER.agb && ANBIETER.widerruf) { verkauf = r; ANBIETER.preise = {...ANBIETER.preise, code: r.preis, waehrung: r.waehrung}; zeichneBriefing(); }
  } catch {}
});
}
