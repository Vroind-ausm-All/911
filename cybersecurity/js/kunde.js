/* ============================================================
   KUNDENFASSUNG: in zehn Schritten zur Webseite, danach online stellen, anfragen oder mitnehmen.
   bauen.mjs setzt diese Datei in studio.js ein. Sie nutzt alles, was dort steht.
   ============================================================ */
const SCHRITTE = $$("[data-schritt]").map(e => ({id: e.dataset.schritt, kurz: e.dataset.kurz, e}));
const zuletzt = holeJSON("handbuch-schritt") || {};
let schritt = 0, weit = Math.min(SCHRITTE.length - 1, Math.max(0, parseInt(zuletzt.weit) || 0));
/* Solange niemand selbst einen Eindruck gewählt hat, zeigt die Vorschau den besten Vorschlag. */
let selbst = !!zuletzt.selbst;
$("#ablauf").addEventListener("click", e => { if (!selbst && e.target.closest("#s-branche,#s-wirkung") && e.target.closest("[data-wert]") && (brief.branche || brief.wirkung)) ladeStil(rangliste()[0]); });
const hier = id => SCHRITTE[schritt].id === id;
$("#schritte").innerHTML = SCHRITTE.map((s, n) => `<li><button type="button" data-geh="${s.id}"><canvas data-stein="${"beshawikoz"[n]}" data-paar="${n % 6}" aria-hidden="true"></canvas><span>${s.kurz}</span></button></li>`).join("");
const steine = $$("#schritte canvas").map(Druck.stein), wand = Druck.wand($("#wand"));
const nameSetzen = () => wand.setze(brief.name.trim());

