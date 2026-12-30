/* Einrichtung: Passen Vorlagen, Caddy und Prüfprogramm zum Server? */
import test from "node:test";
import assert from "node:assert/strict";
import {execFile} from "node:child_process";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {SEITEN, aufbau} from "./hilfe.mjs";

const pfad = p => fileURLToPath(new URL("../kunden/" + p, import.meta.url)), lies = p => readFileSync(pfad(p), "utf8");
const pruefe = (...a) => new Promise(ok => execFile(process.execPath, [pfad("startklar.mjs"), ...a], (f, aus, weg) => ok({ende: f?.code || 0, aus, weg})));

test("Jede Einstellung für Kundenseiten steht in beiden Vorlagen", () => {
  for (const n of ["SEITEN_DOMAIN", "SEITEN_PREIS", "SEITEN_MONATE", "SEITEN_ANBIETER", "GESPERRT"]) {
    assert.match(lies(".env.beispiel"), new RegExp(`^${n}=`, "m")); assert.match(lies("wrangler.jsonc"), new RegExp(`"${n}":`)); assert.match(lies("server/node.js"), new RegExp(`\\b${n}\\b`));
  }
  assert.match(lies("wrangler.jsonc"), /"run_worker_first": true/, "Kundenseiten müssen durch den Server laufen");
});

test("Zertifikate gibt es nur nach Rückfrage beim Baukasten", () => {
  assert.match(lies("Caddyfile"), /ask http:\/\/baukasten:8080\/api\/darf/); assert.match(lies("compose.yaml"), /\.\/Caddyfile:\/etc\/caddy\/Caddyfile:ro/);
});

test("Prüfprogramm nennt, was fehlt, und verschickt nichts", async t => {
  const {O, post} = await aufbau(t, SEITEN), r = await pruefe(O);
  assert.equal(r.ende, 1); assert.match(r.aus, /gut +Webseiten online stellen ist möglich/); assert.match(r.aus, /FEHLT +Dein Name steht im Baukasten/); assert.match(r.aus, /FEHLT +Echte Zahlungen/);
  const ohne = await pruefe((await aufbau(t)).O); assert.match(ohne.aus, /selbst +Du stellst keine Webseiten von Kunden online/, "ohne Hosting fehlt nichts"); assert.match(ohne.aus, /gut +Sofort kaufen ist möglich/);
  assert.equal(post.length, 0); assert.equal((await pruefe()).ende, 2);
});
