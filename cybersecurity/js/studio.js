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

const stil = document.createElement("style");
stil.textContent = schriftCSS(SCHRIFTEN).replace(/url\("([^"]+)"\)/g, (_, p) => `url("${quelle(p)}")`);
document.head.append(stil);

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
  const root = host.attachShadow({mode: "open"}), css = document.createElement("style"), inhalt = document.createElement("div");
  root.append(css, inhalt);
  root.addEventListener("click", e => { if (e.target.closest("a")) e.preventDefault(); });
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
const verlauf = [z]; let stelle = 0;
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
const LINIEN = `.linien{position:absolute;inset:0;z-index:20;pointer-events:none;display:grid;grid-template-columns:repeat(12,1fr);gap:var(--raum);padding-inline:calc(var(--raum)*2)}.linien i{background:rgb(226 0 26/.13);box-shadow:-1px 0 rgb(226 0 26/.5),1px 0 rgb(226 0 26/.5)}`;

const optionen = liste => liste.map(e => `<option value="${e.id}">${e.name}</option>`).join("");
const nachArt = [...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<optgroup label="${a}">${optionen(SCHRIFTEN.filter(s => s.art === a))}</optgroup>`).join("");
$("#w-hf").innerHTML = $("#w-tf").innerHTML = nachArt;
$("#w-he").innerHTML = optionen(KOPFBEREICHE);
$("#w-gr").innerHTML = optionen(RASTER);
$("#w-sh").innerHTML = Object.entries(SCHATTEN).map(([id, s]) => `<option value="${id}">${s.name}</option>`).join("");
$("#w-stil").innerHTML = STILE.map(s => `<button type="button" data-stil="${s.id}" aria-label="${s.name}" title="${s.name}" style="background:#${s.z.p};color:#${s.z.i};font-family:'${finde(SCHRIFTEN, s.z.hf).name}';font-weight:${staerke(finde(SCHRIFTEN, s.z.hf), s.z.w)}">Aa<i style="background:#${s.z.a}"></i></button>`).join("") + `<p class="stilname" id="stilname"></p>`;
$("#w-farben").innerHTML = [["p", "Grund"], ["i", "Text"], ["a", "Akzent"], ["f", "Karten"]].map(([k, n]) => `<div><span>${n}</span><input type="color" id="w-${k}" aria-label="${n} wählen"><input type="text" id="h-${k}" maxlength="7" spellcheck="false" aria-label="${n} als Hexwert"></div>`).join("");
$("#w-fx").innerHTML = EFFEKTE.map(e => `<button type="button" data-fx="${e.id}">${e.name}</button>`).join("");

/*#werkstatt*/
const FORMATE = {HTML: ["index.html", baueHTML], CSS: ["style.css", startCSS], JavaScript: ["script.js", baueJS], "KI-Prompt": ["prompt.txt", z => bauePrompt(z, brief.funktionen)], Tokens: ["tokens.json", baueTokens]};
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
  const eigen = rezept(z) !== rezept(ausStil(z.st));
  $("#stilname").innerHTML = `<b>${s.name}</b>${eigen ? ", angepasst" : ""}. ${s.text || "Passt zu: " + s.gut}`;
  $$(".effekt").forEach(a => { const an = z.fx.includes(a.dataset.id); a.classList.toggle("drin", an); $("[data-fx]", a).textContent = an ? "Herausnehmen" : "In den Baukasten"; });
  $("#reset").disabled = !eigen;
  const p = pruefungen(z);
  $("#kontraste").innerHTML = KUNDE ? `<li><span class="${p.every(k => k.wert >= k.ziel) ? "ja" : "nein"}">${p.every(k => k.wert >= k.ziel) ? "Alles gut lesbar" : "Diese Farben sind zusammen schlecht lesbar"}</span></li>` : p.map(k => { const ok = k.wert >= k.ziel; return `<li><span>${k.name}</span><b>${(Math.floor(k.wert * 10) / 10).toFixed(1).replace(".", ",")}</b><span class="${ok ? "ja" : "nein"}">${ok ? "lesbar" : "zu schwach"}</span></li>`; }).join("");
  $("#reparieren").hidden = p.every(k => k.wert >= k.ziel);

  buehne.css.textContent = baueCSS(z) + LINIEN;
  const neu = baueSeite(z) + z.fx.join();
  if (neu !== markup) {
    markup = neu; buehne.inhalt.innerHTML = baueSeite(z);
    const l = document.createElement("div"); l.className = "linien"; l.innerHTML = "<i></i>".repeat(12);
    l.hidden = $("#linien").getAttribute("aria-pressed") !== "true"; l.style.display = l.hidden ? "none" : "";
    $(".seite", buehne.inhalt).append(l);
    buehne.effekte(z.fx);
  }
  $("#zurueck").disabled = stelle === 0; $("#vor").disabled = stelle === verlauf.length - 1;
  /*#werkstatt*/zeichneCode();/*#ende*/ zeichneBriefing();
  merke("handbuch-entwurf", z);
}
let ruhe;
function setze(teil, {sofort = true} = {}) {
  z = pruefe({...z, ...teil});
  clearTimeout(ruhe);
  const sichern = () => { if (rezept(verlauf[stelle]) !== rezept(z)) { verlauf.splice(stelle + 1); verlauf.push(z); if (verlauf.length > 80) verlauf.shift(); stelle = verlauf.length - 1; $("#zurueck").disabled = stelle === 0; $("#vor").disabled = true; } };
  if (sofort) sichern(); else ruhe = setTimeout(sichern, 350); /* Schieberegler: eine Bewegung ist ein Schritt */
  zeichne();
}
/* Logofarbe als Akzent, bei Bedarf so weit nachgedunkelt oder aufgehellt, dass sie lesbar bleibt */
const mitLogofarbe = s => brief.logofarbe && logo?.farbe ? repariere({...s, a: logo.farbe}) : s;
function ladeStil(id) { const neu = mitLogofarbe(ausStil(id)); for (const k of gewollt) neu[k] = z[k]; neu.fx = [...neu.fx, ...dazu].filter(f => !weg.has(f)); setze(neu); }
function schalteEffekt(id) { const an = !z.fx.includes(id); (an ? dazu : weg).add(id); (an ? weg : dazu).delete(id); setze({fx: wechsle(z.fx, id)}); }
function waehle(teil) { for (const k in teil) if (WAHL.includes(k)) gewollt.add(k); setze(teil); }
function springe(n) { clearTimeout(ruhe); if (!verlauf[stelle + n]) return; stelle += n; z = verlauf[stelle]; zeichne(); }

function passeAn() {
  const r = $("#rahmen"), v = $("#vorschau"), m = Math.min(1, r.clientWidth / breite);
  v.style.width = breite + "px"; v.style.height = r.clientHeight / m + "px";
  v.style.transform = `translateX(${Math.max(0, (r.clientWidth - breite * m) / 2)}px) scale(${m})`;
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
function zumStudio(text) { $("#studio").scrollIntoView(); $("#vorschau").scrollTop = 0; melde(text); }
addEventListener("keydown", e => {
  if (/input|textarea|select/i.test(e.target.tagName) && e.target.type !== "range") return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); springe(e.shiftKey ? 1 : -1); }
});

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
const linkZum = () => (/^http/.test(location.protocol) ? location.href.split("#")[0] + "#" : "") + (KUNDE ? kundencode(z) : rezept(z));
/*#werkstatt*/
$("#link").addEventListener("click", () => kopiere(linkZum(), "Link kopiert"));
$("#paket").addEventListener("click", async () => {
  const b = $("#paket"); b.disabled = true;
  const enc = new TextEncoder(), dateien = Object.values(FORMATE).map(([name, f]) => ({name, daten: enc.encode(f(z))}));
  dateien.push({name: "briefing.txt", daten: enc.encode($("#btext").textContent)});
  const pfade = [...benutzt(z).flatMap(s => [s.datei, ...(s.kursiv ? [s.datei + "-kursiv"] : [])].map(d => `fonts/${d}.woff2`)), "fonts/LIZENZEN.txt"];
  let fehlt = false;
  for (const p of pfade) {
    try { const r = await fetch(quelle(p)); if (!r.ok) throw 0; dateien.push({name: p, daten: new Uint8Array(await r.arrayBuffer())}); }
    catch { fehlt = true; }
  }
  lade(baueZip(dateien), "starter-paket.zip");
  $("#paket-info").textContent = fehlt ? "Das Paket ist geladen, aber ohne Schriften: Der Browser gibt sie nicht frei, wenn die Seite direkt von der Festplatte geöffnet ist. Kopiere dafür den Ordner fonts von Hand dazu." : `Das Paket enthält ${dateien.length} Dateien, die Schriften inklusive. Entpacken und index.html öffnen.`;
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
  const male = () => { const s = mitLogofarbe(ausStil(e.target.dataset.stil)); v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s); };
  male(); proben.push(male);
  probenmass.observe(e.target); document.fonts.ready.then(() => { probenmass.unobserve(e.target); probenmass.observe(e.target); });
}), {rootMargin: "900px"});
$$(".probe[data-stil]").forEach(p => probenwache.observe(p));

/* Schriften */
let art = "Alle";
$("#schriftart").innerHTML = ["Alle", ...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<button type="button">${a}</button>`).join("");
$("#schriftliste").innerHTML = SCHRIFTEN.map(s => `<article class="schrift" data-art="${s.art}"><p class="muster" style="font-family:'${s.name}',${s.ersatz.replace(/"/g, "'")}"></p><div><h3>${s.name}</h3>${s.text ? `<p>${s.text}</p>` : ""}<p><span style="color:var(--leise-h)">Passt zu:</span> ${s.gut}</p><div class="marken"><button type="button" data-als="hf" data-s="${s.id}">Als Überschrift</button><button type="button" data-als="tf" data-s="${s.id}">Als Fließtext</button><button type="button" data-als="paar" data-s="${s.id}">Paar mit ${finde(SCHRIFTEN, s.paar).name}</button></div></div></article>`).join("");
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
  links: () => `<div class="mitte"><header class="kopf"><nav style="display:flex"><a href="#">Lorem</a><a href="#">Ipsum</a><a href="#">Dolor</a></nav></header></div>`,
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
  v.inhalt.innerHTML = `<div class="seite">${DEMOS[e.demo](e)}</div>`;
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
<section class="halb check"><h4>Schnelltest</h4><p>${esc(e.check)}</p></section><section class="halb"><h4>Satz für deinen Prompt</h4><p id="satz-${e.anchor}">${esc(e.prompt)}</p><div class="marken" style="margin-top:10px"><button type="button" data-kopiere="#satz-${e.anchor}">Kopieren</button></div></section>`;
/*#ende*/
$("#hblist").innerHTML = HANDBUCH.map(e => `<details class="hb" id="${e.anchor}"><summary><span>${esc(e.id.replace("—", " "))}</span><b>${esc(e.title)}</b><span>${e.zone}</span><span class="${e.sev}">${e.sev}</span></summary><div>${KUNDE ? `<section class="ganz"><h4>Was passieren kann</h4><p>${esc(e.risk)}</p></section>` : ""}${""/*#werkstatt*/ + genau(e)/*#ende*/}</div></details>`).join("");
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
const SEITEN = ["Startseite", "Leistungen", "Über uns", "Referenzen", "Preise", "Blog", "Karriere", "Kontakt"];
const leer = () => ({branche: "", wirkung: "", zweck: "", slogan: "", logofarbe: true, name: "", ziel: "", termin: "", wer: "", mail: "", tel: "", seiten: ["Startseite", "Kontakt"], funktionen: ["kontakt"]});
const text = w => typeof w === "string" ? w : "";
function pruefeBrief(b) { const l = leer(); return b ? {branche: finde(BRANCHEN, b.branche)?.id || "", wirkung: finde(WIRKUNGEN, b.wirkung)?.id || "", zweck: finde(ZIELE, b.zweck)?.id || "", slogan: text(b.slogan).slice(0, 60), logofarbe: b.logofarbe !== false, name: text(b.name), ziel: text(b.ziel), termin: text(b.termin), wer: text(b.wer), mail: text(b.mail), tel: text(b.tel), seiten: SEITEN.filter(s => (b.seiten || l.seiten).includes(s)), funktionen: FUNKTIONEN.map(f => f.id).filter(f => (b.funktionen || l.funktionen).includes(f))} : l; }
var brief = pruefeBrief(holeJSON("handbuch-briefing"));
$("#b-seiten").innerHTML = SEITEN.map(s => `<button type="button" data-seite="${s}">${s}</button>`).join("");
$("#b-funktionen").innerHTML = FUNKTIONEN.map(f => `<button type="button" data-funktion="${f.id}">${f.name}</button>`).join("");

/* ---------- Baukasten: Leiste am unteren Rand mit allem, was gewählt ist ---------- */
function posten() {
  const p = ANBIETER.preise || {}, w = x => Number.isFinite(x) ? x : null;
  return [{name: `Webseite im Stil ${finde(STILE, z.st).name}`, menge: 1, einzel: w(p.grund)}, {name: "Seiten: " + brief.seiten.join(", "), menge: brief.seiten.length, einzel: w(p.seite)}, {name: "Effekte: " + z.fx.map(f => finde(EFFEKTE, f).name).join(", "), menge: z.fx.length, einzel: w(p.effekt)},
    ...brief.funktionen.map(f => ({name: finde(FUNKTIONEN, f).name, menge: 1, einzel: w(p.funktion?.[f])}))].filter(x => x.menge);
}
function preis() {
  const p = ANBIETER.preise; if (!Number.isFinite(p?.grund)) return null;
  const liste = posten().map(x => ({name: /^(Seiten|Effekte):/.test(x.name) ? x.name.split(":")[0] + ": " + x.menge : x.name, wert: x.einzel === null ? null : x.einzel * x.menge}));
  const geld = n => n.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
  const offen = liste.some(x => x.wert === null), summe = liste.reduce((s, x) => s + (x.wert || 0), 0);
  return {kurz: (offen ? "ab " : "") + geld(summe), text: (offen ? "ab " : "") + geld(summe) + (p.hinweis ? " " + p.hinweis : "") + ", unverbindlich", posten: liste.map(x => [x.name, x.wert === null ? "auf Anfrage" : x.wert === 0 ? "enthalten" : geld(x.wert)])};
}
const klein = schatten($("#bau-vorschau")); $("#bau-vorschau").inert = true;
function zeichneBau() {
  const s = finde(STILE, z.st), hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf), n = z.fx.length, p = preis();
  $("#bau-kurz").textContent = `${s.name}, ${n} ${n === 1 ? "Effekt" : "Effekte"}`;
  $("#bau-preis").textContent = p ? p.kurz : "";
  if ($("#bau-inhalt").hidden) return;
  const zeile = (name, wert, ziel) => `<dt>${name}</dt><dd>${wert}</dd><a href="#${ziel}">Ändern</a>`;
  $("#bau-liste").innerHTML = `<dl>${zeile("Stil", s.name, "stile")}${zeile("Schriften", hf === tf ? hf.name : `${hf.name} und ${tf.name}`, "schriften")}${zeile("Raster", finde(RASTER, z.gr).name, "raster")}${zeile("Effekte", `<span class="marken">${z.fx.map(f => `<button type="button" data-weg="${f}" aria-label="${finde(EFFEKTE, f).name} herausnehmen">${finde(EFFEKTE, f).name}<svg viewBox="0 0 10 10" width="10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button>`).join("") || "Noch keine gewählt"}</span>`, "effekte")}${zeile("Funktionen", brief.funktionen.map(f => finde(FUNKTIONEN, f).name).join(", ") || "Keine", "briefing")}</dl>${p ? `<table>${p.posten.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}<tr><th>Richtpreis</th><th>${esc(p.text)}</th></tr></table>` : ""}`;
  klein.css.textContent = baueCSS(z); klein.inhalt.innerHTML = baueSeite(z);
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
const auftritt = () => [brief.branche && "Branche: " + finde(BRANCHEN, brief.branche).name, brief.wirkung && "Wirkung: " + finde(WIRKUNGEN, brief.wirkung).name, brief.zweck && "Zweck: " + finde(ZIELE, brief.zweck).name, brief.slogan.trim() && "Slogan: " + brief.slogan.trim(), logo && "Logo: vorhanden, Datei folgt"].filter(Boolean);
const punkte = l => l.map(t => "• " + t).join("\n") || "• noch offen";
function briefText() {
  const s = finde(STILE, z.st), eigen = rezept(z) !== rezept(ausStil(z.st));
  if (KUNDE) return `Anfrage: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${punkte(brief.seiten)}

Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}

Baukasten
• Stil: ${s.name}${eigen ? ", angepasst" : ""}
• Effekte: ${z.fx.map(f => finde(EFFEKTE, f).name).join(", ") || "keine"}
${preis() ? `• Richtpreis: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
  return `Briefing: ${brief.name || "Projekt ohne Namen"}

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${punkte(brief.seiten)}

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
function zeichneBriefing() {
  const t = briefText(); $("#btext").textContent = t; zeichneBau();
  $$("[data-seite]").forEach(b => b.setAttribute("aria-pressed", brief.seiten.includes(b.dataset.seite)));
  $$("[data-funktion]").forEach(b => b.setAttribute("aria-pressed", brief.funktionen.includes(b.dataset.funktion)));
}
function aendereBrief(teil) { brief = pruefeBrief({...brief, ...teil}); merke("handbuch-briefing", brief); if (["name", "slogan", "branche", "wirkung", "zweck", "logofarbe"].some(k => k in teil)) zeichneInhalt(); zeichneBriefing(); /*#werkstatt*/if (form === "KI-Prompt") zeichneCode();/*#ende*/ }
const EINGABEN = {name: "#b-name", slogan: "#s-slogan", ziel: "#b-ziel", termin: "#b-termin", ...(KUNDE && {wer: "#b-wer", mail: "#b-mail2", tel: "#b-tel"})};
const fuelle = () => { for (const k in EINGABEN) $(EINGABEN[k]).value = brief[k]; $("#s-name").value = brief.name; };
for (const k in EINGABEN) $(EINGABEN[k]).addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); aendereBrief({[k]: e.target.value}); if (k === "name") $("#s-name").value = brief.name; });
$("#bform").addEventListener("click", e => {
  const s = e.target.closest("[data-seite]"), f = e.target.closest("[data-funktion]");
  if (s) aendereBrief({seiten: wechsle(brief.seiten, s.dataset.seite)});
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
function zeichneInhalt() {
  INHALT = {name: brief.name.trim(), slogan: brief.slogan.trim(), branche: brief.branche, logo};
  for (const k of ["branche", "wirkung", "zweck"]) $$(`#s-${k} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.wert === brief[k]));
  $("#s-slogan").placeholder = finde(BRANCHEN, brief.branche)?.slogan || "Ein kurzer Satz";
  $("#s-logobild").hidden = $("#s-logoweg").hidden = !logo; $("#s-logotext").textContent = logo ? "Anderes Logo" : "Logo auswählen";
  $("#s-logobild").innerHTML = logo ? `<img src="${logo.url}" alt="Dein Logo">` : "";
  $("#s-farbzeile").hidden = !logo?.farbe; $("#s-logofarbe").checked = brief.logofarbe;
  vorschlaege().forEach((s, n) => {
    const {b, v} = entwuerfe[n], name = finde(STILE, s.st).name;
    v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s); b.setAttribute("aria-label", `Entwurf ${name} übernehmen`); b.parentElement.lastElementChild.textContent = name;
  });
  clearTimeout(probenuhr); probenuhr = setTimeout(() => proben.forEach(f => f()), 250);
  zeichne();
}
$("#start").addEventListener("click", e => {
  const w = e.target.closest("[data-wert]"), en = e.target.closest("[data-entwurf]");
  if (en) { setze(vorschlaege()[en.dataset.entwurf]); merkeWahl(); zumStudio("Entwurf übernommen, jetzt kannst du ihn anpassen"); }
  if (!w) return;
  const k = w.parentElement.id.slice(2), wert = brief[k] === w.dataset.wert ? "" : w.dataset.wert, teil = {[k]: wert};
  if (k === "zweck") { /* Der Zweck bringt passende Seiten und Funktionen mit und nimmt die des vorigen wieder heraus. */
    const alt = finde(ZIELE, brief.zweck), neu = finde(ZIELE, wert);
    for (const f of ["seiten", "funktionen"]) teil[f] = [...brief[f].filter(x => !alt?.[f].includes(x) || x === "kontakt"), ...(neu?.[f] || [])];
  }
  aendereBrief(teil);
});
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

/* ---------- Anfrage senden (Kundenfassung) ---------- */
if (KUNDE) {
  const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; if (feld) { $(EINGABEN[feld]).setAttribute("aria-invalid", "true"); $(EINGABEN[feld]).focus(); } };
  if (ANBIETER.datenschutz) { const l = document.createElement("a"); l.href = ANBIETER.datenschutz; l.target = "_blank"; l.rel = "noopener"; l.textContent = "Datenschutzerklärung"; $("#b-hinweis").append(" Wie deine Angaben verarbeitet werden, steht in der ", l, "."); }
  const mailto = () => `mailto:${ANBIETER.mail}?subject=${encodeURIComponent("Anfrage: " + (brief.name || "neue Webseite"))}&body=${encodeURIComponent(briefText())}`;
  /* Klappt der direkte Versand nicht, geht nichts verloren: Mailprogramm, Kopie oder Datei. */
  function ersatz(grund) {
    const e = $("#b-ersatz"); e.hidden = false;
    e.innerHTML = `<p><b>${esc(grund)}</b> Deine Angaben sind noch da. ${ANBIETER.mail ? "Du kannst sie über dein Mailprogramm schicken." : "Du kannst sie kopieren oder als Datei sichern."}</p><div class="knoepfe">${ANBIETER.mail ? `<a class="knopf" id="b-mail" target="_blank" rel="noopener">Im Mailprogramm öffnen</a>` : ""}<button type="button" class="knopf leer" data-kopiere="#btext">Anfrage kopieren</button><button type="button" class="knopf leer" id="b-sichern">Als Datei sichern</button></div>`;
    if (ANBIETER.mail) $("#b-mail").href = mailto();
    $("#b-sichern").addEventListener("click", () => ladeText(briefText(), "anfrage.txt"));
    e.scrollIntoView({block: "nearest"});
  }
  function danke(nummer) {
    const d = $("#b-danke"); $("#bform").hidden = true; d.hidden = false;
    d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Deine Anfrage ist verschickt.</h3><p>Das Angebot bekommst du an <b>${esc(brief.mail)}</b>. Deine Vorgangsnummer ist <b>${esc(nummer)}</b>.</p><p>Dein Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
    $("button", d).addEventListener("click", () => { d.hidden = true; $("#bform").hidden = false; $("#b-name").focus(); });
    d.focus({preventScroll: true}); d.scrollIntoView({block: "center"});
  }
  $("#b-senden").addEventListener("click", async () => {
    fehler(""); $("#b-ersatz").hidden = true;
    if (!brief.wer.trim()) return fehler("Bitte trage deinen Namen ein.", "wer");
    if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler("Bitte prüfe deine E-Mail-Adresse, dorthin kommt das Angebot.", "mail");
    if (!ANBIETER.versand || !/^http/.test(location.protocol)) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
    const b = $("#b-senden"); b.disabled = true; b.textContent = "Wird gesendet";
    try {
      const r = await fetch(ANBIETER.versand, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({wer: brief.wer, mail: brief.mail, projekt: brief.name || "neue Webseite", text: briefText(), firma2: $("#b-firma2").value}), signal: AbortSignal.timeout?.(20000)});
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) danke(j.nummer);
      else if (r.status === 422) fehler(j.fehler, j.feld);
      else ersatz(j.fehler || "Der direkte Versand ist gerade nicht erreichbar.");
    } catch { ersatz("Der direkte Versand ist gerade nicht erreichbar."); }
    b.disabled = false; b.textContent = "Angebot anfordern";
  });
}

