/* ============================================================ SCHNELL ZUM ENTWURF, TEXTE VORSCHLAGEN
   Ein Fenster, zwei Wege. „schnell“: wenige Fragen, dann vier fertige Webseiten zur Auswahl.
   „texte“: dieselben Antworten füllen die Beispiele der Webseite, die schon da ist.
   Die Sätze stehen in js/texte.js. Alles bleibt in diesem Browser. bauen.mjs setzt diese Datei nach kunde.js in studio.js ein. */
{
const HILFE = "handbuch-hilfe", gemerktes = holeJSON(HILFE) || {}, d = $("#helfer"), f = $("#hform");
let antworten = pruefeAntworten(gemerktes.h), weg = "schnell", runde = 0, auswahl4 = [];
/* Sätze, die von hier kommen. Nur sie und die Beispiele dürfen später ersetzt werden, nie eigene Worte. */
const eingesetzt = new Set(Array.isArray(gemerktes.s) ? gemerktes.s.filter(t => typeof t === "string").slice(-600) : []);
const merkeHilfe = () => merke(HILFE, {h: antworten, s: [...eingesetzt].slice(-600)});
const darf = t => LATEIN.test(t) || eingesetzt.has(t);
const hatEigenes = () => WEB.frei && WEB.seiten.some(s => s.teile.some(t => Object.values(t.x).some(w => w && !darf(w)) || Object.values(t.b).some(id => EIGENE.has(id))));
const marken = (attr, liste, an) => liste.map(([id, n]) => `<button type="button" data-${attr}="${esc(id)}" aria-pressed="${an(id)}">${esc(n)}</button>`).join("");

/* ---------- Fragen ---------- */
function zeichneFragen() {
  const b = finde(BRANCHEN, brief.branche), feier = brief.branche === "feier", person = brief.branche === "ich", schnell = weg === "schnell";
  $("#he-titel").textContent = schnell ? "Schnell zum Entwurf" : "Texte vorschlagen lassen";
  for (const e of $$("[data-fuer]", d)) e.hidden = e.dataset.fuer !== weg;
  $("#h-branche").innerHTML = marken("hb", BRANCHEN.map(x => [x.id, x.name]), id => id === brief.branche);
  if (document.activeElement !== $("#h-name")) $("#h-name").value = brief.name; $("#h-name").placeholder = b?.beispiel || "Bäckerei Lorem";
  const da = antworten.angebot.map(([n]) => n);
  $("#h-angebotfeld").hidden = !b || feier; $("#h-angebotfrage").textContent = person ? "Was können Sie?" : brief.branche === "verein" ? "Was gibt es bei Ihnen zu erleben?" : "Was bieten Sie an?";
  $("#h-vorschlaege").innerHTML = marken("ha", (ANGEBOTE[brief.branche] || []).map(([n]) => [n, n]), n => da.includes(n));
  $("#h-angebot").innerHTML = antworten.angebot.map(([n, p], i) => `<li><span>${esc(n)}</span>${person ? "" : `<input type="text" data-hp="${i}" maxlength="20" value="${esc(p)}" inputmode="decimal" placeholder="Preis, wenn Sie möchten" aria-label="Preis für ${esc(n)}">`}<button type="button" data-hweg="${i}" aria-label="${esc(n)} entfernen"><svg viewBox="0 0 10 10" width="12" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button></li>`).join("");
  $("#h-wertefeld").hidden = feier; $("#h-werte").innerHTML = marken("hw", WERTE.map(w => [w.id, w.name]), id => antworten.werte.includes(id));
  $("#h-wer").hidden = feier || person; $("#h-stimme").innerHTML = marken("hi", [["wir", "Wir sind mehrere"], ["ich", "Ich arbeite allein"]], id => (id === "ich") === antworten.ich);
  $("#h-seitfeld").hidden = person; $("#h-seitfeld span").textContent = feier ? "Wann wird gefeiert?" : "Seit welchem Jahr gibt es Sie?"; $("#h-seit").placeholder = feier ? "Samstag, 12. Juni" : "1998"; if (document.activeElement !== $("#h-seit")) $("#h-seit").value = antworten.seit;
  const zeiten = b?.eigen?.zeiten?.slice(1) || ["Montag bis Freitag", "Samstag", "Sonntag"];
  $("#h-mehr").hidden = schnell || person; $("#h-mehr summary").textContent = feier ? "Uhrzeiten" : "Öffnungszeiten und Menschen";
  $$("[data-hz]", d).forEach((e, i) => { e.parentElement.firstChild.data = zeiten[i]; e.placeholder = feier ? "14 Uhr" : ["9 bis 18 Uhr", "10 bis 14 Uhr", "geschlossen"][i]; if (document.activeElement !== e) e.value = antworten.zeiten[i]; });
  $("#h-leutefeld").hidden = feier; if (document.activeElement !== $("#h-leute")) $("#h-leute").value = antworten.leute;
  $("#h-los").textContent = schnell ? "Vier Entwürfe ansehen" : "Texte einsetzen"; $("#h-los").disabled = !b;
  $("#h-hinweis").textContent = !b ? "Wählen Sie zuerst, wofür die Webseite ist." : schnell && hatEigenes() ? "Ihre eigenen Texte und Fotos bleiben, wie sie sind." : "";
}
function setzeAntwort(teil) { antworten = pruefeAntworten({...antworten, ...teil}); merkeHilfe(); zeichneFragen(); }
/* Nach einem Klick entsteht die Liste neu. Der Knopf behält trotzdem den Fokus. */
const halte = (b, tu) => { const a = ["hb", "ha", "hw", "hi"].find(k => k in b.dataset), w = b.dataset[a]; tu(); $$(`[data-${a}]`, d).find(x => x.dataset[a] === w)?.focus({preventScroll: true}); };
f.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const {hb, ha, hw, hi, hweg} = b.dataset;
  if (hb) halte(b, () => { const alt = (ANGEBOTE[brief.branche] || []).map(([n]) => n); if (hb !== brief.branche) antworten.angebot = antworten.angebot.filter(([n]) => !alt.includes(n)); aendereBrief({branche: hb}); setzeAntwort({}); });
  if (ha) halte(b, () => setzeAntwort({angebot: antworten.angebot.some(([n]) => n === ha) ? antworten.angebot.filter(([n]) => n !== ha) : [...antworten.angebot, [ha, ""]]}));
  if (hw) halte(b, () => { if (!antworten.werte.includes(hw) && antworten.werte.length >= 3) return melde("Drei Worte genügen. Nehmen Sie zuerst eines heraus."); setzeAntwort({werte: wechsle(antworten.werte, hw)}); });
  if (hi) halte(b, () => setzeAntwort({ich: hi === "ich"}));
  if (hweg) { setzeAntwort({angebot: antworten.angebot.filter((_, i) => i !== +hweg)}); ($(`[data-hweg="${Math.min(+hweg, antworten.angebot.length - 1)}"]`, d) || $("#h-neu")).focus({preventScroll: true}); }
  if (b.id === "h-dazu") nimmDazu();
});
function nimmDazu() { const e = $("#h-neu"), n = e.value.trim().slice(0, 40); if (!n) return e.focus(); if (!antworten.angebot.some(([x]) => x.toLowerCase() === n.toLowerCase())) { if (antworten.angebot.length >= 12) return melde("Zwölf Einträge sind das Höchste."); setzeAntwort({angebot: [...antworten.angebot, [n, ""]]}); } e.value = ""; e.focus(); }
$("#h-neu").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); nimmDazu(); } });
f.addEventListener("input", e => {
  const i = e.target, {hp, hz} = i.dataset;
  if (i.id === "h-name") { aendereBrief({name: i.value}); fuelle(); }
  if (i.id === "h-seit") setzeAntwort({seit: i.value});
  if (i.id === "h-leute") setzeAntwort({leute: i.value});
  if (hp) { antworten.angebot[hp][1] = i.value; merkeHilfe(); }
  if (hz) setzeAntwort({zeiten: antworten.zeiten.map((w, n) => n === +hz ? i.value : w)});
});