const merkeSchritt = () => merke("handbuch-schritt", {id: SCHRITTE[schritt].id, weit, selbst});
function geh(id, {neu = true, fokus = true} = {}) {
  const n = SCHRITTE.findIndex(s => s.id === id); if (n < 0) return;
  schritt = n; weit = Math.max(weit, n); merkeSchritt(); zaehle(id);
  SCHRITTE.forEach((s, i) => { s.e.hidden = i !== n; });
  $("#ablauf").dataset.jetzt = id; $("#hinweis").textContent = "";
  schalteGross(false); edit = id === "inhalt"; wahl = -1; neben = id === "kontakt" ? "impressum" : ""; if (!edit) seiteNr = 0;
  if (id === "briefing") fuelleVor();
  if (neu && !EINGEBETTET) history.pushState(null, "", "#" + id);
  $$("#schritte button").forEach((b, i) => { b.classList.toggle("war", i <= weit && i !== n); i === n ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
  steine.forEach((s, i) => i <= weit ? s.stempeln(i === n) : s.loesen());
  const jetzt = $("#schritte [aria-current]"), leiste = $("#schritte"); leiste.scrollLeft = jetzt.offsetLeft - 60;
  $("#f-zurueck").disabled = n === 0; $("#f-weiter").hidden = n === SCHRITTE.length - 1;
  $("#f-weiter").innerHTML = "Weiter" + (SCHRITTE[n + 1] ? `<span>: ${SCHRITTE[n + 1].kurz}</span>` : "");
  $("#f-stand").textContent = `Schritt ${n + 1} von ${SCHRITTE.length}`; document.documentElement.style.setProperty("--fortschritt", (n + 1) / SCHRITTE.length);
  zeichne(); $("#vorschau").scrollTop = 0; maleKacheln();
  if (fokus) { scrollTo({top: 0, behavior: "instant"}); $("h1", SCHRITTE[n].e).focus({preventScroll: true}); }
}
/* Einstieg: über die Adresse, sonst dort weiter, wo man aufgehört hat */
/* Welche Schritte in diesem Besuch offen waren. Beim Verlassen geht die Liste einmal zum Server, der nur Summen speichert.
   Nichts davon bleibt auf dem Gerät. Ohne ZAEHLER auf dem Server oder mit dem Datenschutzsignal des Browsers wird nichts gesendet. */
const offenePunkte = new Set(), gemeldet = new Set(); let zaehlt = false;
const zaehle = p => { if (!gemeldet.has(p)) { gemeldet.add(p); offenePunkte.add(p); } };
const meldePunkte = () => { if (!zaehlt || !offenePunkte.size || navigator.globalPrivacyControl) return; const f = new FormData(); f.append("felder", JSON.stringify({punkte: [...offenePunkte]})); offenePunkte.clear(); fetch(ANBIETER.server + "schritt", {method: "POST", headers: {"X-Baukasten": "1"}, body: f, keepalive: true}).catch(() => {}); };
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") meldePunkte(); }); addEventListener("pagehide", meldePunkte);
let gestartet = false, SCHNELL = null; /* SCHNELL öffnet das Fenster aus js/schnell.js, auch über den Link #schnell */
function aufSchritt(h) {
  if (h === "schnell" && SCHNELL) { history.replaceState(null, "", location.pathname + location.search); setTimeout(SCHNELL); }
  const id = SCHRITTE.some(s => s.id === h) ? h : gestartet ? SCHRITTE[0].id : zuletzt.id || SCHRITTE[0].id, erstes = !gestartet; gestartet = true;
  if (!erstes && hier(id)) return;
  geh(SCHRITTE.some(s => s.id === id) ? id : SCHRITTE[0].id, {neu: false, fokus: !erstes});
}
/* Einstieg von einer anderen Seite: #los-… bringt Name, Branche und Wirkung mit. Hinter dem # bleibt alles im Browser. */
function losgeht(h) {
  const m = h.match(/^los-([\w-]{1,600})$/); if (!m) return false;
  history.replaceState(null, "", location.pathname + location.search);
  try {
    const [name, branche, wirkung] = JSON.parse(entpacke64(m[1])); gestartet = true;
    aendereBrief({...(typeof name === "string" && name.trim() && {name: name.slice(0, 80)}), ...(finde(BRANCHEN, branche) && {branche}), ...(finde(WIRKUNGEN, wirkung) && {wirkung})}); fuelle();
    if (!selbst && (brief.branche || brief.wirkung)) ladeStil(rangliste()[0]);
    geh("eindruck", {fokus: false}); return true;
  } catch { return false; }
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
const beispiel = () => esc(INHALT.name || "Ihr Name");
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
  schrift: {breite: 460, liste: () => SCHRIFTEN, zeigt: s => alleSchriften || s.id === z.hf || ersteSchriften().includes(s.id), wort: s => nenn("schrift", s), an: s => s.id === z.hf, nimm: s => waehle({hf: s.id, tf: textZu(s)}),
    male: s => { const n = INHALT.name || "Ihr Name"; return [baueCSS({...z, hf: s.id, tf: textZu(s), ks: 0, lw: VORGABE.lw, fx: [], b: 17}) + `.probe{height:230px;display:grid;align-content:center;gap:12px;padding:22px 28px}.probe h3{font-size:${Math.max(30, Math.min(62, 760 / Math.max(8, n.length)))}px;line-height:1.05;overflow-wrap:anywhere}.probe p{font-size:23px}`,
      `<div class="seite"><div class="probe"><h3>${esc(n)}</h3><p>${esc(INHALT.slogan || finde(BRANCHEN, brief.branche)?.slogan || "Schön, dass Sie da sind.")}</p></div></div>`]; }},
  schnitt: {breite: 460, liste: () => SCHNITTE, zeigt: s => schnitteVon().includes(s), wort: s => WORTE.schnitt[s.id], an: s => s === schnittJetzt(), nimm: s => waehle({w: s.w, ks: s.ks}),
    male: s => { const n = INHALT.name || "Ihr Name"; return [baueCSS({...z, w: s.w, ks: s.ks, fx: [], b: 17}) + `.probe{height:230px;display:grid;align-content:center;padding:22px 28px}.probe h3{font-size:${Math.max(30, Math.min(66, 720 / Math.max(8, n.length)))}px;line-height:1.05;overflow-wrap:anywhere}`, `<div class="seite"><div class="probe"><h3>${esc(n)}</h3></div></div>`]; }},
  lese: {breite: 460, liste: () => SCHRIFTEN, zeigt: s => LESESCHRIFTEN.includes(s.id) || s.id === z.tf, wort: s => nenn("schrift", s), an: s => s.id === z.tf, nimm: s => waehle({tf: s.id}),
    male: s => [baueCSS({...z, tf: s.id, fx: [], b: 17}) + ".probe{height:230px;display:grid;align-content:center;padding:22px 28px}.probe p{font-size:27px;line-height:1.5}", `<div class="seite"><div class="probe"><p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy.</p></div></div>`]},
  kopf: {breite: 1200, liste: () => KOPFBEREICHE, wort: k => nenn("kopf", k), an: k => k.id === z.he, nimm: k => { waehle({he: k.id}); zeigeStelle(); },
    male: k => { const x = {...z, he: k.id, fx: []}; return [baueCSS(x) + ".fuss{display:none!important}.seite{min-height:750px}", kleinbild(x, "kopfbild")]; }},
  raster: {breite: 1100, liste: () => RASTER.filter(r => r.id !== "auto"), /* sieht mit sechs Kacheln aus wie "spalten" */ wort: r => nenn("raster", r), an: r => r.id === (z.gr === "auto" ? "spalten" : z.gr), nimm: r => { waehle({gr: r.id}); if (!zeigeStelle(".raster")) $("#hinweis").textContent = "Auf Ihren Seiten gibt es noch keine Kacheln. Im Schritt Inhalt fügen Sie welche hinzu."; },
    male: r => { const x = {...z, gr: r.id, fx: []}; return [baueCSS(x) + ".kopf,.fuss,.teil>h2,.karte p,.karte .verweis{display:none!important}.teil{padding:34px}.karte-text{padding:14px 18px}.karte h3{font-size:26px}.seite{min-height:825px;display:grid;align-content:center}", kleinbild(x, "karten")]; }}
};
/* Schriften, die in langen Texten anstrengen, bekommen für den Text eine ruhige Partnerin. */
const lesbar = s => ["Display", "Handschrift", "Mono"].includes(s.art) || ["playfair", "instrument", "fraunces"].includes(s.id) ? s.paar : s.id;
/* Hat jemand die Textschrift selbst gewählt, bleibt sie beim Wechsel der Überschrift. */
const textZu = s => z.tf !== lesbar(finde(SCHRIFTEN, z.hf)) && z.tf !== ausStil(z.st).tf ? z.tf : lesbar(s);
const LESESCHRIFTEN = ["hanken", "intertight", "manrope", "archivo", "sourceserif", "newsreader"];
/* Zuerst acht verschiedene Schriften, die des Eindrucks voran. Der Rest steckt hinter einem Knopf. */
let alleSchriften = false;
const ersteSchriften = () => [...new Set([ausStil(z.st).hf, "intertight", "playfair", "bigshoulders", "hanken", "fraunces", "spacegrotesk", "caveat", "unbounded"])].slice(0, 8);
const SCHNITTE = [{id: "zart", w: 300, ks: 0}, {id: "schlicht", w: 400, ks: 0}, {id: "fest", w: 600, ks: 0}, {id: "fett", w: 800, ks: 0}, {id: "fliessend", w: 400, ks: 1}, {id: "schwung", w: 700, ks: 1}];
/* Nur Schnitte, die es in dieser Schrift gibt und die man unterscheiden kann */
function schnitteVon() { const s = finde(SCHRIFTEN, z.hf), da = new Set(); return SCHNITTE.filter(x => x.w === 400 || staerke(s, x.w) !== staerke(s, 400)).filter(x => { const k = staerke(s, x.w) + "-" + x.ks; return (!x.ks || s.kursiv) && !da.has(k) && da.add(k); }); }
function schnittJetzt() { const s = finde(SCHRIFTEN, z.hf), w = staerke(s, z.w), l = schnitteVon().filter(x => x.ks === +istKursiv(z)); return l.reduce((a, b) => Math.abs(staerke(s, b.w) - w) < Math.abs(staerke(s, a.w) - w) ? b : a); }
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
      const t = k.b.get(e.id); t.b.hidden = !!k.zeigt && !k.zeigt(e); if (t.b.hidden) return;
      const [css, html] = k.male(e);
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
  for (const k of ["q", "b", "d", "r", "lw", "tw", "sp", "bw"]) $("#z-" + k).value = z[k];
  $("#l-sp").hidden = finde(RASTER, z.gr).fest; $$("[data-sh]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sh === z.sh));
  $$("[data-up]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.up === z.up));
  $("#mehr-schriften").setAttribute("aria-expanded", alleSchriften); $("#mehr-schriften").textContent = alleSchriften ? "Weniger Schriften zeigen" : "Alle Schriften zeigen";
  if (document.activeElement !== $("#k-eigen")) $("#k-eigen").value = "#" + z.a;
  zeigePreis();
  nameSetzen(); zeichneFundorte();
  if (hier("briefing")) { zeichneSumme(); zeichneStartklar(); }
});
$("#k-eigen").addEventListener("input", e => setze(repariere({...z, a: e.target.value.slice(1)}), {sofort: false}));
$("#z-w").addEventListener("input", e => { const hf = finde(SCHRIFTEN, z.hf); setze({w: Math.round((hf.min + (hf.max - hf.min) * e.target.value / 100) / 50) * 50}, {sofort: false}); });
$("#s-gross").addEventListener("click", e => { const b = e.target.closest("[data-up]"); if (b) setze({up: +b.dataset.up}); });
$("#mehr-schriften").addEventListener("click", () => { alleSchriften = !alleSchriften; zeichne(); });
for (const k of ["q", "b", "d", "r", "lw", "tw", "sp", "bw"]) $("#z-" + k).addEventListener("input", e => setze({[k]: +e.target.value}, {sofort: false}));
$("#s-tiefe").addEventListener("click", e => { const b = e.target.closest("[data-sh]"); if (b) { setze({sh: b.dataset.sh}); zeigeStelle(".karte"); } });
/* Führt zum ersten Abschnitt mit mehreren Kacheln und klappt dort alles auf, was sich fein einstellen lässt. */
$("#fein-auf").addEventListener("click", () => {
  geh("inhalt"); waehleTeil(Math.max(0, seite().teile.findIndex(t => finde(TEILE, t.t).n)), true);
  const l = $$("#teileliste [data-auf=fein]"); l.forEach(x => { x.open = true; }); $("#teileliste .gewaehlt")?.scrollIntoView({block: "center", behavior: RUHIG ? "auto" : "smooth"}); $("summary", l[0])?.focus({preventScroll: true});
});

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

/* Jede Auswahl druckt den Stein des Schritts neu. */
$("#ablauf").addEventListener("click", e => { if (e.target.closest(".kachel,.marken button")) steine[schritt].stempeln(true); });

/* ============================================================ ADRESSE
   Unter welcher Adresse steht die Webseite, und wie sieht sie in der Suche und als geteilter Link aus? */
let verkauf2 = null, geprueft = {}; /* verkauf2: {preis, monate, domain, eigene}, sobald der Server Webseiten online stellen kann */
const wunschname = () => alsAdresse(brief.angaben.wunsch || INHALT.name || "ihre-seite");
const adresseJetzt = () => alsHost(brief.angaben.domain) || (verkauf2 ? `${wunschname()}.${verkauf2.domain}` : `www.${wunschname()}.de`);
const symbolURL = () => "data:image/svg+xml," + encodeURIComponent(symbolSVG(z, INHALT));
function zeichneFundorte() {
  const host = adresseJetzt(), titel = suchtitel(INHALT), text = suchtext(INHALT), zeichen = symbolURL();
  $("#adresszeile").textContent = host + (neben ? "/" + neben : seiteNr ? "/" + [...dateien(WEB).values()][seiteNr].replace(".html", "") : ""); if ($("#adresszeichen").src !== zeichen) $("#adresszeichen").src = zeichen;
  $("#a-titel").placeholder = suchtitel({...INHALT, a: {...INHALT.a, titel: ""}}); $("#a-beschreibung").placeholder = suchtext({...INHALT, a: {...INHALT.a, beschreibung: ""}});
  if (!hier("adresse")) return;
  const t = $(".treffer"), n = $(".nachricht");
  $("img", t).src = zeichen; $("span", t).textContent = $("div>span", n).textContent = host; $("b", t).textContent = $("b", n).textContent = titel; $("p+b+p", t).textContent = $("p", n).textContent = text;
  const foto = erstesFoto(); let b = $("img", n); if (foto) { if (!b) { b = new Image(); b.alt = ""; $("div", n).prepend(b); } if (b.dataset.id !== foto) { b.src = FOTOWEG(foto); b.dataset.id = foto; } } else b?.remove();
}
const wunsch = $("#a-wunsch"); let wunschuhr;
function zeichneWunsch() {
  $("#wunschfeld").hidden = !verkauf2; if (!verkauf2) return;
  $("#wunsch-ende").textContent = "." + verkauf2.domain;
  if (document.activeElement !== wunsch) wunsch.value = wunschname();
}
function pruefeWunsch(warte = 700) {
  clearTimeout(wunschuhr); if (!verkauf2 || meine) return;
  const n = wunschname(), s = $("#wunsch-stand"), zeige = () => { const g = geprueft[n]; s.className = g ? "gut" : "nein"; s.textContent = g ? "Diese Adresse ist frei." : n.length < 3 ? "Bitte mindestens drei Buchstaben." : "Diese Adresse ist schon vergeben. Hängen Sie zum Beispiel Ihren Ort an."; if (hier("briefing")) zeichneStartklar(); };
  if (n in geprueft) return zeige();
  s.className = ""; s.textContent = "";
  wunschuhr = setTimeout(async () => {
    try { const a = await sende("frei", {name: n}), r = await a.json(); if (a.status === 429) return pruefeWunsch(15000); if (!r.ok) return; geprueft[n] = r.frei; if (n === wunschname()) zeige(); } catch {}
  }, warte);
}
wunsch.addEventListener("input", () => { wunsch.removeAttribute("aria-invalid"); aendereBrief({angaben: {...brief.angaben, wunsch: alsAdresse(wunsch.value)}}); pruefeWunsch(); });
wunsch.addEventListener("blur", () => { wunsch.value = wunschname(); });
/* Was ein privater Anlass anders braucht als ein Betrieb */
nachher.push(() => {
  const p = istPrivat(INHALT), v = verborgen(INHALT);
  $("#zweckfeld").hidden = !!finde(BRANCHEN, brief.branche)?.still; $("#firmenangaben").hidden = p;
  $("#kontakt-text").textContent = p ? "Name und E-Mail zeigen Ihren Gästen, wer hinter der Webseite steht. Ist sie nur für Familie und Freunde, darf die Anschrift frei bleiben. Geht es um Ihren Beruf oder um Werbung, gehört sie dazu."
    : "Jede geschäftliche Webseite braucht ein Impressum und eine Datenschutzerklärung. Beides entsteht aus diesen Angaben. In der Vorschau sehen Sie es sofort.";
  $("#inhaber-frage").textContent = p ? "Ihr Name" : "Ihr Name oder Ihre Firma"; $("#a-inhaber").placeholder = p ? "Lorem Ipsum" : "Lorem Ipsum oder Ipsum GmbH, vertreten durch Lorem Dolor";
  $("#a-verborgen").checked = v; $("#verborgen-text").hidden = !v; $(".treffer").hidden = v;
});
$("#a-verborgen").addEventListener("change", e => aendereBrief({angaben: {...brief.angaben, suche: e.target.checked ? "aus" : "an"}}));
nachher.push(() => { if (hier("adresse") || hier("briefing")) { zeichneWunsch(); pruefeWunsch(); } });
/* Unvollständige Adressen fallen erst auf, wenn jemand das Feld verlässt, nicht beim Tippen. */
const zeigeDomain = () => { const w = (brief.angaben.domain || "").trim(), gut = !w || !!alsHost(w); $("#domain-stand").textContent = gut ? "" : "Diese Adresse ist noch nicht vollständig. Richtig wäre zum Beispiel www.beispiel.de."; $("#a-domain").toggleAttribute("aria-invalid", !gut); if (!gut) $("#a-domain").setAttribute("aria-invalid", "true"); };
$("#a-domain").addEventListener("change", zeigeDomain); $("#a-domain").addEventListener("input", () => { $("#domain-stand").textContent = ""; });

/* ============================================================ LETZTER SCHRITT */
/* Was schon bekannt ist, muss niemand zweimal eintippen. */
function fuelleVor() {
  const a = brief.angaben, neu = {}; for (const [k, w] of [["wer", a.inhaber], ["mail", a.mail], ["tel", a.tel]]) if (!brief[k] && w) neu[k] = w;
  if (Object.keys(neu).length) { aendereBrief(neu); fuelle(); }
}
/* Zählt, wo noch Beispiele stehen. Das Ergebnis gilt, bis sich etwas ändert. */
let gezaehlt = {};
function beispiele() {
  const marke = JSON.stringify([INHALT.name, INHALT.slogan, INHALT.branche, INHALT.a, z.fo]); if (gezaehlt.web === WEB && gezaehlt.marke === marke) return gezaehlt;
  const liste = [];
  WEB.seiten.forEach((s, nr) => { const d = document.createElement("template"); d.innerHTML = baueSeite(z, INHALT, {nr, edit: true}); $$("[data-t],[data-b]", d.content).forEach((e, ort) => {
    const foto = "b" in e.dataset, bild = foto && $("img", e);
    if (foto ? bild && !/^(blob:|data:image\/jpeg)/.test(bild.getAttribute("src")) : LATEIN.test(e.textContent)) liste.push({ort: nr * 1e5 + ort, nr, foto, wo: `[data-teil="${e.closest("[data-teil]")?.dataset.teil}"] [data-${foto ? "b" : "t"}="${foto ? e.dataset.b : e.dataset.t}"]`});
  }); });
  const fotos = liste.filter(x => x.foto).length;
  return gezaehlt = {web: WEB, marke, liste, fotos, texte: liste.length - fotos};
}
/* Führt der Reihe nach durch alles, was noch Beispiel ist: hinblättern, markieren, lostippen. */
let zuletztGezeigt = -1;
function naechstesBeispiel(foto) {
  const l = beispiele().liste.filter(x => x.foto === foto), ab = Math.floor(zuletztGezeigt / 1e5) === seiteNr ? zuletztGezeigt : seiteNr * 1e5 - 1, x = l.find(x => x.ort > ab) || l[0]; if (!x) return;
  zuletztGezeigt = x.ort; if (x.nr !== seiteNr || neben) zeigeSeite(x.nr);
  const el = $(x.wo, buehne.inhalt), v = $("#vorschau"); if (!el) return;
  for (let d = el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  const r = $("#rahmen").getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight / 2) $(".buehne").scrollIntoView({block: "start", behavior: "instant"});
  /* Beim Hineinklicken kann sich die Höhe ändern, deshalb danach noch einmal nachrücken. */
  const ruecke = () => { v.scrollTop += el.getBoundingClientRect().top - v.getBoundingClientRect().top - v.clientHeight / 3; }; ruecke();
  if (foto) return el.click();
  el.focus({preventScroll: true}); try { getSelection().selectAllChildren(el); } catch {}
  ruecke(); requestAnimationFrame(ruecke);
}
function zeichneLuecken() {
  $("#luecken").hidden = !hier("inhalt"); if (!hier("inhalt")) return; const {texte, fotos} = beispiele();
  $("#l-stand").textContent = texte || fotos ? `Beispiele: ${[texte && zahlwort(texte, "Text", "Texte"), fotos && zahlwort(fotos, "Foto", "Fotos")].filter(Boolean).join(", ")}` : "Alles ist von Ihnen. Hier fehlt nichts mehr.";
  $("#l-text").hidden = !texte; $("#l-foto").hidden = !fotos; $("#luecken").classList.toggle("gut", !texte && !fotos);
}
let lueckenuhr; const lueckenBald = () => { clearTimeout(lueckenuhr); lueckenuhr = setTimeout(zeichneLuecken, 250); };
nachher.push(() => { $("#luecken").hidden = !hier("inhalt"); lueckenBald(); }); buehne.root.addEventListener("focusout", lueckenBald);
$("#l-text").addEventListener("click", () => naechstesBeispiel(false)); $("#l-foto").addEventListener("click", () => naechstesBeispiel(true));
document.addEventListener("click", e => { const b = e.target.closest("[data-luecke]"); if (b) naechstesBeispiel(b.dataset.luecke === "foto"); });
const fehltWort = l => l.map(k => k === "inhaber" && istPrivat(INHALT) ? "Ihr Name" : FEHLT[k]).join(", ");
const zahlwort = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
function zeichneStartklar() {
  const b = beispiele(), fehlt = fehlendeAngaben(INHALT), n = wunschname(), a = brief.angaben, spaeter = !gehostet && wegJetzt() === "kauf" && brief.ablage === "einfach";
  const liste = [
    [!!INHALT.name, "Name", INHALT.name || "Noch kein Name", "betrieb"],
    [!b.texte, "Texte", b.texte ? `Noch ${zahlwort(b.texte, "Beispieltext", "Beispieltexte")}` : "Alle Texte sind Ihre eigenen", "inhalt"],
    [!b.fotos, "Fotos", b.fotos ? `Noch ${zahlwort(b.fotos, "Beispielfoto", "Beispielfotos")}` : "Alle Bilder passen", "inhalt"],
    [!fehlt.length, "Impressum und Datenschutz", fehlt.length ? "Es fehlt: " + fehltWort(fehlt) : "Fertig ausgefüllt", "kontakt"],
    [verkauf2 ? geprueft[n] === true || !!meine : !!alsHost(a.domain) || spaeter && !a.domain, "Adresse", verkauf2 && geprueft[n] === false && !meine ? `${n} ist schon vergeben` : a.domain && !alsHost(a.domain) ? "Noch nicht vollständig" : verkauf2 || a.domain ? adresseJetzt() : spaeter ? "Zuerst eine kostenlose, die eigene geht auch später" : "Noch offen", "adresse"]
  ];
  $("#b-luecken").textContent = (b.texte || b.fotos ? `Auf Ihrer Webseite stehen noch ${[b.texte && zahlwort(b.texte, "Beispieltext", "Beispieltexte"), b.fotos && zahlwort(b.fotos, "Beispielfoto", "Beispielfotos")].filter(Boolean).join(" und ")}. ` : "") + (direktVerkauf() ? "Nach dem Kauf können Sie 30 Tage lang alles ändern, ohne noch einmal zu bezahlen." : "");
  const h = liste.map(([gut, was, wie, id], i) => `<li class="${gut ? "gut" : ""}"><canvas data-stein="${"ntfia"[i]}" data-paar="${i}" aria-hidden="true"></canvas><span><b>${was}</b>${esc(wie)}</span><button type="button" data-geh="${id}"${!gut && id === "inhalt" ? ` data-luecke="${was === "Fotos" ? "foto" : "text"}"` : ""} aria-label="${was} ${gut ? "ändern" : "ergänzen"}">${gut ? "Ändern" : "Ergänzen"}</button></li>`).join(""), l = $("#startklar");
  if (l.dataset.stand === h) return;
  l.dataset.stand = h; l.innerHTML = h; $$("canvas", l).forEach((c, i) => { const s = Druck.stein(c); if (liste[i][0]) setTimeout(() => s.stempeln(), 160 * i); });
}
/* Das Bild beim Teilen braucht die vollständige Adresse. Ohne sie gibt es nur Titel und Text. */
const bildBeimTeilen = () => wegJetzt() === "online" || !!alsHost(brief.angaben.domain);
const erledigt = () => ["Passt sich an Handy, Tablet und Computer an", "Gut lesbar, auch mit schwachen Augen oder nur mit der Tastatur", "Lädt schnell, weil nur das Nötige geladen wird", "Seiten für Impressum und Datenschutz", "Kein Cookie-Banner nötig, weil es keine Cookies gibt", verborgen(INHALT) ? "Suchmaschinen werden gebeten, die Webseite nicht zu zeigen" : "Suchmaschinen finden jede Seite", bildBeimTeilen() ? "Schönes Bild und Titel, wenn jemand den Link teilt" : "Titel und Text, wenn jemand den Link teilt. Das Bild kommt dazu, sobald Ihre Adresse feststeht", hatFormular(WEB, INHALT) && "Kontaktformular mit Schutz vor Werbemüll", "Verschlüsselte Verbindung und Schutz vor Angriffen"].filter(Boolean).map(t => `<li>${t}</li>`).join("");
const farbwort = () => { const l = KACHELN.farbe.liste(); return l.slice(1).concat(l[0]).find(p => gleich(p, z))?.wort || "eigene Mischung"; };
const wahlworte = () => [["Eindruck", nenn("stil", finde(STILE, z.st)), "eindruck"], ["Farben", farbwort(), "farbe"], ["Fotos", nenn("foto", finde(FOTOSTILE, z.fo)), "farbe"], ["Schrift", nenn("schrift", finde(SCHRIFTEN, z.hf)), "schrift"], ["Überschriften", WORTE.schnitt[schnittJetzt().id] + (z.up ? ", alles groß" : ""), "schrift"], ["Texte", nenn("schrift", finde(SCHRIFTEN, z.tf)), "schrift"], ["Erster Blick", nenn("kopf", finde(KOPFBEREICHE, z.he)), "anordnung"], ["Anordnung", nenn("raster", finde(RASTER, z.gr)), "anordnung"], ["Bewegung", z.fx.map(f => nenn("effekt", finde(EFFEKTE, f))).join("; ") || "ruhig, still", "bewegung"]];
function zeichneSumme() { const h = [...wahlworte(), ["Seiten", WEB.seiten.map(s => s.n).join(", "), "inhalt"]].map(([n, w, id]) => `<dt>${n}</dt><dd>${esc(w)}</dd><dd><button type="button" data-geh="${id}" aria-label="${n} ändern">Ändern</button></dd>`).join(""); if ($("#k-summe").innerHTML !== h) $("#k-summe").innerHTML = h; }

/* Der Text, der beim Anbieter ankommt. js/angebot.js liest ihn wieder ein, die Überschriften müssen deshalb gleich bleiben. */
function briefText(mit = DIREKT) {
  bilderDabei = mit; const kauf = wegJetzt() === "kauf", online = wegJetzt() === "online";
  return `${kauf ? "Bestellung" : "Anfrage"}: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}${kauf ? `\n\nWunsch\n• Die Webseite als Dateien kaufen\n• Läuft auf: ${ABLAGEN[brief.ablage]}` : online ? `\n\nWunsch\n• Die Webseite online stellen\n• Adresse: ${adresseJetzt()}` : `

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}`}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}
${wegJetzt() !== "angebot" ? "" : `
Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}
`}
Gestaltung
${punkte(wahlworte().map(([n, w]) => `${n}: ${w}`))}
${preis() ? `• ${wegJetzt() !== "angebot" ? "Preis" : "Richtpreis"}: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
}
/* Kaufen oder anfragen: nur zeigen, was zum gewählten Weg gehört */
/* Private Anlässe gehen nur in den Sofortkauf, wenn auch an Privatleute verkauft wird. Sonst kommt eine Anfrage. */
const direktVerkauf = () => istPrivat(INHALT) && !ANBIETER.widerruf ? null : ({online: verkauf2, kauf: verkauf})[wegJetzt()] || null;
const ABLAGETEXT = {
  einfach: `Der Platz im Internet ist für kleine Webseiten kostenlos. Sie legen dafür ein eigenes Konto bei ${PLATZ.name} an, einem Anbieter aus den USA. Eine Adresse wie www.beispiel.de kostet extra. Nachrichten kommen als E-Mail: Statt eines Formulars gibt es einen Knopf, der das Mailprogramm öffnet.`,
  webspace: "Das Kontaktformular richten Sie mit zwei E-Mail-Adressen ein. Wie das geht, steht in der Anleitung dabei.",
  cloudflare: "Zum Hochladen brauchen Sie Übung mit dem Terminal. Das Kontaktformular ist dabei."
};
/* Welche Karte oben steht: online stellen, wenn dieser Server das darf, sonst die Dateien für das eigene Konto */
function ordneWege() {
  const f = $(".wege"), karte = w => $(`[value="${w}"]`, f).closest("label"), oben = karte(gehostet ? "online" : "kauf");
  karte("online").hidden = !gehostet; for (const w of ["online", "kauf"]) karte(w).classList.toggle("top", karte(w) === oben);
  $("legend", f).after(oben); if (gehostet) f.append(karte("kauf"));
  $("#kauf-titel").textContent = gehostet ? "Dateien mitnehmen" : "Selbst online stellen";
  $("#kauf-text").textContent = gehostet ? "Sie bekommen die ganze Webseite als Dateien, für Ihren eigenen Anbieter." : "Sie bekommen Ihre fertige Webseite und legen sie in drei Schritten auf Ihr eigenes Konto. Sie gehört Ihnen, ganz ohne Abo.";
}
$("#domain-frage").textContent = "Haben Sie schon eine eigene Adresse?"; $("#a-domain").placeholder = "www.beispiel.de, sonst einfach frei lassen";
const geldwort = (n, w) => n.toLocaleString("de-DE", {style: "currency", currency: w || "EUR", minimumFractionDigits: n % 1 ? 2 : 0});
const zeigePreis = () => { $("#f-preis").textContent = gekauft ? "Bezahlt" : preis()?.kurz || ""; };
function zeigeWeg() {
  zeigePreis();
  const w = wegJetzt(), direkt = direktVerkauf(), p = ANBIETER.preise || {}, geld = n => Number.isFinite(n) ? geldwort(n, p.waehrung) + (p.hinweis ? " " + p.hinweis : "") : "";
  $$("[data-nur]").forEach(e => e.hidden = !e.dataset.nur.split(" ").includes(w));
  $$('[name="weg"]').forEach(r => r.checked = r.value === w);
  $("#kaufpreis").textContent = geld(p.code); $("#onlinepreis").textContent = geld(p.online) + (verkauf2 ? ` für ${verkauf2.monate} Monate` : "");
  $("#einrichtpreis").textContent = Number.isFinite(p.einrichten) ? geldwort(p.einrichten, p.waehrung) : "";
  $("#s-preis").hidden = gehostet || !Number.isFinite(p.code); $("#s-preis").textContent = `Gestalten kostet nichts. Die fertige Webseite kostet ${geld(p.code)}.`;
  $("#online-text").textContent = "Ihre Webseite geht so online, wie Sie sie hier sehen. Texte und Bilder ändern Sie später genauso einfach." + (verkauf2 ? " Es verlängert sich nichts von selbst." : "");
  $("#ablage-text").textContent = ABLAGETEXT[brief.ablage]; $("#erledigt").innerHTML = erledigt();
  $("#agb-zeile").hidden = !direkt; $("#agb-text").replaceChildren(...agbText(w));
  $("#b-senden").textContent = direkt ? "Zahlungspflichtig bestellen" : {online: "Online stellen lassen", kauf: "Webseite anfragen", angebot: "Angebot anfordern"}[w];
  $("#b-was").textContent = direkt ? (direkt.testbetrieb ? "Testbetrieb: Es wird nichts abgebucht. " : "") + "Sie bezahlen auf der gesicherten Seite von Stripe. " + (w === "online" ? "Sobald die Zahlung bestätigt ist, steht Ihre Webseite im Internet." : "Danach startet hier der Download.") : {online: "Noch unverbindlich. Sie bekommen eine Antwort mit Preis und Termin.", kauf: "Noch unverbindlich. Sie bekommen eine Rechnung und nach der Zahlung Ihre Webseite mit einer kurzen Anleitung.", angebot: "Unverbindlich und kostenlos."}[w];
}
const verweis = (text, ziel) => { const l = document.createElement("a"); l.href = ziel; l.target = "_blank"; l.rel = "noopener"; l.textContent = text; return l; };
/* Ohne Widerrufsbelehrung in config.js richtet sich der Verkauf nur an Betriebe und Vereine. */
const agbText = (w, sofort = "die Dateien sofort nach der Zahlung bekommen") => ANBIETER.widerruf && w === "kauf" ? ["Ich akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), ` und möchte ${sofort}. Mir ist klar, dass mein `, verweis("Widerrufsrecht", ANBIETER.widerruf), " damit erlischt."]
  : ["Ich bestelle für meinen Betrieb oder Verein, nicht privat, und akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), "." + (w === "online" ? " Texte und Bilder darf ich verwenden." : "")];

/* ---------- Anfragen, kaufen, abholen ---------- */
const ausText64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function sende(weg, felder, bilder) {
  const {logo: l, fotos = []} = bilder || {}, f = new FormData(); f.append("felder", JSON.stringify(felder));
  if (l) f.append("bild", new Blob([ausText64(l.url.split(",")[1])], {type: "image/png"}), "logo.png");
  for (const id of fotos) if (EIGENE.has(id)) f.append("bild", EIGENE.get(id).blob, id + ".jpg");
  /* Die eigene Kopfzeile kann keine fremde Seite mitschicken, ohne dass der Browser vorher beim Server nachfragt. */
  return fetch(ANBIETER.server + weg, {method: "POST", headers: {"X-Baukasten": "1"}, body: f, signal: AbortSignal.timeout?.(90000)});
}
let gekauft = null; /* bezahlte Bestellung, deren Dateien sich noch ändern lassen: {sitzung, nummer, bis, stand} */
let meine = null; /* die eigene Webseite, sobald sie über den geheimen Link offen ist */
{
const BESTELLUNG = "handbuch-bestellung", knopf = $("#b-senden");
const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; if (feld === "angaben" || feld === "wunsch") { geh(feld === "wunsch" ? "adresse" : "kontakt"); const e = feld === "wunsch" ? $("#a-wunsch") : $("#a-" + (fehlendeAngaben(INHALT)[0] || "inhaber")); e.setAttribute("aria-invalid", "true"); e.focus(); return melde(text); } const el = feld === "agb" ? $("#b-agb") : feld && $(EINGABEN[feld]); if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } };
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
  d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Ihre Anfrage ist verschickt.</h3><p>${kauf ? "Die Rechnung" : wegJetzt() === "online" ? "Die Antwort" : "Das Angebot"} bekommen Sie an <b>${esc(brief.mail)}</b>. ${kauf ? "Nach der Zahlung kommt Ihre Webseite mit einer kurzen Anleitung. " : ""}Ihre Vorgangsnummer ist <b>${esc(nummer)}</b>.</p>${ohneBilder ? `<p><b>${logo ? "Logo und Fotos waren" : "Ihre Fotos waren"} zu groß und fehlen in der Anfrage.</b> Schicken Sie sie bitte einfach als Antwort auf die nächste Mail.</p>` : ""}<p>Ihr Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
  $("button", d).addEventListener("click", () => { d.hidden = true; $("#bform").hidden = false; $("#b-name").focus(); });
  d.focus({preventScroll: true}); d.scrollIntoView({block: "center"});
}