/* ============================================================ RAHMEN DER SEITE */
if (KUNDE) { const r = [["Impressum", ANBIETER.impressum], ["Datenschutz", ANBIETER.datenschutz]].filter(x => x[1]); r.forEach(([t, u], n) => { const l = document.createElement("a"); l.href = u; l.textContent = t; $("#recht").append(n ? ", " : "", l); }); $("#recht").hidden = !r.length; }
$("#anbieter").textContent = KUNDE ? "Web-Baukasten" : "Werkstatt, nur für dich";
/*#werkstatt*/
/* Schnittstelle für js/angebot.js */
var WERKSTATT = {
  schatten, melde, kopiere, posten, z: () => z, brief: () => brief,
  oeffne(entwurf, q) {
    logo = null; merke("handbuch-logo", null); /* ein eigenes Testlogo gehört nicht in einen Kundenentwurf */
    setze(entwurf); merkeWahl();
    aendereBrief({name: q.projekt, slogan: q.slogan, branche: BRANCHEN.find(b => b.name === q.branche)?.id, ziel: q.ziel, termin: q.termin, ...(q.seiten && {seiten: q.seiten}), ...(q.funktionen && {funktionen: FUNKTIONEN.filter(f => q.funktionen.includes(f.name)).map(f => f.id)})}); fuelle();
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
  if (/^(rezept|entwurf)-/.test(h)) { if (r) { setze(r); merkeWahl(); zumStudio("Entwurf aus dem Link geladen"); } else melde("Dieser Link enthält keinen gültigen Entwurf"); return; }
  const d = /^f-\d\d$/.test(h) && document.getElementById(h);
  if (d) { if (d.hidden) { gewaehlt.clear(); $$("[data-f]").forEach(b => b.setAttribute("aria-pressed", "false")); $("#hbsuche").value = $("#hbzone").value = ""; $("#hbkritisch").checked = false; filtere(); } d.open = true; d.scrollIntoView(); }
}
addEventListener("hashchange", oeffneAnker);
$$("#breiten button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.b === breite));
zeichneSchriften(); zeichneRaster(); zeichneInhalt(); passeAn(); oeffneAnker();
}