function oeffneHelfer(w) { weg = w; zeigeWahl(false); zeichneFragen(); $("#h-ki").open = false; $("#h-kistand").textContent = ""; d.showModal(); d.scrollTop = 0; $("#he-titel").focus({preventScroll: true}); }
$("#schnell-auf").addEventListener("click", () => oeffneHelfer("schnell"));
$("#texte-auf").addEventListener("click", () => oeffneHelfer("texte"));
function zeigeWahl(an) { $("#h-wahl").hidden = !an; f.hidden = an; $("#h-ki").hidden = an || weg !== "texte"; }

/* ---------- Vier Entwürfe ---------- */
/* Zuerst alle Eindrücke in der Reihenfolge, in der sie passen. Danach dieselben mit anderen Farben, anderem Auftakt und anderer Anordnung. */
function variante(n) {
  const reihe = rangliste(), s = ausStil(reihe[n % reihe.length]), lauf = Math.floor(n / reihe.length); if (!lauf) return mitLogofarbe(s);
  const p = PALETTEN[(n * 5 + lauf) % PALETTEN.length], raster = RASTER.filter(r => r.id !== "auto");
  return repariere(pruefe({...s, ...farbenVon(p), he: KOPFBEREICHE[(n + lauf) % KOPFBEREICHE.length].id, gr: raster[(n * 3 + lauf) % raster.length].id}));
}
/* Grundlage ist die passende Vorlage. Hat jemand schon selbst geschrieben oder Fotos eingesetzt, bleibt diese Webseite. */
const neueTexte = () => schreibeTexte(hatEigenes() ? WEB : vorlageWeb(brief), INHALT, antworten, darf);
const entwuerfe4 = $$("#h-entwuerfe .kachel").map(b => { const i = $("div", b); i.inert = true; i.style.width = "1200px"; kachelmass.observe(i.parentElement); return {b, v: schatten(i)}; });
function maleWahl() {
  const {web} = neueTexte();
  auswahl4 = entwuerfe4.map(({b, v}, i) => { const s = variante(runde * 4 + i); v.css.textContent = baueCSS({...s, fx: s.fx.filter(x => x !== "einblenden")}); setzHTML(v.inhalt, baueSeite(s, INHALT, {web, kurz: true})); $("b", b).textContent = nenn("stil", finde(STILE, s.st)); return s; });
}
f.addEventListener("submit", e => {
  e.preventDefault(); if (!brief.branche) return;
  if (weg === "texte") return setzeTexte();
  runde = 0; maleWahl(); zeigeWahl(true); d.scrollTop = 0; $("#h-frage").focus({preventScroll: true});
});
$("#h-andere").addEventListener("click", () => { runde++; maleWahl(); $("#h-wahl").scrollIntoView({block: "start"}); $("#h-frage").focus({preventScroll: true}); });
$("#h-zurueck").addEventListener("click", () => { zeigeWahl(false); $("#h-los").focus(); });
$("#h-entwuerfe").addEventListener("click", e => {
  const b = e.target.closest(".kachel"); if (!b) return; const s = auswahl4[entwuerfe4.findIndex(x => x.b === b)];
  uebernimmTexte(s); zaehle("schnell"); merkeWahl(); d.close(); zumStudio("Ihr Entwurf steht. Jetzt können Sie alles anpassen.");
});
function uebernimmTexte(stil = z) {
  const {web, gesetzt} = neueTexteFuer(stil); for (const t of gesetzt) eingesetzt.add(t); merkeHilfe();
  WEB = {...web, frei: true}; seiteNr = 0; wahl = -1; neben = ""; markup = ""; setze(stil); return gesetzt.length;
}
const neueTexteFuer = stil => stil === z ? schreibeTexte(WEB, INHALT, antworten, darf) : neueTexte();
function setzeTexte() {
  const vorher = beispiele().texte, n = uebernimmTexte(), rest = beispiele().texte; zaehle("texte"); d.close(); frischeProben(0);
  melde(!n ? "Dafür fehlen noch Angaben." : rest ? `Texte eingesetzt. Noch ${zahlwort(rest, "Beispiel", "Beispiele")} übrig.` : vorher ? "Alle Beispieltexte sind ersetzt." : "Texte erneuert.");
}

