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
   seiten:[["Speisekarte","Preise"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","preise","galerie","zeiten"], ueber:"Wir kochen jeden Tag frisch", ruf:"Heute Abend schon etwas vor?"},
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
