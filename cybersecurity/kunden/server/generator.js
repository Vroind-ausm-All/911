/* Automatisch erzeugt mit node bauen.mjs, nicht von Hand ändern. */
/* ============================================================
   DESIGN-DATEN: Schriften, Raster, Effekte, Stile
   Ein neuer Eintrag hier erscheint automatisch im Studio und im Handbuch.
   ============================================================ */

/* min/max = verfügbare Strichstärken der Variable Font */
const SCHRIFTEN = [
  {id:"intertight",  name:"Inter Tight",      datei:"inter-tight",      min:100,max:900, art:"Grotesk", ersatz:"Helvetica, Arial, sans-serif", kursiv:true, text:"Neutral und eng gesetzt. Nah an der Helvetica-Tradition des Swiss Design.", gut:"Agenturen, Technik, Verwaltung", paar:"newsreader"},
  {id:"archivo",     name:"Archivo",          datei:"archivo",          min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif", kursiv:true, text:"Kräftige Grotesk mit Plakatcharakter, bleibt auch klein gut lesbar.", gut:"Handwerk, Sport, Veranstaltungen", paar:"sourceserif"},
  {id:"hanken",      name:"Hanken Grotesk",   datei:"hanken-grotesk",   min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif", kursiv:true, text:"Freundlich und ruhig. Drängt sich im Fließtext nie auf.", gut:"Praxen, Beratung, Bildung", paar:"fraunces"},
  {id:"manrope",     name:"Manrope",          datei:"manrope",          min:200,max:800, art:"Grotesk", ersatz:"Arial, sans-serif", text:"Geometrisch mit offenen Formen. Wirkt modern, ohne kalt zu sein.", gut:"Apps, Software, Start-ups", paar:"instrument"},
  {id:"spacegrotesk",name:"Space Grotesk",    datei:"space-grotesk",    min:300,max:700, art:"Grotesk", ersatz:"Arial, sans-serif", text:"Technische Eigenheiten in einzelnen Buchstaben, dadurch wiedererkennbar.", gut:"Technik, Forschung, Portfolios", paar:"jetbrains"},
  {id:"syne",        name:"Syne",             datei:"syne",             min:400,max:800, art:"Display", ersatz:"Arial, sans-serif", text:"Wird mit der Stärke immer breiter. In 800 ein Hingucker, klein ungeeignet.", gut:"Kunst, Musik, Kultur", paar:"hanken"},
  {id:"unbounded",   name:"Unbounded",        datei:"unbounded",        min:200,max:900, art:"Display", ersatz:"Arial Black, sans-serif", text:"Sehr breit und rund. Braucht kurze Wörter und viel Platz.", gut:"Mode, Spiele, junge Marken", paar:"manrope"},
  {id:"bigshoulders",name:"Big Shoulders",    datei:"big-shoulders",    min:100,max:900, art:"Display", ersatz:"Impact, sans-serif", text:"Schmal und hoch. Bringt lange Überschriften in wenige Zeilen.", gut:"Gastronomie, Film, Sport", paar:"intertight"},
  {id:"anton",       name:"Anton",            datei:"anton",            min:400,max:400, art:"Display", ersatz:"Impact, sans-serif", text:"Nur eine Stärke, und die ist laut. Klassische Plakatschrift.", gut:"Kampagnen, Aktionen, Konzerte", paar:"newsreader"},
  {id:"fraunces",    name:"Fraunces",         datei:"fraunces",         min:100,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true, text:"Weiche Serifen mit altmodischem Charme. Warm und eigenständig.", gut:"Lebensmittel, Naturkosmetik, Hotels", paar:"hanken"},
  {id:"playfair",    name:"Playfair Display", datei:"playfair-display", min:400,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true, text:"Starker Kontrast zwischen dick und dünn. Elegant ab etwa 28 Pixel.", gut:"Magazine, Hochzeiten, Schmuck", paar:"sourceserif"},
  {id:"sourceserif", name:"Source Serif 4",   datei:"source-serif-4",   min:200,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true, text:"Sachliche Leseschrift. Hält auch sehr lange Texte angenehm.", gut:"Kanzleien, Fachartikel, Verlage", paar:"playfair"},
  {id:"newsreader",  name:"Newsreader",       datei:"newsreader",       min:200,max:800, art:"Serife",  ersatz:"Georgia, serif", kursiv:true, text:"Für Nachrichten am Bildschirm gezeichnet, kompakt und klar.", gut:"Blogs, Magazine, Vereine", paar:"anton"},
  {id:"instrument",  name:"Instrument Serif", datei:"instrument-serif", min:400,max:400, art:"Serife",  ersatz:"Georgia, serif", kursiv:true, text:"Schmale, feine Überschriftenschrift mit nur einer Stärke.", gut:"Architektur, Interieur, Fotografie", paar:"manrope"},
  {id:"jetbrains",   name:"JetBrains Mono",   datei:"jetbrains-mono",   min:100,max:800, art:"Mono",    ersatz:"Menlo, Consolas, monospace", kursiv:true, text:"Jedes Zeichen ist gleich breit. Liest sich wie Code und Protokoll.", gut:"Entwicklung, Daten, Sicherheit", paar:"spacegrotesk"},
  {id:"caveat",      name:"Caveat",           datei:"caveat",           min:400,max:700, art:"Handschrift", ersatz:"cursive", text:"Handgeschrieben. Für einzelne Notizen, nicht für ganze Absätze.", gut:"Kitas, Workshops, persönliche Notizen", paar:"hanken"}
];

/* css(z) bekommt den Zustand. Umbruchregeln stehen gesammelt in bau.js. */
const RASTER = [
  {id:"spalten", name:"Zwölf Spalten", fest:false, text:"Das klassische Swiss-Raster. Alle Elemente richten sich an zwölf gleichen Spalten aus.", gut:"Fast alles. Der sichere Ausgangspunkt.", nicht:"Seiten mit nur einem einzigen Inhalt.",
   css:z=>`.raster{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--raum)}\n.raster>*{grid-column:span ${12/z.sp}}`},
  {id:"auto", name:"Automatisch", fest:true, text:"Der Browser entscheidet, wie viele Karten nebeneinander passen. Kommt ohne Umbruchpunkte aus.", gut:"Listen, deren Länge sich ändert.", nicht:"Gestaltung mit festen Schwerpunkten.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:var(--raum)}`},
  {id:"bento", name:"Bento", fest:true, text:"Kacheln in verschiedenen Größen ergeben eine geschlossene Fläche. Die größte zieht den Blick zuerst an.", gut:"Produktmerkmale, Dashboards, Übersichten.", nicht:"Gleichwertige Inhalte, denn Größe wirkt wie Rang.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(15rem,auto);gap:var(--raum)}\n.raster>:nth-child(6n+1){grid-column:span 2;grid-row:span 2}\n.raster>:nth-child(6n+2),.raster>:nth-child(6n+5),.raster>:nth-child(6n){grid-column:span 2}\n.raster .bild{flex:1 1 7rem;aspect-ratio:auto;min-height:0}`},
  {id:"magazin", name:"Magazin", fest:true, text:"Ein großer Aufmacher, daneben und darunter kleinere Beiträge, wie auf einer Zeitungsseite.", gut:"Blogs, News, Fallstudien.", nicht:"Shops, in denen alle Produkte gleich wichtig sind.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:first-child{grid-column:span 2;grid-row:span 2}\n.raster>:first-child .bild{flex:1;aspect-ratio:auto}`},
  {id:"asym", name:"Asymmetrisch", fest:true, text:"Schmal und breit wechseln sich von Reihe zu Reihe ab. Das erzeugt Spannung ohne Unordnung.", gut:"Portfolios, Referenzen, Galerien.", nicht:"Tabellarische oder vergleichende Inhalte.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:nth-child(4n+1),.raster>:nth-child(4n){grid-column:span 2}\n.raster .bild{aspect-ratio:auto;height:15rem}`},
  {id:"split", name:"Geteilt", fest:true, text:"Zwei Hälften ohne Abstand. Text und Bild stoßen direkt aneinander.", gut:"Gegenüberstellungen, zwei Zielgruppen, Vorher und Nachher.", nicht:"Mehr als sechs Inhalte.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}\n.raster>*{border-radius:0}`},
  {id:"modul", name:"Modular", fest:false, text:"Gleich große Quadrate mit schmaler Fuge. Streng, dicht und sehr ruhig.", gut:"Teams, Logos, Bildarchive.", nicht:"Längere Texte.",
   css:z=>`.raster{display:grid;grid-template-columns:repeat(${z.sp},minmax(0,1fr));gap:3px}\n.raster>*{aspect-ratio:1;border-radius:0}\n.raster .bild{flex:1;aspect-ratio:auto;min-height:0}\n.raster p{display:none}`},
  {id:"mauer", name:"Mauerwerk", fest:false, text:"Unterschiedlich hohe Karten schließen lückenlos auf, wie Ziegel in einer Wand.", gut:"Fotos, Zitate, Moodboards.", nicht:"Inhalte mit fester Reihenfolge, gelesen wird spaltenweise.",
   css:z=>`.raster{columns:${z.sp};column-gap:var(--raum)}\n.raster>*{break-inside:avoid;margin-bottom:var(--raum);height:auto}\n.raster>:nth-child(3n+1) .bild{aspect-ratio:4/5}\n.raster>:nth-child(3n) .bild{aspect-ratio:1}`},
  {id:"versatz", name:"Versetzt", fest:true, text:"Die mittlere Spalte rutscht nach unten. Lockert drei gleiche Karten mit einer Zeile CSS auf.", gut:"Leistungen, Referenzen in Dreiergruppen.", nicht:"Eine Anzahl, die nicht durch drei teilbar ist.",
   css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum);padding-bottom:calc(var(--raum)*2.5)}\n.raster>:nth-child(3n+2){translate:0 calc(var(--raum)*2.5)}`},
  {id:"reihe", name:"Wischreihe", fest:true, text:"Eine Zeile zum seitlichen Wischen, die Karten rasten ein. Spart auf dem Handy viel Höhe.", gut:"Viele gleichartige Karten, Empfehlungen.", nicht:"Inhalte, die niemand verpassen darf.",
   css:()=>`.raster{display:flex;gap:var(--raum);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:1rem}\n.raster>*{flex:0 0 min(82%,21rem);height:auto;scroll-snap-align:start}`}
];

/* js(root, stop): root ist document (Export) oder der Shadow Root der Vorschau.
   stop ist ein AbortSignal zum Aufräumen und im Export nicht gesetzt. */
const EFFEKTE = [
  {id:"heben", name:"Karte heben", gruppe:"Hover", demo:"karte", text:"Die Karte steigt leicht an und wirft Schatten. Zeigt, dass sie anklickbar ist.", tipp:"Nur auf Elemente setzen, die wirklich ein Ziel haben.",
   css:`.karte{transition:translate .35s ease,box-shadow .35s ease}\n.karte:hover{translate:0 -8px;box-shadow:0 22px 40px -20px color-mix(in srgb,var(--tinte) 60%,transparent)}`},
  {id:"zoom", name:"Bild-Zoom", gruppe:"Hover", demo:"karte", text:"Das Bild wächst im festen Rahmen. Der Text daneben bleibt ruhig stehen.", tipp:"Unter 10 Prozent bleiben, sonst wirkt es hektisch.",
   css:`.karte .bild :is(svg,img){transition:scale .6s cubic-bezier(.2,.7,.2,1)}\n.karte:hover .bild :is(svg,img){scale:1.09}`},
  {id:"invert", name:"Farbumkehr", gruppe:"Hover", demo:"karte", text:"Text- und Grundfarbe tauschen die Plätze. Stark, einfach und ohne Schatten.", tipp:"Passt zu flachen Stilen. Der Kontrast bleibt dabei automatisch erhalten.",
   css:`.karte{transition:background-color .2s,color .2s}\n.karte:hover{background:var(--tinte);color:var(--papier)}\n.karte:hover p{color:inherit}`},
  {id:"kippen", name:"3D-Neigung", gruppe:"Hover", demo:"karte", text:"Die Karte neigt sich zum Mauszeiger hin. Wirkt wie ein Gegenstand in der Hand.", tipp:"Sparsam einsetzen. Auf Touchgeräten passiert nichts, das ist gewollt.",
   css:`.karte{transition:transform .25s ease-out;transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}`,
   js:function(root, stop){
     if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
     let aktiv = null;
     const ruhe = () => { if (aktiv) { aktiv.style.removeProperty("--rx"); aktiv.style.removeProperty("--ry"); aktiv = null; } };
     root.addEventListener("pointermove", e => {
       const k = e.pointerType === "mouse" && e.target.closest(".karte");
       if (k !== aktiv) ruhe();
       if (!k) return;
       const r = k.getBoundingClientRect();
       k.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 14 + "deg");
       k.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 14 + "deg");
       aktiv = k;
     }, {signal: stop});
     root.addEventListener("pointerout", e => { if (!e.relatedTarget || !e.relatedTarget.closest(".karte")) ruhe(); }, {signal: stop});
   }},
  {id:"linie", name:"Wachsende Linie", gruppe:"Hover", demo:"links", text:"Die Unterstreichung läuft von links nach rechts ein. Der Klassiker für Links.", tipp:"Links im Fließtext immer dauerhaft unterstreichen, nicht erst beim Hover.",
   css:`.kopf nav a,.verweis{background:linear-gradient(var(--akzent),var(--akzent)) 0 100%/0 2px no-repeat;transition:background-size .35s ease;text-decoration:none}\n.verweis{background-size:35% 2px}\n.kopf nav a:hover,.verweis:hover,.karte:hover .verweis{background-size:100% 2px}`},
  {id:"fluten", name:"Gefluteter Knopf", gruppe:"Hover", demo:"knopf", text:"Eine Farbfläche steigt von unten auf und füllt den Knopf.", tipp:"Eine gute Bestätigung für den wichtigsten Knopf der Seite.",
   css:`.knopf{position:relative;overflow:hidden;isolation:isolate}\n.knopf::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--tinte);translate:0 101%;transition:translate .35s ease}\n.knopf:hover{color:var(--papier)}\n.knopf:hover::before{translate:0 0}`},
  {id:"parallax", name:"Parallax-Überschrift", gruppe:"Scrollen", demo:"scroll", text:"Überschrift und Bild bewegen sich beim Scrollen verschieden schnell. Dadurch entsteht Tiefe.", tipp:"Die Strecke ist begrenzt, damit nichts überlappt.",
   css:`h1,h2,.hero .bild{translate:0 var(--weg,0)}`,
   js:function(root, stop){
     if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
     const ziele = [...root.querySelectorAll("h1, h2, .hero .bild")];
     let wartet = false;
     const setze = () => {
       wartet = false;
       for (const z of ziele) {
         const r = z.parentElement.getBoundingClientRect();
         const mitte = (r.top + r.height / 2) / innerHeight - .5;
         const lage = Math.max(-1, Math.min(1, mitte));
         z.style.setProperty("--weg", (z.matches(".bild") ? lage * -24 : (-lage - 1) * 22) + "px");
       }
     };
     addEventListener("scroll", () => { if (!wartet) { wartet = true; requestAnimationFrame(setze); } }, {capture: true, passive: true, signal: stop});
     setze();
   }},
  {id:"einblenden", name:"Einblenden", gruppe:"Scrollen", demo:"scroll", text:"Karten steigen beim ersten Erscheinen auf. Ohne JavaScript sind sie einfach sofort da.", tipp:"Nie den ersten Bildschirm einblenden, dort zählt Geschwindigkeit.",
   css:`.wartet{opacity:0}\n.kommt{animation:auf .7s cubic-bezier(.2,.7,.2,1)}\n@keyframes auf{from{opacity:0;transform:translateY(34px)}}`,
   js:function(root, stop){
     if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
     const io = new IntersectionObserver(liste => liste.forEach(e => {
       if (e.isIntersecting) { e.target.classList.replace("wartet", "kommt"); io.unobserve(e.target); }
     }), {threshold: .12});
     for (const k of root.querySelectorAll(".karte, .zitat blockquote, .galerie>*, .schritte>*")) { k.classList.add("wartet"); io.observe(k); }
     if (stop) stop.addEventListener("abort", () => io.disconnect());
   }},
  {id:"echo", name:"Kontur-Echo", gruppe:"Schrift", demo:"titel", text:"Hinter der Überschrift liegt eine versetzte Kontur in der Akzentfarbe.", tipp:"Braucht große, fette Schrift. Vorlesegeräte lesen den Text nur einmal.",
   css:`h1{position:relative;isolation:isolate}\nh1::before{content:attr(data-text);content:attr(data-text)/"";position:absolute;inset:0;z-index:-1;translate:.05em .06em;color:transparent;-webkit-text-stroke:.012em var(--akzent)}`},
  {id:"marker", name:"Textmarker", gruppe:"Schrift", demo:"titel", text:"Ein Farbstreifen liegt hinter der Überschrift, wie mit dem Marker gezogen.", tipp:"Höchstens einmal pro Abschnitt, sonst verliert er seine Wirkung.",
   css:`h1 span,h2 span{background:linear-gradient(color-mix(in srgb,var(--akzent) 45%,transparent) 0 0) 0 82%/100% .32em no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone}`},
  {id:"korn", name:"Papierkorn", gruppe:"Fläche", demo:"flaeche", text:"Feines Rauschen über der ganzen Seite. Nimmt digitalen Flächen die Glätte.", tipp:"Die Textur steckt als winziges SVG im CSS und braucht keine Bilddatei.",
   css:`.seite::after{content:"";position:absolute;inset:0;z-index:9;pointer-events:none;opacity:.17;mix-blend-mode:hard-light;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}`},
  {id:"licht", name:"Lichtkegel", gruppe:"Fläche", demo:"flaeche", text:"Ein weicher Schein folgt dem Mauszeiger im Kopfbereich.", tipp:"Wirkt am stärksten auf dunklem Grund.",
   css:`.hero{position:relative;isolation:isolate}\n.hero::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(26rem circle at var(--mx,72%) var(--my,30%),color-mix(in srgb,var(--akzent) 42%,transparent),transparent 72%)}`,
   js:function(root, stop){
     root.addEventListener("pointermove", e => {
       const h = e.target.closest(".hero");
       if (!h) return;
       const r = h.getBoundingClientRect();
       h.style.setProperty("--mx", (e.clientX - r.left) / r.width * 100 + "%");
       h.style.setProperty("--my", (e.clientY - r.top) / r.height * 100 + "%");
     }, {signal: stop});
   }},
  {id:"glas", name:"Milchglas", gruppe:"Fläche", demo:"karte", text:"Halbtransparente Karten über einem Farbverlauf, der weich durchscheint.", tipp:"Kontrast über der hellsten und der dunkelsten Stelle prüfen.",
   css:`.seite{background:radial-gradient(38rem at 12% 8%,color-mix(in srgb,var(--akzent) 55%,transparent),transparent 70%),radial-gradient(44rem at 95% 42%,color-mix(in srgb,var(--akzent) 38%,var(--flaeche)),transparent 70%),radial-gradient(40rem at 20% 92%,color-mix(in srgb,var(--akzent) 45%,transparent),transparent 70%),var(--papier)}\n.karte,.kopf{background:color-mix(in srgb,var(--flaeche) 68%,transparent);-webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5);border:1px solid color-mix(in srgb,var(--flaeche) 75%,transparent)}`},
  {id:"laufband", name:"Laufband", gruppe:"Fläche", demo:"band", text:"Eine endlose Textzeile zieht vorbei. Hält an, sobald die Maus darüber liegt.", tipp:"Nur für Schmuck, nie für wichtige Informationen.",
   css:`.band{overflow:hidden;background:var(--akzent);color:var(--auf-akzent);font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);padding:.7em 0;white-space:nowrap}\n.band div{display:inline-block;animation:zug 26s linear infinite}\n.band:hover div{animation-play-state:paused}\n.band span{padding-inline:.9em}\n@keyframes zug{to{transform:translateX(-50%)}}`}
];

/* z = kompletter Zustand des Studios. Bedeutung der Felder steht in bau.js (FELDER). */
const STILE = [
  {id:"swiss", name:"Swiss", text:"Strenges Raster, eine Schrift, eine Signalfarbe. Ordnung ist hier die Gestaltung.", gut:"Agentur, Architektur, Behörde", nicht:"Verspielte Marken",
   z:{hf:"intertight",tf:"intertight",gr:"spalten",he:"geteilt",fx:["linie","parallax"],p:"ffffff",i:"111114",a:"e2001a",f:"f0f0ed",r:0,d:24,b:17,q:1.4,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"sw"}},
  {id:"editorial", name:"Editorial", text:"Lebt von Typografie und Weißraum, wie ein gutes Magazin. Texte stehen im Mittelpunkt.", gut:"Blog, Verlag, Kanzlei", nicht:"Shops mit vielen Produkten",
   z:{hf:"playfair",tf:"sourceserif",gr:"magazin",he:"zentriert",fx:["zoom","linie"],p:"ffffff",i:"1b1b1d",a:"1f3d8a",f:"eceff6",r:0,d:28,b:18,q:1.38,w:500,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
  {id:"brutal", name:"Brutalismus", text:"Dicke Rahmen, harte Schatten, rohe Farben. Will auffallen und nicht gefallen.", gut:"Kunst, Festival, Portfolio", nicht:"Praxis, Bank, Versicherung",
   z:{hf:"spacegrotesk",tf:"jetbrains",gr:"versatz",he:"plakat",fx:["invert","laufband"],p:"ffe500",i:"000000",a:"1a3cff",f:"ffffff",r:0,d:24,b:15,q:1.42,w:700,up:1,bw:3,sh:"hart",sp:3,fo:"duo"}},
  {id:"bento", name:"Bento", text:"Runde Kacheln in verschiedenen Größen auf hellgrauem Grund. Übersichtlich und produktnah.", gut:"Software, App, Produktseite", nicht:"Lange Lesetexte",
   z:{hf:"manrope",tf:"manrope",gr:"bento",he:"zentriert",fx:["zoom","heben"],p:"eeeef1",i:"17171a",a:"0a5cff",f:"ffffff",r:28,d:18,b:16,q:1.34,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
  {id:"glas", name:"Glas", text:"Durchscheinende Ebenen über weichen Farbverläufen. Leicht, technisch, freundlich.", gut:"Start-up, Finanz-App, Wellness", nicht:"Textlastige Seiten",
   z:{hf:"hanken",tf:"hanken",gr:"auto",he:"geteilt",fx:["glas","heben"],p:"e6ecff",i:"101a3a",a:"3d5bff",f:"ffffff",r:22,d:24,b:17,q:1.36,w:600,up:0,bw:0,sh:"weich",sp:3,fo:"natur"}},
  {id:"terminal", name:"Terminal", text:"Dunkler Grund, Mono-Schrift, eine Leuchtfarbe. Spricht die Sprache von Entwicklern.", gut:"IT, Sicherheit, Open Source", nicht:"Zielgruppen ohne Technikbezug",
   z:{hf:"jetbrains",tf:"jetbrains",gr:"modul",he:"geteilt",fx:["licht","linie"],p:"0a0f0c",i:"d3f5dc",a:"4dff7c",f:"121b15",r:0,d:20,b:15,q:1.28,w:600,up:0,bw:1,sh:"keine",sp:3,fo:"duo"}},
  {id:"kino", name:"Kino", text:"Fast schwarz, große schmale Lettern, warmes Licht. Bilder bekommen die Bühne.", gut:"Film, Gastronomie, Event", nicht:"Formulare und Datenseiten",
   z:{hf:"bigshoulders",tf:"intertight",gr:"reihe",he:"voll",fx:["korn","parallax","zoom"],p:"100e0e",i:"f6efe8",a:"ff6a2b",f:"1e1a19",r:4,d:26,b:17,q:1.48,w:800,up:1,bw:0,sh:"keine",sp:3,fo:"natur"}},
  {id:"organisch", name:"Organisch", text:"Große Rundungen, Naturtöne, weiche Serifen. Wirkt nahbar und ruhig.", gut:"Bio, Praxis, Yoga, Hofladen", nicht:"Technik mit Präzisionsanspruch",
   z:{hf:"fraunces",tf:"hanken",gr:"mauer",he:"geteilt",fx:["einblenden","heben"],p:"f2f5ea",i:"22301d",a:"3f7030",f:"dde8ca",r:36,d:24,b:17,q:1.36,w:400,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
  {id:"pop", name:"Pop", text:"Knallige Flächen, breite Schrift, Comic-Schatten. Laut, jung und gut gelaunt.", gut:"Spiele, Kinder, Mode, Food", nicht:"Seriöse Beratung",
   z:{hf:"unbounded",tf:"manrope",gr:"asym",he:"geteilt",fx:["kippen","laufband"],p:"ffd1e8",i:"1b1038",a:"d4124a",f:"fff27a",r:20,d:24,b:16,q:1.32,w:800,up:0,bw:3,sh:"hart",sp:3,fo:"natur"}},
  {id:"plakat", name:"Plakat", text:"Eine Farbe füllt den ganzen Schirm, darauf eine riesige Schrift. Eine Aussage, sonst nichts.", gut:"Kampagne, Aktion, Konzert", nicht:"Umfangreiche Inhalte",
   z:{hf:"anton",tf:"newsreader",gr:"split",he:"plakat",fx:["echo","fluten"],p:"ff4b33",i:"1a0705",a:"ffffff",f:"ffd9d2",r:0,d:26,b:18,q:1.5,w:400,up:1,bw:0,sh:"keine",sp:2,fo:"duo"}}
];

/* Welche Funktion zieht welche Fehlerklassen aus dem Sicherheitsteil nach sich? */
const FUNKTIONEN = [
  {id:"kontakt", name:"Kontaktformular",   f:["f-06","f-14","f-18"]},
  {id:"login",   name:"Login für Kunden",  f:["f-05","f-07","f-08","f-14","f-18"]},
  {id:"shop",    name:"Shop oder Zahlung", f:["f-01","f-05","f-06","f-18"]},
  {id:"buchung", name:"Terminbuchung",     f:["f-02","f-05","f-06","f-14"]},
  {id:"suche",   name:"Suche und Filter",  f:["f-03","f-04"]},
  {id:"upload",  name:"Datei-Upload",      f:["f-17","f-05"]},
  {id:"ki",      name:"KI-Chat",           f:["f-01","f-14","f-15","f-03"]},
  {id:"import",  name:"Inhalte per Link laden", f:["f-16","f-03"]},
  {id:"kommentar", name:"Kommentare",      f:["f-03","f-04","f-14"]}
];
const IMMER = ["f-10","f-11","f-12","f-13"]; /* gilt für jede Seite */

/* ---------- Schnellstart ----------
   stile: passende Stile, der beste zuerst. seiten: [Name im Menü, Vorlage]. start: Abschnitte der Startseite.
   Die Beispieltexte ersetzen Lorem ipsum nur in Titeln, Menüs und Knöpfen. */
const BRANCHEN = [
  {id:"gastro",   name:"Gastronomie",        stile:["kino","organisch","plakat","editorial"], slogan:"Gutes Essen, guter Abend", knopf:["Tisch reservieren","Speisekarte"], h2:"Aus unserer Küche", karten:["Mittagstisch","Abendkarte","Getränke","Feiern","Team","Gutscheine"],
   seiten:[["Speisekarte","Preise"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","preise","galerie","zeiten"], ueber:"An unserem Tisch", ruf:"Heute Abend schon etwas vor?"},
  {id:"handwerk", name:"Handwerk",           stile:["swiss","plakat","brutal","bento"], slogan:"Saubere Arbeit, fester Termin", knopf:["Termin anfragen","Leistungen"], h2:"Das machen wir", karten:["Neubau","Sanierung","Reparatur","Beratung","Notdienst","Ausbildung"],
   seiten:[["Leistungen","Leistungen"],["Projekte","Referenzen"],["Kontakt","Kontakt"]], start:["kopfbild","karten","ablauf","galerie","aufruf"], ueber:"Vom ersten Maß bis zur Übergabe", ruf:"Was steht bei Ihnen an?"},
  {id:"praxis",   name:"Praxis, Gesundheit", stile:["organisch","glas","swiss","bento"], slogan:"Zeit für Ihre Gesundheit", knopf:["Termin buchen","Behandlungen"], h2:"Behandlungen", karten:["Erstgespräch","Vorsorge","Therapie","Kurse","Team","Anfahrt"],
   seiten:[["Behandlungen","Leistungen"],["Team","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","zeiten","fragen"], ueber:"In Ruhe ankommen", ruf:"Wir nehmen uns Zeit"},
  {id:"laden",    name:"Laden, Handel",      stile:["pop","bento","organisch","editorial"], slogan:"Dinge, die lange bleiben", knopf:["Zum Sortiment","Öffnungszeiten"], h2:"Neu im Laden", karten:["Neuheiten","Klassiker","Geschenke","Werkstatt","Marken","Angebote"],
   seiten:[["Sortiment","Sortiment"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","produkte","textbild","zeiten"], ueber:"Ein Laden zum Stöbern", ruf:"Schauen Sie vorbei"},
  {id:"beratung", name:"Beratung, Kanzlei",  stile:["editorial","swiss","glas","bento"], slogan:"Klare Antworten auf schwierige Fragen", knopf:["Gespräch vereinbaren","Themen"], h2:"Womit wir helfen", karten:["Gründung","Verträge","Steuern","Nachfolge","Streitfall","Ablauf"],
   seiten:[["Themen","Leistungen"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","ablauf","zitat","fragen","aufruf"], ueber:"Verständlich statt kompliziert", ruf:"Sprechen Sie mit uns"},
  {id:"kreativ",  name:"Kunst, Kreatives",   stile:["brutal","editorial","kino","pop"], slogan:"Arbeiten, die man wiedererkennt", knopf:["Kontakt aufnehmen","Arbeiten ansehen"], h2:"Ausgewählte Arbeiten", karten:["Fotografie","Grafik","Raum","Film","Buch","Ausstellung"],
   seiten:[["Arbeiten","Referenzen"],["Über mich","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","galerie","zitat","aufruf"], ueber:"So arbeite ich", ruf:"Lust auf ein gemeinsames Projekt?"},
  {id:"technik",  name:"Software, Technik",  stile:["bento","terminal","glas","swiss"], slogan:"Weniger klicken, mehr schaffen", knopf:["Kostenlos testen","Funktionen"], h2:"Funktionen", karten:["Übersicht","Automatik","Berichte","Schnittstellen","Sicherheit","Hilfe"],
   seiten:[["Funktionen","Leistungen"],["Preise","Preise"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","preise","fragen","aufruf"], ueber:"Alles an einem Ort", ruf:"Einfach ausprobieren"},
  {id:"verein",   name:"Verein, Bildung",    stile:["pop","swiss","organisch","bento"], slogan:"Gemeinsam geht mehr", knopf:["Mitmachen","Programm"], h2:"Programm", karten:["Kurse","Termine","Gruppen","Räume","Spenden","Mitglied werden"],
   seiten:[["Programm","Leistungen"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","galerie","aufruf"], ueber:"Wer wir sind", ruf:"Machen Sie mit"},
  /* Private Anlässe. privat: kein Betrieb, Anschrift freiwillig. still: steht ohne eigene Entscheidung nicht in Suchmaschinen.
     fotos: feste Reihenfolge, das erste ist das Kopfbild. eigen: Beispieltexte, die zu einem Betrieb nicht passen würden. */
  {id:"feier",    name:"Hochzeit, Feier",    privat:true, still:true, beispiel:"Lorem und Ipsum", stile:["organisch","editorial","kino","pop"], slogan:"Wir feiern, und Sie sind dabei", knopf:["Zusagen","Zum Ablauf"], h2:"Gut zu wissen", karten:["Anreise","Übernachten","Essen","Kinder","Musik","Geschenke"],
   fotos:["boot","torte","gastraum","waldweg","cafe","duenen","kueste","nebel","fruehstueck"], eigen:{ablauf:["Der Tag","Ankommen","Trauung","Essen","Tanzen"], zeiten:["Wann und wo","Trauung","Empfang","Feier"], ort:["So finden Sie hin","Gutshof Lorem\nMusterstraße 1\n12345 Musterstadt"], fragen:["Was ziehe ich an?","Wo kann ich schlafen?","Sind Kinder dabei?","Was wünschen Sie sich?"], kontakt:"Sind Sie dabei?", betreff:"Zusage"},
   seiten:[["Ablauf","Ablauf"],["Anfahrt","Anfahrt"],["Zusagen","Kontakt"]], start:["kopfbild","textbild","ablauf","zeiten","galerie","aufruf"], ueber:"Wie alles anfing", ruf:"Feiern Sie mit?"},
  {id:"ich",      name:"Bewerbung, über mich", privat:true, beispiel:"Lorem Ipsum", stile:["swiss","editorial","bento","glas"], slogan:"Schön, dass Sie hier sind", knopf:["Schreiben Sie mir","Mein Weg"], h2:"Das kann ich", karten:["Beruf","Projekte","Sprachen","Werkzeuge","Ehrenamt","Freizeit"],
   fotos:["schreibtisch","laeufer","buecher","notizbuch","objektiv","wendeltreppe","schreiben"], eigen:{ablauf:["Mein Weg","Schule","Ausbildung","Erste Stelle","Heute"], fragen:["Wann könnte ich anfangen?","Wo möchte ich arbeiten?","Was ist mir wichtig?","Wie erreichen Sie mich?"], kontakt:"Schreiben Sie mir"},
   seiten:[["Mein Weg","Ablauf"],["Projekte","Referenzen"],["Kontakt","Kontakt"]], start:["kopfbild","textbild","karten","ablauf","zitat","aufruf"], ueber:"Kurz zu mir", ruf:"Lernen wir uns kennen?"}
];
/* Kostenloser Platz im Netz für Kunden ohne eigenen Anbieter. Sie legen ihre Webseite dort auf ein eigenes Konto.
   Name, Adresse zum Ablegen, Anschrift für die Datenschutzseite: nur hier ändern, danach bauen.mjs. Stand Dezember 2026. */
const PLATZ = {name:"Netlify", url:"https://app.netlify.com/drop", konto:"https://app.netlify.com/", anschrift:"Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA", regeln:"www.netlify.com/privacy"};
const WIRKUNGEN = [
  {id:"klar",      name:"Klar und sachlich",    stile:["swiss","bento","editorial"]},
  {id:"edel",      name:"Edel und ruhig",       stile:["editorial","kino","organisch"]},
  {id:"nah",       name:"Warm und nahbar",      stile:["organisch","pop","glas"]},
  {id:"mutig",     name:"Mutig und laut",       stile:["plakat","brutal","pop"]},
  {id:"modern",    name:"Modern und technisch", stile:["glas","terminal","bento"]}
];
/* raster: je Entwurf ein passendes Raster, leer heißt: das des Stils. teil: gehört auf die Startseite.
   seiten: weitere Seiten, falls die Branche sie nicht schon mitbringt. */
const ZIELE = [
  {id:"anfragen",  name:"Anfragen bekommen",  raster:[], funktionen:["kontakt"], teil:"kontakt", seiten:[]},
  {id:"termine",   name:"Termine annehmen",   raster:[], funktionen:["buchung"], teil:"ablauf", seiten:[]},
  {id:"verkaufen", name:"Online verkaufen",   raster:["auto","spalten","bento"], funktionen:["shop"], teil:"produkte", seiten:[["Sortiment","Sortiment"]]},
  {id:"zeigen",    name:"Meine Arbeit zeigen", raster:["mauer","asym","magazin"], funktionen:[], teil:"galerie", seiten:[["Referenzen","Referenzen"]]}
];

/* ---------- Seitenvorlagen: welche Abschnitte eine neue Seite mitbringt ---------- */
const VORLAGEN = {
  "Startseite": ["kopfbild","karten","textbild","galerie","zitat","aufruf"],
  "Leistungen": ["titel","karten","ablauf","aufruf"],
  "Über uns":   ["titel","textbild","team","zitat"],
  "Referenzen": ["titel","galerie","zitat","aufruf"],
  "Sortiment":  ["titel","produkte","fragen"],
  "Preise":     ["titel","preise","fragen","aufruf"],
  "Blog":       ["titel","karten","text"],
  "Karriere":   ["titel","textbild","ablauf","kontakt"],
  "Ablauf":     ["titel","ablauf","textbild"],
  "Anfahrt":    ["titel","zeiten","fragen"],
  "Kontakt":    ["titel","kontakt","zeiten"]
};

/* Platzhalterfotos, alle als CC0 gekennzeichnet. b: Branchen, in denen das Foto erscheint; das erste je Branche ist das Kopfbild. */
const FOTOS = [
  {"id": "teller-pasta", "b": ["gastro"], "d": "Koch richtet Pasta auf einem Teller an", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "gastraum", "b": ["gastro"], "d": "Leerer Gastraum mit Holztischen und warmem Licht", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "milchschaum", "b": ["gastro"], "d": "Milchschaum wird in einen Cappuccino gegossen", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "torte", "b": ["gastro"], "d": "Stück Beerentorte auf einem Teller", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "tafel", "b": ["gastro"], "d": "Gedeckter Tisch mit vielen Gerichten", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "burger", "b": ["gastro"], "d": "Burger mit Pommes auf einem Holzbrett", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "cafe", "b": ["gastro"], "d": "Helles Café mit Theke und Barhockern", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "eistee", "b": ["gastro"], "d": "Eistee mit Zitrone und Eiswürfeln", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "sushi", "b": ["gastro"], "d": "Sushi auf einer Schieferplatte", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "nudelsuppe", "b": ["gastro"], "d": "Dampfende Nudelsuppe in einer Schale", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "fruehstueck", "b": ["gastro"], "d": "Frühstück auf einem Holztablett", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "kaffee", "b": ["gastro"], "d": "Kaffeekanne und Kaffeebohnen auf Holz", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "werkzeug", "b": ["handwerk"], "d": "Altes Werkzeug auf einem Holztisch", "von": "Todd Quackenbush", "quelle": "https://commons.wikimedia.org/wiki/File:Toolkit_and_tools_%28Unsplash%29.jpg"},
  {"id": "bohlen", "b": ["handwerk"], "d": "Gestapelte Holzbohlen", "von": "Alex Jones", "quelle": "https://commons.wikimedia.org/wiki/File:Stacked_wood_planks_%28Unsplash%29.jpg"},
  {"id": "funken", "b": ["handwerk"], "d": "Funken fliegen beim Schleifen", "von": "Jakub Skafiriak", "quelle": "https://commons.wikimedia.org/wiki/File:Sparks_%28Unsplash%29.jpg"},
  {"id": "geruest", "b": ["handwerk"], "d": "Arbeiter auf einem Baugerüst", "von": "John Salvino", "quelle": "https://commons.wikimedia.org/wiki/File:Construction_Work_%28Unsplash%29.jpg"},
  {"id": "salon", "b": ["handwerk", "praxis"], "d": "Friseursalon mit Ledersesseln und Spiegeln", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "friseurwerkzeug", "b": ["handwerk", "praxis"], "d": "Schere, Kamm und Sprühflasche", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "kursraum", "b": ["praxis", "verein"], "d": "Heller Kursraum mit Yogamatten", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "pflege", "b": ["praxis", "laden"], "d": "Pflegeprodukte auf einer Steinplatte", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "bad", "b": ["praxis"], "d": "Steinwanne in einem Bad mit Fenster", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "tropfen", "b": ["praxis"], "d": "Braune Glasflasche mit Pipette", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "wasserfall", "b": ["praxis"], "d": "Wasserfall zwischen grünen Felsen", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "creme", "b": ["praxis", "laden"], "d": "Offener Cremetiegel von oben", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "kugelhantel", "b": ["praxis", "verein"], "d": "Kugelhantel und Handtuch", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "gesund", "b": ["praxis"], "d": "Gericht mit Gemüse und Reis", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "boutique", "b": ["laden"], "d": "Boutique mit Kleiderstangen und Holztisch", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "pullover", "b": ["laden"], "d": "Gestapelte Strickpullover", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "tasche", "b": ["laden"], "d": "Ledertasche auf einem Holzstuhl", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "schuhe", "b": ["laden"], "d": "Weiße Schuhe auf einer Steinstufe", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "uhr", "b": ["laden"], "d": "Armbanduhr mit Lederband", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "nagellack", "b": ["laden"], "d": "Fläschchen mit Nagellack", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "jeans", "b": ["laden"], "d": "Naht auf blauem Jeansstoff", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "hochhaus", "b": ["beratung"], "d": "Hochhaus vor klarem Himmel", "von": "jesse orrico", "quelle": "https://commons.wikimedia.org/wiki/File:Tiled_skyscraper_facade_%28Unsplash%29.jpg"},
  {"id": "schreiben", "b": ["beratung"], "d": "Hand schreibt mit einem Stift auf Papier", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "skyline", "b": ["beratung", "technik"], "d": "Skyline am Wasser in der Dämmerung", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "glasfassaden", "b": ["beratung", "technik", "handwerk"], "d": "Glasfassaden von unten gesehen", "von": "Guillaume Bolduc", "quelle": "https://commons.wikimedia.org/wiki/File:Reflective_skyscraper_facade_%28Unsplash%29.jpg"},
  {"id": "besprechungstisch", "b": ["beratung"], "d": "Langer Besprechungstisch in einem hellen Raum", "von": "Breather", "quelle": "https://commons.wikimedia.org/wiki/File:Conference_room_table_%28Unsplash%29.jpg"},
  {"id": "schreibtisch", "b": ["beratung", "technik", "alle"], "d": "Schreibtisch mit Laptop, Notizbuch und Kaffee", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "notizbuch", "b": ["beratung", "technik", "alle"], "d": "Notizbuch, Stift und Kaffee auf Holz", "von": "Freddy Castro", "quelle": "https://commons.wikimedia.org/wiki/File:Coffee%2C_notebooks_and_pen_%28Unsplash%29.jpg"},
  {"id": "wendeltreppe", "b": ["kreativ", "beratung", "alle"], "d": "Helle Wendeltreppe von oben", "von": "Ludde Lorentz", "quelle": "https://commons.wikimedia.org/wiki/File:Infinite_spiral_stairs_%28Unsplash%29.jpg"},
  {"id": "aquarell", "b": ["kreativ"], "d": "Hand malt mit Wasserfarbe", "von": "Nik MacMillan", "quelle": "https://commons.wikimedia.org/wiki/File:Artist_painting_watercolor_%28Unsplash%29.jpg"},
  {"id": "farbspuren", "b": ["kreativ", "handwerk"], "d": "Farbspritzer auf einer Holzwand", "von": "Patrick Tomasso", "quelle": "https://commons.wikimedia.org/wiki/File:Splattered_paint_on_wall_%28Unsplash%29.jpg"},
  {"id": "objektiv", "b": ["kreativ"], "d": "Objektiv vor einem Bergsee", "von": "Paul Skorupskas", "quelle": "https://commons.wikimedia.org/wiki/File:Mountain_lake_in_camera_lens_%28Unsplash%29.jpg"},
  {"id": "buntstifte", "b": ["kreativ"], "d": "Bunte Zeichnung mit Buntstiften", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "duenen", "b": ["kreativ", "alle"], "d": "Sanddünen im Abendlicht", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "pinsel", "b": ["kreativ", "praxis"], "d": "Pinsel auf hellem Stoff", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "mode", "b": ["laden"], "d": "Outfit mit Sakko und weiter Hose", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "quelltext", "b": ["technik"], "d": "Bunter Quelltext auf einem Bildschirm", "von": "Ilya Pavlov", "quelle": "https://commons.wikimedia.org/wiki/File:Colorful_lines_of_code_%28Unsplash%29.jpg"},
  {"id": "laptop", "b": ["technik"], "d": "Aufgeklappter Laptop mit Quelltext", "von": "Artem Sapegin", "quelle": "https://commons.wikimedia.org/wiki/File:Lines_of_code_%28Unsplash%29.jpg"},
  {"id": "labor", "b": ["technik"], "d": "Bechergläser mit farbigen Flüssigkeiten", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "nebel", "b": ["alle"], "d": "Nebel über bewaldeten Hügeln", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "boot", "b": ["alle", "verein"], "d": "Ruderboot auf einem stillen See", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "waldweg", "b": ["alle", "verein"], "d": "Weg durch einen herbstlichen Wald", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "kueste", "b": ["alle"], "d": "Küste mit türkisem Wasser von oben", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "laeufer", "b": ["verein", "alle"], "d": "Läufer auf einem Berggrat bei Sonnenaufgang", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "bibliothek", "b": ["verein"], "d": "Zwei Menschen in einer Bibliothek", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "klassenraum", "b": ["verein"], "d": "Heller Klassenraum", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "buecher", "b": ["verein", "alle"], "d": "Gestapelte Bücher am Fenster", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"},
  {"id": "studio", "b": ["verein"], "d": "Trainingsraum mit Gewichten", "von": "KI-erzeugt, dsh-design-photos von OrderG-X", "quelle": "https://www.npmjs.com/package/dsh-design-photos"}
];

/* ============================================================
   GENERATOR: Zustand -> CSS, HTML, JS, Prompt, Tokens, Rezept
   Vorschau und Export nutzen dieselben Funktionen. Was du siehst,
   ist deshalb genau das, was du mitnimmst.
   ============================================================ */
const finde = (liste, id) => liste.find(e => e.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));

const KOPFBEREICHE = [
  {id:"geteilt", name:"Geteilt"}, {id:"zentriert", name:"Zentriert"},
  {id:"voll", name:"Vollbild"}, {id:"plakat", name:"Plakat"}
];
const SCHATTEN = {
  keine:{name:"Ohne", css:"none"},
  weich:{name:"Weich", css:"0 24px 50px -28px color-mix(in srgb,var(--tinte) 55%,transparent)"},
  hart:{name:"Hart", css:"7px 7px 0 var(--tinte)"}
};

/* ---------- Zustand prüfen ----------
   Ein Rezept kann aus einem fremden Link stammen. Deshalb kommt hier nur
   durch, was auf einer Liste steht oder eine Zahl im erlaubten Bereich ist. */
/* Diese Werte kennen die Stile nicht. ks kursive Überschriften, tw Stärke des Textes, lw Abstand der Buchstaben. */
const VORGABE = {ks: 0, tw: 400, lw: 2};
const FELDER = [
  ["st", STILE], ["hf", SCHRIFTEN], ["tf", SCHRIFTEN], ["gr", RASTER], ["he", KOPFBEREICHE],
  ["fx", "fx"], ["p", "farbe"], ["i", "farbe"], ["a", "farbe"], ["f", "farbe"],
  ["r", [0, 48]], ["d", [8, 44]], ["b", [14, 21]], ["q", [1.15, 1.6]], ["w", [100, 900]],
  ["up", [0, 1]], ["bw", [0, 6]], ["sh", Object.keys(SCHATTEN).map(id => ({id}))], ["sp", [2, 4]], ["fo", "fo"],
  ["ks", [0, 1]], ["tw", [300, 500]], ["lw", [0, 10]]
];
function pruefe(roh) {
  const basis = finde(STILE, roh.st) || STILE[0];
  const z = {st: basis.id};
  for (const [k, regel] of FELDER.slice(1)) {
    const w = roh[k], vor = basis.z[k] ?? VORGABE[k];
    if (regel === "fx") z[k] = EFFEKTE.filter(e => (Array.isArray(w) ? w : vor).includes(e.id)).map(e => e.id);
    else if (regel === "fo") z[k] = finde(FOTOSTILE, w) ? w : vor;
    else if (regel === "farbe") z[k] = /^[0-9a-f]{6}$/i.test(w || "") ? w.toLowerCase() : vor;
    else if (typeof regel[0] === "number") z[k] = w !== "" && w != null && Number.isFinite(+w) ? Math.min(regel[1], Math.max(regel[0], +w)) : vor;
    else z[k] = finde(regel, w) ? w : vor;
  }
  for (const k of ["sp", "ks", "tw", "lw"]) z[k] = Math.round(z[k]);
  return z;
}
const ausStil = id => pruefe({st: id});

/* Rezept: kurzer Code aus Buchstaben, Ziffern und Bindestrichen, passt in jeden Link. */
const rezept = z => "rezept-" + FELDER.map(([k]) => k === "fx" ? (z.fx.join("_") || "0") : k === "q" ? Math.round(z.q * 100) : z[k]).join("-");
/* Kundenlinks tragen dasselbe Rezept in kodierter Form. Das macht es unleserlich, nicht geheim. */
const kundencode = z => "entwurf-" + btoa(rezept(z).slice(7)).replace(/\+/g, ".").replace(/\//g, "_").replace(/=+$/, "");
function ausRezept(code) {
  let roher = String(code).trim().replace(/^[^]*#/, "").split("~")[0].replace(/^rezept-/, "");
  if (roher.startsWith("entwurf-")) try { roher = atob(roher.slice(8).replace(/\./g, "+").replace(/_/g, "/")); } catch { return null; }
  const t = roher.split("-");
  /* Ältere Entwürfe kennen die Schriftschnitte noch nicht, noch ältere auch den Fotostil nicht. */
  if (![0, 3, 4].includes(FELDER.length - t.length) || !finde(STILE, t[0])) return null;
  const roh = {};
  FELDER.forEach(([k], n) => roh[k] = k === "fx" ? t[n].split("_") : k === "q" ? t[n] / 100 : t[n]);
  return pruefe(roh);
}

/* ---------- Farbe und Kontrast (WCAG 2) ---------- */
const rgb = h => [0, 2, 4].map(n => parseInt(h.slice(n, n + 2), 16));
const hell = h => rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, n) => s + v * [.2126, .7152, .0722][n], 0);
const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const mische = (a, b, t) => rgb(a).map((v, n) => Math.round(v + (rgb(b)[n] - v) * t).toString(16).padStart(2, "0")).join("");
const aufFarbe = h => kontrast(h, "ffffff") >= kontrast(h, "111111") ? "ffffff" : "111111";
/* Nebentext: so weit in Richtung Papier gemischt, wie der Kontrast auf beiden Flächen reicht. */
function nebenton(z) {
  for (let t = .38; t > 0; t -= .04) { const m = mische(z.i, z.p, t); if (Math.min(kontrast(m, z.p), kontrast(m, z.f)) >= 4.6) return m; }
  return z.i;
}
/* Farbe so lange Richtung Schwarz oder Weiß schieben, bis alle Ziele erreicht sind. */
function bisLesbar(farbe, gegen, ziel) {
  const ok = h => gegen.every(g => kontrast(h, g) >= ziel);
  for (let t = 0; t <= 1.001; t += .04) for (const pol of ["000000", "ffffff"]) { const m = mische(farbe, pol, Math.min(1, t)); if (ok(m)) return m; }
  return farbe;
}
const pruefungen = z => [
  {id:"text",   name:"Text auf Grund",    wert:kontrast(z.i, z.p), ziel:4.5},
  {id:"karte",  name:"Text auf Karte",    wert:kontrast(z.i, z.f), ziel:4.5},
  {id:"knopf",  name:"Schrift im Knopf",  wert:kontrast(z.a, aufFarbe(z.a)), ziel:4.5},
  {id:"akzent", name:"Akzent auf Grund",  wert:kontrast(z.a, z.p), ziel:3}
];
function repariere(z) {
  const i = Math.min(kontrast(z.i, z.p), kontrast(z.i, z.f)) >= 4.5 ? z.i : bisLesbar(z.i, [z.p, z.f], 4.5);
  let a = kontrast(z.a, z.p) >= 3 ? z.a : bisLesbar(z.a, [z.p], 3);
  return pruefe({...z, i, a});
}

/* ---------- CSS ---------- */
const familie = s => `"${s.name}", ${s.ersatz}`;
const benutzt = z => [...new Set([z.hf, z.tf])].map(id => finde(SCHRIFTEN, id));
const staerke = (s, w) => Math.min(s.max, Math.max(s.min, w));

/* Kursiv nur, wo es einen echten Schnitt gibt. Schräg gerechnete Buchstaben sehen schlecht aus. */
const istKursiv = z => !!(z.ks && finde(SCHRIFTEN, z.hf).kursiv);
const weiter = z => (z.lw - VORGABE.lw) * .014;
/* Schriftdateien, die ein Entwurf wirklich braucht */
const schnitte = z => benutzt(z).map(s => ({...s, kursiv: s.id === z.hf && istKursiv(z), gerade: s.id === z.tf || !istKursiv(z)}));
const schriftDateien = s => [...(s.gerade === false ? [] : [""]), ...(s.kursiv ? ["-kursiv"] : [])];
function schriftCSS(liste, pfad = "fonts/") {
  return liste.map(s => schriftDateien(s).map(k =>
`@font-face{font-family:"${s.name}";src:url("${pfad}${s.datei}${k}.woff2") format("woff2");font-weight:${s.min === s.max ? s.min : s.min + " " + s.max};font-style:${k ? "italic" : "normal"};font-display:swap}`).join("\n")).join("\n");
}

function rasterCSS(gr, z) {
  const r = finde(RASTER, gr);
  const eine = {mauer:".raster{columns:1}", reihe:""}[gr] ?? ".raster{grid-template-columns:minmax(0,1fr)}\n.raster>:nth-child(n){grid-column:auto;grid-row:auto;translate:0 0}";
  const zwei = {mauer:".raster{columns:2}", reihe:"", auto:"", split:"", modul:".raster{grid-template-columns:repeat(2,minmax(0,1fr))}"}[gr]
    ?? ".raster{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto}\n.raster>:nth-child(n){grid-column:auto;grid-row:auto;translate:0 0}\n.raster>:nth-child(n) .bild{flex:none;aspect-ratio:3/2;height:auto}";
  return r.css(z)
    + (zwei ? `\n@container (max-width:820px){\n${zwei}\n}` : "")
    + (eine && gr !== "modul" ? `\n@container (max-width:540px){\n${eine}\n}` : "");
}

const HERO = {
  geteilt:`.hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:calc(var(--raum)*2);align-items:center}
.hero .bild{aspect-ratio:4/5;border-radius:var(--radius)}
@container (max-width:820px){.hero{grid-template-columns:minmax(0,1fr)}.hero .bild{aspect-ratio:3/2}}`,
  zentriert:`.hero{text-align:center}
.hero h1,.hero .vorspann{margin-inline:auto}
.hero .knoepfe{justify-content:center}
.hero .bild{aspect-ratio:21/9;border-radius:var(--radius);margin-top:calc(var(--raum)*2)}
@container (max-width:540px){.hero .bild{aspect-ratio:3/2}}`,
  voll:`.hero{position:relative;isolation:isolate;overflow:clip;display:grid;grid-template-columns:minmax(0,1fr);align-items:end;min-height:min(44rem,78cqi);padding-top:calc(var(--raum)*6)}
.hero .bild{position:absolute;inset:-26px 0;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,var(--papier) 12%,color-mix(in srgb,var(--papier) 72%,transparent) 55%,transparent)}
@container (max-width:540px){.hero{min-height:36rem}}`,
  plakat:`.hero{padding-block:calc(var(--raum)*2.5)}