/* Alles, was zum Entwurf gehört: Kurzcode, Logo und eigene Fotos */
const entwurf = () => ({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", ablage: brief.ablage, logo, fotos: eigeneFotos()});
async function schicke(weg, felder, e) {
  const auf = async mit => {
    const r = await sende(weg, {...felder, wer: brief.wer, mail: brief.mail, weg: wegJetzt(), fuer: ANBIETER.widerruf && wegJetzt() === "kauf" ? "privat" : "betrieb", projekt: brief.name || "neue Webseite", text: briefText(!!mit), firma2: $("#b-firma2").value}, mit);
    return {status: r.status, ...await r.json().catch(() => ({}))};
  };
  const bilder = e.logo || e.fotos.length ? e : null, r = await auf(bilder);
  /* Sind die Bilder dem Server zu groß, geht eine Anfrage ohne sie hinaus. Eine Bestellung nie. */
  return bilder && weg === "anfrage" && [400, 413].includes(r.status) ? {...await auf(null), ohneBilder: true} : r;
}
knopf.addEventListener("click", async () => {
  fehler(""); $("#b-ersatz").hidden = true;
  const w = wegJetzt(), kauf = w === "kauf", direkt = !!direktVerkauf();
  if ((w === "online" || (kauf && direkt && brief.ablage === "einfach")) && fehlendeAngaben(INHALT).length) return fehler(`Es fehlt noch: ${fehltWort(fehlendeAngaben(INHALT))}.`, "angaben");
  if (w === "online" && direkt && geprueft[wunschname()] === false) return fehler("Diese Adresse ist schon vergeben. Bitte wählen Sie eine andere.", "wunsch");
  if (w === "online" && direkt && !brief.angaben.wunsch) aendereBrief({angaben: {...brief.angaben, wunsch: wunschname()}});
  if (!brief.wer.trim()) return fehler("Bitte tragen Sie Ihren Namen ein.", "wer");
  if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler(`Bitte prüfen Sie Ihre E-Mail-Adresse, dorthin ${kauf ? "geht die Rechnung" : w === "online" ? "kommt die Bestätigung" : "kommt das Angebot"}.`, "mail");
  if (direkt && !$("#b-agb").checked) return fehler("Bitte bestätigen Sie die Bedingungen.", "agb");
  if (eigeneFotos().length > 24) return fehler("Bitte nehmen Sie höchstens 24 eigene Fotos.");
  if (!DIREKT) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
  knopf.disabled = true; knopf.textContent = direkt ? "Weiter zur Zahlung" : "Wird gesendet";
  try {
    await eigeneDa;
    if (direkt) {
      const {logo: l, fotos, ...felder} = entwurf(), stand = standJetzt(), r = await schicke("bestellen", {...felder, zustimmung: true}, {logo: l, fotos});
      if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {sitzung: r.sitzung, nummer: r.nummer, url: r.url, zeit: Date.now(), stand}); zaehle("bestellung"); location.assign(r.url); return; }
      if (r.status === 422) fehler(r.fehler, r.feld); else ersatz(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
    } else {
      const r = await schicke("anfrage", {}, entwurf());
      if (r.ok) { zaehle("anfrage"); danke(r.nummer, kauf, r.ohneBilder); }
      else if (r.status === 422) fehler(r.fehler, r.feld);
      else ersatz(r.fehler || "Der direkte Versand ist gerade nicht erreichbar.");
    }
  } catch { ersatz("Der direkte Versand ist gerade nicht erreichbar."); }
  knopf.disabled = false; zeigeWeg();
});

/* Öffnet einen ganzen Entwurf mit Logo und Fotos, vom Server oder aus einer gesicherten Datei */
async function uebernimm({entwurf: code, ton, bilder}) {
  const r = typeof code === "string" && code.length < 150000 && ausRezept(code), web = r && ausWebCode(code); if (!web) return false;
  const neu = []; let l = null;
  for (const [n, d] of Object.entries(bilder || {}).slice(0, 40)) {
    if (!/^(logo\.png|eigen-[a-z0-9]{8}\.jpg)$/.test(n) || typeof d !== "string" || d.length > 3e6) return false;
    const b = new Image(); b.src = `data:image/${n === "logo.png" ? "png" : "jpeg"};base64,` + d; await b.decode();
    if (n === "logo.png") l = {...liesLogo(b), ton: /^[0-9a-f]{6}$/.test(ton) ? ton : "000000"}; else neu.push([n.slice(0, -4), ausText64(d)]);
  }
  /* Erst wenn alles gelesen ist, ersetzt der neue Entwurf den bisherigen. */
  for (const [id, daten] of neu) { const blob = new Blob([daten], {type: "image/jpeg"}); EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); await lager("readwrite", s => s.put({id, daten: daten.buffer})); }
  logo = l; merke("handbuch-logo", l); oeffneWeb(web); setze(r); merkeWahl(); return true;
}

