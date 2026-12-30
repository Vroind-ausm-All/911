/* Prüft die gebaute Kundenfassung: keine Fachnamen, keine Erklärungen, für jede Möglichkeit ein Wort. */
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const lies = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const seite = lies("kunden/seite/index.html"), code = lies("kunden/seite/app.js");
const quelle = vm.runInNewContext(["js/daten.js", "js/worte.js", "js/bau.js", "js/seiten.js"].map(lies).join("\n") + "\n;({STILE, SCHRIFTEN, RASTER, EFFEKTE, KOPFBEREICHE, FOTOSTILE, FUNKTIONEN, TEILE: Object.keys(WORTE.teil), WORTE, ORTE, PALETTEN})");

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

test("Widerruf in zwei Stufen mit den vorgeschriebenen Beschriftungen", () => {
  assert.match(seite, /<button type="button"[^>]*>Vertrag widerrufen<\/button>/); assert.match(seite, /<button[^>]*>Widerruf bestätigen<\/button>/);
});