.hero h1{font-size:calc(clamp(calc(var(--h1)*.62),17.5cqi,calc(var(--h1)*2.1))*var(--mass,1)*var(--gh,1));max-width:none}
.hero-text{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--raum)}
.hero .bild{display:none}`
};

/* Fotos im Ton des Stils */
const FOTOCSS = {
  natur: "", grafik: "",
  sw: "\n.foto img{filter:grayscale(1) contrast(1.08)}",
  duo: "\n.seite .bild.foto{isolation:isolate;background:var(--akzent)}\n.foto img{filter:grayscale(1) contrast(1.15);mix-blend-mode:${hell}}"
};
/* Untergründe: jeder Abschnitt kann die Farben tauschen, der Kontrast wird dabei nachgerechnet */
function gruende(z) {
  const satz = (n, p, i, a, f) => { const x = {...z, p, i, f}; return `.g${n}{--papier:#${p};--tinte:#${i};--akzent:#${a};--auf-akzent:#${aufFarbe(a)};--flaeche:#${f};--leise:#${nebenton(x)};background:var(--papier);color:var(--tinte)}`; };
  const auf = aufFarbe(z.a), tief = mische(z.i, z.p, .12);
  return [
    satz(1, z.f, bisLesbar(z.i, [z.f, z.p], 4.5), kontrast(z.a, z.f) >= 3 ? z.a : bisLesbar(z.a, [z.f], 3), z.p),
    satz(2, z.i, bisLesbar(z.p, [z.i, tief], 4.5), kontrast(z.a, z.i) >= 3 ? z.a : bisLesbar(z.a, [z.i], 3), tief),
    satz(3, z.a, auf, auf, mische(z.a, auf === "ffffff" ? "000000" : "ffffff", .16))
  ].join("\n");
}
/* ---------- Feinschliff: eigene Maße für einzelne Abschnitte ----------
   Kurzname -> [kleinster, größter Wert]. a Ausrichtung, b Breite, o und u Abstand oben und unten, h Größe der Überschrift, s Spalten, f Form der Fotos.
   Daraus werden Klassen wie fo3. Style-Attribute gehen nicht, die verbietet der Schutz der fertigen Webseite. */