/* ---------- Mit dem eigenen KI-Programm ---------- */
/* Gefragt wird nach allem, was noch Beispiel ist oder von hier kommt. Eigene Worte bleiben unberührt. */
function stellen() {
  const aus = [];
  WEB.seiten.forEach((s, nr) => { const v = document.createElement("template"); v.innerHTML = baueSeite(z, INHALT, {nr, edit: true});
    for (const e of $$("[data-teil] [data-t]", v.content)) {
      const i = +e.closest("[data-teil]").dataset.teil, t = s.teile[i], k = e.dataset.t, jetzt = e.textContent.trim(); if (!darf(jetzt) || antworten.angebot.some(([n]) => n === jetzt) || /^(Muster|\d)/.test(jetzt) || t.t === "zeiten" || t.t === "team" || t.t === "zitat" || k.startsWith("e") || t.t === "produkte" && k.startsWith("p")) continue;
      const nrEintrag = k.match(/\d+$/)?.[0], titel = nrEintrag && !k.startsWith("t") && $(`[data-t="t${nrEintrag}"]`, e.closest("[data-teil]"))?.textContent.trim(), gross = /^(H1|H2)$/.test(e.closest("h1,h2")?.tagName || ""), klein = !!e.closest("h3,summary,a");
      aus.push({nr, i, k, max: gross ? 45 : klein ? 30 : e.matches(".vorspann") ? 140 : nrEintrag && t.n !== 0 || titel ? 120 : 320, was: `${nenn("teil", finde(TEILE, t.t))} auf der Seite „${s.n}“, ${gross ? "Überschrift" : klein ? "kurzer Titel" : titel ? `Text zu „${titel}“` : "Text"}`});
    } });
  return aus.slice(0, 120);
}
let gefragt = [];
$("#h-kikopie").addEventListener("click", () => {
  gefragt = stellen(); if (!gefragt.length) { $("#h-kistand").textContent = "Es gibt keine Beispieltexte mehr. Alles ist schon von Ihnen."; return; }
  kopiere(kiAuftrag(gefragt, INHALT, antworten), "Kopiert. Fügen Sie es jetzt in Ihr KI-Programm ein.");
  $("#h-kistand").textContent = `Kopiert, ${zahlwort(gefragt.length, "Text", "Texte")}. Ohne Ihre Anschrift, E-Mail und Telefonnummer.`; $("#h-kiantwort").focus();
});
$("#h-kinimm").addEventListener("click", () => {
  const stand = $("#h-kistand"); if (!gefragt.length) { stand.textContent = "Kopieren Sie zuerst den Auftrag, dann passt die Antwort zu Ihrer Webseite."; return; }
  const a = liesAntwort($("#h-kiantwort").value, gefragt.length); if (!a.size) { stand.textContent = "Darin stehen keine nummerierten Texte. Kopieren Sie bitte die ganze Antwort, mit den Zahlen davor."; return; }
  for (const t of a.values()) eingesetzt.add(t); merkeHilfe(); const frage = gefragt;
  bauWeb(w => { for (const [n, t] of a) { const x = frage[n - 1], p = w.seiten[x.nr]?.teile[x.i]; if (p && (p.x[x.k] === undefined || darf(p.x[x.k]))) p.x[x.k] = t; } });
  $("#h-kiantwort").value = ""; gefragt = []; d.close(); melde(`${zahlwort(a.size, "Text", "Texte")} eingesetzt. Lesen Sie bitte alles einmal durch.`);
});
SCHNELL = () => oeffneHelfer("schnell");
}
