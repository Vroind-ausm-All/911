/* Prüft die gebaute Kundenfassung: keine Fachnamen, keine Erklärungen, für jede Möglichkeit ein Wort. */
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import vm from "node:vm";

const lies = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const seite = lies("kunden/seite/index.html"), code = lies("kunden/seite/app.js");
const quelle = vm.runInNewContext(["js/daten.js", "js/worte.js", "js/bau.js", "js/seiten.js"].map(lies).join("\n") + "\n;({STILE, SCHRIFTEN, RASTER, EFFEKTE, KOPFBEREICHE, FOTOSTILE, FUNKTIONEN, TEILE: Object.keys(WORTE.teil), WORTE, ORTE, PALETTEN})");

test("Die Skripte lassen sich laden, kein Name ist doppelt vergeben", () => {
  new vm.Script(code);
  const werkstatt = [...lies("index.html").matchAll(/<script src="(js\/[^"]+)">/g)].map(m => lies(m[1]));
  assert.ok(werkstatt.length > 5); new vm.Script(werkstatt.join("\n"));
});

test("Schriftschnitte: nur echte, alte Entwürfe bleiben gültig, im ZIP liegt nur das Nötige", () => {
  const r = vm.runInNewContext(["js/daten.js", "js/bau.js", "js/seiten.js", "js/worte.js"].map(lies).join("\n") + `;(() => {
    const z = (hf, x) => pruefe({...ausStil("swiss"), hf, tf: "hanken", ...x}), dateien = x => schnitte(x).flatMap(s => schriftDateien(s).map(k => s.datei + k)).join();
    const alt = rezept(ausStil("editorial")).split("-").slice(0, -3).join("-"), neu = z("fraunces", {ks: 1, w: 300, tw: 500, lw: 7});
    return {mit: baueCSS(neu), ohne: baueCSS(z("anton", {ks: 1})), da: dateien(neu), anton: dateien(z("anton", {ks: 1})), gleich: dateien(pruefe({...neu, tf: "fraunces"})), alt: JSON.stringify(ausRezept(alt)) === JSON.stringify(ausStil("editorial")), rund: JSON.stringify(ausRezept(rezept(neu))) === JSON.stringify(neu),
      fremd: JSON.stringify(pruefe({...neu, lw: "9;}", tw: 9999, ks: "x"})), kursiv: SCHRIFTEN.filter(s => s.kursiv).map(s => s.datei), worte: Object.values(WORTE.schnitt)}; })()`, {btoa, atob, structuredClone});
  assert.match(r.mit, /--staerke:300; --lage:italic;/); assert.match(r.mit, /font:500 var\(--basis\)/); assert.match(r.ohne, /--lage:normal;/);
  assert.equal(r.da, "fraunces-kursiv,hanken-grotesk"); assert.equal(r.anton, "anton,hanken-grotesk"); assert.equal(r.gleich, "fraunces,fraunces-kursiv");
  assert.ok(r.alt && r.rund); assert.match(r.fremd, /"ks":0,"tw":500,"lw":2/); assert.equal(new Set(r.worte).size, 6);
  for (const d of r.kursiv) assert.ok(existsSync(new URL(`../fonts/${d}-kursiv.woff2`, import.meta.url)), d);
});

test("Jede Möglichkeit hat Worte für Kunden", () => {
  const paare = {stil: "STILE", schrift: "SCHRIFTEN", raster: "RASTER", effekt: "EFFEKTE", kopf: "KOPFBEREICHE", foto: "FOTOSTILE", funktion: "FUNKTIONEN"};
  for (const [art, liste] of Object.entries(paare)) for (const e of quelle[liste]) assert.ok(quelle.WORTE[art][e.id], `${art}: ${e.id} fehlt in js/worte.js`);
  for (const e of quelle.EFFEKTE) assert.ok(quelle.ORTE[e.gruppe], `Ort fehlt: ${e.gruppe}`);
});