const FEIN = {a: [0, 2], b: [0, 3], o: [0, 8], u: [0, 8], h: [0, 6], s: [1, 4], f: [0, 3]};
const FEIN_NUR = {a: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "preise", "ablauf", "team", "zitat", "text", "aufruf"], s: ["karten", "galerie", "produkte", "preise", "ablauf", "team"], f: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "team", "zeiten"]};
const RANDLOS = ["galerie", "karten", "produkte"];
/* Passt diese Einstellung zu diesem Abschnitt? Ein Foto im Hintergrund hat zum Beispiel keine eigene Form. */
const feinGeht = (k, t, z) => (!FEIN_NUR[k] || FEIN_NUR[k].includes(t.t)) && !(k === "f" && (t.t === "kopfbild" ? ["voll", "plakat"].includes(z.he) : t.t === "titel" ? t.v !== 2 : t.t === "karten" ? t.v === 1 : t.t === "zeiten" && !t.v));
const feinKlassen = (t, z) => Object.keys(FEIN).filter(k => t.o?.[k] !== undefined && feinGeht(k, t, z) && !(k === "b" && t.o.b === 3 && !RANDLOS.includes(t.t))).map(k => ` f${k}${t.o[k]}`).join("");
const pruefeFein = o => Object.fromEntries(Object.entries(FEIN).filter(([k, [von, bis]]) => Number.isInteger(o?.[k]) && o[k] >= von && o[k] <= bis).map(([k]) => [k, o[k]]));
function feinRegel(k, n) {
  const c = `.teil.f${k}${n}`, c2 = ".teil" + c, rand = "calc(var(--raum)*2)", schmal = "max(1.1rem,calc(var(--raum)*.9))";
  if (k === "o") return `${c}{padding-top:calc(var(--raum)*${n * .75})}`;
  if (k === "u") return `${c}{padding-bottom:calc(var(--raum)*${n * .75})}`;
  if (k === "h") return `${c}{--gh:${[.55, .7, .85, 1, 1.12, 1.24, 1.36][n]}}`;
  if (k === "b") return n === 3 ? `${c}{padding-inline:0}\n${c}>h2{padding-inline:${rand}}\n@container (max-width:540px){${c}>h2{padding-inline:${schmal}}}`
    : n === 2 ? `${c}{padding-inline:${rand}}\n@container (max-width:540px){${c}{padding-inline:${schmal}}}`
    : `${c}{padding-inline:max(${rand},calc(50cqi - ${[21, 33][n]}rem))}\n@container (max-width:540px){${c}{padding-inline:${schmal}}}`;
  if (k === "a") return `${c2}{text-align:${["left", "center", "right"][n]}}\n${c2} :is(h1,h2,p,blockquote,.lesen>div){margin-inline:${["0", "auto", "auto 0"][n]}}\n${c2} .knoepfe{justify-content:${["flex-start", "center", "flex-end"][n]}}\n${c2} .karte-text{justify-items:${["start", "center", "end"][n]}}`;
  if (k === "f") return `.teil${c2} .bild{aspect-ratio:${["21/9", "3/2", "1", "4/5"][n]};height:auto;min-height:0;flex:none}`;
  const alle = `${c2} :is(.raster,.galerie,.waren,.pakete,.liste,.schritte,.leute)`, sp = m => `repeat(${m},minmax(0,1fr))`;
  return `${alle}{display:grid;columns:auto;grid-template-columns:${sp(n)};grid-auto-rows:auto;overflow:visible}
${c2} .raster>:nth-child(n){grid-column:auto;grid-row:auto}\n${c2} .raster>:nth-child(n):not(:hover){translate:0 0}\n${c2} .raster .bild{flex:none;aspect-ratio:3/2;height:auto}
${c2}.v1 .galerie{display:block;columns:${n}}${n === 1 ? `\n${c2} .galerie .bild:nth-child(n){grid-column:auto;grid-row:auto}\n${c2}.v2 .galerie .bild:first-child{aspect-ratio:3/2}` : ""}${n > 2 ? `\n@container (max-width:820px){${alle}{grid-template-columns:${sp(2)}}${c2}.v1 .galerie{columns:2}}` : ""}${n > 1 ? `\n@container (max-width:540px){${c2} :is(.raster,.pakete,.liste,.schritte){grid-template-columns:${sp(1)}}}` : ""}`;
}
/* Nur die Maße, die vorkommen. Ohne Angabe alle, für die Vorschau. */
function feinCSS(z, web) {
  const da = web && new Set(web.seiten.flatMap(s => s.teile.flatMap(t => feinKlassen(t, z).trim().split(" "))));
  const l = Object.entries(FEIN).flatMap(([k, [von, bis]]) => Array.from({length: bis - von + 1}, (_, i) => [k, von + i])).filter(([k, n]) => !da || da.has(`f${k}${n}`));
  return l.length ? `\n/* Maße einzelner Abschnitte */\n${l.map(x => feinRegel(...x)).join("\n")}\n` : "";
}
/* Nur die Abschnitte, die eine Webseite wirklich nutzt. Ohne Angabe alle, für die Vorschau. */
function teileCSS(web) {
  const da = web && new Set(["titel", "text", ...web.seiten.flatMap(s => s.teile.map(t => t.t))]), schon = new Set();
  return TEILE.filter(t => t.css && (!da || da.has(t.id))).map(t => `/* Abschnitt: ${t.name} */\n${t.css.split("\n").filter(z => !schon.has(z) && schon.add(z)).join("\n")}\n`).join("");
}
function baueCSS(z, {fonts = false, web = null} = {}) {
  const hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf);
  const rem = n => +(n / 16).toFixed(3) + "rem";
  const breit = {unbounded:.62, syne:.78, jetbrains:.74, bigshoulders:1.28, anton:1.12}[hf.id] || 1;
  const h1 = z.b * z.q ** 5 * breit, schmaler = 1 / (1 + Math.max(0, weiter(z)) / .55);
  const eng = +(({unbounded:-.03, jetbrains:-.05, bigshoulders:0, anton:0, caveat:0, instrument:-.015, playfair:-.015}[hf.id] ?? -.032) + weiter(z)).toFixed(3);
  return `${fonts ? schriftCSS(schnitte(z)) + "\n\n" : ""}/* Tokens */
.seite{
  --papier:#${z.p}; --tinte:#${z.i}; --akzent:#${z.a}; --flaeche:#${z.f};
  --auf-akzent:#${aufFarbe(z.a)}; --leise:#${nebenton(z)};
  --kopf:${familie(hf)};
  --text:${familie(tf)};
  --staerke:${staerke(hf, z.w)}; --lage:${istKursiv(z) ? "italic" : "normal"};
  --basis:${rem(z.b)}; --h3:${rem(z.b * z.q)}; --h2:${rem(z.b * z.q ** 3 * breit * schmaler)}; --h1:${rem(h1)};
  --raum:${rem(z.d)}; --radius:${rem(z.r)}; --rahmen:${z.bw}px;
  --schatten:${SCHATTEN[z.sh].css};
}

/* Grundlage */
.seite,.seite *,.seite ::before{box-sizing:border-box}
.seite{position:relative;container-type:inline-size;overflow-x:clip;background:var(--papier);color:var(--tinte);font:${staerke(tf, z.tw)} var(--basis)/1.6 var(--text);overflow-wrap:break-word}
h1,h2,h3{font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);letter-spacing:${eng}em;line-height:1.04;margin:0;text-wrap:balance${z.up ? ";text-transform:uppercase" : ""}}
h1{font-size:max(calc(var(--basis)*1.5),calc(clamp(calc(var(--h1)*.42),${(h1 / 11.4).toFixed(2)}cqi,var(--h1))*var(--mass,1)*var(--gh,1)));overflow-wrap:break-word;line-height:.98;max-width:12em}
h2{font-size:calc(clamp(calc(var(--h2)*.66),${(z.b * z.q ** 3 * breit * schmaler / 10).toFixed(2)}cqi,var(--h2))*var(--gh,1))}
h3{font-size:var(--h3);line-height:1.15}
p{margin:0;text-wrap:pretty}
a{color:inherit}
:focus-visible{outline:3px solid var(--akzent);outline-offset:3px}

/* Bausteine */
.kopf{display:flex;align-items:center;gap:var(--raum);padding:calc(var(--raum)*.75) calc(var(--raum)*2)${z.bw ? ";border-bottom:var(--rahmen) solid var(--tinte)" : ""}}
.kopf .marke{font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);font-size:var(--h3);line-height:1.1;text-decoration:none;margin-right:auto;min-width:0;overflow-wrap:break-word}
.kopf nav{display:flex;flex-wrap:wrap;gap:0 var(--raum)}
.kopf{position:relative;z-index:5}
.kopf [aria-current]{color:var(--akzent)}
.mobil{display:none}
.mobil summary{padding:.6em 0;font-weight:600;cursor:pointer;list-style:none}
.mobil summary::-webkit-details-marker{display:none}
.mobil div{position:absolute;inset:100% 0 auto;display:grid;padding:.4em max(1.1rem,calc(var(--raum)*.9)) 1em;background:var(--papier);border-bottom:max(1px,var(--rahmen)) solid var(--tinte)}
.mobil div a{padding:.7em 0;font:var(--lage) var(--staerke) var(--h3)/1.2 var(--kopf);text-decoration:none}
.logo{display:block;height:calc(var(--h3)*1.8);width:auto;max-width:min(15rem,60cqi);object-fit:contain}
.logo.platte{padding:.35rem .6rem;background:#fff;border-radius:min(var(--radius),.5rem)}
.logo.platte.dunkel{background:#111}
.kopf nav a{text-decoration:none;padding:.3em 0}
.knopf{display:inline-block;padding:.8em 1.4em;background:var(--akzent);color:var(--auf-akzent);font-weight:600;text-decoration:none;border:max(var(--rahmen),1px) solid ${z.bw ? "var(--tinte)" : "var(--akzent)"};border-radius:min(var(--radius),2em)}
.knopf.still{background:transparent;color:inherit;border-color:currentColor}
.teil{position:relative;padding:calc(var(--raum)*3) calc(var(--raum)*2)}
${gruende(z)}
.vorspann{font-size:calc(var(--basis)*1.18);max-width:34em;color:var(--leise);margin-top:var(--raum)}
.knoepfe{display:flex;flex-wrap:wrap;gap:calc(var(--raum)*.6);margin-top:calc(var(--raum)*1.2)}
.bild{overflow:hidden;background:var(--flaeche)}
.bild :is(svg,img){display:block;width:100%;height:100%;object-fit:cover}${FOTOCSS[z.fo].replace("${hell}", hell(z.p) > .3 ? "multiply" : "luminosity")}
.inhalt h2,.paar h2,.ort h2,.kontakt h2{margin-bottom:var(--raum)}
.inhalt h2{margin-bottom:calc(var(--raum)*1.5)}
h2,h3{hyphens:auto;hyphenate-limit-chars:14 5 5}
${[3, 4, 5, 6, 7, 8, 9].map(n => `.m${n}{--mass:.${n}}`).join("")}
.karte{display:flex;flex-direction:column;overflow:hidden;background:var(--flaeche);border-radius:var(--radius);border:var(--rahmen) solid var(--tinte);box-shadow:var(--schatten)}
.karte .bild{aspect-ratio:3/2;background:color-mix(in srgb,var(--akzent) 14%,var(--flaeche))}
.karte-text{display:grid;grid-template-columns:minmax(0,1fr);gap:.6em;justify-items:start;padding:var(--raum)}
.karte-text>*{max-width:100%}
.karte p{color:var(--leise)}
.verweis{font-weight:600}
.fuss{display:flex;flex-wrap:wrap;gap:var(--raum);justify-content:space-between;padding:calc(var(--raum)*2);background:var(--tinte);color:var(--papier)}
.fuss a{margin-left:var(--raum)}
@container (max-width:540px){
.kopf,.teil,.fuss{padding-inline:max(1.1rem,calc(var(--raum)*.9))}
}
@container (max-width:760px){.kopf nav{display:none}.mobil{display:block}}

/* Kopfbereich: ${finde(KOPFBEREICHE, z.he).name} */
${HERO[z.he]}

.amtlich .lesen{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:.5em calc(var(--raum)*2);padding-block:calc(var(--raum)*1.1)}
.amtlich .lesen h2{font-size:var(--h3);line-height:1.25;margin:0}.amtlich{min-height:60vh}.amtlich .lesen p:first-of-type{margin-top:0}.amtlich .lesen:last-child{padding-bottom:calc(var(--raum)*4)}
@container (max-width:700px){.amtlich .lesen{grid-template-columns:minmax(0,1fr)}}
${teileCSS(web)}
/* Raster: ${finde(RASTER, z.gr).name} */
${rasterCSS(z.gr, z)}
${feinCSS(z, web)}${z.fx.map(id => { const e = finde(EFFEKTE, id); return `\n/* Effekt: ${e.name} */\n${e.css}\n`; }).join("")}${["heben", "invert", "kippen"].filter(id => z.fx.includes(id)).length > 1 ? "\n/* Mehrere Karteneffekte zusammen */\n.karte{transition:translate .35s ease,box-shadow .35s ease,background-color .2s,color .2s,transform .25s ease-out}\n" : ""}
@media (prefers-reduced-motion:reduce){.seite *,.seite ::before{animation:none!important;transition:none!important}}
`;
}