/* ---------- Später weitermachen ---------- */
/* Der Link trägt den ganzen Entwurf samt Angaben, aber keine Bilder. Für die gibt es die Datei. */
$("#spaeter-auf").addEventListener("click", () => {
  const bilder = !!logo || eigeneFotos().length > 0, netz = /^http/.test(location.protocol);
  $("#sp-link").hidden = !netz; $("#sp-teilen").hidden = !(navigator.share && matchMedia("(pointer:coarse)").matches);
  $("#sp-bilder").textContent = bilder ? "Ihr Logo und Ihre Fotos passen nicht in den Link. Sichern Sie dafür den ganzen Entwurf als Datei." : "Den ganzen Entwurf können Sie auch als Datei sichern.";
  $("#sp-sichern").classList.toggle("leer", netz && !bilder); $("#spaeter").showModal();
});
$("#sp-mail").addEventListener("click", () => {
  const url = linkZum(), voll = "mailto:?subject=" + encodeURIComponent(`Mein Entwurf${brief.name ? ": " + brief.name : ""}`) + "&body=", lang = url.length > 1800;
  if (lang) kopiere(url, "Link kopiert. Fügen Sie ihn jetzt in die Mail ein.");
  const a = document.createElement("a"); a.href = voll + encodeURIComponent(lang ? "Bitte hier einfügen, der Link ist schon kopiert:\n\n" : "Hier geht es weiter:\n" + url); a.target = "_blank"; a.rel = "noopener"; a.click();
});
$("#sp-kopie").addEventListener("click", () => kopiere(linkZum(), "Link kopiert"));
$("#sp-teilen").addEventListener("click", () => navigator.share({title: brief.name || "Mein Entwurf", url: linkZum()}).catch(() => {}));
$("#sp-sichern").addEventListener("click", async () => {
  await eigeneDa; const bilder = {}, lies = blob => new Promise((ok, weg) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = weg; r.readAsDataURL(blob); });
  if (logo) bilder["logo.png"] = logo.url.split(",")[1];
  for (const id of eigeneFotos()) bilder[id + ".jpg"] = await lies(EIGENE.get(id).blob);
  lade(new Blob([JSON.stringify({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", bilder})], {type: "application/json"}), "mein-entwurf.json"); melde("Entwurf gesichert");
});
$("#sp-datei").addEventListener("change", async e => {
  const d = e.target.files[0]; e.target.value = ""; if (!d) return;
  let da = false; try { da = d.size < 60e6 && await uebernimm(JSON.parse(await d.text())); } catch {}
  if (!da) return melde("In dieser Datei steckt kein Entwurf"); $("#spaeter").close(); zumStudio("Entwurf geöffnet");
});

/* ---------- Die eigene Webseite: ändern, Adresse verbinden, verlängern ---------- */
/* Der Link aus der Bestätigung enthält den Schlüssel. Er verschwindet sofort aus der Adresszeile. */
const schluesselAusLink = location.hash.match(/^#meine-([0-9a-f]{48})$/)?.[1]; if (schluesselAusLink) history.replaceState(null, "", location.pathname + location.search + "#briefing");
const tag = ms => new Date(ms).toLocaleDateString("de-DE", {day: "numeric", month: "long", year: "numeric"});
const tu = async (tat, mehr = {}, bilder) => { const a = await sende("meine", {schluessel: meine.schluessel, tat, ...mehr}, bilder); return a.ok && !/json/.test(a.headers.get("Content-Type")) ? {ok: true, blob: await a.blob()} : a.json(); };
async function oeffneMeine(schluessel, {neu = false, laden = true} = {}) {
  gestartet = selbst = true; if (!hier("briefing")) geh("briefing"); meine = {schluessel};
  zeigeKasten("Einen Moment", "Ihre Webseite wird geladen.", []);
  try {
    const m = await tu("lies"); if (!m.ok) { meine = null; return zeigeKasten("Das hat nicht geklappt", m.fehler || "Der Server antwortet gerade nicht.", [["Schließen", () => { kasten.hidden = true; }]]); }
    if (laden) {
      await uebernimm(m);
    }
    meine = m; delete m.bilder; zeigeMeine(neu ? "Ihre Webseite ist online" : ""); kasten.focus({preventScroll: true}); scrollTo({top: 0, behavior: "instant"});
  } catch { zeigeKasten("Der Server antwortet gerade nicht", "Bitte versuchen Sie es gleich noch einmal.", [["Noch einmal", () => oeffneMeine(schluessel, {neu, laden}), true]]); }
}
function zeigeMeine(titel = "", hinweis = "") {
  const m = meine, los = (tat, mehr, bilder) => async e => {
    const b = e?.currentTarget; if (b) b.disabled = true;
    try { await eigeneDa; const r = await tu(tat, mehr?.() || {}, bilder?.()); if (!r.ok) { if (b) b.disabled = false; return zeigeMeine("", r.fehler); } if (r.url && r.sitzung) { merke(BESTELLUNG, {sitzung: r.sitzung, nummer: r.nummer, url: r.url, zeit: Date.now(), online: true}); return location.assign(r.url); } return r; }
    catch { zeigeMeine("", "Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
  };
  const nach = (f, danach) => async e => { const r = await f(e); if (r) { Object.assign(m, r); danach(r); } };
  zeigeKasten(titel || (m.an ? "Ihre Webseite" : "Ihre Webseite macht Pause"), "", [
    ["Änderungen veröffentlichen", nach(los("aendern", () => { const {logo: l, fotos, ...f} = entwurf(); return f; }, entwurf), () => zeigeMeine("Veröffentlicht", "Die neue Fassung ist jetzt online.")), true],
    [`Um ${verkauf2?.monate || 12} Monate verlängern`, los("verlaengern")],
    [m.an ? "Pause machen" : "Wieder online stellen", nach(los("pause"), () => zeigeMeine())],
    ["Dateien laden", async e => { const r = await los("zip", () => ({ablage: brief.ablage}))(e); if (r) { lade(r.blob, "webseite.zip"); zeigeMeine("", "Das ist Ihre Sicherung. Damit können Sie auch zu einem anderen Anbieter umziehen."); } }]]);
  const p = $("p", kasten), l = verweis(m.adresse.replace(/^https?:\/\//, ""), m.adresse); l.className = "meineadresse"; p.replaceChildren(l, ` Online bis ${tag(m.bis)}, danach endet alles von selbst.`);
  if (hinweis) { const h = document.createElement("p"); h.setAttribute("role", "status"); h.className = "wichtig"; h.textContent = hinweis; p.after(h); }
  const mehr = document.createElement("div");
  mehr.innerHTML = `${verkauf2?.eigene !== false ? `<details class="vertiefung"><summary>Eigene Adresse verbinden</summary><form><label>Ihre Adresse<input type="text" autocapitalize="none" spellcheck="false" placeholder="www.beispiel.de" value="${esc(m.domain || brief.angaben.domain || "")}"></label><div class="knoepfe"><button class="knopf">Verbinden</button></div><div role="status"></div></form></details>` : ""}<details class="vertiefung"><summary>Webseite löschen</summary><p>Damit verschwinden alle Texte und Bilder vom Server, sofort und für immer. Der Entwurf in diesem Browser bleibt.</p><div class="knoepfe"><button type="button" class="knopf leer">Endgültig löschen</button></div></details>`;
  kasten.append(mehr);
  $("details:last-child button", mehr).addEventListener("click", nach(los("loeschen"), () => { meine = null; localStorage.removeItem(BESTELLUNG); $("#bform").hidden = false; $("[data-schritt=briefing] h1 span").textContent = "Kann es losgehen?"; geprueft = {}; zeigeKasten("Gelöscht", "Ihre Webseite ist nicht mehr im Internet.", [["Schließen", () => { kasten.hidden = true; }]]); }));
  $("form", mehr)?.addEventListener("submit", async e => {
    e.preventDefault(); const s = $("[role=status]", mehr), k = $(".knopf", e.target); k.disabled = true; s.textContent = "Wird geprüft.";
    try { const r = await tu("domain", {domain: $("input", e.target).value}); k.disabled = false;
      if (!r.ok) { s.textContent = r.fehler; return; }
      if (!r.warte) { Object.assign(m, r); return zeigeMeine("Ihre Adresse ist verbunden", "Beim ersten Aufruf kann es eine Minute dauern."); }
      s.innerHTML = `<p><b>Noch ein Schritt.</b> Tragen Sie dort, wo Sie ${esc(r.eintrag.domain)} gekauft haben, unter „DNS“ diese Zeile ein. Oder schicken Sie die Zeile an die Person, die das für Sie macht.</p><dl class="eintrag"><dt>Art</dt><dd>CNAME</dd><dt>Name</dt><dd>${esc(r.eintrag.name)}</dd><dt>Ziel</dt><dd>${esc(r.eintrag.ziel)}</dd></dl><p>Danach hier noch einmal auf „Verbinden“ klicken. Manchmal dauert es ein paar Stunden, bis der Eintrag gilt.</p>`;
    } catch { k.disabled = false; s.textContent = "Der Server antwortet gerade nicht."; }
  });
  $("#bform").hidden = true; const h = $("[data-schritt=briefing] h1"); h.dataset.t = $("span", h).textContent = m.an ? "Sie sind online" : "Kurze Pause"; zeichneStartklar();
}
$("#vform").addEventListener("submit", async e => { e.preventDefault(); const n = $("#v-name").value.trim(); if (!n) return; try { const a = await sende("vergessen", {name: n}); $("#v-stand").textContent = a.ok ? "Wenn es diese Webseite gibt, ist der Link jetzt unterwegs. Bitte sehen Sie in Ihre E-Mails." : (await a.json()).fehler; } catch { $("#v-stand").textContent = "Der Server antwortet gerade nicht."; } });

/* ---------- Bestellung abholen ---------- */
const kasten = $("#b-bestellung"), TAG30 = 30 * 864e5; let kastenstand = "";
/* Kurze Prüfsumme des Entwurfs. Daran ist zu erkennen, ob sich seit der Bestellung oder dem letzten Laden etwas geändert hat. */
function standJetzt() {
  const e = entwurf(); let a = 7, b = 11; for (const c of JSON.stringify([e.entwurf, e.ton, e.logo?.url || "", e.ablage])) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
  return (a >>> 0).toString(36) + "-" + (b >>> 0).toString(36);
}
function zeigeKasten(titel, text, knoepfe) {
  kastenstand = gekauft?.stand ? standJetzt() : "";
  kasten.hidden = false; kasten.innerHTML = `<h3>${esc(titel)}</h3><p>${esc(text)}</p><div class="knoepfe"></div>`;
  for (const [name, tu, voll] of knoepfe) { const b = document.createElement("button"); b.type = "button"; b.className = "knopf" + (voll ? "" : " leer"); b.textContent = name; b.addEventListener("click", tu); kasten.lastElementChild.append(b); }
}
/* Nach dem Kauf: Das Bestellformular verschwindet, damit niemand zweimal bezahlt. Ändern und neu laden bleibt offen. */
function merkeKauf(b) {
  gekauft = b; if (b) merke(BESTELLUNG, b);
  $("#bform").hidden = !!b; const h = $("[data-schritt=briefing] h1"); h.dataset.t = $("span", h).textContent = b ? "Ihre Webseite" : "Kann es losgehen?"; zeigePreis();
}
const wiederBestellen = ["Weitere Webseite bestellen", () => { merkeKauf(null); kasten.hidden = true; $("#b-name").focus(); }];
function zeigeGekauft() {
  const neu = gekauft.stand && gekauft.stand !== standJetzt();
  zeigeKasten(neu ? "Ihre Änderungen sind bereit" : `Ihre Bestellung ${gekauft.nummer || ""}`, neu ? "Laden Sie die neue Fassung. Sie ist schon bezahlt." : `Bis ${tag(gekauft.bis || gekauft.zeit + TAG30)} können Sie alles ändern und neu laden, so oft Sie möchten. Bezahlt ist es schon.`,
    neu ? [["Neue Fassung laden", ladeNeu, true], ["Bisherige Fassung laden", () => hole(gekauft)], wiederBestellen] : [["Etwas ändern", aendereHier, true], ["Webseite laden", () => hole(gekauft)], wiederBestellen]);
  if (!neu && brief.ablage === "einfach") frageAdresse();
}
nachher.push(() => { if (gekauft?.stand && hier("briefing") && !kasten.hidden && kastenstand !== standJetzt()) zeigeGekauft(); });
/* Auf einem anderen Gerät kommt der bestellte Entwurf erst vom Server. */
async function aendereHier() {
  if (!gekauft.stand) {
    zeigeKasten("Einen Moment", "Ihr Entwurf wird geladen.", []);
    try {
      const a = await sende("abholen", {sitzung: gekauft.sitzung, oeffnen: true}), r = await a.json();
      if (r.nachkauf) return zeigeAbgelaufen(gekauft, r.nachkauf);
      if (!a.ok || !await uebernimm(r)) return zeigeKasten("Das hat nicht geklappt", r.fehler || "Der Entwurf lässt sich nicht öffnen.", [["Noch einmal", aendereHier, true]]);
      if (ABLAGEN[r.ablage]) aendereBrief({ablage: r.ablage});
      merkeKauf({...gekauft, bis: r.bis, stand: standJetzt()});
    } catch { return zeigeKasten("Der Server antwortet gerade nicht", "Bitte versuchen Sie es gleich noch einmal.", [["Noch einmal", aendereHier, true]]); }
  }
  kasten.hidden = false; zumStudio("Ändern Sie, was Sie möchten. Unter „Fertig“ laden Sie die neue Fassung.");
}
async function ladeNeu(e) {
  const b = e.currentTarget; b.disabled = true; b.textContent = "Wird gepackt";
  try {
    await eigeneDa; const {logo: l, fotos, ...felder} = entwurf(), stand = standJetzt(), a = await sende("aendern", {...felder, sitzung: gekauft.sitzung}, {logo: l, fotos});
    if (!a.ok) { const r = await a.json(); zeigeGekauft(); if (r.nachkauf) return zeigeAbgelaufen(gekauft, r.nachkauf); if (r.feld) return fehler(r.fehler, r.feld); return hinweisImKasten(r.fehler); }
    const zip = await a.blob(), los = () => lade(zip, "webseite.zip"); los(); merkeKauf({...gekauft, stand}); zeigeNeueFassung(a.headers.get("X-Ablage"), los);
  } catch { zeigeGekauft(); hinweisImKasten("Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
}
function hinweisImKasten(text) { const p = document.createElement("p"); p.className = "wichtig"; p.setAttribute("role", "alert"); p.textContent = text; $(".knoepfe", kasten).before(p); }
/* Beim Teilen eines Links erscheint nur dann ein Bild, wenn die Webseite ihre eigene Adresse kennt. Die steht oft erst nach dem Hochladen fest. */
function frageAdresse() {
  if (bildBeimTeilen() || !gekauft?.stand) return;
  const f = document.createElement("form"); f.className = "nachtrag"; f.noValidate = true;
  f.innerHTML = `<p><b>Mit Bild verschicken</b>Steht Ihre Webseite im Internet? Tragen Sie hier die Adresse ein, die Sie dort bekommen haben. Dann erscheint beim Verschicken des Links Ihr Foto.</p><div class="dazu"><label>Adresse Ihrer Webseite<input type="text" inputmode="url" id="nt-adresse" autocomplete="off" maxlength="120" placeholder="beispiel.netlify.app" autocapitalize="off" spellcheck="false"></label><button class="knopf leer">Neue Fassung laden</button></div>`;
  f.addEventListener("submit", e => {
    e.preventDefault(); const i = $("input", f), d = alsHost(i.value); $(".wichtig", kasten)?.remove();
    if (!d) { i.setAttribute("aria-invalid", "true"); i.focus(); return hinweisImKasten("Diese Adresse ist noch nicht vollständig. Am einfachsten kopieren Sie sie oben aus dem Browser."); }
    aendereBrief({angaben: {...brief.angaben, domain: d}}); fuelle(); ladeNeu({currentTarget: $("button", f)});
  });
  kasten.append(f);
}
function zeigeNeueFassung(ablage, los) {
  const einfach = ablage === "einfach";
  zeigeKasten("Die neue Fassung ist geladen", einfach ? "So ersetzen Sie die bisherige. Ihre Adresse bleibt gleich." : "Ersetzen Sie damit die bisherigen Dateien bei Ihrem Anbieter.", [...(einfach ? [[`Mein Konto bei ${PLATZ.name} öffnen`, () => window.open(PLATZ.konto, "_blank", "noopener"), true]] : []), ["Datei noch einmal laden", los, !einfach], ...(einfach ? [["Noch gar nicht online?", () => zeigeAnleitung(gekauft.nummer, los)]] : [])]);
  if (einfach) { const l = document.createElement("ol"); l.className = "anleitung"; l.innerHTML = `<li><b>Konto öffnen</b>Melden Sie sich bei ${PLATZ.name} an und wählen Sie dort Ihre Webseite aus. Die Seite ist auf Englisch.</li><li><b>Hineinziehen</b>Ziehen Sie die neue Datei „webseite.zip“ auf das Feld bei „Production deploys“. Hat Ihr Gerät sie schon entpackt, nehmen Sie den Ordner.</li>`; $(".knoepfe", kasten).before(l); }
  frageAdresse(); kasten.focus({preventScroll: true});
}
/* Die Frist ist um. Die Webseite im Internet läuft davon unabhängig weiter. */
function zeigeAbgelaufen(b, v) {
  merkeKauf(b);
  const weiter = async e => {
    const k = e.currentTarget, hk = $("#nk-agb"); $(".wichtig", kasten)?.remove();
    if (!hk.checked) { hk.setAttribute("aria-invalid", "true"); hk.focus(); return hinweisImKasten("Bitte bestätigen Sie die Bedingungen."); }
    k.disabled = true;
    try {
      const r = await (await sende("verlaengern", {sitzung: b.sitzung, zustimmung: true})).json();
      if (r.ok && !r.url) return hole({...b, verlaengert: true});
      if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {...b, verlaengert: true}); return location.assign(r.url); }
      hinweisImKasten(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
    } catch { hinweisImKasten("Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
    k.disabled = false;
  };
  zeigeKasten(`Die ${v.tage} Tage zum Ändern sind um`, `Ihre Webseite im Internet bleibt, wie sie ist. Möchten Sie noch etwas ändern, geht es für ${geldwort(v.preis, v.waehrung)} weitere ${v.tage} Tage weiter, so oft Sie möchten. Das ist ein einmaliger Preis, nichts verlängert sich von selbst.`, [["Zahlungspflichtig bestellen", weiter, true], ["Nein, danke", verwerfe]]);
  const l = document.createElement("label"); l.className = "haken"; l.innerHTML = `<input type="checkbox" id="nk-agb"><span></span>`; $("span", l).append(...agbText("kauf", "sofort weiter ändern können")); $(".knoepfe", kasten).before(l);
  kasten.focus({preventScroll: true});
}
/* Drei Schritte bis online, auf dem eigenen Konto des Kunden */
function zeigeAnleitung(nr, los) {
  zeigeKasten("Danke, Ihre Webseite ist fertig", "In drei Schritten steht sie im Internet. Am Computer geht es am einfachsten.", [[`${PLATZ.name} öffnen`, () => window.open(PLATZ.url, "_blank", "noopener"), true], ["Datei noch einmal laden", los], ["Etwas ändern", aendereHier]]);
  const l = document.createElement("ol"); l.className = "anleitung";
  l.innerHTML = `<li><b>Datei suchen</b>„webseite.zip“ liegt jetzt bei Ihren Downloads. Hat Ihr Gerät sie schon entpackt, nehmen Sie den Ordner.</li><li><b>Hineinziehen</b>Öffnen Sie ${PLATZ.name} mit dem Knopf unten und ziehen Sie die Datei auf das Feld. Die Seite ist auf Englisch.</li><li><b>Konto anlegen</b>Legen Sie dort gleich ein kostenloses Konto an. Ohne Konto verschwindet die Webseite nach etwa einer Stunde wieder.</li>`;
  $(".knoepfe", kasten).before(l);
  const p = document.createElement("p"); p.className = "klein"; p.textContent = `Bestellung ${nr}. Diese Schritte und den Link zur Datei bekommen Sie auch per E-Mail. Eine eigene Adresse verbinden Sie später in Ihrem Konto. Etwas vergessen? Bis ${tag(gekauft.bis)} ändern Sie alles, ohne neu zu bezahlen.`; kasten.append(p); frageAdresse();
  kasten.focus({preventScroll: true});
}
const verwerfe = () => { localStorage.removeItem(BESTELLUNG); merkeKauf(null); kasten.hidden = true; };
async function hole(b) {
  if (!hier("briefing")) geh("briefing"); gestartet = true;
  zeigeKasten("Einen Moment", "Ihre Zahlung wird geprüft.", []); kasten.scrollIntoView({block: "center", behavior: "instant"});
  const nochmal = ["Noch einmal prüfen", () => hole(b), true];
  try {
    const a = await sende("abholen", {sitzung: b.sitzung}), r = a.ok ? {ok: true, online: /json/.test(a.headers.get("Content-Type")), nummer: a.headers.get("X-Nummer"), ablage: a.headers.get("X-Ablage"), bis: +a.headers.get("X-Bis")} : await a.json();
    if (a.ok && r.online) { const m = await a.json(); /* Kommt der Käufer gerade von der Bezahlung zurück, ist der Entwurf noch da. Sonst gilt die Fassung vom Server. */
      const laden = !b.url || !!b.geliefert; merke(BESTELLUNG, {...b, nummer: m.nummer, online: true, geliefert: true}); return oeffneMeine(m.schluessel, {neu: true, laden}); }
    if (r.nummer) b = {...b, nummer: r.nummer};
    if (r.nachkauf) return zeigeAbgelaufen(b, r.nachkauf);
    if (r.verfallen) return zeigeKasten(`Bestellung ${b.nummer || ""} ist abgelaufen`, "Es wurde nichts abgebucht. Ihr Entwurf ist noch da, Sie können ihn neu bestellen.", [["Schließen", verwerfe]]);
    if (!r.ok) return zeigeKasten(`Bestellung ${b.nummer || ""}`, r.fehler || "Der Server antwortet gerade nicht.", [...(r.offen && b.url ? [["Weiter zur Zahlung", () => location.assign(b.url), true], ["Bestellung verwerfen", verwerfe]] : [nochmal])]);
    const zip = await a.blob(), los = () => lade(zip, "webseite.zip");
    if (b.verlaengert) { const {verlaengert, ...rest} = b; merkeKauf({...rest, geliefert: true, bis: r.bis}); return zeigeGekauft(); }
    los();
    /* stand gibt es nur in dem Browser, in dem bestellt wurde. Dort liegt auch der Entwurf dazu. */
    merkeKauf({...b, geliefert: true, bis: r.bis});
    /* Nach dem Bestellen noch etwas geändert? Geliefert wurde das Bestellte, die neue Fassung liegt einen Klick weiter. */
    if (gekauft.stand && !b.geliefert && gekauft.stand !== standJetzt()) { zeigeGekauft(); return hinweisImKasten("Nach Ihrer Bestellung haben Sie noch etwas geändert. Geladen wurde die bestellte Fassung."); }
    if (r.ablage === "einfach") return zeigeAnleitung(b.nummer, los);
    zeigeKasten("Danke, Ihre Webseite ist fertig", `Bestellung ${b.nummer}. Die ZIP-Datei enthält ${+a.headers.get("X-Seiten")} Seiten mit allen Bildern und Schriften. Wie Sie sie online stellen, steht in der Datei LIESMICH.txt. Den Link dazu bekommen Sie auch per E-Mail. Bis ${tag(r.bis)} ändern Sie alles, ohne neu zu bezahlen.`, [["ZIP noch einmal laden", los, true], ["Etwas ändern", aendereHier]]);
    kasten.focus({preventScroll: true});
  } catch { zeigeKasten(`Bestellung ${b.nummer || ""}`, "Der Server antwortet gerade nicht. Ihre Bestellung ist gespeichert, den Link dazu bekommen Sie auch per E-Mail.", [nochmal]); }
}
/* ---------- Widerruf ----------
   Erst „Vertrag widerrufen“, dann „Widerruf bestätigen“: Diese beiden Beschriftungen gibt das Gesetz vor. */
if (ANBIETER.widerruf && DIREKT) {
  const d = $("#widerruf"), f = $("#wform"), fertig = $("#w-danke"), felder = {wer: $("#w-wer"), bestellung: $("#w-bestellung"), mail: $("#w-mail")};
  $("#widerrufzeile").hidden = false;
  $("#w-auf").addEventListener("click", () => { f.hidden = false; fertig.hidden = true; felder.wer.value ||= brief.wer; felder.mail.value ||= brief.mail; felder.bestellung.value ||= holeJSON(BESTELLUNG)?.nummer || ""; d.showModal(); });
  const melde2 = (text, feld) => { const m = $("#w-fehler"); m.textContent = text; m.hidden = !text; for (const k in felder) k === feld ? felder[k].setAttribute("aria-invalid", "true") : felder[k].removeAttribute("aria-invalid"); felder[feld]?.focus(); };
  f.addEventListener("submit", async e => {
    e.preventDefault(); melde2(""); const b = $("button", f); b.disabled = true;
    try {
      const a = await sende("widerruf", Object.fromEntries(Object.entries(felder).map(([k, i]) => [k, i.value]))), r = await a.json();
      if (a.ok) { f.hidden = true; fertig.hidden = false; fertig.innerHTML = `<p><b>Ihr Widerruf ist am ${esc(r.wann)} Uhr eingegangen.</b></p><p>${r.bestaetigt ? `Die Bestätigung geht an ${esc(felder.mail.value.trim())}.` : "Die Bestätigung ließ sich nicht verschicken. Bitte notieren Sie sich Zeit und Nummer, wir melden uns bei Ihnen."} Vorgang ${esc(r.nummer)}.</p>`; fertig.focus(); }
      else melde2(r.fehler, r.feld);
    } catch { melde2(`Der Server antwortet gerade nicht.${ANBIETER.mail ? ` Schicken Sie den Widerruf bitte an ${ANBIETER.mail}.` : " Bitte versuchen Sie es gleich noch einmal, oder nutzen Sie die Kontaktwege im Impressum."}`); }
    b.disabled = false;
  });
}

addEventListener("load", async () => {
  if (!DIREKT) return;
  const p = new URLSearchParams(location.search), bezahlt = p.get("bezahlt"), b = holeJSON(BESTELLUNG); let abgelaufen = null;
  if (bezahlt || p.has("abgebrochen")) { p.delete("bezahlt"); p.delete("abgebrochen"); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "") + location.hash); }
  /* Der Link aus der Bestätigung funktioniert in jedem Browser, auch ohne gemerkte Bestellung. */
  if (schluesselAusLink) oeffneMeine(schluesselAusLink);
  else if (bezahlt && /^cs_\w+$/.test(bezahlt) && b?.sitzung !== bezahlt) hole({sitzung: bezahlt, zeit: Date.now()});
  else if (b?.sitzung && b.geliefert && !bezahlt) {
    if (Date.now() > (b.bis || b.zeit + TAG30)) { if (b.online) verwerfe(); else abgelaufen = b; }
    else if (b.online) zeigeKasten("Ihre Webseite", "Sie können sie hier weiter bearbeiten.", [["Webseite ändern", () => hole(b), true], ["Ausblenden", () => { kasten.hidden = true; }]]);
    else { merkeKauf(b); zeigeGekauft(); }
  } else if (b?.sitzung) hole(b);
  try {
    const r = await (await fetch(ANBIETER.server + "status")).json();
    zaehlt = !!r.zaehler;
    if (abgelaufen) r.nachkauf ? zeigeAbgelaufen(abgelaufen, r.nachkauf) : verwerfe();
    if (r.kauf && ANBIETER.agb) { verkauf = r; ANBIETER.preise = {...ANBIETER.preise, code: r.preis, waehrung: r.waehrung}; }
    /* Webseiten online zu stellen ist ein laufender Dienst mit eigenen Pflichten gegenüber Privatleuten. Hier gibt es das nur für Betriebe und Vereine. */
    if (r.online && ANBIETER.agb && !ANBIETER.widerruf) { gehostet = true; ordneWege(); verkauf2 = {...r.online, testbetrieb: r.testbetrieb}; ANBIETER.preise = {...ANBIETER.preise, online: r.online.preis, waehrung: r.waehrung}; $("#vergessen").hidden = false; }
    if (verkauf || verkauf2) { zeichneInhalt(); nachher.forEach(f => f()); }
  } catch {}
});
}