test("Kunden sehen verschiedene Worte für verschiedene Möglichkeiten", () => {
  for (const art of ["stil", "schrift", "raster", "effekt", "kopf", "foto"]) {
    const w = Object.values(quelle.WORTE[art]);
    assert.equal(new Set(w).size, w.length, `${art} hat doppelte Worte`);
  }
});

test("Keine Fachnamen und keine Erklärungen in der Kundenfassung", () => {
  for (const liste of ["STILE", "RASTER", "EFFEKTE", "KOPFBEREICHE", "FOTOSTILE"]) for (const e of quelle[liste]) {
    assert.ok(!(seite + code).includes(`"${e.name}"`), `Name steht noch drin: ${e.name}`);
    if (e.text) assert.ok(!code.includes(e.text), `Erklärung steht noch drin: ${e.name}`);
  }
});

test("Kunden werden gesiezt", () => {
  const sichtbar = seite.replace(/<(script|style)[\s\S]*?<\/\1>/g, "") + code.replace(/\/\*[\s\S]*?\*\//g, "");
  const treffer = sichtbar.match(/.{0,30}\b(?:[Dd]u|[Dd]ich|[Dd]ir|[Dd]eine?[mnrs]?|euch|eure?)\b.{0,30}/g);
  assert.equal(treffer, null, treffer?.join("\n"));
});

test("Zehn Schritte in fester Reihenfolge", () => {
  assert.deepEqual([...seite.matchAll(/data-schritt="(\w+)"/g)].map(m => m[1]), ["betrieb", "eindruck", "farbe", "schrift", "anordnung", "bewegung", "inhalt", "kontakt", "adresse", "briefing"]);
});

test("Ohne eigenes Hosting führt der Hauptweg auf das Konto des Kunden", () => {
  const wege = seite.match(/<fieldset class="wege">[\s\S]*?<\/fieldset>/)[0];
  assert.match(wege, /<label class="top"><input type="radio" name="weg" value="kauf">/); assert.match(wege, /<label hidden><input type="radio" name="weg" value="online">/);
  assert.match(seite, /<option value="einfach">/);
});

test("Festpreis für das Einrichten: ein Endpreis, Kontaktformular enthalten, Shop auf Anfrage", () => {
  const studio = readFileSync(new URL("../js/studio.js", import.meta.url), "utf8"), von = studio.indexOf("function posten() {"), teil = studio.slice(von, studio.indexOf("\n/*#werkstatt*/", von));
  const rechne = (preise, funktionen) => vm.runInNewContext(teil + ";[posten(), preis()]", {ANBIETER: {preise}, KUNDE: true, WEB: {seiten: [{n: "Start"}, {n: "Kontakt"}]}, z: {st: "a", fx: []}, STILE: [], EFFEKTE: [], FUNKTIONEN: [{id: "kontakt", name: "Kontaktformular"}, {id: "shop", name: "Shop"}], brief: {funktionen}, finde: (l, id) => l.find(x => x.id === id), nenn: () => "klar", wegJetzt: () => "angebot", PREISFELD: {angebot: Number.isFinite(preise.einrichten) ? "einrichten" : "grund"}});
  const [p, s] = rechne({einrichten: 149, grund: 900, seite: 50}, ["kontakt"]); assert.equal(p[0].endpreis, true); assert.match(s.kurz, /^149\s€$/);
  assert.match(rechne({einrichten: 149}, ["kontakt", "shop"])[1].kurz, /^ab 149/); assert.match(rechne({einrichten: null, grund: 900, seite: 50}, [])[1].kurz, /^1\.?000\s€$/);
});

test("Entwurf mitnehmen und nach dem Kauf ändern ist eingebaut", () => {
  for (const id of ["spaeter-auf", "sp-mail", "sp-sichern", "sp-datei", "l-text", "l-foto"]) assert.ok(seite.includes(`id="${id}"`), id);
  assert.match(code, /sende\("aendern"/);
});

test("Widerruf in zwei Stufen mit den vorgeschriebenen Beschriftungen", () => {
  assert.match(seite, /<button type="button"[^>]*>Vertrag widerrufen<\/button>/); assert.match(seite, /<button[^>]*>Widerruf bestätigen<\/button>/);
});