/* ---------- Bilder: sechs geometrische Platzhalter in den Farben des Stils ---------- */
const A = "var(--akzent)", T = "var(--tinte)", P = "var(--papier)";
const MOTIVE = [
  `<circle cx="262" cy="138" r="104" fill="${A}"/><path d="M0 232h286v18H0zM0 262h180v18H0z" fill="${T}"/><circle cx="104" cy="112" r="58" fill="none" stroke="${T}" stroke-width="18"/>`,
  `<path d="M0 0h200v150A150 150 0 0 1 0 150z" fill="${T}"/><path d="M200 300V150a150 150 0 0 1 200 0v150z" fill="${A}"/><circle cx="300" cy="66" r="40" fill="${T}"/>`,
  `<path d="M0 300 300 0h60L60 300zM100 300 400 0v60L160 300zM200 300l200-200v60L260 300z" fill="${A}"/><circle cx="112" cy="102" r="66" fill="${T}"/>`,
  `<path d="M0 300v-60h80v-60h80v-60h80V60h80V0h80v300z" fill="${T}"/><circle cx="92" cy="86" r="52" fill="${A}"/>`,
  `<g fill="none" stroke-width="22"><circle cx="200" cy="300" r="60" stroke="${A}"/><circle cx="200" cy="300" r="110" stroke="${T}"/><circle cx="200" cy="300" r="160" stroke="${A}"/><circle cx="200" cy="300" r="210" stroke="${T}"/></g>`,
  `<path d="M200 40a110 110 0 0 1 0 220z" fill="${A}"/><path d="M200 40a110 110 0 0 0 0 220z" fill="${T}"/><path d="M0 144h400v12H0z" fill="${P}"/>`
];
const bild = n => `<div class="bild"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MOTIVE[n % MOTIVE.length]}</svg></div>`;

