/* Optional: packt das Handbuch samt Schriften in eine einzige HTML-Datei zum Verschicken.
   Aufruf: node einzeldatei.mjs [ziel.html]   (Standard: web-handbuch.html) */
import {readFileSync as lies, writeFileSync, readdirSync} from "node:fs";
const text = p => lies(new URL(p, import.meta.url), "utf8");
const dateien = Object.fromEntries(readdirSync(new URL("fonts/", import.meta.url)).map(n => ["fonts/" + n,
  `data:${n.endsWith(".woff2") ? "font/woff2" : "text/plain;charset=utf-8"};base64,` + lies(new URL("fonts/" + n, import.meta.url)).toString("base64")]));
const html = text("index.html")
  .replace(/<link rel="preload"[^>]*>\n/, "")
  .replace(/<link rel="stylesheet" href="([^"]+)">/, (_, p) => `<style>\n${text(p)}</style>`)
  .replace('<script src="js/config.js">', () => `<script>window.DATEIEN=${JSON.stringify(dateien)}</script>\n<script src="js/config.js">`)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, p) => `<script>\n${text(p).replace(/<\/script/g, "<\\/script")}</script>`);
const ziel = process.argv[2] || "web-handbuch.html";
writeFileSync(ziel, html);
console.log(`${ziel}: ${(html.length / 1024).toFixed(0)} KB`);
