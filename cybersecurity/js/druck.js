/* Drucksteine wie auf querstrich.de: Jeder Buchstabe hat seinen Stein, gedruckt in zwei Gängen.
   Alle Steine bestehen aus zwei handgemachten Zeichen, marke/strich.webp und marke/punkt.webp.
   Druck.wand(canvas)   Wand aus Steinen, setzt sich aus einem Namen: .setze("Name")
   Druck.stein(canvas)  ein einzelner Stein nach data-stein="A": .stempeln(), .loesen()                 */
var Druck = (() => {
  const wurzel = document.documentElement, ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches, nacht = matchMedia("(prefers-color-scheme: dark)");
  const alle = new Set(), lager = {}; let strich, punkt;
  const dunkel = () => wurzel.dataset.theme ? wurzel.dataset.theme === "dark" : nacht.matches;
  const farben = () => { const s = getComputedStyle(wurzel); return ["--petrol", "--stein", "--gelb"].map(n => s.getPropertyValue(n).trim()); };
  /* Strich, Punkt und Fläche, die drei Handgriffe für alle Formen */
  const S = (g, s, x, y, w, l, d) => { g.save(); g.translate(x * s, y * s); g.rotate(w); g.drawImage(strich, -l * s / 2, -d * s / 2, l * s, d * s); g.restore(); };
  const P = (g, s, x, y, d) => g.drawImage(punkt, (x - d / 2) * s, (y - d / 2) * s, d * s, d * s);
  const F = (g, s, y0, y1) => { const h = (y1 - y0) / 3; for (let i = 0; i < 3; i++) S(g, s, 0, y0 + h * (i + .5), i % 2 ? Math.PI : 0, 1.22, h * 1.34); };
  const Q = Math.PI / 4, FORMEN = [
    [(g, s) => S(g, s, 0, 0, -Q, 1.7, .36), (g, s) => P(g, s, .2, .2, .5)],
    [(g, s) => P(g, s, -.5, .5, 1.94), (g, s) => P(g, s, -.5, .5, .98)],
    [(g, s) => S(g, s, 0, 0, 0, 1.24, .36), (g, s) => S(g, s, 0, 0, Math.PI / 2, 1.24, .36)],
    [(g, s) => P(g, s, -.17, 0, .64), (g, s) => P(g, s, .17, 0, .64)],
    [(g, s) => { F(g, s, -.5, .5); g.globalCompositeOperation = "destination-out"; P(g, s, 0, 0, .66); g.globalCompositeOperation = "source-over"; }, (g, s) => P(g, s, 0, 0, .34)],
    [(g, s) => { for (const i of [-1, 0, 1]) S(g, s, 0, i * .335, i ? Math.PI : 0, 1.24, .225); }, (g, s) => P(g, s, 0, 0, .56)],
    [(g, s) => P(g, s, -.5, 0, .98), (g, s) => P(g, s, .5, 0, .98)],
    [(g, s) => F(g, s, 0, .5), (g, s) => P(g, s, 0, 0, .74)],
    [(g, s) => { for (const i of [-1, 0, 1]) S(g, s, i * .36, i * .36, -Q, 2, .24); }, (g, s) => P(g, s, -.5, -.5, .9)],
    [(g, s) => { for (const x of [-1, 1]) for (const y of [-1, 1]) P(g, s, x * .25, y * .25, .4); }, (g, s) => S(g, s, 0, 0, -Q, 1.7, .17)],
    [(g, s) => F(g, s, -.5, .5), (g, s) => P(g, s, .5, -.5, 1.5)],
    [(g, s) => P(g, s, 0, 0, .88), (g, s) => S(g, s, 0, 0, 0, 1.24, .2)]
  ], PAARE = [[0, 1], [1, 2], [2, 0], [1, 0], [0, 2], [2, 1]];
  /* Ein A ist immer derselbe Stein, hier wie auf querstrich.de. */
  const stein = z => { const c = z.toLowerCase().normalize("NFD").charCodeAt(0), n = c >= 97 && c <= 122 ? c - 97 : 26 + c % 10; return {form: (n * 5 + 4) % 12, dreh: (n / 3 | 0) % 4}; };
  const saat = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
  function platte(form, gang, px, farbe) {
    const k = [form, gang, px, farbe].join(); if (lager[k]) return lager[k];
    const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = px;
    g.translate(px / 2, px / 2); FORMEN[form][gang](g, px); g.resetTransform();
    g.globalCompositeOperation = "source-in"; g.fillStyle = farbe; g.fillRect(0, 0, px, px); return lager[k] = c;
  }
  function drucke(g, k, x, y, px, F, t, blass) {
    for (const gang of [0, 1]) {
      const v = (t - gang * 110) / 240, u = v <= 0 ? 0 : v >= 1 ? 1 : 1 - (1 - v) ** 3; if (!u) continue;
      const bild = platte(k.form, gang, px, blass || F[PAARE[k.paar][gang]]), z = 1 + (1 - u) * .14;
      g.save(); g.beginPath(); g.rect(x, y, px, px); g.clip(); g.globalCompositeOperation = dunkel() ? "screen" : "multiply"; g.globalAlpha = blass ? .18 : u;
      g.translate(x + px / 2, y + px / 2); g.rotate(k.dreh * Math.PI / 2); g.scale(z, z); g.drawImage(bild, -px / 2, -px / 2); g.restore();
    }
  }
  const mass = c => { const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); return [Math.round(r.width * d), Math.round(r.height * d), d]; };
  function wand(c) {
    const g = c.getContext("2d"), w = {name: "", feld: []}; let px = 1, laeuft = false, dichte = 1, letzter;
    const los = () => { if (laeuft) return; laeuft = true; requestAnimationFrame(function takt() { const jetzt = performance.now(), F = farben(); let offen = false; g.clearRect(0, 0, c.width, c.height); for (const k of w.feld) { const t = jetzt - k.t; if (t < 420) offen = true; drucke(g, k, k.x * px, k.y * px, px * k.g, F, t); } if (offen) requestAnimationFrame(takt); else laeuft = false; }); };
    w.male = (anlegen = false) => {
      const [W, H, d] = mass(c); if (W < 8 || H < 8 || !punkt) return; dichte = d; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const zl = +c.dataset.zeilen || 2, name = w.name.replace(/[^\p{L}\d]/gu, "") || "querstrich", z = saat(name.toLowerCase()), belegt = [], jetzt = performance.now(); px = Math.ceil(H / zl); const sp = Math.ceil(W / px);
      w.feld = [];
      for (let y = 0, i = 0; y < zl; y++) for (let x = 0; x < sp; x++) {
        if (belegt[y * sp + x]) continue;
        const n = (i % name.length === 0 || z() < .1) && x + 1 < sp && y + 1 < zl && !belegt[y * sp + x + 1] ? 2 : 1;
        for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) belegt[(y + a) * sp + x + b] = 1;
        w.feld.push({x, y, g: n, ...stein(name[i++ % name.length]), paar: z() * 6 | 0, t: anlegen && !ruhig ? jetzt + (x + y) * 34 : -1e4});
      }
      los();
    };
    w.setze = name => { if (name === w.name && w.feld.length) return; w.name = name; w.male(true); };
    if (!ruhig) c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) * dichte / px | 0, y = (e.clientY - r.top) * dichte / px | 0, k = w.feld.find(q => x >= q.x && x < q.x + q.g && y >= q.y && y < q.y + q.g); if (!k || k === letzter || performance.now() - k.t < 380) return; letzter = k; k.dreh = (k.dreh + 1) % 4; k.paar = (k.paar + 1) % 6; k.t = performance.now(); los(); });
    let breit = ""; new ResizeObserver(() => { const m = mass(c).join(); if (m !== breit) { const erst = !breit || breit.startsWith("0"); breit = m; w.male(erst); } }).observe(c);
    alle.add(w); return w;
  }
  function einzeln(c) {
    const g = c.getContext("2d"), w = {blind: true}; let t = -1e4;
    w.male = () => { const [px] = mass(c); if (px < 4 || !punkt) return; if (c.width !== px) c.width = c.height = px; g.clearRect(0, 0, px, px); const k = {...stein(c.dataset.stein), paar: +c.dataset.paar || 0}, alt = performance.now() - t; drucke(g, k, 0, 0, px, farben(), w.blind ? 1e4 : alt, w.blind && getComputedStyle(wurzel).getPropertyValue("--tinte-h").trim()); if (!w.blind && alt < 420) requestAnimationFrame(w.male); };
    w.stempeln = (neu = false) => { if (!w.blind && !neu) return; w.blind = false; t = ruhig ? -1e4 : performance.now(); w.male(); };
    w.loesen = () => { if (!w.blind) { w.blind = true; w.male(); } };
    new ResizeObserver(w.male).observe(c); alle.add(w); return w;
  }
  const neu = () => alle.forEach(w => w.male()); nacht.addEventListener("change", neu);
  const lade = n => { const b = new Image(); b.src = window.DATEIEN?.[`marke/${n}.webp`] || `marke/${n}.webp`; return b.decode().then(() => b); };
  Promise.all([lade("strich"), lade("punkt")]).then(b => { [strich, punkt] = b; alle.forEach(w => w.male(true)); }).catch(() => wurzel.classList.add("ohne-steine"));
  return {wand, stein: einzeln, neu};
})();