/* ---------- HTML ---------- */
const KARTEN = [
  ["Lorem ipsum", "Dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt."],
  ["Ut labore", "At vero eos et accusam et justo duo dolores et ea rebum."],
  ["Magna aliquyam", "Stet clita kasd gubergren, no sea takimata sanctus est."],
  ["Diam voluptua", "Consetetur sadipscing elitr, sed diam nonumy eirmod."],
  ["Vero eos", "Et accusam et justo duo dolores, stet clita kasd gubergren."],
  ["Takimata", "Sanctus est lorem ipsum dolor sit amet, sed diam erat."]
];
const BAND = `<div class="band"><div>${`<span>Lorem ipsum</span><span>Dolor sit amet</span><span>Consetetur</span><span>Sadipscing elitr</span>`.repeat(6)}</div></div>`;
const risiken = funktionen => [...new Set([...funktionen.flatMap(id => finde(FUNKTIONEN, id)?.f || []), ...IMMER])].sort().map(a => HANDBUCH.find(e => e.anchor === a));

/* ============================================================
   SEITEN: Webseite aus Seiten und Abschnitten
   Eine Webseite (WEB) besteht aus Seiten, eine Seite aus Abschnitten (Teilen).
   Gespeichert wird nur, was vom Standard abweicht. Alles andere kommt aus TEILE.
   ============================================================ */
const LOREM = ["Lorem ipsum", "Ut labore", "Magna aliquyam", "Diam voluptua", "Vero eos", "Takimata", "Sanctus est", "Kasd gubergren", "Stet clita", "Dolor sit", "Nonumy eirmod", "Erat sed"];
const SATZ = ["Dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.", "At vero eos et accusam et justo duo dolores et ea rebum.", "Stet clita kasd gubergren, no sea takimata sanctus est.", "Consetetur sadipscing elitr, sed diam nonumy eirmod.", "Et accusam et justo duo dolores, stet clita kasd gubergren.", "Sanctus est lorem ipsum dolor sit amet, sed diam erat."];
const ABSATZ = "Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.";
const PERSON = `<circle cx="200" cy="118" r="58" fill="${A}"/><path d="M84 300c0-70 50-112 116-112s116 42 116 112z" fill="${T}"/>`;
const FOTOSTILE = [{id: "natur", name: "Natürlich"}, {id: "sw", name: "Schwarzweiß"}, {id: "duo", name: "In der Hauptfarbe"}, {id: "grafik", name: "Grafik statt Fotos"}];
const GRUENDE = ["Hell", "Fläche", "Dunkel", "Akzent"];

/* Eigene Inhalte: {name, slogan, branche, logo, a}. a sind die Angaben zum Betrieb, siehe ANGABEN. Alles Fehlende bleibt Lorem ipsum.
   Freie Eingaben laufen immer durch esc(). */
var INHALT = {}, WEB = null;
/* Eigene Fotos: Kennung -> {url, blob}. Fehlt eines, erscheint ein Platzhalterfoto. */
const EIGENE = new Map();
var FOTOWEG = id => EIGENE.get(id)?.url || `fotos/klein/${id}.webp`;

/* Angaben zum Betrieb mit der größten Länge. Daraus entstehen Impressum, Datenschutz, Suchtreffer und Adresse. */
const ANGABEN = {inhaber: 90, strasse: 80, ort: 80, tel: 40, mail: 120, register: 120, ustid: 40, aufsicht: 200, titel: 60, beschreibung: 160, wunsch: 40, domain: 100, suche: 3};
const pruefeAngaben = a => Object.fromEntries(Object.entries(ANGABEN).map(([k, max]) => [k, typeof a?.[k] === "string" ? [...a[k].replace(/[\p{C}\s]+/gu, " ").trim()].slice(0, max).join("") : ""]).filter(([, w]) => w));
/* Beispiele stehen dort nur, bis die echten Angaben kommen. Was dann noch fehlt, fällt weg. */
const anschrift = m => m.a?.strasse || m.a?.ort ? [m.a.strasse, m.a.ort].filter(Boolean).join("\n") : m.a?.mail ? "" : "Musterstraße 1\n12345 Musterstadt";
const telefon = m => m.a?.tel ? "Telefon " + m.a.tel : m.a?.mail ? "" : "Telefon 01234 567890";
const istPrivat = m => !!finde(BRANCHEN, m.branche)?.privat;
/* Soll die Webseite Suchmaschinen verborgen bleiben? Eine eigene Entscheidung zählt mehr als die Vorgabe des Anlasses. */
const verborgen = m => m.a?.suche ? m.a.suche === "aus" : !!finde(BRANCHEN, m.branche)?.still;
/* „einfach“ ist eine Webseite nur aus Dateien. Ein Formular braucht einen Server, dort öffnet ein Knopf das Mailprogramm. */
const mitFormular = m => m.ablage !== "einfach";

const reihe = (n, f) => Array.from({length: n}, (_, i) => f(i)).join("");

/* ---------- Abschnitte ----------
   v: Varianten, g: Untergrund (Platz in GRUENDE), n: [kleinste, übliche, größte Anzahl], bau: HTML, css: nur bei Bedarf im Export */
const TEILE = [
  {id: "kopfbild", name: "Kopfbereich", g: 0, bau: c => `<section${c.attr("hero")}>
    <div class="hero-text">
      ${c.titel(c.m.slogan || c.b?.slogan || "Lorem ipsum dolor sit", c.z.he === "plakat" ? 8 : 11)}
      ${c.el("p", "p", ABSATZ.split(". ")[0] + ".", ' class="vorspann"')}
      <p class="knoepfe">${c.knopf("k", c.b?.knopf[0] || "Lorem ipsum", "kontakt")}${c.knopf("k2", c.b?.knopf[1] || "Dolor sit", "zweite", " still")}</p>
    </div>
    ${c.foto("f")}
  </section>`},
  {id: "titel", name: "Seitentitel", g: 0, v: ["Links", "Mittig", "Mit Foto"], bau: c => `<section${c.attr("titel")}>
    <div>${c.titel(c.seite.n, 13)}
    ${c.el("p", "p", SATZ[0], ' class="vorspann"')}</div>${c.v === 2 ? "\n    " + c.foto("f") : ""}
  </section>`,
   css: `.titel h1{font-size:calc(clamp(calc(var(--h1)*.4),9cqi,calc(var(--h1)*.8))*var(--mass,1)*var(--gh,1));max-width:none}
.titel.v1{text-align:center}.titel.v1 .vorspann{margin-inline:auto}
.titel.v2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*2);align-items:center}
.titel .bild{aspect-ratio:3/2;border-radius:var(--radius)}
@container (max-width:700px){.titel.v2{grid-template-columns:minmax(0,1fr)}}`},
  {id: "karten", name: "Karten", g: 0, v: ["Mit Fotos", "Nur Text"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b?.h2 || "Sed diam nonumy")}
    <div class="raster">
${reihe(c.n, i => `      <article class="karte">
        ${c.v ? "" : c.foto("f" + i) + "\n        "}<div class="karte-text">${c.el("h3", "t" + i, c.b?.karten[i % 6] || LOREM[i])}${c.el("p", "p" + i, SATZ[i % 6])}${c.link("l" + i, "Mehr lesen")}</div>
      </article>\n`)}    </div>
  </section>`},
  {id: "textbild", name: "Text mit Foto", g: 0, v: ["Foto rechts", "Foto links", "Foto groß"], bau: c => `<section${c.attr("paar")}>
    <div>${c.h2(c.b?.ueber || "At vero eos et accusam")}
    ${c.el("p", "p", ABSATZ)}
    ${c.el("p", "p2", SATZ[2] + " " + SATZ[4])}</div>
    ${c.foto("f")}
  </section>`,
   css: `.paar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*2.5);align-items:center}
.paar p{max-width:36em}.paar p+p{margin-top:var(--raum)}
.paar .bild{aspect-ratio:5/4;border-radius:var(--radius)}
.paar.v1 .bild{order:-1}
.paar.v2{grid-template-columns:minmax(0,1fr)}.paar.v2 .bild{order:-1;aspect-ratio:21/9}
@container (max-width:700px){.paar{grid-template-columns:minmax(0,1fr)}.paar.v2 .bild{aspect-ratio:3/2}}`},
  {id: "galerie", name: "Fotogalerie", g: 0, v: ["Gleichmäßig", "Verschieden hoch", "Eines groß"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Einblicke" : "Duo dolores")}
    <div class="galerie">
${reihe(c.n, i => `      ${c.foto("f" + i)}\n`)}    </div>
  </section>`,
   css: `.galerie{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--raum)*.6)}
.galerie .bild{aspect-ratio:4/3;border-radius:calc(var(--radius)*.6)}
.v1 .galerie{display:block;columns:3;column-gap:calc(var(--raum)*.6)}
.v1 .galerie .bild{break-inside:avoid;margin-bottom:calc(var(--raum)*.6)}
.v1 .galerie .bild:nth-child(3n+1){aspect-ratio:4/5}.v1 .galerie .bild:nth-child(3n){aspect-ratio:1}
.v2 .galerie .bild:first-child{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}
@container (max-width:620px){.galerie{grid-template-columns:repeat(2,minmax(0,1fr))}.v1 .galerie{columns:2}.v2 .galerie .bild:first-child{aspect-ratio:3/2}}`},
  {id: "produkte", name: "Produkte", g: 0, n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.branche === "laden" ? c.b.h2 : c.b ? "Unser Angebot" : "Magna aliquyam")}
    <div class="waren">
${reihe(c.n, i => `      <article class="karte ware">${c.foto("f" + i)}<div class="karte-text">${c.el("h3", "t" + i, c.b ? "Produkt " + (i + 1) : LOREM[i])}${c.el("p", "p" + i, "00,00 €", ' class="preis"')}</div></article>\n`)}    </div>
  </section>`,
   css: `.waren{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:var(--raum)}
.ware .bild{aspect-ratio:1}.preis{font-weight:600}
@container (max-width:540px){.waren{grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--raum)*.6)}.ware .karte-text{padding:calc(var(--raum)*.6)}.ware h3{font-size:var(--basis)}}`},
  {id: "preise", name: "Preise", g: 1, v: ["Liste", "Pakete"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.branche === "gastro" ? "Speisekarte" : "Preise")}
    ${c.v ? `<div class="pakete">
${reihe(Math.min(c.n, c.s.n ? 12 : 3), i => `      <article class="karte paket"><div class="karte-text">${c.el("h3", "t" + i, c.b ? ["Klein", "Mittel", "Groß"][i] || "Paket " + (i + 1) : LOREM[i])}${c.el("p", "e" + i, "00 €", ' class="betrag"')}${c.el("p", "p" + i, SATZ[i % 6])}${c.knopf("k" + i, "Auswählen", "kontakt")}</div></article>\n`)}    </div>` : `<div class="liste">
${reihe(c.n, i => `      <div>${c.el("h3", "t" + i, LOREM[i])}${c.el("p", "e" + i, "00,00 €", ' class="preis"')}${c.el("p", "p" + i, SATZ[(i + 1) % 6])}</div>\n`)}    </div>`}
  </section>`,
   css: `.pakete{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:var(--raum)}
.preis{font-weight:600}.karte .betrag{overflow-wrap:anywhere;font:var(--lage) var(--staerke) var(--h2)/1 var(--kopf);color:inherit}.paket .knopf{margin-top:.6em}
.liste{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 calc(var(--raum)*2)}
.liste>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.3em var(--raum);padding:calc(var(--raum)*.7) 0;border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.liste p:last-child{grid-column:1/-1;color:var(--leise)}
@container (max-width:700px){.liste{grid-template-columns:minmax(0,1fr)}}`},
  {id: "ablauf", name: "Ablauf", g: 1, v: ["Nebeneinander", "Untereinander"], n: [2, 4, 8], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? c.b.eigen?.ablauf[0] || "So läuft es ab" : "Et justo duo")}
    <ol class="schritte">
${reihe(c.n, i => `      <li>${c.el("h3", "t" + i, c.b ? (c.b.eigen?.ablauf.slice(1) || ["Sie melden sich", "Ein kurzes Gespräch", "Es geht los", "Fertig"])[i] || "Schritt " + (i + 1) : LOREM[i])}${c.el("p", "p" + i, SATZ[i % 6])}</li>\n`)}    </ol>
  </section>`,
   css: `.schritte{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:calc(var(--raum)*1.5) var(--raum)}
