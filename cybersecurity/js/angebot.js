/* ============================================================
   ANGEBOT (nur Werkstatt): aus einer Anfrage ein Angebot machen
   ============================================================ */
{
const $ = s => document.querySelector(s), W = WERKSTATT;
const heute = () => new Date().toLocaleDateString("sv-SE");
const datum = t => t ? new Date(t + "T12:00").toLocaleDateString("de-DE", {day: "numeric", month: "long", year: "numeric"}) : "";
const plus = tage => { const d = new Date(); d.setDate(d.getDate() + tage); return d.toLocaleDateString("sv-SE"); };
const geld = n => n.toLocaleString("de-DE", {style: "currency", currency: ANBIETER.preise?.waehrung || "EUR"});
const zahl = t => { const s = String(t).trim().replace(/[€\s]/g, ""); if (!s) return null; const n = Number(s.includes(",") ? s.replace(/\./g, "").replace(",", ".") : s); return Number.isFinite(n) && n >= 0 ? n : null; };
const FELDER_A = {nummer: "", datum: heute(), bis: plus(14), kunde: "", mail: "", projekt: "", steuer: "", text: "vielen Dank für Ihre Anfrage. Auf Grundlage Ihres Entwurfs biete ich Ihnen folgende Leistungen an:", schluss: ""};
let a = {...FELDER_A, posten: [], ...(() => { try { return JSON.parse(localStorage.getItem("handbuch-angebot")); } catch { return null; } })()};
const vorschau = W.schatten($("#a-vorschau")); $("#a-vorschau").inert = true;

/* ---------- Anfrage lesen: der Text stammt aus der Mail, den Aufbau legt briefText() fest ---------- */
function lies(text) {
  const zeilen = text.replace(/\r/g, "").split("\n").map(z => z.replace(/^[>\s]+/, "").trimEnd()), teile = {}; let k = "";
  for (const z of zeilen) {
    if (/^(Kontakt|Wunsch|Ziel|Wunschtermin|Auftritt|Seiten|Funktionen|Baukasten|Entwurf|Vorgang)$/.test(z) && !(z in teile)) teile[k = z] = [];
    else if (/^(Anfrage|Bestellung): /.test(z) && !teile.projekt) { teile.projekt = z.slice(z.indexOf(": ") + 2); teile.art = z.startsWith("Bestellung") ? "kauf" : "angebot"; }
    else if (k) teile[k].push(z);
  }
  const punkte = n => (teile[n] || []).filter(z => z.startsWith("• ")).map(z => z.slice(2));
  const block = n => { const t = (teile[n] || []).join("\n").trim(); return t === "noch offen" ? "" : t; };
  const paare = n => Object.fromEntries(punkte(n).map(z => { const i = z.indexOf(": "); return [z.slice(0, i), z.slice(i + 2)]; })), kontakt = paare("Kontakt"), auf = paare("Auftritt");
  const code = text.match(/(?:entwurf|rezept)-[\w.~-]+/)?.[0];
  return {code, web: code && ausWebCode(code), art: /online stellen/.test(teile.Wunsch) ? "online" : teile.art || "angebot", ablage: teile.art === "kauf" ? Object.keys(ABLAGEN).find(a => String(teile.Wunsch).includes(ABLAGEN[a])) || "webspace" : "", projekt: teile.projekt === "Projekt ohne Namen" ? "" : teile.projekt || "", kunde: kontakt.Name || "", mail: kontakt["E-Mail"] || "",
    slogan: auf.Slogan || "", branche: auf.Branche || "", vorgang: block("Vorgang").split("\n")[0], ziel: block("Ziel"), termin: block("Wunschtermin"), seiten: "Seiten" in teile ? punkte("Seiten").map(s => s.split(": ")[0]) : null, funktionen: "Funktionen" in teile ? punkte("Funktionen") : null};
}
$(".angebot-form").addEventListener("submit", e => e.preventDefault());
$("#a-lesen").addEventListener("click", () => {
  const q = lies($("#a-quelle").value), r = q.code && ausRezept(q.code);
  if (!r) return W.melde("Darin steckt kein gültiger Entwurf");
  W.oeffne(r, q);
  a = {...a, posten: W.posten(), kunde: q.kunde, mail: q.mail, projekt: q.projekt, datum: heute(), bis: plus(14), nummer: (q.vorgang || "").replace(/^A-/, "AN-") || neueNummer()};
  $("#a-quelle").value = ""; fuelle(); zeichne(); W.melde("Anfrage übernommen, der Entwurf ist im Studio geöffnet");
});
$("#a-bilder").addEventListener("change", async e => {
  const da = []; for (const d of e.target.files) if (await W.bild(d)) da.push(d.name);
  W.melde(da.length ? `${da.length} von ${e.target.files.length} Bildern eingesetzt` : "Diese Dateien gehören zu keinem Entwurf"); e.target.value = ""; zeichne();
});
const neueNummer = () => "AN-" + heute().slice(2).replace(/-/g, "") + "-" + Math.floor(Math.random() * 46656).toString(36).toUpperCase().padStart(3, "0");
$("#a-studio").addEventListener("click", () => { a.posten = W.posten(); a.nummer ||= neueNummer(); a.projekt ||= W.brief().name; fuelle(); zeichne(); });

/* ---------- Felder und Positionen ---------- */
const IDS = Object.keys(FELDER_A);
function fuelle() {
  for (const k of IDS) $("#a-" + k).value = a[k];
  $("#a-posten").innerHTML = a.posten.map((p, n) => `<div class="posten"><input type="text" data-p="${n}" data-k="name" value="${esc(p.name)}" aria-label="Leistung ${n + 1}"><input type="text" data-p="${n}" data-k="menge" value="${p.menge}" inputmode="numeric" aria-label="Menge ${n + 1}"><input type="text" data-p="${n}" data-k="einzel" value="${p.einzel === null ? "" : String(p.einzel).replace(".", ",")}" inputmode="decimal" placeholder="Preis" aria-label="Einzelpreis ${n + 1}"><button type="button" class="rund" data-raus="${n}" aria-label="Position ${n + 1} entfernen"><svg viewBox="0 0 10 10" width="12" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button></div>`).join("") || `<p class="klein">Noch keine Positionen. Füge oben eine Anfrage ein oder übernimm den Entwurf aus dem Studio.</p>`;
}
for (const k of IDS) $("#a-" + k).addEventListener("input", e => { a[k] = e.target.value; zeichne(); });
$("#a-posten").addEventListener("input", e => {
  const {p, k} = e.target.dataset; if (!k) return;
  a.posten[p][k] = k === "name" ? e.target.value : k === "menge" ? zahl(e.target.value) || 1 : zahl(e.target.value);
  zeichne();
});
$("#a-posten").addEventListener("click", e => { const b = e.target.closest("[data-raus]"); if (b) { a.posten.splice(b.dataset.raus, 1); fuelle(); zeichne(); } });
$("#a-mehr").addEventListener("click", () => { a.posten.push({name: "", menge: 1, einzel: null}); fuelle(); zeichne(); $("#a-posten .posten:last-child input").focus(); });

/* ---------- Blatt ---------- */
function rechne() {
  /* Verkaufspreise für fertige Webseiten sind Endpreise, die Steuer steckt schon darin. Alle anderen Preise sind netto. */
  const cent = end => a.posten.filter(p => !!p.endpreis === end).reduce((s, p) => s + Math.round((p.einzel || 0) * p.menge * 100), 0), satz = zahl(a.steuer);
  const brutto = cent(true), darin = satz ? brutto - Math.round(brutto / (1 + satz / 100)) : 0, rein = cent(false), steuer = darin + (satz ? Math.round(rein * satz / 100) : 0), netto = rein + brutto - darin;
  return {netto: netto / 100, satz, steuer: steuer / 100, summe: (netto + steuer) / 100, offen: a.posten.filter(p => p.einzel === null || !p.name.trim()).length};
}
const wert = p => p.einzel === null ? "noch offen" : p.einzel === 0 ? "enthalten" : geld(p.einzel * p.menge) + (p.endpreis && zahl(a.steuer) ? " inkl. MwSt." : "");
function zeichne() {
  const r = rechne(), z = W.z(), abs = [ANBIETER.name, ...(ANBIETER.adresse || "").split("\n"), ANBIETER.webseite, ANBIETER.mail].filter(Boolean);
  $("#a-kopf").innerHTML = `<div>${abs.map(esc).join("<br>") || "Deine Angaben aus kunden/seite/config.js"}</div><h3>Angebot${a.projekt ? "<br>" + esc(a.projekt) : ""}</h3><dl><dt>Für</dt><dd>${esc(a.kunde) || "noch offen"}</dd><dt>Nummer</dt><dd>${esc(a.nummer) || "noch offen"}</dd><dt>Datum</dt><dd>${datum(a.datum)}</dd><dt>Gültig bis</dt><dd>${datum(a.bis)}</dd></dl>`;
  $("#a-rumpf").innerHTML = `<p>Hallo${a.kunde ? " " + esc(a.kunde) : ""},<br>${esc(a.text)}</p><table><thead><tr><th>Leistung</th><th>Menge</th><th>Preis</th></tr></thead><tbody>${a.posten.map(p => `<tr><td>${esc(p.name)}</td><td>${p.menge}</td><td>${wert(p)}</td></tr>`).join("")}</tbody><tfoot>${r.satz ? `<tr><td>Zwischensumme</td><td></td><td>${geld(r.netto)}</td></tr><tr><td>MwSt. ${esc(a.steuer)} %</td><td></td><td>${geld(r.steuer)}</td></tr>` : ""}<tr class="summe"><td>Gesamt</td><td></td><td>${geld(r.summe)}</td></tr></tfoot></table>${a.schluss ? `<p class="mehrzeilig">${esc(a.schluss)}</p>` : ""}`;
  vorschau.css.textContent = baueCSS(z); vorschau.inhalt.innerHTML = W.kurz();
  $("#a-vorschau").style.transform = `scale(${$("#a-bild").clientWidth / 1200})`;
  const fehlt = [!a.posten.length && "Positionen", r.offen && `Preis oder Name bei ${r.offen} ${r.offen === 1 ? "Position" : "Positionen"}`, !a.kunde && "Name", !ANBIETER.name && "dein Name in kunden/seite/config.js"].filter(Boolean);
  $("#a-fehlt").textContent = fehlt.length ? "Es fehlt noch: " + fehlt.join(", ") + "." : "Das Angebot ist vollständig.";
  const zu = !a.posten.length || r.offen > 0; $("#a-druck").disabled = $("#a-kopie").disabled = zu;
  const mail = !zu && /^[^\s@?&]+@[^\s@?&]+$/.test(a.mail); $("#a-mailen").hidden = !mail;
  if (mail) $("#a-mailen").href = `mailto:${a.mail}?subject=${encodeURIComponent(`Angebot ${a.nummer}${a.projekt ? ": " + a.projekt : ""}`)}&body=${encodeURIComponent(alsText())}`;
  try { localStorage.setItem("handbuch-angebot", JSON.stringify(a)); } catch {}
}
function alsText() {
  const r = rechne();
  return `Hallo${a.kunde ? " " + a.kunde : ""},\n${a.text}\n\n${a.posten.map(p => `• ${p.name}${p.menge > 1 ? ` (${p.menge} ×)` : ""}: ${wert(p)}`).join("\n")}\n\n${r.satz ? `Zwischensumme: ${geld(r.netto)}\nMwSt. ${a.steuer} %: ${geld(r.steuer)}\n` : ""}Gesamt: ${geld(r.summe)}\n\nAngebot ${a.nummer}, gültig bis ${datum(a.bis)}.${a.schluss ? "\n" + a.schluss : ""}\n\nViele Grüße${ANBIETER.name ? "\n" + ANBIETER.name : ""}`;
}
$("#a-kopie").addEventListener("click", () => W.kopiere(alsText(), "Angebot kopiert"));
$("#a-druck").addEventListener("click", () => { const t = document.title; document.title = `Angebot ${a.nummer}`; document.documentElement.classList.add("druckt"); zeichne(); print(); document.documentElement.classList.remove("druckt"); document.title = t; zeichne(); });
$("#a-leeren").addEventListener("click", () => { a = {...FELDER_A, posten: []}; fuelle(); zeichne(); });
new ResizeObserver(() => $("#a-vorschau").style.transform = `scale(${$("#a-bild").clientWidth / 1200})`).observe($("#a-bild"));
fuelle(); zeichne();
}