.schritte li{counter-increment:s;display:grid;grid-template-columns:minmax(0,1fr);gap:.6em;align-content:start}
.schritte li::before{content:counter(s);font:var(--lage) var(--staerke) var(--h2)/1 var(--kopf);color:var(--akzent)}
.schritte p{color:var(--leise)}
.v1 .schritte{grid-template-columns:minmax(0,1fr)}.v1 .schritte li{grid-template-columns:minmax(2.4em,14%) minmax(0,1fr)}.v1 .schritte li::before{grid-row:span 2}`},
  {id: "team", name: "Team", g: 0, n: [1, 3, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Das Team" : "Sanctus est")}
    <div class="leute">
${reihe(c.n, i => `      <div>${c.foto("f" + i, "person")}${c.el("h3", "t" + i, "Lorem Ipsum")}${c.el("p", "p" + i, "Dolor sit amet")}</div>\n`)}    </div>
  </section>`,
   css: `.leute{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,13rem),1fr));gap:calc(var(--raum)*1.4) var(--raum)}
.leute .bild{aspect-ratio:1;border-radius:var(--radius);margin-bottom:.9em;background:color-mix(in srgb,var(--akzent) 14%,var(--flaeche))}
.leute>div{min-width:0}.leute p{color:var(--leise)}
@container (max-width:540px){.leute{grid-template-columns:repeat(2,minmax(0,1fr))}}`},
  {id: "zitat", name: "Zitat", g: 2, v: ["Links", "Mittig"], bau: c => `<section${c.attr("zitat")}>
    ${c.el("blockquote", "q", "At vero eos et accusam et justo duo dolores et ea rebum.")}
    ${c.el("p", "p", "Stet Clita, Kasd Gubergren")}
  </section>`,
   css: `.zitat blockquote{margin:0;max-width:22em;font:var(--lage) var(--staerke) calc(var(--h2)*var(--gh,1))/1.12 var(--kopf);letter-spacing:inherit;text-wrap:balance}
.zitat p{margin-top:var(--raum);color:var(--leise)}
.zitat.v1{text-align:center}.zitat.v1 blockquote{margin-inline:auto}`},
  {id: "zeiten", name: "Zeiten und Anfahrt", g: 1, v: ["Ohne Foto", "Mit Foto"], n: [1, 3, 7], bau: c => `<section${c.attr("ort")}>
    <div>${c.h2(c.b?.eigen?.zeiten?.[0] || "Öffnungszeiten")}
    <dl>${reihe(c.n, i => `<div>${c.el("dt", "t" + i, (c.b?.eigen?.zeiten?.slice(1) || ["Montag bis Freitag", "Samstag", "Sonntag"])[i] || "Nach Absprache")}${c.el("dd", "e" + i, (c.b?.eigen?.zeiten ? ["00 Uhr", "00 Uhr", "00 Uhr"] : ["00 bis 00 Uhr", "00 bis 00 Uhr", "geschlossen"])[i] || "00 bis 00 Uhr")}</div>`)}</dl></div>
    <div>${c.el("h3", "o", c.b?.eigen?.ort?.[0] || "So finden Sie uns")}
    ${c.el("p", "p", c.b?.eigen?.ort?.[1] || anschrift(c.m))}
    ${c.el("p", "p2", c.b?.eigen?.ort ? "" : telefon(c.m))}</div>${c.v ? "\n    " + c.foto("f") : ""}
  </section>`,
   css: `.ort{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:calc(var(--raum)*2);align-items:end}
.ort dl{margin:0}.ort dl div{display:flex;justify-content:space-between;gap:var(--raum);padding:.6em 0;border-top:1px solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.ort dt,.liste h3{overflow-wrap:anywhere}.ort dd{margin:0;font-weight:600}.ort p{margin-top:.7em}
.ort .bild{grid-column:1/-1;aspect-ratio:21/9;border-radius:var(--radius)}
@container (max-width:700px){.ort{grid-template-columns:minmax(0,1fr)}.ort .bild{aspect-ratio:3/2}}`},
  {id: "fragen", name: "Häufige Fragen", g: 0, n: [2, 4, 12], bau: c => `<section${c.attr("inhalt")}>
    ${c.h2(c.b ? "Häufige Fragen" : "Quis nostrud?")}
    <div class="fragen">
${reihe(c.n, i => `      <details${c.edit ? " open" : ""}><summary>${c.el("span", "t" + i, c.b ? (c.b.eigen?.fragen || ["Wie läuft es ab?", "Was kostet es?", "Wie schnell geht es?", "Wie erreiche ich Sie?"])[i] || "Noch eine Frage?" : LOREM[i] + " dolor sit?")}</summary>${c.el("p", "p" + i, SATZ[i % 6])}</details>\n`)}    </div>
  </section>`,
   css: `.fragen{max-width:52rem}.fragen details{border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.fragen summary{display:flex;justify-content:space-between;gap:var(--raum);padding:.9em 0;font:var(--lage) var(--staerke) var(--h3)/1.25 var(--kopf);cursor:pointer;list-style:none}
.fragen summary span{min-width:0;overflow-wrap:anywhere}
.fragen summary::-webkit-details-marker{display:none}
.fragen summary::after{content:"";flex:none;width:.8em;height:.8em;margin-top:.2em;background:linear-gradient(currentColor,currentColor) 50%/100% 2px no-repeat,linear-gradient(currentColor,currentColor) 50%/2px 100% no-repeat}
.fragen [open] summary::after{background-size:100% 2px,0 0}
.fragen p{padding-bottom:1.2em;max-width:40em;color:var(--leise)}`},
  {id: "text", name: "Text", g: 0, v: ["Eine Spalte", "Zwei Spalten"], bau: c => `<section${c.attr("inhalt lesen")}>
    ${c.h2(c.b ? "Worum es geht" : "Nonumy eirmod")}
    <div>${c.el("p", "p", ABSATZ)}
    ${c.el("p", "p2", SATZ.join(" "))}</div>
  </section>`,
   css: `.lesen p+p{margin-top:1em}.lesen div{max-width:40em}
.lesen.v1 div{max-width:none;columns:2;column-gap:calc(var(--raum)*2)}
@container (max-width:700px){.lesen.v1 div{columns:1}}`},
  {id: "kontakt", name: "Kontakt", g: 0, v: ["Mit Adresse", "Nur Formular"], bau: c => `<section${c.attr("kontakt")}>
    <div>${c.h2(c.b ? c.b.eigen?.kontakt || "Schreiben Sie uns" : "Consetetur")}
    ${c.el("p", "p", SATZ[1])}${c.v ? "" : `
    ${c.el("p", "p2", [anschrift(c.m), telefon(c.m)].filter(Boolean).join("\n"))}`}</div>
    ${mitFormular(c.m) ? "" : `<div class="direkt">${c.edit ? c.el("span", "k", "E-Mail schreiben", ' class="knopf"') : `<a class="knopf" href="mailto:${esc(encodeURI(c.m.a?.mail || ""))}?subject=${encodeURIComponent((c.b?.eigen?.betreff || "Nachricht über die Webseite") + (c.m.name ? ": " + c.m.name : ""))}">${esc(c.s.x.k || "E-Mail schreiben")}</a>`}${c.m.a?.mail ? `<p>${esc(c.m.a.mail)}</p>` : ""}</div>
  </section>`}${!mitFormular(c.m) ? "" : `<form action="${c.m.ablage === "cloudflare" ? "api/kontakt" : "kontakt.php"}" method="post">
      <label>Name<input name="name" autocomplete="name" required maxlength="80"></label>
      <label>E-Mail<input type="email" name="mail" autocomplete="email" required maxlength="120"></label>
      <label>Nachricht<textarea name="nachricht" rows="5" required maxlength="4000"></textarea></label>
      <label class="falle" aria-hidden="true">Firma 2<input name="firma2" tabindex="-1" autocomplete="off"></label>
      <p class="hinweis">Ihre Angaben nutzen wir nur für die Antwort. Mehr dazu unter <a href="datenschutz.html">Datenschutz</a>.</p>
      ${c.edit ? c.el("span", "k", "Absenden", ' class="knopf"') : `<button class="knopf">${esc(c.s.x.k || "Absenden")}</button>`}
    </form>
  </section>`}`,
   css: `.kontakt{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:calc(var(--raum)*2.5)}
.kontakt.v1{grid-template-columns:minmax(0,44rem)}
.kontakt p+p{margin-top:var(--raum)}
.kontakt form{display:grid;gap:var(--raum);justify-items:start}
.kontakt label{display:grid;gap:.35em;width:100%;font-weight:600}
.kontakt :is(input,textarea){font:400 max(1rem,var(--basis))/1.4 var(--text);width:100%;padding:.75em .9em;background:var(--flaeche);color:var(--tinte);border:max(1px,var(--rahmen)) solid var(--leise);border-radius:min(var(--radius),1em)}
.kontakt .hinweis{font-size:.88em;color:var(--leise)}
.kontakt button{font:600 var(--basis)/1.6 var(--text);cursor:pointer}
.kontakt .direkt{display:grid;gap:var(--raum);align-content:center;justify-items:start;min-width:0}.kontakt .direkt p{margin:0;overflow-wrap:anywhere;color:var(--leise)}
.falle{position:absolute!important;left:-9999px}
@container (max-width:700px){.kontakt{grid-template-columns:minmax(0,1fr)}}`},
  {id: "aufruf", name: "Aufruf mit Knopf", g: 3, v: ["Links", "Mittig", "Mit Foto"], bau: c => `<section${c.attr("aufruf")}>${c.v === 2 ? "\n    " + c.foto("f") : ""}
    ${c.h2(c.b?.ruf || "Lorem ipsum dolor?")}
    <p class="knoepfe">${c.knopf("k", c.b?.knopf[0] || "Consetetur", "kontakt")}</p>
  </section>`,
   css: `.aufruf h2{margin:0;max-width:16em}
.aufruf.v1{text-align:center}.aufruf.v1 h2{margin-inline:auto}.aufruf.v1 .knoepfe{justify-content:center}
.aufruf.v2{isolation:isolate;overflow:clip;padding-block:calc(var(--raum)*5)}
.aufruf .bild{position:absolute;inset:0;z-index:-2}
.aufruf.v2::before{content:"";position:absolute;inset:0;z-index:-1;background:color-mix(in srgb,var(--papier) 76%,transparent)}`}
];

/* ---------- Webseite anlegen und prüfen ---------- */
const HOECHSTENS = {seiten: 12, teile: 20};
const neuerTeil = (web, t) => ({t, k: web.lauf++, v: 0, g: finde(TEILE, t).g, n: 0, x: {}, b: {}, l: {}, o: {}});
function neueSeite(web, name, vorlage = name) {
  const s = {k: web.lauf++, n: name, teile: []};
  s.teile = (VORLAGEN[vorlage] || ["titel", "textbild", "text"]).map(t => neuerTeil(web, t));
  if (vorlage === "Über uns") s.teile[0].v = 2;
  if (vorlage === "Kontakt") s.teile.at(-1).v = 1;
  web.seiten.push(s); return s;
}
/* frei: false heißt, die Struktur ist noch die der Vorlage und darf mit den drei Fragen mitwandern. */
function vorlageWeb({branche, zweck} = {}) {
  const b = finde(BRANCHEN, branche), ziel = finde(ZIELE, zweck), web = {frei: false, lauf: 0, seiten: []};
  const start = [...(b?.start || VORLAGEN.Startseite)];
  if (ziel && !start.includes(ziel.teil)) start.splice(ziel.teil === "kontakt" ? start.length : 1, 0, ziel.teil);
  const erste = {k: web.lauf++, n: "Startseite", teile: []}; web.seiten.push(erste);
  erste.teile = start.map(t => neuerTeil(web, t));
  if (branche === "technik") erste.teile.find(t => t.t === "preise").v = 1;
  const liste = b?.seiten || [["Leistungen", "Leistungen"], ["Über uns", "Über uns"], ["Kontakt", "Kontakt"]];
  const mehr = (ziel?.seiten || []).filter(([, v]) => !liste.some(l => l[1] === v));
  [...liste.slice(0, -1), ...mehr, liste.at(-1)].forEach(([n, v]) => neueSeite(web, n, v));
  return web;
}
/* Webseite nur aus einer Liste von Seitennamen */
function webAusNamen(namen) {
  const web = {frei: true, lauf: 0, seiten: []};
  namen.slice(0, HOECHSTENS.seiten).forEach(n => neueSeite(web, kurztext(n, 30)));
  return web.seiten.length ? web : null;
}
const FOTOKENNUNG = /^(eigen-[a-z0-9]{8}|motiv-[0-6])$/;
const kurztext = (w, max) => typeof w === "string" ? w.replace(/[^\P{C}\n]/gu, "").slice(0, max) : "";
/* Webseiten können aus fremden Links kommen: nur Bekanntes, nur in erlaubten Grenzen. */
function pruefeWeb(roh) {
  if (!roh || !Array.isArray(roh.seiten) || !roh.seiten.length) return null;
  const web = {frei: roh.frei !== false, lauf: 0, seiten: []}, benutzt = new Set();
  const kennung = k => { k = Number.isInteger(k) && k >= 0 && k < 1e6 && !benutzt.has(k) ? k : Math.max(-1, ...benutzt) + 1; benutzt.add(k); return k; };
  const karte = (o, regel) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k]) => /^[a-z]{1,3}\d{0,2}$/.test(k)).slice(0, 60).map(([k, w]) => [k, regel(w)]).filter(([, w]) => w !== null));
  for (const s of roh.seiten.slice(0, HOECHSTENS.seiten)) {
    if (!s || !Array.isArray(s.teile)) continue;
    const seite = {k: kennung(s.k), n: kurztext(s.n, 30).replace(/\n/g, " ").trim() || "Seite", teile: []};
    for (const t of s.teile.slice(0, HOECHSTENS.teile)) {
      const art = finde(TEILE, t?.t); if (!art) continue;
      seite.teile.push({t: art.id, k: kennung(t.k), v: art.v?.[t.v] ? +t.v : 0, g: GRUENDE[t.g] ? +t.g : art.g, n: art.n && t.n >= art.n[0] && t.n <= art.n[2] ? Math.round(t.n) : 0,
        x: karte(t.x, w => typeof w === "string" ? kurztext(w, 900) : null), b: karte(t.b, w => FOTOKENNUNG.test(w) || finde(FOTOS, w) ? w : null), l: karte(t.l, w => Number.isInteger(w) ? w : null), o: pruefeFein(t.o)});
    }
    web.seiten.push(seite);
  }
  web.lauf = Math.max(-1, ...benutzt) + 1;
  return web.seiten.length ? web : null;
}

/* ---------- Kurzform für Links und Anfragen ---------- */
const packe64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const entpacke64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
function webCode(web, m) {
  const leer = o => Object.keys(o).length ? o : 0;
  return packe64(JSON.stringify([m.name || "", m.slogan || "", m.branche || "", web.frei ? 1 : 0, web.seiten.map(s => [s.k, s.n, s.teile.map(t => { const r = [t.t, t.k, t.v, t.g, t.n, leer(t.x), leer(t.b), leer(t.l), leer(t.o || {})]; while (r.length > 4 && !r.at(-1)) r.pop(); return r; })]), ...(m.a && Object.keys(m.a).length ? [m.a] : [])]));
}
/* Liefert {web, name, slogan, branche, a} oder null */
function ausWebCode(code) {
  const teil = String(code).trim().split("~")[1]; if (!teil || teil.length > 120000) return null;
  try {
    const [name, slogan, branche, frei, seiten, a] = JSON.parse(entpacke64(teil));
    const web = pruefeWeb({frei: !!frei, seiten: seiten.map(([k, n, teile]) => ({k, n, teile: teile.map(([t, k, v, g, n, x, b, l, o]) => ({t, k, v, g, n, x, b, l, o}))}))});
    return web && {web, name: kurztext(name, 80), slogan: kurztext(slogan, 60), branche: finde(BRANCHEN, branche)?.id || "", a: pruefeAngaben(a)};
  } catch { return null; }
}

/* ---------- Dateinamen ---------- */
function dateien(web) {
  const da = new Set(["impressum", "datenschutz", "danke", "404", "kontakt.php"]), aus = new Map();
  web.seiten.forEach((s, i) => {
    let n = i ? s.n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "seite" : "index";
    const stamm = n; for (let z = 2; da.has(n); z++) n = `${stamm}-${z}`;
    da.add(n); aus.set(s.k, n + ".html");
  });
  return aus;
}

/* ---------- Fotos ---------- */
/* Erst die Fotos, die vor allem zu dieser Branche gehören, dann die, die auch passen, zuletzt die allgemeinen */
const fotosFuer = branche => { const fest = finde(BRANCHEN, branche)?.fotos; if (fest) return [...fest.map(id => finde(FOTOS, id)), ...FOTOS.filter(f => f.b.includes("alle") && !fest.includes(f.id))]; const rang = f => f.b[0] === branche ? 0 : f.b.includes(branche) ? 1 : f.b.includes("alle") ? 2 : 3; return [0, 1, 2].flatMap(r => FOTOS.filter(f => rang(f) === r)); };
/* Jeder Abschnitt bekommt eigene Fotos, in der Reihenfolge, in der er entstanden ist. So wiederholt sich auf einer Seite nichts, und beim Verschieben bleibt jedes Foto bei seinem Abschnitt. */
const VIELE = ["karten", "galerie", "produkte"], EINZELN = {titel: 2, aufruf: 2, zeiten: 1};
function ersterPlatz(seite, teil) {
  const reihe = [...seite.teile].sort((a, b) => a.k - b.k), alle = [...VIELE, "textbild"];
  const liste = [...reihe.filter(t => alle.includes(t.t)), ...reihe.filter(t => t.v === EINZELN[t.t])]; let n = 0;
  let platz = 0;
  for (const t of liste) { if (t.k === teil.k) platz = n; n += VIELE.includes(t.t) ? t.n || finde(TEILE, t.t).n[1] : 1; }
  return [platz, n];
}
function fotoVon(z, m, teil, k, art, seite) {
  const eigen = teil.b[k];
  if (eigen && (!eigen.startsWith("eigen-") || EIGENE.has(eigen))) return eigen;
  if (art === "person") return "motiv-6";
  const slot = +(k.match(/\d+/)?.[0] || 0);
  if (z.fo === "grafik") return "motiv-" + (teil.k + slot) % 6;
  /* Der Kopfbereich bekommt das stärkste Foto. */
  const b = finde(BRANCHEN, m.branche), alle = fotosFuer(m.branche), eigene = alle.filter(f => f.b.includes(m.branche) || b?.fotos?.includes(f.id)), [platz, bedarf] = ersterPlatz(seite, teil);
  /* Unterseiten beginnen versetzt, solange die Fotos der Branche reichen. */
  const reicht = eigene.length > bedarf, l = reicht ? eigene : alle; return l.length ? l[teil.t === "kopfbild" || l.length < 2 ? 0 : 1 + ((reicht ? seite.k * 5 : 0) + platz + slot) % (l.length - 1)].id : "motiv-" + (teil.k + slot) % 6;
}
const motiv = n => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[...MOTIVE, PERSON][n]}</svg>`;

/* Lange Wörter und lange Sätze bekommen eine kleinere Schrift, damit nichts übersteht. */
function masse(t, z, platz) {
  const wort = Math.max(1, ...t.split(/[\s-]+/).map(w => w.length));
  const m = Math.min(1, platz * (z.up ? .9 : 1) / (1 + Math.max(0, weiter(z)) / .55) / wort) * (t.length > 44 ? .72 : t.length > 26 ? .86 : 1);
  return m < .97 ? ` class="m${Math.max(3, Math.floor(m * 10))}"` : "";
}

/* Im Laufband steht, was es gibt: die Titel vom ersten Abschnitt mit mehreren Einträgen, sonst die der Branche. */
function band(web, b) {
  const t = web.seiten[0].teile.find(t => ["karten", "produkte", "preise"].includes(t.t) && t.x.t0), n = t && (t.n || finde(TEILE, t.t).n[1]);
  const worte = (t ? Array.from({length: n}, (_, i) => t.x["t" + i]) : b?.karten || []).filter(Boolean).slice(0, 6);
  return worte.length ? `<div class="band"><div>${worte.map(w => `<span>${esc(w)}</span>`).join("").repeat(worte.length < 4 ? 12 : 6)}</div></div>` : BAND;
}

/* ---------- Eine Seite als HTML ----------
   edit: mit Anfassern für den Baukasten. kurz: nur der Anfang, für kleine Vorschauen. */
function baueSeite(z, m = INHALT, {web = WEB, nr = 0, edit = false, kurz = false} = {}) {
  web ||= vorlageWeb(m);
  const seite = web.seiten[nr] || web.seiten[0], namen = dateien(web), b = finde(BRANCHEN, m.branche);
  const adresse = k => edit || kurz ? "#" : namen.get(k), html = t => esc(t).replace(/\n/g, "<br>");
  const kontaktseite = web.seiten.find(s => s.teile.some(t => t.t === "kontakt") && s !== seite) || seite, zweite = web.seiten[1] || seite;
  const abschnitt = (s, i) => {
    const art = finde(TEILE, s.t), an = (k, w) => edit ? ` data-${w}="${k}"` : "";
    const c = {z, m, b, s, seite, edit, branche: m.branche, v: s.v, n: art.n ? s.n || art.n[1] : 0,
      attr: k => ` class="teil ${k}${s.v ? " v" + s.v : ""}${s.g ? " g" + s.g : ""}${feinKlassen(s, z)}"${edit ? ` data-teil="${i}"` : ""}`,
      /* Leere Texte verschwinden auf der fertigen Seite und bleiben im Baukasten anklickbar. */
      el: (tag, k, vor, attr = "") => (s.x[k] ?? vor) === "" && !edit ? "" : edit && /^(d[dt]|h3)$/.test(tag) ? `<${tag}${attr}><span${an(k, "t")}>${html(s.x[k] ?? vor)}</span></${tag}>` : `<${tag}${attr}${an(k, "t")}>${html(s.x[k] ?? vor)}</${tag}>`,
      h2: vor => s.x.h === "" && !edit ? "" : `<h2><span${an("h", "t")}>${html(s.x.h ?? vor)}</span></h2>`,
      titel: (vor, platz) => { const t = s.x.h ?? vor; return `<h1${masse(t, z, platz)}${edit ? ` data-platz="${platz}"` : ""} data-text="${esc(t)}"><span${an("h", "t")}>${html(t)}</span></h1>`; },
      knopf: (k, vor, ziel, cls = "") => { const auf = web.seiten.find(x => x.k === s.l[k]) || (ziel === "kontakt" ? kontaktseite : zweite); return s.x[k] === "" && !edit ? "" : `<a class="knopf${cls}" href="${adresse(auf.k)}"${an(k, "t")}>${html(s.x[k] ?? vor)}</a>`; },
      link: (k, vor) => s.x[k] === "" && !edit ? "" : `<a class="verweis" href="${adresse((web.seiten.find(x => x.k === s.l[k]) || zweite).k)}"${an(k, "t")}>${html(s.x[k] ?? vor)}</a>`,
      foto: (k, artF) => {
        const id = fotoVon(z, m, s, k, artF, seite), mo = id.match(/^motiv-(\d)$/), f = finde(FOTOS, id);
        return `<div class="bild${mo ? "" : " foto"}"${an(k, "b")}>${mo ? motiv(mo[1]) : `<img src="${FOTOWEG(id)}" alt="${esc(s.x["a" + k] ?? f?.d ?? "")}"${i || kurz ? ' loading="lazy"' : ""}>`}</div>`;
      }};
    return "  " + art.bau(c);
  };
  const matt = m.logo && kontrast(m.logo.ton, z.p) < 2.2 ? " platte" + (hell(m.logo.ton) > .4 ? " dunkel" : "") : "";
  const marke = m.logo ? `<img class="logo${matt}" src="${m.logo.url}" alt="${esc(m.name || "Logo")}">` : esc(m.name || "Lorem");
  const menue = web.seiten.slice(1).map(s => `<a href="${adresse(s.k)}"${s === seite ? ' aria-current="page"' : ""}${edit ? ` data-seite="${s.k}"` : ""}>${esc(s.n)}</a>`).join("");
  const teile = (kurz ? seite.teile.slice(0, 3) : seite.teile).map(abschnitt);
  if (z.fx.includes("laufband") && nr === 0) teile.splice(1, 0, "  " + band(web, b).replace('class="band"', 'class="band" aria-hidden="true"'));
  return `<div class="seite">
  <header class="kopf">
    <a class="marke" href="${adresse(web.seiten[0].k)}"${edit ? ` data-seite="${web.seiten[0].k}"` : ""}>${marke}</a>
    ${menue ? `<nav aria-label="Hauptmenü">${menue}</nav>
    <details class="mobil"><summary>Menü</summary><div>${menue}</div></details>` : ""}
  </header>
  <main>
${teile.join("\n")}
  </main>
  <footer class="fuss"><span>${esc(m.name || "Lorem ipsum")}</span><span><a href="${edit || kurz ? "#" : "impressum.html"}">Impressum</a> <a href="${edit || kurz ? "#" : "datenschutz.html"}">Datenschutz</a></span></footer>
</div>`;
}

/* ---------- Seiten, die jede Webseite braucht ----------
   Impressum und Datenschutz entstehen aus den Angaben. Fehlt etwas, steht dort eine eckige Klammer.
   m.wirt: wo die Webseite liegt, z. B. "Studio Muster, Musterweg 1, 12345 Musterstadt" */
const hatFormular = (web, m = {}) => mitFormular(m) && web.seiten.some(s => s.teile.some(t => t.t === "kontakt"));
function nebenseiten(web, m) {
  const a = m.a || {}, da = (k, sonst) => a[k] || `[${sonst}]`, text = (h, p, p2 = "") => ({t: "text", x: {h, p, p2}});
  const privat = istPrivat(m), wer = [da("inhaber", privat ? "Vor- und Nachname" : "Name oder Firma mit Rechtsform"), ...(privat ? [a.strasse, a.ort].filter(Boolean) : [da("strasse", "Straße und Hausnummer"), da("ort", "Postleitzahl und Ort")])].join("\n");
  const wirt = m.wirt || (m.ablage === "einfach" ? PLATZ.anschrift : ""), protokoll = m.wirt ? " Ein Protokoll der Besuche wird nicht angelegt." : wirt ? ` Dabei können Daten in die USA gelangen. Wie lange Protokolle aufbewahrt werden, steht unter ${PLATZ.regeln}.` : " Protokolle werden gelöscht nach: [Dauer bei Ihrem Anbieter]";
  const wie = [a.tel && "Telefon: " + a.tel, "E-Mail: " + da("mail", "E-Mail-Adresse")].filter(Boolean).join("\n");
  return {
    impressum: {n: "Impressum", teile: [{t: "titel", x: {h: "Impressum", p: ""}}, text(m.name && a.inhaber && m.name !== a.inhaber ? m.name : "Anbieter", wer), text("Kontakt", wie),
      ...(a.register ? [text("Register", a.register)] : []), ...(a.ustid ? [text("Umsatzsteuer", "Identifikationsnummer: " + a.ustid)] : []), ...(a.aufsicht ? [text("Aufsicht und Beruf", a.aufsicht)] : [])]},
    datenschutz: {n: "Datenschutz", teile: [{t: "titel", x: {h: "Datenschutz", p: "Diese Webseite kommt mit wenigen Daten aus. Hier steht, welche das sind."}},
      text("Verantwortlich", wer, wie),
      text("Besuch der Webseite", `Diese Webseite liegt bei ${wirt || "[Name und Anschrift Ihres Anbieters]"}. Beim Aufruf verarbeitet der Server Ihre IP-Adresse, den Zeitpunkt und die aufgerufene Seite. Das ist nötig, um die Webseite anzuzeigen und vor Angriffen zu schützen.`, "Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren Webseite, Art. 6 Abs. 1 lit. f DSGVO." + protokoll),
      ...(!mitFormular(m) ? [text("E-Mail", "Schreiben Sie uns, bekommen wir Ihre E-Mail-Adresse und alles, was in Ihrer Nachricht steht.", "Wir nutzen die Angaben nur, um Ihnen zu antworten, Art. 6 Abs. 1 lit. b und f DSGVO. Wir löschen sie, sobald alles geklärt ist und keine Aufbewahrungspflicht besteht.")] : []),
      ...(hatFormular(web, m) ? [text("Kontaktformular", "Schreiben Sie uns über das Formular, bekommen wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht als E-Mail. Auf der Webseite selbst wird davon nichts gespeichert.", "Wir nutzen die Angaben nur, um Ihnen zu antworten, Art. 6 Abs. 1 lit. b und f DSGVO. Wir löschen sie, sobald alles geklärt ist und keine Aufbewahrungspflicht besteht.")] : []),
      text("Cookies und fremde Dienste", "Diese Webseite setzt keine Cookies. Schriften und Bilder kommen von ihr selbst, andere Anbieter erfahren nichts von Ihrem Besuch."),
      text("Ihre Rechte", "Sie können Auskunft über Ihre Daten verlangen und sie berichtigen, löschen, einschränken oder sich herausgeben lassen. Der Verarbeitung aus berechtigtem Interesse können Sie widersprechen. Eine Nachricht genügt.", "Außerdem können Sie sich bei einer Datenschutzbehörde beschweren.")]},
    danke: {n: "Danke", teile: [{t: "titel", x: {h: "Danke", p: "Ihre Nachricht ist angekommen. Wir melden uns bald."}}]},
    "404": {n: "Nicht gefunden", teile: [{t: "titel", x: {h: "Hier ist nichts", p: "Diese Seite gibt es nicht oder nicht mehr. Über das Menü oben geht es weiter."}}]}
  };
}
/* Zeichnet eine dieser Seiten im Rahmen der Webseite. Im Menü steht sie nicht. */
function baueNeben(z, web, m, name) {
  const {n, teile} = nebenseiten(web, m)[name];
  const s = {k: 1e6, n, teile: teile.map((t, i) => ({v: 0, g: 0, n: 0, b: {}, l: {}, ...t, k: 1e6 + 1 + i}))}, ganz = {...web, seiten: [...web.seiten, s]};
  return baueSeite(z, m, {web: ganz, nr: web.seiten.length}).split(`<a href="${dateien(ganz).get(s.k)}" aria-current="page">${esc(n)}</a>`).join("").replace('<main>', '<main class="amtlich">');
}
/* Macht aus allem, was jemand als Adresse eintippt oder kopiert, den reinen Namen: „https://www.beispiel.de/start“ wird www.beispiel.de. Unbrauchbares wird leer. */
function alsHost(w) {
  let d = String(w || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/[/?#:].*$/, "").replace(/\.$/, "");
  if (/[^\x20-\x7e]/.test(d)) try { d = new URL("https://" + d).hostname; } catch { return ""; }
  return /^(?=.{4,100}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(d) ? d : "";
}
/* So heißt die Webseite in Suchmaschinen, im Browser und beim Teilen. Ohne eigene Worte entsteht ein Vorschlag. */
const ortsname = m => (m.a?.ort || "").replace(/^(?:[A-Z]{1,2}-)?\d{4,5}\s+/, "");
const suchtitel = m => m.a?.titel || (m.name || "Lorem ipsum") + (ortsname(m) ? " in " + ortsname(m) : "");
const suchtext = m => {
  if (m.a?.beschreibung) return m.a.beschreibung;
  const b = finde(BRANCHEN, m.branche), ort = ortsname(m), satz = t => t && t.replace(/[^.!?]$/, "$&.");
  return [satz(m.slogan || b?.slogan || "Lorem ipsum dolor sit amet"), ort && satz(`${b ? b.name : m.name || "Willkommen"} in ${ort}`), m.a?.tel && satz("Telefon " + m.a.tel)].filter(Boolean).join(" ").slice(0, 160);
};
/* Kleines Zeichen für den Reiter im Browser: der erste Buchstabe in den eigenen Farben */
const symbolSVG = (z, m) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${Math.min(32, z.r)}" fill="#${z.a}"/><text x="32" y="46" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="40" fill="#${aufFarbe(z.a)}">${esc([...(m.name || "L").trim()][0]?.toUpperCase() || "L")}</text></svg>`;
/* Aus einem Namen wird eine Adresse: „Bäckerei Übel & Söhne“ zu baeckerei-uebel-soehne */
const alsAdresse = t => String(t).toLowerCase().replace(/[äöüß]/g, b => ({ä: "ae", ö: "oe", ü: "ue", ß: "ss"})[b]).normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 40).replace(/-+$/, "");
/* Ohne diese Angaben darf eine geschäftliche Webseite nicht online gehen. */
const FEHLT = {inhaber: "Name oder Firma", strasse: "Straße", ort: "Ort", mail: "E-Mail"};
/* Bei privaten Anlässen ist die Anschrift freiwillig. */
const fehlendeAngaben = m => Object.keys(FEHLT).filter(k => !(istPrivat(m) && (k === "strasse" || k === "ort"))).filter(k => !m.a?.[k] || (k === "mail" && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(m.a.mail)));

/* Kleiner ZIP-Schreiber ohne Kompression. dateien: [{name, daten: Uint8Array}] */
const baueZip = (() => {
  const tabelle = Uint32Array.from({length: 256}, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  const crc = d => { let c = ~0; for (const b of d) c = tabelle[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
  return dateien => {
    const j = new Date(), zeit = j.getHours() << 11 | j.getMinutes() << 5 | j.getSeconds() >> 1;
    const datum = (j.getFullYear() - 1980) << 9 | (j.getMonth() + 1) << 5 | j.getDate();
    const teile = [], verzeichnis = []; let ort = 0;
    /* felder: [Bytes, Wert] in Little Endian */
    const kopf = felder => { const a = new DataView(new ArrayBuffer(felder.reduce((s, f) => s + f[0], 0))); let o = 0;
      for (const [n, w] of felder) { n === 4 ? a.setUint32(o, w, true) : a.setUint16(o, w, true); o += n; } return new Uint8Array(a.buffer); };
    for (const {name, daten} of dateien) {
      const n = new TextEncoder().encode(name), gemeinsam = [[2, 20], [2, 0x0800], [2, 0], [2, zeit], [2, datum], [4, crc(daten)], [4, daten.length], [4, daten.length], [2, n.length], [2, 0]];
      const lokal = kopf([[4, 0x04034b50], ...gemeinsam]);
      verzeichnis.push(kopf([[4, 0x02014b50], [2, 20], ...gemeinsam, [2, 0], [2, 0], [2, 0], [4, 0], [4, ort]]), n);
      teile.push(lokal, n, daten); ort += lokal.length + n.length + daten.length;
    }
    const groesse = verzeichnis.reduce((s, t) => s + t.length, 0);
    return new Blob([...teile, ...verzeichnis, kopf([[4, 0x06054b50], [2, 0], [2, 0], [2, dateien.length], [2, dateien.length], [4, groesse], [4, ort], [2, 0]])], {type: "application/zip"});
  };
})();

/* ============================================================
   EXPORT: die fertige Webseite als Dateien
   Läuft in der Werkstatt und nach bezahltem Kauf auf dem Server (kunden/server/). Die Kundenfassung enthält
   diese Datei nicht, dort kommt nur das fertige ZIP an.
   ============================================================ */
/* m.url ist die spätere Adresse. Ohne sie fehlen nur die Angaben, die eine ganze Adresse brauchen. */
const KOPFZEILEN = (z, m, titel, {text = "", pfad = "", bild = "", daten = ""} = {}) => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)}</title>${text ? `
<meta name="description" content="${esc(text)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(text)}">${m.url ? `
<meta property="og:url" content="${esc(m.url + "/" + pfad)}">${bild ? `
<meta property="og:image" content="${esc(m.url + "/" + bild)}">
<meta name="twitter:card" content="summary_large_image">` : ""}
<link rel="canonical" href="${esc(m.url + "/" + pfad)}">` : ""}` : ""}${!text || verborgen(m) ? `
<meta name="robots" content="noindex">` : ""}
<meta name="theme-color" content="#${z.p}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'">
<link rel="icon" href="symbol.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">${daten}
</head>
<body>
`;
/* Angaben für Suchmaschinen und Karten. Das ist kein Code, der Browser führt es nicht aus. */
function betriebsdaten(m) {
  const a = m.a || {}; if (istPrivat(m) || verborgen(m) || !m.name || !a.strasse || !a.ort) return "";
  const [, plz = "", ort = a.ort] = a.ort.match(/^(\d{4,5})\s+(.+)$/) || [];
  return `\n<script type="application/ld+json">${JSON.stringify({"@context": "https://schema.org", "@type": "LocalBusiness", name: m.name, ...(m.url && {url: m.url + "/"}), ...(m.slogan && {slogan: m.slogan}), ...(a.tel && {telephone: a.tel}), ...(a.mail && {email: a.mail}), address: {"@type": "PostalAddress", streetAddress: a.strasse, ...(plz && {postalCode: plz}), addressLocality: ort}}).replace(/</g, "\\u003c")}</script>`;
}
const brauchtJS = z => z.fx.some(id => finde(EFFEKTE, id).js);
const FUSS = z => (brauchtJS(z) ? '\n<script src="script.js"></script>' : "") + "\n</body>\n</html>\n";

/* Im Export heißen die Bilder anders als in der Vorschau. */
const endung = id => EIGENE.has(id) ? ".jpg" : ".webp";
function mitExportwegen(tu, m) {
  const alt = FOTOWEG; FOTOWEG = id => `bilder/${id}${endung(id)}`;
  try { return tu({...m, logo: m.logo && {...m.logo, url: "bilder/logo.png"}}); } finally { FOTOWEG = alt; }
}
const baueHTML = (z, nr = 0, web = WEB, m = INHALT) => mitExportwegen(n => {
  const s = web.seiten[nr], seite = baueSeite(z, n, {web, nr}), h1 = s.teile.find(t => t.x.p)?.x.p || "";
  return KOPFZEILEN(z, m, nr ? `${s.n}, ${m.name || "Lorem ipsum"}` : suchtitel(m), {text: nr && h1 ? h1.replace(/\s+/g, " ").slice(0, 160) : (nr ? s.n + ". " : "") + suchtext(m), pfad: nr ? dateien(web).get(s.k) : "", bild: seite.match(/src="(bilder\/(?!logo)[\w-]+\.(?:webp|jpg))"/)?.[1], daten: nr ? "" : betriebsdaten(m)}) + seite + FUSS(z);
}, m);
const nebenseite = (z, web, m, name) => mitExportwegen(n => {
  const h = KOPFZEILEN(z, m, `${nebenseiten(web, m)[name].n}, ${m.name || "Lorem ipsum"}`) + baueNeben(z, web, n, name) + FUSS(z);
  /* Die Fehlerseite erscheint auch unter falschen Unterordnern und braucht deshalb ganze Wege. */
  return name === "404" ? h.replace(/(href|src)="(?!https?:|\/|#|data:|mailto:)/g, '$1="/') : h;
}, m);
const sitemap = (web, m) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...dateien(web).values()].map((d, i) => `  <url><loc>${esc(m.url + "/" + (i ? d : ""))}</loc></url>`).join("\n")}\n</urlset>\n`;

const einruecken = t => t.replace(/\n {5}/g, "\n  ").replace(/\n {3}\}$/, "\n}");
const effektJS = e => `(${einruecken(e.js.toString())})(document);`;
const baueJS = z => z.fx.map(id => finde(EFFEKTE, id)).filter(e => e.js).map(e => `/* ${e.name} */\n${effektJS(e)}`).join("\n\n") || "/* Dieser Entwurf braucht kein JavaScript. */";
const startCSS = (z, web = WEB) => baueCSS(z, {fonts: true, web}) + "\nbody{margin:0}\n";

/* Formular: verschickt eine Mail und speichert nichts */
const KONTAKTPHP = `<?php
/* Kontaktformular. Tragen Sie hier zwei Adressen ein, dann funktioniert es. Braucht PHP 8.1 oder neuer. */
declare(strict_types=1);
const EMPFAENGER = '';   // hierhin gehen die Nachrichten
const ABSENDER   = '';   // eine Adresse Ihrer eigenen Domain, z. B. webseite@example.com

function zurueck(int $status, string $text): never {
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    exit('<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Nachricht nicht gesendet</title><p>' . $text . '</p><p><a href="javascript:history.back()">Zurück</a></p></html>');
}
function zeile(mixed $w, int $max): string {
    $w = trim(preg_replace('/[\\p{C}\\s]+/u', ' ', is_string($w) ? $w : '') ?? '');
    return preg_match('/^.{0,' . $max . '}/us', $w, $t) ? $t[0] : '';
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: index.html'); exit; }
$teile = parse_url($_SERVER['HTTP_ORIGIN'] ?? '') ?: [];
$host = ($teile['host'] ?? '') . (isset($teile['port']) ? ':' . $teile['port'] : '');
if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) zurueck(403, 'Diese Nachricht kommt nicht von dieser Webseite.');
if (($_POST['firma2'] ?? '') !== '') { header('Location: danke.html', true, 303); exit; }
$name = zeile($_POST['name'] ?? '', 80);
$mail = filter_var(zeile($_POST['mail'] ?? '', 120), FILTER_VALIDATE_EMAIL);
$text = trim(preg_replace('/[^\\P{C}\\n]+/u', '', is_string($_POST['nachricht'] ?? null) ? $_POST['nachricht'] : '') ?? '');
if ($name === '' || !$mail || $text === '' || strlen($text) > 16000) zurueck(422, 'Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.');
if (!filter_var(EMPFAENGER, FILTER_VALIDATE_EMAIL) || !filter_var(ABSENDER, FILTER_VALIDATE_EMAIL)) zurueck(503, 'Das Formular ist noch nicht eingerichtet.');
$ok = @mail(EMPFAENGER, '=?UTF-8?B?' . base64_encode("Nachricht von $name") . '?=', chunk_split(base64_encode("Name: $name\\nE-Mail: $mail\\n\\n$text\\n")), [
    'From' => ABSENDER, 'Reply-To' => $mail, 'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8', 'Content-Transfer-Encoding' => 'base64',
], '-f' . ABSENDER);
if (!$ok) zurueck(502, 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.');
header('Location: danke.html', true, 303);
`;

/* Dasselbe Formular ohne PHP, für Cloudflare Workers */
const KONTAKTWORKER = `/* Kontaktformular: schickt eine Mail und speichert nichts.
   Die Adressen EMPFAENGER und ABSENDER werden bei Cloudflare als Geheimnis hinterlegt, siehe LIESMICH.txt. */
const zeile = (w, max) => [...(typeof w === "string" ? w : "").replace(/[\\p{C}\\s]+/gu, " ").trim()].slice(0, max).join("");
const istMail = w => w.length <= 120 && /^[^\\s@<>",;:()]+@[^\\s@<>",;:()]+\\.[a-z]{2,63}$/i.test(w);
const KOPF = {"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'"};
const hinweis = (status, text) => new Response(\`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nachricht nicht gesendet</title><p>\${text}</p><p>Mit der Zurück-Taste kommen Sie wieder zum Formular.</p></html>\`, {status, headers: {...KOPF, "Content-Type": "text/html; charset=utf-8"}});
const weiter = (anfrage, ziel) => new Response(null, {status: 303, headers: {...KOPF, Location: new URL(ziel, anfrage.url).href}});

export default {
  async fetch(anfrage, umgebung) {
    try {
      const adresse = new URL(anfrage.url);
      if (adresse.pathname !== "/api/kontakt") return hinweis(404, "Diese Seite gibt es nicht.");
      if (anfrage.method !== "POST") return weiter(anfrage, "/");
      if (anfrage.headers.get("Origin") !== adresse.origin) return hinweis(403, "Diese Nachricht kommt nicht von dieser Webseite.");
      if (!(await umgebung.BREMSE.limit({key: anfrage.headers.get("CF-Connecting-IP") || ""})).success) return hinweis(429, "Das waren viele Nachrichten kurz hintereinander. Bitte warten Sie eine Minute.");
      if (!(+anfrage.headers.get("Content-Length") <= 60000)) return hinweis(413, "Die Nachricht ist zu lang.");
      const f = await anfrage.formData();
      if (f.get("firma2")) return weiter(anfrage, "/danke");
      const name = zeile(f.get("name"), 80), mail = zeile(f.get("mail"), 121);
      const text = String(f.get("nachricht") || "").replace(/\\r\\n/g, "\\n").replace(/[^\\P{C}\\n]/gu, "").trim();
      if (!name || !istMail(mail) || !text || text.length > 4000) return hinweis(422, "Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.");
      if (!umgebung.EMPFAENGER || !umgebung.ABSENDER) return hinweis(503, "Das Formular ist noch nicht eingerichtet.");
      await umgebung.MAIL.send({to: umgebung.EMPFAENGER, from: {name: "Webseite", email: umgebung.ABSENDER}, replyTo: mail, subject: \`Nachricht von \${name}\`, text: \`Name: \${name}\\nE-Mail: \${mail}\\n\\n\${text}\\n\`});
      return weiter(anfrage, "/danke");
    } catch (fehler) {
      console.error("Kontaktformular:", fehler?.name || "Fehler");
      return hinweis(502, "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal.");
    }
  }
};
`;
/* Sicherheitsangaben, die nur der Server mitschicken kann */
const SICHERKOPF = {
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()", "Cross-Origin-Opener-Policy": "same-origin", "Strict-Transport-Security": "max-age=31536000"
};
const HEADERS = `/*\n${Object.entries(SICHERKOPF).map(([k, w]) => `  ${k}: ${w}`).join("\n")}\n`;
/* Für die einfache Fassung liegt die Anleitung mit im Netz, soll dort aber niemand finden. */
const HEADERS_EINFACH = HEADERS + "/LIESMICH.txt\n  X-Robots-Tag: noindex\n";
const HTACCESS = `# Sicherheitsangaben für jede Seite. Meldet Ihr Webspace einen Fehler 500, löschen Sie diese Datei.\nErrorDocument 404 /404.html\n<IfModule mod_headers.c>\n${Object.entries(SICHERKOPF).map(([k, w]) => `  Header always set ${k} "${w}"`).join("\n")}\n</IfModule>\n`;
const wranglerDatei = (m, formular) => JSON.stringify({
  name: alsAdresse(m.a?.wunsch || m.name || "") || "meine-webseite",
  compatibility_date: "2026-12-01", preview_urls: false,
  assets: {directory: "./webseite", not_found_handling: "404-page", ...(formular && {binding: "ASSETS", run_worker_first: ["/api/*"]})},
  ...(formular && {main: "server/kontakt.js", send_email: [{name: "MAIL"}], ratelimits: [{name: "BREMSE", namespace_id: "9113", simple: {limit: 5, period: 60}}]})
}, null, 2) + "\n";

/* Welche Fotos kommen auf der Webseite vor? */
const benutzteFotos = (z, web, m) => [...new Set(web.seiten.flatMap((_, nr) => [...mitExportwegen(n => baueSeite(z, n, {web, nr}), m).matchAll(/src="bilder\/([\w-]+)\.(?:webp|jpg)"/g)].map(t => t[1])))].filter(id => id !== "logo");

function liesmich(z, web, m) {
  const formular = hatFormular(web, m);
  const wolke = m.ablage === "cloudflare", offen = fehlendeAngaben(m).length;
  if (m.ablage === "einfach") return liesmichKopf(m) + `${offen ? "Vorher: impressum.html und datenschutz.html öffnen und alles in eckigen Klammern ergänzen.\n\n" : ""}1. ${PLATZ.url} öffnen, am besten am Computer. Die Seite ist auf Englisch.
2. Die Datei webseite.zip auf das Feld ziehen. Hat Ihr Gerät sie schon entpackt, nehmen Sie den ganzen Ordner.
3. Dort gleich ein kostenloses Konto anlegen. Ohne Konto verschwindet die Webseite nach etwa einer Stunde, und bis dahin schützt sie ein Passwort.

Die Webseite liegt dann auf Ihrem eigenen Konto. Sie können sie dort jederzeit austauschen oder löschen.${m.url ? "" : "\n\nTeilen mit Bild\nDamit beim Verschicken des Links ein Foto erscheint, muss Ihre Webseite ihre Adresse kennen. Tragen Sie die Adresse im Baukasten im Schritt „Adresse“ ein und laden Sie die Webseite noch einmal."}

Eigene Adresse
Eine eigene Adresse wie www.beispiel.de verbinden Sie später im selben Konto. Sie kostet beim Domainanbieter extra.
Der kostenlose Platz hat eine Obergrenze für Besuche im Monat. Für kleine Seiten reicht er in der Regel. Die Regeln dafür legt ${PLATZ.name} fest.

Impressum und Datenschutz sind Vorlagen und keine Rechtsberatung. Lassen Sie sie prüfen.
` + liesmichFuss(m);
  return liesmichKopf(m) + `1. ${wolke ? "Im Ordner webseite " : ""}impressum.html und datenschutz.html öffnen und alles in eckigen Klammern ergänzen. Beides ist für geschäftliche Seiten Pflicht. Lassen Sie die Texte prüfen, sie sind eine Vorlage und keine Rechtsberatung.
${wolke ? `2. Node.js installieren (nodejs.org) und in diesem Ordner ein Terminal öffnen.
3. "npx wrangler@4 login" eingeben und sich bei Cloudflare anmelden.
4. "npx wrangler@4 deploy" eingeben. Danach steht die Adresse Ihrer Seite da.
5. Ihre eigene Domain verbinden Sie bei Cloudflare unter Workers, Settings, Domains.
${formular ? `6. Für das Kontaktformular bei Cloudflare unter Email Ihre Domain einrichten und Ihre Adresse bestätigen. Dann:
   "npx wrangler@4 secret put EMPFAENGER"   hierhin gehen die Nachrichten, die bestätigte Adresse
   "npx wrangler@4 secret put ABSENDER"     eine Adresse Ihrer eigenen Domain
   Danach das Formular einmal selbst ausprobieren.
` : ""}` : `2. Alles in diesem Ordner auf Ihren Webspace laden, am besten per SFTP. Dazu gehört auch die Datei .htaccess, manche Programme blenden sie aus.
3. Beim Anbieter das kostenlose SSL-Zertifikat einschalten, damit die Seite mit https:// läuft.
${formular ? "4. In kontakt.php oben zwei E-Mail-Adressen eintragen. Danach das Formular einmal selbst ausprobieren.\n" : ""}`}` + liesmichFuss(m);
}
const liesmichKopf = m => `${m.name || "Ihre Webseite"}\n\nSo geht die Seite online\n`;
/* m.aendern: {bis, danach} bei einer Bestellung im Baukasten. Der Link dorthin steht nur in der E-Mail, denn diese Datei kann mit ins Internet geraten. */
const liesmichFuss = m => `
Etwas ändern
${m.aendern ? `Bis ${m.aendern.bis} ändern Sie Texte, Fotos und Aussehen im Baukasten, so oft Sie möchten und ohne neu zu bezahlen. Den Link dazu haben Sie per E-Mail bekommen. Danach laden Sie die neue Fassung und ersetzen damit die alte.${m.aendern.danach ? ` Später geht es über denselben Link weiter, ${m.aendern.danach}.` : ""}

` : ""}Ein Foto tauschen Sie auch ohne Baukasten: Die Fotos liegen im Ordner „bilder“. Speichern Sie Ihr eigenes unter demselben Namen dort ab, dann erscheint es überall.

Wer sich mit Webseiten auskennt, kann alle Dateien frei bearbeiten. Farben, Schriften und Abstände stehen ganz oben in style.css.

Was Ihnen gehört
Die Webseite gehört Ihnen, Sie dürfen sie verändern und weitergeben. Die Schriften stehen unter der SIL Open Font License, siehe fonts/LIZENZEN.txt.
Die Beispielfotos sind frei verwendbar (CC0), siehe bilder/NACHWEIS.txt.
`;
/* Alle Dateien der Webseite. hole(pfad) liefert ein Uint8Array oder null. m.ablage: "einfach" (nur Dateien, zum Hineinziehen), "webspace" (mit PHP) oder "cloudflare" (ohne)
   EIGENE wird nur vor dem ersten Warten gelesen. Auf dem Server laufen mehrere Bestellungen zugleich. */
async function packe({z, web, m, hole}) {
  const host = alsHost(m.a?.domain); if (!m.url && host) m = {...m, url: "https://" + host};
  const enc = new TextEncoder(), aus = [], fehlt = [], namen = [...dateien(web).values()];
  const text = (name, t) => aus.push({name, daten: enc.encode(t)});
  web.seiten.forEach((_, nr) => text(namen[nr], baueHTML(z, nr, web, m)));
  for (const n of ["impressum", "datenschutz", "404", ...(hatFormular(web, m) ? ["danke"] : [])]) text(n + ".html", nebenseite(z, web, m, n));
  text("symbol.svg", symbolSVG(z, m)); text("robots.txt", "User-agent: *\nAllow: /\n" + (m.url && !verborgen(m) ? `\nSitemap: ${m.url}/sitemap.xml\n` : ""));
  if (m.url && !verborgen(m)) text("sitemap.xml", sitemap(web, m));
  text("style.css", startCSS(z, web));
  if (brauchtJS(z)) text("script.js", baueJS(z));
  const wolke = m.ablage === "cloudflare", formular = hatFormular(web, m);
  if (wolke) text("_headers", HEADERS); else if (m.ablage === "einfach") text("_headers", HEADERS_EINFACH); else text(".htaccess", HTACCESS);
  if (formular && !wolke) text("kontakt.php", KONTAKTPHP);
  text("LIESMICH.txt", liesmich(z, web, m));
  const fotos = benutzteFotos(z, web, m), nachweis = [];
  await Promise.all(fotos.map(async id => {
    const eigen = EIGENE.get(id);
    if (eigen) return aus.push({name: `bilder/${id}.jpg`, daten: new Uint8Array(await eigen.blob.arrayBuffer())});
    const d = await hole(`fotos/gross/${id}.webp`) || await hole(`fotos/klein/${id}.webp`);
    if (d) aus.push({name: `bilder/${id}.webp`, daten: d}); else fehlt.push(id);
    const f = finde(FOTOS, id); nachweis.push(`${id}.webp: ${f.d}. Herkunft: ${f.von || "unbekannt"}. ${f.quelle}`);
  }));
  if (m.logo) aus.push({name: "bilder/logo.png", daten: m.logo.daten || Uint8Array.from(atob(m.logo.url.split(",")[1]), c => c.charCodeAt(0))});
  if (nachweis.length) text("bilder/NACHWEIS.txt", "Platzhalterfotos, freigegeben mit CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/deed.de)\nEine Nennung ist nicht nötig. Manche Bilder sind mit KI erzeugt oder vergrößert. Für abgebildete Marken, Bauwerke und Personen können eigene Rechte gelten.\n\n" + nachweis.sort().join("\n") + "\n");
  const schriften = [...schnitte(z).flatMap(s => schriftDateien(s).map(k => `fonts/${s.datei}${k}.woff2`)), "fonts/LIZENZEN.txt"];
  await Promise.all(schriften.map(async p => { const d = await hole(p); d ? aus.push({name: p, daten: d}) : fehlt.push(p); }));
  if (wolke) { for (const d of aus) if (d.name !== "LIESMICH.txt") d.name = "webseite/" + d.name; text("wrangler.json", wranglerDatei(m, formular)); if (formular) text("server/kontakt.js", KONTAKTWORKER); }
  aus.sort((a, b) => a.name.includes("/") - b.name.includes("/") || a.name.localeCompare(b.name));
  return {dateien: aus, fehlt};
}
/* Für Webseiten, die auf diesem Server liegen: nur Texte. Schriften und Platzhalterfotos kommen aus dem gemeinsamen Bestand. */
function packeOnline(z, web, m) {
  const aus = {}, namen = [...dateien(web).values()];
  web.seiten.forEach((_, nr) => { aus[namen[nr]] = baueHTML(z, nr, web, m); });
  for (const n of ["impressum", "datenschutz", "404", "danke"]) aus[n + ".html"] = nebenseite(z, web, m, n);
  return {...aus, "style.css": startCSS(z, web), "script.js": baueJS(z), "symbol.svg": symbolSVG(z, m), "robots.txt": "User-agent: *\nAllow: /\n" + (verborgen(m) ? "" : `\nSitemap: ${m.url}/sitemap.xml\n`), ...(!verborgen(m) && {"sitemap.xml": sitemap(web, m)})};
}


/* Liest den Kurzcode eines Entwurfs. Übrig bleibt nur, was der Baukasten kennt. */
export function pruefeEntwurf(code) {
  const z = ausRezept(code), w = ausWebCode(code);
  return z && w ? {z, web: w.web, name: w.name, slogan: w.slogan, branche: w.branche, a: w.a} : null;
}
/* Mehrere Bestellungen können zugleich laufen. EIGENE ist deshalb nur gefüllt, solange packe() ohne Pause arbeitet. */
export async function baueWebseite({z, web, name, slogan, branche, a, ziel, logo, fotos, aendern, hole}) {
  let lauf;
  try {
    fotos.forEach((d, id) => EIGENE.set(id, {blob: new Blob([d])}));
    lauf = packe({z, web, m: {name, slogan, branche, a, ablage: ziel, aendern, logo: logo && {url: "bilder/logo.png", ton: logo.ton, daten: logo.daten}}, hole});
  } finally { EIGENE.clear(); }
  const {dateien: liste, fehlt} = await lauf;
  return {blob: baueZip(liste), fehlt, seiten: web.seiten.length};
}
/* Dieselbe Webseite für diesen Server: Dateiname → Text. fotos sind nur die Kennungen der eigenen Fotos. */
export function baueOnline({z, web, name, slogan, branche, a, logo, fotos, url, wirt}) {
  try { fotos.forEach(id => EIGENE.set(id, {})); return packeOnline(z, web, {name, slogan, branche, a, url, wirt, ablage: "cloudflare", logo: logo && {url: "bilder/logo.png", ton: logo.ton}}); }
  finally { EIGENE.clear(); }
}
export {FEHLT, PLATZ, SICHERKOPF, alsAdresse, fehlendeAngaben};
