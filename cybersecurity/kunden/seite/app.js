const SCHRIFTEN = [
{id:"intertight",  name:"Inter Tight",      datei:"inter-tight",      min:100,max:900, art:"Grotesk", ersatz:"Helvetica, Arial, sans-serif",  gut:"Agenturen, Technik, Verwaltung", paar:"newsreader"},
{id:"archivo",     name:"Archivo",          datei:"archivo",          min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif",  gut:"Handwerk, Sport, Veranstaltungen", paar:"sourceserif"},
{id:"hanken",      name:"Hanken Grotesk",   datei:"hanken-grotesk",   min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif",  gut:"Praxen, Beratung, Bildung", paar:"fraunces"},
{id:"manrope",     name:"Manrope",          datei:"manrope",          min:200,max:800, art:"Grotesk", ersatz:"Arial, sans-serif",  gut:"Apps, Software, Start-ups", paar:"instrument"},
{id:"spacegrotesk",name:"Space Grotesk",    datei:"space-grotesk",    min:300,max:700, art:"Grotesk", ersatz:"Arial, sans-serif",  gut:"Technik, Forschung, Portfolios", paar:"jetbrains"},
{id:"syne",        name:"Syne",             datei:"syne",             min:400,max:800, art:"Display", ersatz:"Arial, sans-serif",  gut:"Kunst, Musik, Kultur", paar:"hanken"},
{id:"unbounded",   name:"Unbounded",        datei:"unbounded",        min:200,max:900, art:"Display", ersatz:"Arial Black, sans-serif",  gut:"Mode, Spiele, junge Marken", paar:"manrope"},
{id:"bigshoulders",name:"Big Shoulders",    datei:"big-shoulders",    min:100,max:900, art:"Display", ersatz:"Impact, sans-serif",  gut:"Gastronomie, Film, Sport", paar:"intertight"},
{id:"anton",       name:"Anton",            datei:"anton",            min:400,max:400, art:"Display", ersatz:"Impact, sans-serif",  gut:"Kampagnen, Aktionen, Konzerte", paar:"newsreader"},
{id:"fraunces",    name:"Fraunces",         datei:"fraunces",         min:100,max:900, art:"Serife",  ersatz:"Georgia, serif",  gut:"Lebensmittel, Naturkosmetik, Hotels", paar:"hanken"},
{id:"playfair",    name:"Playfair Display", datei:"playfair-display", min:400,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,  gut:"Magazine, Hochzeiten, Schmuck", paar:"sourceserif"},
{id:"sourceserif", name:"Source Serif 4",   datei:"source-serif-4",   min:200,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,  gut:"Kanzleien, Fachartikel, Verlage", paar:"playfair"},
{id:"newsreader",  name:"Newsreader",       datei:"newsreader",       min:200,max:800, art:"Serife",  ersatz:"Georgia, serif",  gut:"Blogs, Magazine, Vereine", paar:"anton"},
{id:"instrument",  name:"Instrument Serif", datei:"instrument-serif", min:400,max:400, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,  gut:"Architektur, Interieur, Fotografie", paar:"manrope"},
{id:"jetbrains",   name:"JetBrains Mono",   datei:"jetbrains-mono",   min:100,max:800, art:"Mono",    ersatz:"Menlo, Consolas, monospace",  gut:"Entwicklung, Daten, Sicherheit", paar:"spacegrotesk"},
{id:"caveat",      name:"Caveat",           datei:"caveat",           min:400,max:700, art:"Handschrift", ersatz:"cursive",  gut:"Kitas, Workshops, persönliche Notizen", paar:"hanken"}
];


const RASTER = [
{id:"spalten", name:"Zwölf Spalten", fest:false,  gut:"Fast alles. Der sichere Ausgangspunkt.", 
css:z=>`.raster{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--raum)}\n.raster>*{grid-column:span ${12/z.sp}}`},
{id:"auto", name:"Automatisch", fest:true,  gut:"Listen, deren Länge sich ändert.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:var(--raum)}`},
{id:"bento", name:"Bento", fest:true,  gut:"Produktmerkmale, Dashboards, Übersichten.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(15rem,auto);gap:var(--raum)}\n.raster>:nth-child(6n+1){grid-column:span 2;grid-row:span 2}\n.raster>:nth-child(6n+2),.raster>:nth-child(6n+5),.raster>:nth-child(6n){grid-column:span 2}\n.raster .bild{flex:1 1 7rem;aspect-ratio:auto;min-height:0}`},
{id:"magazin", name:"Magazin", fest:true,  gut:"Blogs, News, Fallstudien.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:first-child{grid-column:span 2;grid-row:span 2}\n.raster>:first-child .bild{flex:1;aspect-ratio:auto}`},
{id:"asym", name:"Asymmetrisch", fest:true,  gut:"Portfolios, Referenzen, Galerien.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:nth-child(4n+1),.raster>:nth-child(4n){grid-column:span 2}\n.raster .bild{aspect-ratio:auto;height:15rem}`},
{id:"split", name:"Geteilt", fest:true,  gut:"Gegenüberstellungen, zwei Zielgruppen, Vorher und Nachher.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}\n.raster>*{border-radius:0}`},
{id:"modul", name:"Modular", fest:false,  gut:"Teams, Logos, Bildarchive.", 
css:z=>`.raster{display:grid;grid-template-columns:repeat(${z.sp},minmax(0,1fr));gap:3px}\n.raster>*{aspect-ratio:1;border-radius:0}\n.raster .bild{flex:1;aspect-ratio:auto;min-height:0}\n.raster p{display:none}`},
{id:"mauer", name:"Mauerwerk", fest:false,  gut:"Fotos, Zitate, Moodboards.", 
css:z=>`.raster{columns:${z.sp};column-gap:var(--raum)}\n.raster>*{break-inside:avoid;margin-bottom:var(--raum);height:auto}\n.raster>:nth-child(3n+1) .bild{aspect-ratio:4/5}\n.raster>:nth-child(3n) .bild{aspect-ratio:1}`},
{id:"versatz", name:"Versetzt", fest:true,  gut:"Leistungen, Referenzen in Dreiergruppen.", 
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum);padding-bottom:calc(var(--raum)*2.5)}\n.raster>:nth-child(3n+2){translate:0 calc(var(--raum)*2.5)}`},
{id:"reihe", name:"Wischreihe", fest:true,  gut:"Viele gleichartige Karten, Empfehlungen.", 
css:()=>`.raster{display:flex;gap:var(--raum);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:1rem}\n.raster>*{flex:0 0 min(82%,21rem);height:auto;scroll-snap-align:start}`}
];


const EFFEKTE = [
{id:"heben", name:"Karte heben", gruppe:"Hover", demo:"karte",  
css:`.karte{transition:translate .35s ease,box-shadow .35s ease}\n.karte:hover{translate:0 -8px;box-shadow:0 22px 40px -20px color-mix(in srgb,var(--tinte) 60%,transparent)}`},
{id:"zoom", name:"Bild-Zoom", gruppe:"Hover", demo:"karte",  
css:`.karte .bild :is(svg,img){transition:scale .6s cubic-bezier(.2,.7,.2,1)}\n.karte:hover .bild :is(svg,img){scale:1.09}`},
{id:"invert", name:"Farbumkehr", gruppe:"Hover", demo:"karte",  
css:`.karte{transition:background-color .2s,color .2s}\n.karte:hover{background:var(--tinte);color:var(--papier)}\n.karte:hover p{color:inherit}`},
{id:"kippen", name:"3D-Neigung", gruppe:"Hover", demo:"karte",  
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
{id:"linie", name:"Wachsende Linie", gruppe:"Hover", demo:"links",  
css:`.kopf nav a,.verweis{background:linear-gradient(var(--akzent),var(--akzent)) 0 100%/0 2px no-repeat;transition:background-size .35s ease;text-decoration:none}\n.verweis{background-size:35% 2px}\n.kopf nav a:hover,.verweis:hover,.karte:hover .verweis{background-size:100% 2px}`},
{id:"fluten", name:"Gefluteter Knopf", gruppe:"Hover", demo:"knopf",  
css:`.knopf{position:relative;overflow:hidden;isolation:isolate}\n.knopf::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--tinte);translate:0 101%;transition:translate .35s ease}\n.knopf:hover{color:var(--papier)}\n.knopf:hover::before{translate:0 0}`},
{id:"parallax", name:"Parallax-Überschrift", gruppe:"Scrollen", demo:"scroll",  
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
{id:"einblenden", name:"Einblenden", gruppe:"Scrollen", demo:"scroll",  
css:`.wartet{opacity:0}\n.kommt{animation:auf .7s cubic-bezier(.2,.7,.2,1)}\n@keyframes auf{from{opacity:0;transform:translateY(34px)}}`,
js:function(root, stop){
if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
const io = new IntersectionObserver(liste => liste.forEach(e => {
if (e.isIntersecting) { e.target.classList.replace("wartet", "kommt"); io.unobserve(e.target); }
}), {threshold: .12});
for (const k of root.querySelectorAll(".karte, .zitat blockquote, .galerie>*, .schritte>*")) { k.classList.add("wartet"); io.observe(k); }
if (stop) stop.addEventListener("abort", () => io.disconnect());
}},
{id:"echo", name:"Kontur-Echo", gruppe:"Schrift", demo:"titel",  
css:`h1{position:relative;isolation:isolate}\nh1::before{content:attr(data-text);content:attr(data-text)/"";position:absolute;inset:0;z-index:-1;translate:.05em .06em;color:transparent;-webkit-text-stroke:.012em var(--akzent)}`},
{id:"marker", name:"Textmarker", gruppe:"Schrift", demo:"titel",  
css:`h1 span,h2 span{background:linear-gradient(color-mix(in srgb,var(--akzent) 45%,transparent) 0 0) 0 82%/100% .32em no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone}`},
{id:"korn", name:"Papierkorn", gruppe:"Fläche", demo:"flaeche",  
css:`.seite::after{content:"";position:absolute;inset:0;z-index:9;pointer-events:none;opacity:.17;mix-blend-mode:hard-light;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}`},
{id:"licht", name:"Lichtkegel", gruppe:"Fläche", demo:"flaeche",  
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
{id:"glas", name:"Milchglas", gruppe:"Fläche", demo:"karte",  
css:`.seite{background:radial-gradient(38rem at 12% 8%,color-mix(in srgb,var(--akzent) 55%,transparent),transparent 70%),radial-gradient(44rem at 95% 42%,color-mix(in srgb,var(--akzent) 38%,var(--flaeche)),transparent 70%),radial-gradient(40rem at 20% 92%,color-mix(in srgb,var(--akzent) 45%,transparent),transparent 70%),var(--papier)}\n.karte,.kopf{background:color-mix(in srgb,var(--flaeche) 68%,transparent);-webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5);border:1px solid color-mix(in srgb,var(--flaeche) 75%,transparent)}`},
{id:"laufband", name:"Laufband", gruppe:"Fläche", demo:"band",  
css:`.band{overflow:hidden;background:var(--akzent);color:var(--auf-akzent);font-family:var(--kopf);font-weight:var(--staerke);padding:.7em 0;white-space:nowrap}\n.band div{display:inline-block;animation:zug 26s linear infinite}\n.band:hover div{animation-play-state:paused}\n.band span{padding-inline:.9em}\n@keyframes zug{to{transform:translateX(-50%)}}`}
];


const STILE = [
{id:"swiss", name:"Swiss",  gut:"Agentur, Architektur, Behörde", 
z:{hf:"intertight",tf:"intertight",gr:"spalten",he:"geteilt",fx:["linie","parallax"],p:"ffffff",i:"111114",a:"e2001a",f:"f0f0ed",r:0,d:24,b:17,q:1.4,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"sw"}},
{id:"editorial", name:"Editorial",  gut:"Blog, Verlag, Kanzlei", 
z:{hf:"playfair",tf:"sourceserif",gr:"magazin",he:"zentriert",fx:["zoom","linie"],p:"ffffff",i:"1b1b1d",a:"1f3d8a",f:"eceff6",r:0,d:28,b:18,q:1.38,w:500,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"brutal", name:"Brutalismus",  gut:"Kunst, Festival, Portfolio", 
z:{hf:"spacegrotesk",tf:"jetbrains",gr:"versatz",he:"plakat",fx:["invert","laufband"],p:"ffe500",i:"000000",a:"1a3cff",f:"ffffff",r:0,d:24,b:15,q:1.42,w:700,up:1,bw:3,sh:"hart",sp:3,fo:"duo"}},
{id:"bento", name:"Bento",  gut:"Software, App, Produktseite", 
z:{hf:"manrope",tf:"manrope",gr:"bento",he:"zentriert",fx:["zoom","heben"],p:"eeeef1",i:"17171a",a:"0a5cff",f:"ffffff",r:28,d:18,b:16,q:1.34,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"glas", name:"Glas",  gut:"Start-up, Finanz-App, Wellness", 
z:{hf:"hanken",tf:"hanken",gr:"auto",he:"geteilt",fx:["glas","heben"],p:"e6ecff",i:"101a3a",a:"3d5bff",f:"ffffff",r:22,d:24,b:17,q:1.36,w:600,up:0,bw:0,sh:"weich",sp:3,fo:"natur"}},
{id:"terminal", name:"Terminal",  gut:"IT, Sicherheit, Open Source", 
z:{hf:"jetbrains",tf:"jetbrains",gr:"modul",he:"geteilt",fx:["licht","linie"],p:"0a0f0c",i:"d3f5dc",a:"4dff7c",f:"121b15",r:0,d:20,b:15,q:1.28,w:600,up:0,bw:1,sh:"keine",sp:3,fo:"duo"}},
{id:"kino", name:"Kino",  gut:"Film, Gastronomie, Event", 
z:{hf:"bigshoulders",tf:"intertight",gr:"reihe",he:"voll",fx:["korn","parallax","zoom"],p:"100e0e",i:"f6efe8",a:"ff6a2b",f:"1e1a19",r:4,d:26,b:17,q:1.48,w:800,up:1,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"organisch", name:"Organisch",  gut:"Bio, Praxis, Yoga, Hofladen", 
z:{hf:"fraunces",tf:"hanken",gr:"mauer",he:"geteilt",fx:["einblenden","heben"],p:"f2f5ea",i:"22301d",a:"3f7030",f:"dde8ca",r:36,d:24,b:17,q:1.36,w:400,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"pop", name:"Pop",  gut:"Spiele, Kinder, Mode, Food", 
z:{hf:"unbounded",tf:"manrope",gr:"asym",he:"geteilt",fx:["kippen","laufband"],p:"ffd1e8",i:"1b1038",a:"d4124a",f:"fff27a",r:20,d:24,b:16,q:1.32,w:800,up:0,bw:3,sh:"hart",sp:3,fo:"natur"}},
{id:"plakat", name:"Plakat",  gut:"Kampagne, Aktion, Konzert", 
z:{hf:"anton",tf:"newsreader",gr:"split",he:"plakat",fx:["echo","fluten"],p:"ff4b33",i:"1a0705",a:"ffffff",f:"ffd9d2",r:0,d:26,b:18,q:1.5,w:400,up:1,bw:0,sh:"keine",sp:2,fo:"duo"}}
];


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
const IMMER = ["f-10","f-11","f-12","f-13"]; 


const BRANCHEN = [
{id:"gastro",   name:"Gastronomie",        stile:["kino","organisch","plakat","editorial"], slogan:"Gutes Essen, guter Abend", knopf:["Tisch reservieren","Speisekarte"], h2:"Aus unserer Küche", karten:["Mittagstisch","Abendkarte","Getränke","Feiern","Team","Gutscheine"],
seiten:[["Speisekarte","Preise"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","textbild","preise","galerie","zeiten"], ueber:"Wir kochen jeden Tag frisch", ruf:"Heute Abend schon etwas vor?"},
{id:"handwerk", name:"Handwerk",           stile:["swiss","plakat","brutal","bento"], slogan:"Saubere Arbeit, fester Termin", knopf:["Termin anfragen","Leistungen"], h2:"Das machen wir", karten:["Neubau","Sanierung","Reparatur","Beratung","Notdienst","Ausbildung"],
seiten:[["Leistungen","Leistungen"],["Projekte","Referenzen"],["Kontakt","Kontakt"]], start:["kopfbild","karten","ablauf","galerie","aufruf"], ueber:"Vom ersten Maß bis zur Übergabe", ruf:"Was steht bei dir an?"},
{id:"praxis",   name:"Praxis, Gesundheit", stile:["organisch","glas","swiss","bento"], slogan:"Zeit für deine Gesundheit", knopf:["Termin buchen","Behandlungen"], h2:"Behandlungen", karten:["Erstgespräch","Vorsorge","Therapie","Kurse","Team","Anfahrt"],
seiten:[["Behandlungen","Leistungen"],["Team","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","zeiten","fragen"], ueber:"In Ruhe ankommen", ruf:"Wir nehmen uns Zeit"},
{id:"laden",    name:"Laden, Handel",      stile:["pop","bento","organisch","editorial"], slogan:"Dinge, die lange bleiben", knopf:["Zum Sortiment","Öffnungszeiten"], h2:"Neu im Laden", karten:["Neuheiten","Klassiker","Geschenke","Werkstatt","Marken","Angebote"],
seiten:[["Sortiment","Sortiment"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","produkte","textbild","zeiten"], ueber:"Ein Laden zum Stöbern", ruf:"Schau vorbei"},
{id:"beratung", name:"Beratung, Kanzlei",  stile:["editorial","swiss","glas","bento"], slogan:"Klare Antworten auf schwierige Fragen", knopf:["Gespräch vereinbaren","Themen"], h2:"Womit wir helfen", karten:["Gründung","Verträge","Steuern","Nachfolge","Streitfall","Ablauf"],
seiten:[["Themen","Leistungen"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","ablauf","zitat","fragen","aufruf"], ueber:"Verständlich statt kompliziert", ruf:"Sprich mit uns"},
{id:"kreativ",  name:"Kunst, Kreatives",   stile:["brutal","editorial","kino","pop"], slogan:"Arbeiten, die man wiedererkennt", knopf:["Kontakt aufnehmen","Arbeiten ansehen"], h2:"Ausgewählte Arbeiten", karten:["Fotografie","Grafik","Raum","Film","Buch","Ausstellung"],
seiten:[["Arbeiten","Referenzen"],["Über mich","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","galerie","textbild","zitat","aufruf"], ueber:"So arbeite ich", ruf:"Lust auf ein gemeinsames Projekt?"},
{id:"technik",  name:"Software, Technik",  stile:["bento","terminal","glas","swiss"], slogan:"Weniger klicken, mehr schaffen", knopf:["Kostenlos testen","Funktionen"], h2:"Funktionen", karten:["Übersicht","Automatik","Berichte","Schnittstellen","Sicherheit","Hilfe"],
seiten:[["Funktionen","Leistungen"],["Preise","Preise"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","preise","fragen","aufruf"], ueber:"Alles an einem Ort", ruf:"Probier es aus"},
{id:"verein",   name:"Verein, Bildung",    stile:["pop","swiss","organisch","bento"], slogan:"Gemeinsam geht mehr", knopf:["Mitmachen","Programm"], h2:"Programm", karten:["Kurse","Termine","Gruppen","Räume","Spenden","Mitglied werden"],
seiten:[["Programm","Leistungen"],["Über uns","Über uns"],["Kontakt","Kontakt"]], start:["kopfbild","karten","textbild","galerie","aufruf"], ueber:"Wer wir sind", ruf:"Mach mit"}
];
const WIRKUNGEN = [
{id:"klar",      name:"Klar und sachlich",    stile:["swiss","bento","editorial"]},
{id:"edel",      name:"Edel und ruhig",       stile:["editorial","kino","organisch"]},
{id:"nah",       name:"Warm und nahbar",      stile:["organisch","pop","glas"]},
{id:"mutig",     name:"Mutig und laut",       stile:["plakat","brutal","pop"]},
{id:"modern",    name:"Modern und technisch", stile:["glas","terminal","bento"]}
];

const ZIELE = [
{id:"anfragen",  name:"Anfragen bekommen",  raster:[], funktionen:["kontakt"], teil:"kontakt", seiten:[]},
{id:"termine",   name:"Termine annehmen",   raster:[], funktionen:["buchung"], teil:"ablauf", seiten:[]},
{id:"verkaufen", name:"Online verkaufen",   raster:["auto","spalten","bento"], funktionen:["shop"], teil:"produkte", seiten:[["Sortiment","Sortiment"]]},
{id:"zeigen",    name:"Meine Arbeit zeigen", raster:["mauer","asym","magazin"], funktionen:[], teil:"galerie", seiten:[["Referenzen","Referenzen"]]}
];


const VORLAGEN = {
"Startseite": ["kopfbild","karten","textbild","galerie","zitat","aufruf"],
"Leistungen": ["titel","karten","ablauf","aufruf"],
"Über uns":   ["titel","textbild","team","zitat"],
"Referenzen": ["titel","galerie","zitat","aufruf"],
"Sortiment":  ["titel","produkte","fragen"],
"Preise":     ["titel","preise","fragen","aufruf"],
"Blog":       ["titel","karten","text"],
"Karriere":   ["titel","textbild","ablauf","kontakt"],
"Kontakt":    ["titel","kontakt","zeiten"]
};
const HANDBUCH=[{"id":"F—01","anchor":"f-01","zone":"Ausgang","sev":"kritisch","title":"API-Key liegt im Frontend","risk":"Jeder Besucher kann den Schlüssel im Quelltext lesen. Fremde Nutzung läuft auf deine Rechnung und in deinem Namen — bei Zahlungs- oder Mail-Schlüsseln auch gegen deine Kunden."},{"id":"F—02","anchor":"f-02","zone":"Grenze","sev":"kritisch","title":"Datenbank ohne Row Level Security","risk":"Der anon-Key ist öffentlich. Ohne Policies liest jeder Fremde jede Zeile jeder Tabelle — und schreibt sie im Zweifel auch. Das ist der wohl häufigste Totalschaden bei schnell gebauten Apps."},{"id":"F—03","anchor":"f-03","zone":"Ausgang","sev":"kritisch","title":"innerHTML mit Fremddaten (XSS)","risk":"Fremdes JavaScript läuft im Kontext deiner Domain: Session-Cookie stehlen, Formulare umleiten, Inhalte fälschen. Bei gespeicherten Daten trifft es jeden Besucher der Seite."},{"id":"F—04","anchor":"f-04","zone":"Eingang","sev":"kritisch","title":"SQL per String zusammengebaut","risk":"Angreifende lesen fremde Tabellen aus, umgehen Logins oder löschen Daten. Ein einziges Anführungszeichen im falschen Feld genügt."},{"id":"F—05","anchor":"f-05","zone":"Grenze","sev":"kritisch","title":"Route prüft die Session, nicht den Besitz","risk":"Kunde A liest die Rechnungen, Nachrichten und Dateien von Kunde B, indem er eine Zahl in der URL ändert. Meldepflichtiger Datenschutzvorfall statt Bugfix."},{"id":"F—06","anchor":"f-06","zone":"Grenze","sev":"hoch","title":"Nur der Client validiert","risk":"Ein direkter Request mit curl umgeht das Formular vollständig: Preis 0.01, Menge -5, role: \"admin\". Verstecken ist keine Zugriffskontrolle."},{"id":"F—07","anchor":"f-07","zone":"Betrieb","sev":"kritisch","title":"Passwörter mit SHA oder MD5","risk":"Schnelle Hashes lassen sich milliardenfach pro Sekunde durchprobieren. Nach einem Datenbankleck sind die Passwörter praktisch sofort bekannt — und werden anderswo weiterverwendet."},{"id":"F—08","anchor":"f-08","zone":"Grenze","sev":"hoch","title":"Token im localStorage, Cookie ohne Flags","risk":"Jedes eingeschleuste Script liest localStorage aus (siehe F—03) und übernimmt die Sitzung. Ohne Secure reist das Cookie über unverschlüsselte Verbindungen, ohne SameSite hilft es bei CSRF."},{"id":"F—09","anchor":"f-09","zone":"Grenze","sev":"hoch","title":"CORS als Wildcard mit Credentials","risk":"Fremde Seiten lesen im Namen eingeloggter Nutzer deine API. Der zurückgespiegelte Origin ist die gefährlichste Variante, weil er mit Credentials funktioniert."},{"id":"F—10","anchor":"f-10","zone":"Lieferkette","sev":"hoch","title":"Halluzinierte Pakete installieren","risk":"Angreifende registrieren die immer gleichen halluzinierten Namen. Das Installations-Script läuft mit deinen Rechten und liest Umgebungsvariablen, SSH-Schlüssel und Tokens aus."},{"id":"F—11","anchor":"f-11","zone":"Lieferkette","sev":"mittel","title":"Veraltete Versionen aus dem Trainingsstand","risk":"Bekannte, öffentlich dokumentierte Schwachstellen laufen ab Tag eins in Produktion. Ein CDN-Script ohne Hash wird zum Fernzugriff auf jede Seite, sobald das CDN kompromittiert ist."},{"id":"F—12","anchor":"f-12","zone":"Betrieb","sev":"mittel","title":"Keine Security-Header, keine CSP","risk":"Ohne CSP wird aus einer kleinen XSS-Lücke voller Schaden. Ohne Frame-Schutz lässt sich die Seite in fremde Oberflächen einbetten und anklickbar machen."},{"id":"F—13","anchor":"f-13","zone":"Betrieb","sev":"mittel","title":"Debug-Modus und sprechende Fehler","risk":"Fehlermeldungen verraten Pfade, Bibliotheksversionen, Tabellennamen und manchmal Zugangsdaten — die Landkarte für den nächsten Schritt. Ein committetes Secret gilt als kompromittiert, auch nach dem Löschen."},{"id":"F—14","anchor":"f-14","zone":"Grenze","sev":"hoch","title":"Kein Rate Limit — auch nicht am KI-Endpunkt","risk":"Passwörter werden durchprobiert, Formulare zum Spam-Versand benutzt. Am KI-Endpunkt entsteht direkter finanzieller Schaden: fremde Anfragen auf deiner Abrechnung, rund um die Uhr."},{"id":"F—15","anchor":"f-15","zone":"Eingang","sev":"hoch","title":"Prompt Injection im eigenen KI-Feature","risk":"Fremder Text übernimmt die Steuerung: Systemprompt und Kontext werden ausgeplaudert, Werkzeuge missbraucht, Daten exfiltriert. Wird die Antwort als HTML gerendert, ist es zusätzlich XSS."},{"id":"F—16","anchor":"f-16","zone":"Eingang","sev":"hoch","title":"SSRF: Server lädt beliebige URLs","risk":"Der Server holt interne Adressen ab: Metadaten-Dienste der Cloud mit temporären Zugangsdaten, Admin-Oberflächen im internen Netz, localhost-Dienste ohne Login."},{"id":"F—17","anchor":"f-17","zone":"Eingang","sev":"hoch","title":"Datei-Upload ohne Prüfung","risk":"Ein Name wie ../../.env schreibt außerhalb des Zielordners. Eine hochgeladene HTML- oder SVG-Datei wird unter deiner Domain ausgeliefert und führt fremdes JavaScript aus."},{"id":"F—18","anchor":"f-18","zone":"Grenze","sev":"mittel","title":"Zustandsändernde Requests ohne CSRF-Schutz","risk":"Ein Besuch auf einer fremden Seite löst im Hintergrund Aktionen im eingeloggten Konto aus: E-Mail-Adresse ändern, Zahlung auslösen, Konto löschen."}];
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


const FELDER = [
["st", STILE], ["hf", SCHRIFTEN], ["tf", SCHRIFTEN], ["gr", RASTER], ["he", KOPFBEREICHE],
["fx", "fx"], ["p", "farbe"], ["i", "farbe"], ["a", "farbe"], ["f", "farbe"],
["r", [0, 48]], ["d", [8, 44]], ["b", [14, 21]], ["q", [1.15, 1.6]], ["w", [100, 900]],
["up", [0, 1]], ["bw", [0, 6]], ["sh", Object.keys(SCHATTEN).map(id => ({id}))], ["sp", [2, 4]], ["fo", "fo"]
];
function pruefe(roh) {
const basis = finde(STILE, roh.st) || STILE[0];
const z = {st: basis.id};
for (const [k, regel] of FELDER.slice(1)) {
const w = roh[k], vor = basis.z[k];
if (regel === "fx") z[k] = EFFEKTE.filter(e => (Array.isArray(w) ? w : vor).includes(e.id)).map(e => e.id);
else if (regel === "fo") z[k] = finde(FOTOSTILE, w) ? w : vor;
else if (regel === "farbe") z[k] = /^[0-9a-f]{6}$/i.test(w || "") ? w.toLowerCase() : vor;
else if (typeof regel[0] === "number") z[k] = w !== "" && w != null && Number.isFinite(+w) ? Math.min(regel[1], Math.max(regel[0], +w)) : vor;
else z[k] = finde(regel, w) ? w : vor;
}
z.sp = Math.round(z.sp);
return z;
}
const ausStil = id => pruefe({st: id});


const rezept = z => "rezept-" + FELDER.map(([k]) => k === "fx" ? (z.fx.join("_") || "0") : k === "q" ? Math.round(z.q * 100) : z[k]).join("-");

const kundencode = z => "entwurf-" + btoa(rezept(z).slice(7)).replace(/\+/g, ".").replace(/\//g, "_").replace(/=+$/, "");
function ausRezept(code) {
let roher = String(code).trim().replace(/^[^]*#/, "").split("~")[0].replace(/^rezept-/, "");
if (roher.startsWith("entwurf-")) try { roher = atob(roher.slice(8).replace(/\./g, "+").replace(/_/g, "/")); } catch { return null; }
const t = roher.split("-");

if (![0, 1].includes(FELDER.length - t.length) || !finde(STILE, t[0])) return null;
const roh = {};
FELDER.forEach(([k], n) => roh[k] = k === "fx" ? t[n].split("_") : k === "q" ? t[n] / 100 : t[n]);
return pruefe(roh);
}


const rgb = h => [0, 2, 4].map(n => parseInt(h.slice(n, n + 2), 16));
const hell = h => rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, n) => s + v * [.2126, .7152, .0722][n], 0);
const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const mische = (a, b, t) => rgb(a).map((v, n) => Math.round(v + (rgb(b)[n] - v) * t).toString(16).padStart(2, "0")).join("");
const aufFarbe = h => kontrast(h, "ffffff") >= kontrast(h, "111111") ? "ffffff" : "111111";

function nebenton(z) {
for (let t = .38; t > 0; t -= .04) { const m = mische(z.i, z.p, t); if (Math.min(kontrast(m, z.p), kontrast(m, z.f)) >= 4.6) return m; }
return z.i;
}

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


const familie = s => `"${s.name}", ${s.ersatz}`;
const benutzt = z => [...new Set([z.hf, z.tf])].map(id => finde(SCHRIFTEN, id));
const staerke = (s, w) => Math.min(s.max, Math.max(s.min, w));

function schriftCSS(liste, pfad = "fonts/") {
return liste.map(s => ["", ...(s.kursiv ? ["-kursiv"] : [])].map(k =>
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
voll:`.hero{position:relative;isolation:isolate;overflow:clip;display:grid;align-items:end;min-height:min(44rem,78cqi);padding-top:calc(var(--raum)*6)}
.hero .bild{position:absolute;inset:-26px 0;z-index:-2}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,var(--papier) 12%,color-mix(in srgb,var(--papier) 72%,transparent) 55%,transparent)}
@container (max-width:540px){.hero{min-height:36rem}}`,
plakat:`.hero{padding-block:calc(var(--raum)*2.5)}
.hero h1{font-size:calc(clamp(calc(var(--h1)*.62),17.5cqi,calc(var(--h1)*2.1))*var(--mass,1));max-width:none}
.hero-text{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--raum)}
.hero .bild{display:none}`
};


const FOTOCSS = {
natur: "", grafik: "",
sw: "\n.foto img{filter:grayscale(1) contrast(1.08)}",
duo: "\n.seite .bild.foto{isolation:isolate;background:var(--akzent)}\n.foto img{filter:grayscale(1) contrast(1.15);mix-blend-mode:${hell}}"
};

function gruende(z) {
const satz = (n, p, i, a, f) => { const x = {...z, p, i, f}; return `.g${n}{--papier:#${p};--tinte:#${i};--akzent:#${a};--auf-akzent:#${aufFarbe(a)};--flaeche:#${f};--leise:#${nebenton(x)};background:var(--papier);color:var(--tinte)}`; };
const auf = aufFarbe(z.a), tief = mische(z.i, z.p, .12);
return [
satz(1, z.f, bisLesbar(z.i, [z.f, z.p], 4.5), kontrast(z.a, z.f) >= 3 ? z.a : bisLesbar(z.a, [z.f], 3), z.p),
satz(2, z.i, bisLesbar(z.p, [z.i, tief], 4.5), kontrast(z.a, z.i) >= 3 ? z.a : bisLesbar(z.a, [z.i], 3), tief),
satz(3, z.a, auf, auf, mische(z.a, auf === "ffffff" ? "000000" : "ffffff", .16))
].join("\n");
}

function teileCSS(web) {
const da = web && new Set(web.seiten.flatMap(s => s.teile.map(t => t.t))), schon = new Set();
return TEILE.filter(t => t.css && (!da || da.has(t.id))).map(t => `\n${t.css.split("\n").filter(z => !schon.has(z) && schon.add(z)).join("\n")}\n`).join("");
}
function baueCSS(z, {fonts = false, web = null} = {}) {
const hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf);
const rem = n => +(n / 16).toFixed(3) + "rem";
const breit = {unbounded:.62, syne:.78, jetbrains:.74, bigshoulders:1.28, anton:1.12}[hf.id] || 1;
const h1 = z.b * z.q ** 5 * breit;
const eng = {unbounded:-.03, jetbrains:-.05, bigshoulders:0, anton:0, caveat:0, instrument:-.015, playfair:-.015}[hf.id] ?? -.032;
return `${fonts ? schriftCSS(benutzt(z)) + "\n\n" : ""}
.seite{
--papier:#${z.p}; --tinte:#${z.i}; --akzent:#${z.a}; --flaeche:#${z.f};
--auf-akzent:#${aufFarbe(z.a)}; --leise:#${nebenton(z)};
--kopf:${familie(hf)};
--text:${familie(tf)};
--staerke:${staerke(hf, z.w)};
--basis:${rem(z.b)}; --h3:${rem(z.b * z.q)}; --h2:${rem(z.b * z.q ** 3 * breit)}; --h1:${rem(h1)};
--raum:${rem(z.d)}; --radius:${rem(z.r)}; --rahmen:${z.bw}px;
--schatten:${SCHATTEN[z.sh].css};
}


.seite,.seite *,.seite ::before{box-sizing:border-box}
.seite{position:relative;container-type:inline-size;overflow-x:clip;background:var(--papier);color:var(--tinte);font:400 var(--basis)/1.6 var(--text);overflow-wrap:break-word}
h1,h2,h3{font-family:var(--kopf);font-weight:var(--staerke);letter-spacing:${eng}em;line-height:1.04;margin:0;text-wrap:balance${z.up ? ";text-transform:uppercase" : ""}}
h1{font-size:calc(clamp(calc(var(--h1)*.42),${(h1 / 11.4).toFixed(2)}cqi,var(--h1))*var(--mass,1));overflow-wrap:break-word;line-height:.98;max-width:12em}
h2{font-size:clamp(calc(var(--h2)*.66),${(z.b * z.q ** 3 * breit / 10).toFixed(2)}cqi,var(--h2))}
h3{font-size:var(--h3);line-height:1.15}
p{margin:0;text-wrap:pretty}
a{color:inherit}
:focus-visible{outline:3px solid var(--akzent);outline-offset:3px}


.kopf{display:flex;align-items:center;gap:var(--raum);padding:calc(var(--raum)*.75) calc(var(--raum)*2)${z.bw ? ";border-bottom:var(--rahmen) solid var(--tinte)" : ""}}
.kopf .marke{font-family:var(--kopf);font-weight:var(--staerke);font-size:var(--h3);line-height:1.1;text-decoration:none;margin-right:auto;min-width:0;overflow-wrap:break-word}
.kopf nav{display:flex;flex-wrap:wrap;gap:0 var(--raum)}
.kopf{position:relative;z-index:5}
.kopf [aria-current]{color:var(--akzent)}
.mobil{display:none}
.mobil summary{padding:.6em 0;font-weight:600;cursor:pointer;list-style:none}
.mobil summary::-webkit-details-marker{display:none}
.mobil div{position:absolute;inset:100% 0 auto;display:grid;padding:.4em max(1.1rem,calc(var(--raum)*.9)) 1em;background:var(--papier);border-bottom:max(1px,var(--rahmen)) solid var(--tinte)}
.mobil div a{padding:.7em 0;font:var(--staerke) var(--h3)/1.2 var(--kopf);text-decoration:none}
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


${HERO[z.he]}

${teileCSS(web)}

${rasterCSS(z.gr, z)}
${z.fx.map(id => { const e = finde(EFFEKTE, id); return `\n\n${e.css}\n`; }).join("")}${["heben", "invert", "kippen"].filter(id => z.fx.includes(id)).length > 1 ? "\n\n.karte{transition:translate .35s ease,box-shadow .35s ease,background-color .2s,color .2s,transform .25s ease-out}\n" : ""}
@media (prefers-reduced-motion:reduce){.seite *,.seite ::before{animation:none!important;transition:none!important}}
`;
}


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
const LOREM = ["Lorem ipsum", "Ut labore", "Magna aliquyam", "Diam voluptua", "Vero eos", "Takimata", "Sanctus est", "Kasd gubergren", "Stet clita", "Dolor sit", "Nonumy eirmod", "Erat sed"];
const SATZ = ["Dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.", "At vero eos et accusam et justo duo dolores et ea rebum.", "Stet clita kasd gubergren, no sea takimata sanctus est.", "Consetetur sadipscing elitr, sed diam nonumy eirmod.", "Et accusam et justo duo dolores, stet clita kasd gubergren.", "Sanctus est lorem ipsum dolor sit amet, sed diam erat."];
const ABSATZ = "Consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.";
const PERSON = `<circle cx="200" cy="118" r="58" fill="${A}"/><path d="M84 300c0-70 50-112 116-112s116 42 116 112z" fill="${T}"/>`;
const FOTOSTILE = [{id: "natur", name: "Natürlich"}, {id: "sw", name: "Schwarzweiß"}, {id: "duo", name: "In deiner Farbe"}, {id: "grafik", name: "Grafik statt Fotos"}];
const GRUENDE = ["Hell", "Fläche", "Dunkel", "Akzent"];


var INHALT = {}, WEB = null;

const EIGENE = new Map();
var FOTOWEG = id => EIGENE.get(id)?.url || `fotos/klein/${id}.webp`;

const reihe = (n, f) => Array.from({length: n}, (_, i) => f(i)).join("");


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
css: `.titel h1{font-size:calc(clamp(calc(var(--h1)*.4),9cqi,calc(var(--h1)*.8))*var(--mass,1));max-width:none}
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
{id: "galerie", name: "Fotogalerie", g: 0, v: ["Gleichmäßig", "Mauerwerk", "Eines groß"], n: [2, 6, 12], bau: c => `<section${c.attr("inhalt")}>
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
.preis{font-weight:600}.karte .betrag{overflow-wrap:anywhere;font:var(--staerke) var(--h2)/1 var(--kopf);color:inherit}.paket .knopf{margin-top:.6em}
.liste{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 calc(var(--raum)*2)}
.liste>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.3em var(--raum);padding:calc(var(--raum)*.7) 0;border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.liste p:last-child{grid-column:1/-1;color:var(--leise)}
@container (max-width:700px){.liste{grid-template-columns:minmax(0,1fr)}}`},
{id: "ablauf", name: "Ablauf", g: 1, v: ["Nebeneinander", "Untereinander"], n: [2, 4, 8], bau: c => `<section${c.attr("inhalt")}>
${c.h2(c.b ? "So läuft es ab" : "Et justo duo")}
<ol class="schritte">
${reihe(c.n, i => `      <li>${c.el("h3", "t" + i, c.b ? ["Melde dich", "Wir sprechen darüber", "Wir legen los", "Fertig"][i] || "Schritt " + (i + 1) : LOREM[i])}${c.el("p", "p" + i, SATZ[i % 6])}</li>\n`)}    </ol>
</section>`,
css: `.schritte{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:calc(var(--raum)*1.5) var(--raum)}
.schritte li{counter-increment:s;display:grid;grid-template-columns:minmax(0,1fr);gap:.6em;align-content:start}
.schritte li::before{content:counter(s);font:var(--staerke) var(--h2)/1 var(--kopf);color:var(--akzent)}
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
css: `.zitat blockquote{margin:0;max-width:22em;font:var(--staerke) var(--h2)/1.12 var(--kopf);letter-spacing:inherit;text-wrap:balance}
.zitat p{margin-top:var(--raum);color:var(--leise)}
.zitat.v1{text-align:center}.zitat.v1 blockquote{margin-inline:auto}`},
{id: "zeiten", name: "Zeiten und Anfahrt", g: 1, v: ["Ohne Foto", "Mit Foto"], n: [1, 3, 7], bau: c => `<section${c.attr("ort")}>
<div>${c.h2("Öffnungszeiten")}
<dl>${reihe(c.n, i => `<div>${c.el("dt", "t" + i, ["Montag bis Freitag", "Samstag", "Sonntag"][i] || "Nach Absprache")}${c.el("dd", "e" + i, ["00 bis 00 Uhr", "00 bis 00 Uhr", "geschlossen"][i] || "00 bis 00 Uhr")}</div>`)}</dl></div>
<div>${c.el("h3", "o", "So findest du uns")}
${c.el("p", "p", "Musterstraße 1\n12345 Musterstadt")}
${c.el("p", "p2", "Telefon 01234 567890")}</div>${c.v ? "\n    " + c.foto("f") : ""}
</section>`,
css: `.ort{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:calc(var(--raum)*2);align-items:end}
.ort dl{margin:0}.ort dl div{display:flex;justify-content:space-between;gap:var(--raum);padding:.6em 0;border-top:1px solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.ort dt,.liste h3{overflow-wrap:anywhere}.ort dd{margin:0;font-weight:600}.ort p{margin-top:.7em}
.ort .bild{grid-column:1/-1;aspect-ratio:21/9;border-radius:var(--radius)}
@container (max-width:700px){.ort{grid-template-columns:minmax(0,1fr)}.ort .bild{aspect-ratio:3/2}}`},
{id: "fragen", name: "Häufige Fragen", g: 0, n: [2, 4, 12], bau: c => `<section${c.attr("inhalt")}>
${c.h2(c.b ? "Häufige Fragen" : "Quis nostrud?")}
<div class="fragen">
${reihe(c.n, i => `      <details${c.edit ? " open" : ""}><summary>${c.el("span", "t" + i, c.b ? ["Wie läuft es ab?", "Was kostet es?", "Wie schnell geht es?", "Wie erreiche ich euch?"][i] || "Noch eine Frage?" : LOREM[i] + " dolor sit?")}</summary>${c.el("p", "p" + i, SATZ[i % 6])}</details>\n`)}    </div>
</section>`,
css: `.fragen{max-width:52rem}.fragen details{border-top:max(1px,var(--rahmen)) solid color-mix(in srgb,var(--tinte) 30%,transparent)}
.fragen summary{display:flex;justify-content:space-between;gap:var(--raum);padding:.9em 0;font:var(--staerke) var(--h3)/1.25 var(--kopf);cursor:pointer;list-style:none}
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
{id: "kontakt", name: "Kontaktformular", g: 0, v: ["Mit Adresse", "Nur Formular"], bau: c => `<section${c.attr("kontakt")}>
<div>${c.h2(c.b ? "Schreib uns" : "Consetetur")}
${c.el("p", "p", SATZ[1])}${c.v ? "" : `
${c.el("p", "p2", "Musterstraße 1\n12345 Musterstadt\nTelefon 01234 567890")}`}</div>
<form action="${c.m.ablage === "cloudflare" ? "api/kontakt" : "kontakt.php"}" method="post">
<label>Name<input name="name" autocomplete="name" required maxlength="80"></label>
<label>E-Mail<input type="email" name="mail" autocomplete="email" required maxlength="120"></label>
<label>Nachricht<textarea name="nachricht" rows="5" required maxlength="4000"></textarea></label>
<label class="falle" aria-hidden="true">Firma 2<input name="firma2" tabindex="-1" autocomplete="off"></label>
<p class="hinweis">Deine Angaben nutzen wir nur für die Antwort. Mehr dazu unter <a href="datenschutz.html">Datenschutz</a>.</p>
${c.edit ? c.el("span", "k", "Absenden", ' class="knopf"') : `<button class="knopf">${esc(c.s.x.k || "Absenden")}</button>`}
</form>
</section>`,
css: `.kontakt{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:calc(var(--raum)*2.5)}
.kontakt.v1{grid-template-columns:minmax(0,44rem)}
.kontakt p+p{margin-top:var(--raum)}
.kontakt form{display:grid;gap:var(--raum);justify-items:start}
.kontakt label{display:grid;gap:.35em;width:100%;font-weight:600}
.kontakt :is(input,textarea){font:400 max(1rem,var(--basis))/1.4 var(--text);width:100%;padding:.75em .9em;background:var(--flaeche);color:var(--tinte);border:max(1px,var(--rahmen)) solid var(--leise);border-radius:min(var(--radius),1em)}
.kontakt .hinweis{font-size:.88em;color:var(--leise)}
.kontakt button{font:600 var(--basis)/1.6 var(--text);cursor:pointer}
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


const HOECHSTENS = {seiten: 12, teile: 20};
const neuerTeil = (web, t) => ({t, k: web.lauf++, v: 0, g: finde(TEILE, t).g, n: 0, x: {}, b: {}, l: {}});
function neueSeite(web, name, vorlage = name) {
const s = {k: web.lauf++, n: name, teile: []};
s.teile = (VORLAGEN[vorlage] || ["titel", "textbild", "text"]).map(t => neuerTeil(web, t));
if (vorlage === "Über uns") s.teile[0].v = 2;
if (vorlage === "Kontakt") s.teile.at(-1).v = 1;
web.seiten.push(s); return s;
}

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

function webAusNamen(namen) {
const web = {frei: true, lauf: 0, seiten: []};
namen.slice(0, HOECHSTENS.seiten).forEach(n => neueSeite(web, kurztext(n, 30)));
return web.seiten.length ? web : null;
}
const FOTOKENNUNG = /^(eigen-[a-z0-9]{8}|motiv-[0-6])$/;
const kurztext = (w, max) => typeof w === "string" ? w.replace(/[^\P{C}\n]/gu, "").slice(0, max) : "";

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
x: karte(t.x, w => typeof w === "string" ? kurztext(w, 900) : null), b: karte(t.b, w => FOTOKENNUNG.test(w) || finde(FOTOS, w) ? w : null), l: karte(t.l, w => Number.isInteger(w) ? w : null)});
}
web.seiten.push(seite);
}
web.lauf = Math.max(-1, ...benutzt) + 1;
return web.seiten.length ? web : null;
}


const packe64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const entpacke64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
function webCode(web, m) {
const leer = o => Object.keys(o).length ? o : 0;
return packe64(JSON.stringify([m.name || "", m.slogan || "", m.branche || "", web.frei ? 1 : 0, web.seiten.map(s => [s.k, s.n, s.teile.map(t => { const r = [t.t, t.k, t.v, t.g, t.n, leer(t.x), leer(t.b), leer(t.l)]; while (r.length > 4 && !r.at(-1)) r.pop(); return r; })])]));
}

function ausWebCode(code) {
const teil = String(code).trim().split("~")[1]; if (!teil || teil.length > 120000) return null;
try {
const [name, slogan, branche, frei, seiten] = JSON.parse(entpacke64(teil));
const web = pruefeWeb({frei: !!frei, seiten: seiten.map(([k, n, teile]) => ({k, n, teile: teile.map(([t, k, v, g, n, x, b, l]) => ({t, k, v, g, n, x, b, l}))}))});
return web && {web, name: kurztext(name, 80), slogan: kurztext(slogan, 60), branche: finde(BRANCHEN, branche)?.id || ""};
} catch { return null; }
}


function dateien(web) {
const da = new Set(["impressum", "datenschutz", "danke", "kontakt.php"]), aus = new Map();
web.seiten.forEach((s, i) => {
let n = i ? s.n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "seite" : "index";
const stamm = n; for (let z = 2; da.has(n); z++) n = `${stamm}-${z}`;
da.add(n); aus.set(s.k, n + ".html");
});
return aus;
}



const fotosFuer = branche => { const rang = f => f.b[0] === branche ? 0 : f.b.includes(branche) ? 1 : f.b.includes("alle") ? 2 : 3; return [0, 1, 2].flatMap(r => FOTOS.filter(f => rang(f) === r)); };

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

const alle = fotosFuer(m.branche), eigene = alle.filter(f => f.b.includes(m.branche)), [platz, bedarf] = ersterPlatz(seite, teil);

const reicht = eigene.length > bedarf, l = reicht ? eigene : alle; return l.length ? l[teil.t === "kopfbild" || l.length < 2 ? 0 : 1 + ((reicht ? seite.k * 5 : 0) + platz + slot) % (l.length - 1)].id : "motiv-" + (teil.k + slot) % 6;
}
const motiv = n => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[...MOTIVE, PERSON][n]}</svg>`;


function masse(t, z, platz) {
const wort = Math.max(1, ...t.split(/[\s-]+/).map(w => w.length));
const m = Math.min(1, platz * (z.up ? .9 : 1) / wort) * (t.length > 44 ? .72 : t.length > 26 ? .86 : 1);
return m < .97 ? ` class="m${Math.max(3, Math.floor(m * 10))}"` : "";
}


function baueSeite(z, m = INHALT, {web = WEB, nr = 0, edit = false, kurz = false} = {}) {
web ||= vorlageWeb(m);
const seite = web.seiten[nr] || web.seiten[0], namen = dateien(web), b = finde(BRANCHEN, m.branche);
const adresse = k => edit || kurz ? "#" : namen.get(k), html = t => esc(t).replace(/\n/g, "<br>");
const kontaktseite = web.seiten.find(s => s.teile.some(t => t.t === "kontakt") && s !== seite) || seite, zweite = web.seiten[1] || seite;
const abschnitt = (s, i) => {
const art = finde(TEILE, s.t), an = (k, w) => edit ? ` data-${w}="${k}"` : "";
const c = {z, m, b, s, seite, edit, branche: m.branche, v: s.v, n: art.n ? s.n || art.n[1] : 0,
attr: k => ` class="teil ${k}${s.v ? " v" + s.v : ""}${s.g ? " g" + s.g : ""}"${edit ? ` data-teil="${i}"` : ""}`,

el: (tag, k, vor, attr = "") => (s.x[k] ?? vor) === "" && !edit ? "" : `<${tag}${attr}${an(k, "t")}>${html(s.x[k] ?? vor)}</${tag}>`,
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
if (z.fx.includes("laufband") && nr === 0) teile.splice(1, 0, "  " + BAND.replace('class="band"', 'class="band" aria-hidden="true"'));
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
{
const KUNDE = document.documentElement.classList.contains("kunde");
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;

const quelle = pfad => window.DATEIEN?.[pfad] || pfad;
const merke = (k, w) => { try { localStorage.setItem(k, typeof w === "string" ? w : JSON.stringify(w)); } catch {} };
const hole = k => { try { return localStorage.getItem(k); } catch { return null; } };
const holeJSON = k => { try { return JSON.parse(hole(k)); } catch { return null; } };

FOTOWEG = id => EIGENE.get(id)?.url || quelle(`fotos/klein/${id}.webp`);



function vorlage(wurzel) { const blatt = new CSSStyleSheet(); wurzel.adoptedStyleSheets = [...wurzel.adoptedStyleSheets, blatt]; return {set textContent(t) { blatt.replaceSync(t); }}; }

function setzHTML(el, html) { el.innerHTML = html; for (const e of el.querySelectorAll("[data-css]")) { e.style.cssText = e.dataset.css; e.removeAttribute("data-css"); } }

vorlage(document).textContent = schriftCSS(SCHRIFTEN).replace(/url\("([^"]+)"\)/g, (_, p) => `url("${quelle(p)}")`);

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


function schatten(host) {
const root = host.attachShadow({mode: "open"}), css = vorlage(root), inhalt = document.createElement("div");
root.append(inhalt);
root.addEventListener("click", e => { if (e.target.closest("a")) e.preventDefault(); });
root.addEventListener("submit", e => e.preventDefault());
let stop;
return {
root, css, inhalt,
effekte(ids) {
stop?.abort(); stop = new AbortController();
for (const id of ids) finde(EFFEKTE, id).js?.(root, stop.signal);
}
};
}


let z = ausRezept(location.hash) || pruefe(holeJSON("handbuch-entwurf") || {});
let breite = innerWidth < 640 ? 390 : 1200, form = "HTML", markup = "";
WEB = ausWebCode(location.hash)?.web || pruefeWeb(holeJSON("handbuch-web"));
let seiteNr = 0, wahl = -1, edit = true; 

let verlauf = [], stelle = 0;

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
const inBuehne = () => buehne.root.activeElement;
const LINIEN = `.linien{position:absolute;inset:0;z-index:20;pointer-events:none;display:grid;grid-template-columns:repeat(12,1fr);gap:var(--raum);padding-inline:calc(var(--raum)*2)}.linien i{background:rgb(226 0 26/.13);box-shadow:-1px 0 rgb(226 0 26/.5),1px 0 rgb(226 0 26/.5)}`;

const optionen = liste => liste.map(e => `<option value="${e.id}">${e.name}</option>`).join("");
const nachArt = [...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<optgroup label="${a}">${optionen(SCHRIFTEN.filter(s => s.art === a))}</optgroup>`).join("");
$("#w-hf").innerHTML = $("#w-tf").innerHTML = nachArt;
$("#w-he").innerHTML = optionen(KOPFBEREICHE);
$("#w-gr").innerHTML = optionen(RASTER);
$("#w-sh").innerHTML = Object.entries(SCHATTEN).map(([id, s]) => `<option value="${id}">${s.name}</option>`).join("");
setzHTML($("#w-stil"), STILE.map(s => `<button type="button" data-stil="${s.id}" aria-label="${s.name}" title="${s.name}" data-css="background:#${s.z.p};color:#${s.z.i};font-family:'${finde(SCHRIFTEN, s.z.hf).name}';font-weight:${staerke(finde(SCHRIFTEN, s.z.hf), s.z.w)}">Aa<i data-css="background:#${s.z.a}"></i></button>`).join("") + `<p class="stilname" id="stilname"></p>`);
$("#w-farben").innerHTML = [["p", "Grund"], ["i", "Text"], ["a", "Akzent"], ["f", "Karten"]].map(([k, n]) => `<div><span>${n}</span><input type="color" id="w-${k}" aria-label="${n} wählen"><input type="text" id="h-${k}" maxlength="7" spellcheck="false" aria-label="${n} als Hexwert"></div>`).join("");
$("#w-fo").innerHTML = FOTOSTILE.map(f => `<button type="button" data-fo="${f.id}">${f.name}</button>`).join("");
$("#w-fo").addEventListener("click", e => { const b = e.target.closest("[data-fo]"); if (b) setze({fo: b.dataset.fo}); });
$("#w-fx").innerHTML = EFFEKTE.map(e => `<button type="button" data-fx="${e.id}">${e.name}</button>`).join("");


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
$$("[data-fo]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fo === z.fo));
const eigen = rezept(z) !== rezept(ausStil(z.st));
$("#stilname").innerHTML = `<b>${s.name}</b>${eigen ? ", angepasst" : ""}. ${s.text || "Passt zu: " + s.gut}`;
$$(".effekt").forEach(a => { const an = z.fx.includes(a.dataset.id); a.classList.toggle("drin", an); $("[data-fx]", a).textContent = an ? "Herausnehmen" : "In den Baukasten"; });
$("#reset").disabled = !eigen;
const p = pruefungen(z);
$("#kontraste").innerHTML = KUNDE ? `<li><span class="${p.every(k => k.wert >= k.ziel) ? "ja" : "nein"}">${p.every(k => k.wert >= k.ziel) ? "Alles gut lesbar" : "Diese Farben sind zusammen schlecht lesbar"}</span></li>` : p.map(k => { const ok = k.wert >= k.ziel; return `<li><span>${k.name}</span><b>${(Math.floor(k.wert * 10) / 10).toFixed(1).replace(".", ",")}</b><span class="${ok ? "ja" : "nein"}">${ok ? "lesbar" : "zu schwach"}</span></li>`; }).join("");
$("#reparieren").hidden = p.every(k => k.wert >= k.ziel);

buehne.css.textContent = baueCSS(z) + LINIEN + (edit ? ANFASSER : "");
const neu = malbar();
if (neu !== markup) {
markup = neu; buehne.inhalt.innerHTML = neu; nachZeichnen();
} else if (gemalt !== z.fx.join()) buehne.effekte(z.fx);
gemalt = z.fx.join();
zeichneAufbau();
$("#zurueck").disabled = stelle === 0; $("#vor").disabled = stelle === verlauf.length - 1;
zeichneBriefing();
merke("handbuch-entwurf", z); merke("handbuch-web", WEB);
}
let gemalt = "";
function nachZeichnen() {
const l = document.createElement("div"); l.className = "linien"; l.innerHTML = "<i></i>".repeat(12);
l.style.display = $("#linien").getAttribute("aria-pressed") === "true" ? "" : "none";
$(".seite", buehne.inhalt).append(l);
bestuecke(); markiere(); buehne.effekte(z.fx);
}
let ruhe;
function sichere(sofort = true) {
clearTimeout(ruhe);
const sichern = () => { const v = verlauf[stelle]; if (!v || rezept(v.z) !== rezept(z) || v.web !== WEB) { verlauf.splice(stelle + 1); verlauf.push({z, web: WEB}); if (verlauf.length > 80) verlauf.shift(); stelle = verlauf.length - 1; $("#zurueck").disabled = stelle === 0; $("#vor").disabled = true; } };
if (sofort) sichern(); else ruhe = setTimeout(sichern, 350); 
}
function setze(teil, {sofort = true} = {}) { z = pruefe({...z, ...teil}); sichere(sofort); zeichne(); }

const mitLogofarbe = s => brief.logofarbe && logo?.farbe ? repariere({...s, a: logo.farbe}) : s;
function ladeStil(id) { const neu = mitLogofarbe(ausStil(id)); for (const k of gewollt) neu[k] = z[k]; neu.fx = [...neu.fx, ...dazu].filter(f => !weg.has(f)); setze(neu); }
function schalteEffekt(id) { const an = !z.fx.includes(id); (an ? dazu : weg).add(id); (an ? weg : dazu).delete(id); setze({fx: wechsle(z.fx, id)}); }
function waehle(teil) { for (const k in teil) if (WAHL.includes(k)) gewollt.add(k); setze(teil); }
function springe(n) { sichere(); if (!verlauf[stelle + n]) return; stelle += n; ({z, web: WEB} = verlauf[stelle]); seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; zeichne(); }

function passeAn() {
const r = $("#rahmen"), v = $("#vorschau"), m = Math.min(1, r.clientWidth / breite);
v.style.width = breite + "px"; v.style.height = r.clientHeight / m + "px";
v.style.transform = `translateX(${Math.max(0, (r.clientWidth - breite * m) / 2)}px) scale(${m})`; v.style.setProperty("--m", m);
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
function zumStudio(text) { $("#studio").scrollIntoView(); seiteNr = 0; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; melde(text); }
addEventListener("keydown", e => {
if ((/input|textarea|select/i.test(e.target.tagName) && e.target.type !== "range") || inBuehne()?.isContentEditable) return;
if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); springe(e.shiftKey ? 1 : -1); }
});


const ANFASSER = `
[data-teil]{--1:calc(1px/var(--m,1));cursor:default}
[data-teil]:hover{outline:calc(2*var(--1)) dashed color-mix(in srgb,var(--tinte) 45%,transparent);outline-offset:calc(-2*var(--1))}
[data-teil].gewaehlt{outline:calc(3*var(--1)) solid #e2001a;outline-offset:calc(-3*var(--1))}
[data-t]{cursor:text;min-width:1ch;border-radius:calc(2*var(--1));transition:none}
[data-t]:hover,[data-t]:focus{outline:calc(2*var(--1)) solid #e2001a;outline-offset:calc(4*var(--1))}
[data-t]:hover:not(:focus){outline-style:dashed}
[data-t]:empty::before{content:"Text einfügen";opacity:.55}
[data-b]{cursor:pointer}
.bild[data-b]::after{content:"Foto tauschen";position:absolute;inset:auto auto calc(10*var(--1)) calc(10*var(--1));padding:calc(7*var(--1)) calc(11*var(--1));background:#e2001a;color:#fff;font:600 calc(14*var(--1))/1.2 "Inter Tight",Arial,sans-serif;opacity:0;pointer-events:none;z-index:2;mix-blend-mode:normal}
.bild[data-b]:is(:hover,:focus-visible)::after{opacity:1}
.bild[data-b]:not(.hero>*,.aufruf>*){position:relative}
.werkzeug{position:absolute;top:calc(8*var(--1));right:calc(8*var(--1));z-index:30;display:flex;transform:none}
.werkzeug button{display:grid;place-items:center;width:calc(40*var(--1));height:calc(40*var(--1));margin:0;padding:0;border:0;background:#111114;color:#fff;cursor:pointer}
.werkzeug button:hover{background:#e2001a}.werkzeug button:disabled{opacity:.45;background:#111114}
.werkzeug svg{width:calc(18*var(--1));height:calc(18*var(--1));fill:none;stroke:currentColor;stroke-width:2}
@container (max-width:759px){.werkzeug{top:auto;bottom:0;right:0}}`;
const BILDER = {hoch: "M10 16V4M4 10l6-6 6 6", runter: "M10 4v12M4 10l6 6 6-6", doppelt: "M7 7h10v10H7zM13 7V3H3v10h4", weg: "M4 4l12 12M16 4 4 16", neu: "M10 3v14M3 10h14"};
const TATEN = {hoch: "Nach oben", runter: "Nach unten", doppelt: "Duplizieren", neu: "Abschnitt darunter einfügen", weg: "Entfernen"};
const taste = (tat, i, zu, extra = "") => `<button type="button" data-tat="${tat}" data-i="${i}" title="${TATEN[tat]}" aria-label="${TATEN[tat]}"${zu ? " disabled" : ""}${extra}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${BILDER[tat]}"/></svg></button>`;
const malbar = () => baueSeite(z, INHALT, {nr: seiteNr, edit});
const seite = () => WEB.seiten[seiteNr];


function bauWeb(tu, {still = false} = {}) {
const neu = structuredClone(WEB); tu(neu, neu.seiten[seiteNr]); neu.frei = true; WEB = neu;
if (still) markup = malbar();
sichere(!still); zeichne(); frischeProben(700);
}
function zeigeSeite(n) { seiteNr = n; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; }


function bestuecke() {
if (!edit) return;
for (const t of $$("[data-t]", buehne.root)) {
try { t.contentEditable = "plaintext-only"; } catch { t.contentEditable = "true"; }
t.spellcheck = false; t.setAttribute("role", "textbox"); t.setAttribute("aria-label", "Text bearbeiten");
}
for (const b of $$("[data-b]", buehne.root)) { b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", "Foto tauschen"); }
}
function markiere() {
$(".werkzeug", buehne.root)?.remove();
$$("[data-teil]", buehne.root).forEach((t, i) => {
t.classList.toggle("gewaehlt", edit && i === wahl);
if (!edit || i !== wahl) return;
const w = document.createElement("div"), n = seite().teile.length; w.className = "werkzeug"; w.role = "toolbar"; w.ariaLabel = "Abschnitt";
w.innerHTML = taste("hoch", i, i === 0) + taste("runter", i, i === n - 1) + taste("doppelt", i, n >= HOECHSTENS.teile) + taste("neu", i, n >= HOECHSTENS.teile) + taste("weg", i, n === 1);
t.append(w);
});
}
function waehleTeil(i, hin = false) {
wahl = i; markiere(); zeichneAufbau();
const t = $$("[data-teil]", buehne.root)[i], r = $(".regler"), zeile = $(`#teileliste [data-zeile="${i}"]`);
if (hin && t) $("#vorschau").scrollTo({top: Math.max(0, t.offsetTop - 60), behavior: RUHIG ? "auto" : "smooth"});
if (!hin && zeile && r.scrollHeight > r.clientHeight + 4 && getComputedStyle(r).overflowY === "auto") r.scrollTop += zeile.getBoundingClientRect().top - r.getBoundingClientRect().top - 90;
}
function tat(was, i) {
const n = {hoch: i - 1, runter: i + 1}[was];
if (was === "neu") return oeffneTeile(i + 1);
if (n !== undefined) { wahl = n; bauWeb((w, s) => s.teile.splice(n, 0, ...s.teile.splice(i, 1))); }
if (was === "doppelt") { wahl = i + 1; bauWeb((w, s) => s.teile.splice(i + 1, 0, {...structuredClone(s.teile[i]), k: w.lauf++})); }
if (was === "weg") { wahl = -1; bauWeb((w, s) => s.teile.splice(i, 1)); melde("Abschnitt entfernt. Mit Rückgängig holst du ihn zurück."); }
if (wahl >= 0) waehleTeil(wahl, true);
}


const auswahl = (name, attr, werte, jetzt) => `<label>${name}<select ${attr}>${werte.map(([w, t]) => `<option value="${esc(w)}"${String(w) === String(jetzt) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
function einstellungen(t, i) {
const art = finde(TEILE, t.t), anzahl = art.n && (t.n || art.n[1]), ziele = [["", "Automatisch"], ...WEB.seiten.map(s => [s.k, s.n])];
const links = edit ? $$("a[data-t]", $$("[data-teil]", buehne.root)[i] || buehne.inhalt) : [];
return `<div class="einstellung">
${art.v ? auswahl("Variante", 'data-e="v"', art.v.map((n, k) => [k, n]), t.v) : ""}${t.t === "kopfbild" ? auswahl("Aufbau", 'data-kopf="1"', KOPFBEREICHE.map(k => [k.id, k.name]), z.he) : ""}
<div><span class="feldname">Untergrund</span><div class="gruende">${GRUENDE.map((n, k) => `<button type="button" data-grund="${k}" aria-pressed="${k === t.g}" title="${n}" aria-label="Untergrund ${n}" data-css="background:#${z["pfia"[k]]}"></button>`).join("")}</div></div>
${art.n ? `<div><span class="feldname">Anzahl</span><div class="zaehler"><button type="button" data-zahl="-1" aria-label="Weniger"${anzahl <= art.n[0] ? " disabled" : ""}>−</button><output>${anzahl}</output><button type="button" data-zahl="1" aria-label="Mehr"${anzahl >= art.n[2] ? " disabled" : ""}>+</button></div></div>` : ""}
${links.length ? `<details><summary>Links</summary>${links.map(a => auswahl(`„${esc(a.textContent || "leer")}“${a.closest(".karte") ? ` bei „${esc($("h3", a.closest(".karte"))?.textContent || "")}“` : ""} führt zu`, `data-ziel="${a.dataset.t}"`, ziele, t.l[a.dataset.t] ?? "")).join("")}</details>` : ""}
</div>`;
}
function zeichneAufbau() {
const sn = WEB.seiten.length, tn = seite().teile.length;
const tippt = document.activeElement?.matches?.("#aufbau input");
$("#seitenreiter").innerHTML = WEB.seiten.map((s, i) => `<button type="button" role="tab" data-nr="${i}" aria-selected="${i === seiteNr}">${esc(s.n)}</button>`).join("");
$("#seite-neu").hidden = sn >= HOECHSTENS.seiten; $("#teil-neu").disabled = tn >= HOECHSTENS.teile;
if (tippt) return;
const offen = !!$("#teileliste details[open]"), aktiv = document.activeElement?.closest?.("#aufbau") && document.activeElement;
const merker = aktiv && [["i", "tat"], ["grund"], ["zahl"], ["e"], ["ziel"], ["kopf"], ["nr"]].map(l => l.every(k => k in aktiv.dataset) && l.map(k => `[data-${k}="${aktiv.dataset[k]}"]`).join("")).find(Boolean), inSeiten = aktiv?.closest?.("#seitenliste");
$("#seitenliste").innerHTML = WEB.seiten.map((s, i) => `<li data-zeile="${i}"${i ? ' draggable="true"' : ""}><div class="zeile"><button type="button" class="wahl" data-nr="${i}" aria-current="${i === seiteNr}">${esc(s.n)}</button>${i === seiteNr && i ? taste("hoch", i, i === 1) + taste("runter", i, i === sn - 1) + taste("weg", i) : ""}</div>${i === seiteNr ? `<div class="einstellung"><label>Name der Seite<input type="text" id="seitenname" maxlength="30" value="${esc(s.n)}"></label></div>` : ""}</li>`).join("");
$("#teiletitel").textContent = "Abschnitte auf „" + seite().n + "“";
setzHTML($("#teileliste"), seite().teile.map((t, i) => `<li data-zeile="${i}" draggable="true"${i === wahl ? ' class="gewaehlt"' : ""}><div class="zeile"><button type="button" class="wahl" data-teilwahl="${i}" aria-expanded="${i === wahl}">${finde(TEILE, t.t).name}</button>${i === wahl ? ["hoch", "runter", "doppelt", "weg"].map(a => taste(a, i, {hoch: i === 0, runter: i === tn - 1, doppelt: tn >= HOECHSTENS.teile, weg: tn === 1}[a])).join("") : ""}</div>${i === wahl ? einstellungen(t, i) : ""}</li>`).join(""));
if (offen && $("#teileliste details")) $("#teileliste details").open = true;
if (merker) ($((inSeiten ? "#seitenliste " : "#teileliste ") + merker) || $(`${inSeiten ? "#seitenliste" : "#teileliste"} .gewaehlt .wahl, #seitenliste [aria-current=true]`))?.focus({preventScroll: true});
}
$("#seitenvorlagen").innerHTML = [...Object.keys(VORLAGEN).filter(n => n !== "Startseite"), "Leere Seite"].map(n => `<button type="button" data-vorlage="${n}">${n}</button>`).join("");
$("#seitenvorlagen").addEventListener("click", e => {
const v = e.target.closest("[data-vorlage]")?.dataset.vorlage; if (!v || WEB.seiten.length >= HOECHSTENS.seiten) return;
$("#seite-neu").open = false; const n = WEB.seiten.length;
seiteNr = n; wahl = -1; bauWeb(w => { neueSeite(w, v === "Leere Seite" ? "Neue Seite" : v, v); if (v === "Leere Seite") w.seiten[n].teile.length = 2; });
$("#vorschau").scrollTop = 0; $("#seitenname").focus(); $("#seitenname").select();
});
$("#seitenreiter").addEventListener("click", e => { const b = e.target.closest("[data-nr]"); if (b) { const n = +b.dataset.nr; zeigeSeite(n); $(`#seitenreiter [data-nr="${n}"]`).focus({preventScroll: true}); } });
function schiebeSeite(von, nach) {
const offen = seite().k, n = Math.max(1, Math.min(WEB.seiten.length - 1, nach));
bauWeb(w => { w.seiten.splice(n, 0, ...w.seiten.splice(von, 1)); seiteNr = w.seiten.findIndex(s => s.k === offen); });
}
$("#seitenliste").addEventListener("click", e => {
const nr = e.target.closest("[data-nr]"), t = e.target.closest("[data-tat]");
if (nr) return zeigeSeite(+nr.dataset.nr);
if (!t) return; const i = +t.dataset.i;
if (t.dataset.tat === "weg") { seiteNr = i - 1; wahl = -1; bauWeb(w => w.seiten.splice(i, 1)); melde("Seite entfernt. Mit Rückgängig holst du sie zurück."); }
else schiebeSeite(i, i + (t.dataset.tat === "hoch" ? -1 : 1));
});
$("#seitenliste").addEventListener("input", e => { if (e.target.id !== "seitenname") return; const n = e.target.value.trim() || "Seite"; bauWeb((w, s) => { s.n = n; }, {still: true}); buehne.inhalt.innerHTML = markup; nachZeichnen(); $("#teiletitel").textContent = "Abschnitte auf „" + n + "“"; });
$("#seitenliste").addEventListener("focusout", e => { if (e.target.id === "seitenname") setTimeout(zeichneAufbau); });
$("#seitenliste").addEventListener("keydown", e => { if (e.target.id === "seitenname" && e.key === "Enter") e.target.blur(); });

$("#teileliste").addEventListener("click", e => {
const w = e.target.closest("[data-teilwahl]"), t = e.target.closest("[data-tat]"), g = e.target.closest("[data-grund]"), n = e.target.closest("[data-zahl]"), art = () => finde(TEILE, seite().teile[wahl].t);
if (w) return waehleTeil(+w.dataset.teilwahl === wahl ? -1 : +w.dataset.teilwahl, true);
if (t) return tat(t.dataset.tat, +t.dataset.i);
if (g) bauWeb((x, s) => { s.teile[wahl].g = +g.dataset.grund; });
if (n) { const [min, vor, max] = art().n; bauWeb((x, s) => { const p = s.teile[wahl]; p.n = Math.min(max, Math.max(min, (p.n || vor) + +n.dataset.zahl)); }); }
});
$("#teileliste").addEventListener("change", e => {
const {e: feld, ziel, kopf} = e.target.dataset, w = e.target.value;
if (kopf) return waehle({he: w});
if (feld === "v") bauWeb((x, s) => { s.teile[wahl].v = +w; });
if (ziel) bauWeb((x, s) => { if (w === "") delete s.teile[wahl].l[ziel]; else s.teile[wahl].l[ziel] = +w; });
});

let gezogen = null;
for (const [liste, tu] of [["#teileliste", (a, b) => { wahl = b; bauWeb((w, s) => s.teile.splice(b, 0, ...s.teile.splice(a, 1))); waehleTeil(b, true); }], ["#seitenliste", schiebeSeite]]) {
const l = $(liste), reihe = e => e.target.closest?.("[data-zeile]");
l.addEventListener("dragstart", e => { gezogen = {l, von: +reihe(e).dataset.zeile}; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); });
l.addEventListener("dragover", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); r.classList.add("ziel"); r.classList.toggle("danach", +r.dataset.zeile > gezogen.von); });
l.addEventListener("drop", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); const nach = +r.dataset.zeile; if (nach !== gezogen.von) tu(gezogen.von, nach); });
l.addEventListener("dragend", () => { gezogen = null; $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); });
}
$$("[data-tafel]").forEach(b => b.addEventListener("click", () => $$("[data-tafel]").forEach(x => { x.setAttribute("aria-selected", x === b); $("#" + x.dataset.tafel).hidden = x !== b; })));
$("#web-neu").addEventListener("click", () => { WEB = vorlageWeb(brief); seiteNr = 0; wahl = -1; sichere(); zeichne(); frischeProben(0); melde("Aufbau zurückgesetzt. Mit Rückgängig holst du ihn zurück."); });


function tippe(el) {
const i = +el.closest("[data-teil]").dataset.teil, k = el.dataset.t, t = el.innerText.replace(/\u00a0/g, " ").replace(/\r/g, "").replace(/\n$/, "").slice(0, 900), h1 = el.closest("h1");
if (h1) h1.dataset.text = t;
bauWeb((w, s) => { s.teile[i].x[k] = t; }, {still: true});
}
buehne.root.addEventListener("input", e => { const el = e.target.closest?.("[data-t]"); if (el) tippe(el); });
buehne.root.addEventListener("focusin", e => { const t = e.target.closest?.("[data-t]")?.closest("[data-teil]"); if (t && +t.dataset.teil !== wahl) waehleTeil(+t.dataset.teil); });
buehne.root.addEventListener("focusout", e => {
const el = e.target.closest?.("[data-t]"); if (!el) return;
if (!el.innerText.trim() && el.innerHTML) { el.textContent = ""; tippe(el); }
const h1 = el.closest("h1"); if (h1) h1.className = masse(el.innerText, z, +h1.dataset.platz).slice(8, -1);
sichere();
});
buehne.root.addEventListener("keydown", e => {
const el = e.target.closest?.("[data-t]"), b = e.target.closest?.("[data-b]");
if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); b.click(); }
if (el && (e.key === "Escape" || (e.key === "Enter" && !el.matches("p")))) { e.preventDefault(); e.stopPropagation(); el.blur(); }
});
buehne.root.addEventListener("keyup", e => { if (e.key === " " && e.target.closest?.("summary [data-t]")) e.preventDefault(); });
buehne.root.addEventListener("paste", e => { const el = e.target.closest?.("[data-t]"); if (!el || el.contentEditable === "plaintext-only") return; e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); });
buehne.root.addEventListener("click", e => {
const a = e.target.closest("a"), f = e.target.closest("[data-b]"), t = e.target.closest("[data-teil]"), w = e.target.closest("[data-tat]");
if (a?.dataset.seite) return zeigeSeite(WEB.seiten.findIndex(s => s.k === +a.dataset.seite));
if (!edit) {
const n = a ? [...dateien(WEB).values()].indexOf(a.getAttribute("href")) : -1;
if (n >= 0) zeigeSeite(n); else if (a && /^(impressum|datenschutz)/.test(a.getAttribute("href"))) melde("Diese Seite ist im fertigen Paket dabei");
return;
}
if (e.target.closest(".fragen summary")) e.preventDefault();
if (w) return tat(w.dataset.tat, +w.dataset.i);
if (!t) return;
if (+t.dataset.teil !== wahl) waehleTeil(+t.dataset.teil);
if (f) oeffneFoto(+t.dataset.teil, f.dataset.b);
});
$("#probelauf").addEventListener("click", e => { edit = !edit; wahl = -1; e.currentTarget.setAttribute("aria-pressed", !edit); zeichne(); });
function schalteGross(an) { $(".buehne").classList.toggle("voll", an); document.documentElement.classList.toggle("fest", an); $("#gross").setAttribute("aria-pressed", an); passeAn(); }
$("#gross").addEventListener("click", () => schalteGross(!$(".buehne").classList.contains("voll")));
addEventListener("keydown", e => { if (e.key === "Escape" && $(".buehne.voll") && !$("dialog[open]")) schalteGross(false); });


let einfuegen = 0;
$("#teilwahl").innerHTML = TEILE.map(t => `<button type="button" data-neu="${t.id}"><span class="teilbild"><div></div></span><b>${t.name}</b></button>`).join("");
const teilproben = $$("[data-neu]").map(b => { const d = $("div", b); d.inert = true; return {b, d, v: schatten(d)}; });
function oeffneTeile(stelle) {
if (seite().teile.length >= HOECHSTENS.teile) return;
einfuegen = stelle; $("#teildialog").showModal(); $("#teildialog").scrollTop = 0;
const ruhig = {...z, fx: []}, css = baueCSS(ruhig) + ".kopf,.fuss{display:none!important}.hero{min-height:0}";
for (const {b, d, v} of teilproben) {
const web = {lauf: 7, seiten: [{k: 0, n: "Seitentitel", teile: []}]}; web.seiten[0].teile = [neuerTeil(web, b.dataset.neu)];
v.css.textContent = css; v.inhalt.innerHTML = baueSeite(ruhig, INHALT, {web, kurz: true}); d.style.transform = `scale(${d.parentElement.clientWidth / 1100})`;
}
}
$("#teil-neu").addEventListener("click", () => oeffneTeile(wahl >= 0 ? wahl + 1 : seite().teile.length));
$("#teilwahl").addEventListener("click", e => {
const b = e.target.closest("[data-neu]"); if (!b) return;
$("#teildialog").close(); wahl = einfuegen;
bauWeb((w, s) => s.teile.splice(einfuegen, 0, neuerTeil(w, b.dataset.neu))); waehleTeil(einfuegen, true);
});
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-zu]")) d.close(); }));


let eigeneDa = null; 
let fotoZiel = null, thema = "";
const MEINE = "meine", GRAFIK = "grafik";
function oeffneFoto(i, k) {
fotoZiel = {i, k}; const t = seite().teile[i], jetzt = t.b[k];
thema = EIGENE.has(jetzt) ? MEINE : z.fo === "grafik" ? GRAFIK : FOTOS.some(f => f.b.includes(brief.branche)) ? brief.branche : FOTOS.length ? "alle" : GRAFIK;
zeichneFotos(); $("#fotodialog").showModal();
}
function zeichneFotos() {
const t = seite().teile[fotoZiel.i], k = fotoZiel.k, jetzt = fotoVon(z, INHALT, t, k, t.t === "team" ? "person" : "", seite());
const themen = [EIGENE.size && [MEINE, "Meine Fotos"], ...BRANCHEN.filter(b => FOTOS.some(f => f.b.includes(b.id))).map(b => [b.id, b.name]), FOTOS.some(f => f.b.includes("alle")) && ["alle", "Allgemein"], [GRAFIK, "Grafik"]].filter(Boolean);
$("#fotothemen").innerHTML = themen.map(([id, n]) => `<button type="button" data-thema="${id}" aria-pressed="${id === thema}">${n}</button>`).join("");
const kachel = (id, innen, name) => `<button type="button" data-foto="${id}" aria-pressed="${id === jetzt}" aria-label="${esc(name)}">${innen}</button>`;
setzHTML($("#fotowahl"), thema === MEINE ? [...EIGENE].map(([id, f], n) => kachel(id, `<img src="${f.url}" alt="">`, `Eigenes Foto ${n + 1}`)).join("")
: thema === GRAFIK ? [0, 1, 2, 3, 4, 5, 6].map(n => kachel("motiv-" + n, `<span data-css="--akzent:#${z.a};--tinte:#${z.i};--papier:#${z.p};background:#${z.f}">${motiv(n)}</span>`, `Grafik ${n + 1}`)).join("")
: FOTOS.filter(f => f.b.includes(thema)).map(f => kachel(f.id, `<img src="${quelle(`fotos/klein/${f.id}.webp`)}" alt="" loading="lazy">`, f.d)).join(""));
$("#foto-alt").value = t.x["a" + k] ?? finde(FOTOS, jetzt)?.d ?? ""; $("#foto-alt").disabled = /^motiv/.test(jetzt);
}

const setzeFoto = id => { const {i, k} = fotoZiel; bauWeb((w, s) => { s.teile[i].b[k] = id; delete s.teile[i].x["a" + k]; }); };
$("#fotothemen").addEventListener("click", e => { const b = e.target.closest("[data-thema]"); if (b) { thema = b.dataset.thema; zeichneFotos(); $(`[data-thema="${thema}"]`).focus(); } });
$("#fotowahl").addEventListener("click", e => { const b = e.target.closest("[data-foto]"); if (b) { setzeFoto(b.dataset.foto); $("#fotodialog").close(); } });
$("#foto-alt").addEventListener("input", e => { const {i, k} = fotoZiel; bauWeb((w, s) => { s.teile[i].x["a" + k] = e.target.value; }); });
$("#foto-datei").addEventListener("change", async e => {
const d = e.target.files[0]; e.target.value = ""; if (!d) return;
if (!/^image\/(png|jpeg|webp)$/.test(d.type)) return melde("Bitte ein Foto als JPG, PNG oder WebP wählen");
if (d.size > 40e6) return melde("Das Foto ist größer als 40 MB");
try {
const id = "eigen-" + Array.from(crypto.getRandomValues(new Uint8Array(8)), b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
await nimmFoto(id, d); setzeFoto(id); thema = MEINE; zeichneFotos(); $("#foto-alt").focus(); melde("Foto eingesetzt");
} catch { melde("Dieses Foto lässt sich nicht lesen"); }
});

async function nimmFoto(id, datei) {
const url = URL.createObjectURL(datei);
try {
const b = new Image(); b.src = url; await b.decode();
let blob; const c = document.createElement("canvas");
for (const [kante, guete] of [[1600, .84], [1600, .72], [1300, .7], [1000, .66]]) {
const m = Math.min(1, kante / Math.max(b.naturalWidth, b.naturalHeight)); c.width = Math.max(1, Math.round(b.naturalWidth * m)); c.height = Math.max(1, Math.round(b.naturalHeight * m));
const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", guete)); if (!blob) throw new Error("leer"); if (blob.size < 380e3) break;
}
EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); const daten = await blob.arrayBuffer(); await lager("readwrite", s => s.put({id, daten}));
} finally { URL.revokeObjectURL(url); }
}

const lager = (art, tu) => new Promise(ok => { try {
const o = indexedDB.open("web-baukasten", 1); o.onupgradeneeded = () => o.result.createObjectStore("fotos", {keyPath: "id"}); o.onerror = o.onblocked = () => ok(null);
o.onsuccess = () => { try { const t = o.result.transaction("fotos", art), r = tu(t.objectStore("fotos")); t.oncomplete = () => { ok(r.result); o.result.close(); }; t.onerror = t.onabort = () => ok(null); } catch { ok(null); } };
} catch { ok(null); } });
async function ladeEigene() {
const da = await lager("readonly", s => s.getAll()) || [], gebraucht = JSON.stringify([WEB, holeJSON("handbuch-bestellung")]);
for (const {id, daten, blob: alt} of da) {
if (!FOTOKENNUNG.test(id) || !(daten || alt)) continue;
const blob = alt || new Blob([daten], {type: "image/jpeg"});
if (gebraucht.includes(id)) EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); else lager("readwrite", s => s.delete(id));
}
if (EIGENE.size) { zeichne(); frischeProben(0); }
}





const EINGEBETTET = !/^(https?|file):$/.test(location.protocol);
const linkZum = () => (/^http/.test(location.protocol) ? location.href.split("#")[0] + "#" : "") + (KUNDE ? kundencode(z) : rezept(z)) + "~" + webCode(WEB, INHALT);



$("#stilliste").innerHTML = STILE.map(s => `<article class="stil"><button type="button" class="probe" data-stil="${s.id}" aria-label="${s.name} in den Baukasten legen"><div></div></button><h3>${s.name}</h3>${s.text ? `<p>${s.text}</p>` : ""}<dl><dt>Passt zu</dt><dd>${s.gut}</dd>${""}</dl></article>`).join("");
const proben = [];
const probenmass = new ResizeObserver(l => l.forEach(({target: t}) => { const d = t.firstElementChild, m = t.clientWidth / 1200; d.style.transform = `scale(${m})`; t.style.setProperty("--fahrt", Math.max(0, d.offsetHeight * m - t.clientHeight)); }));
const probenwache = new IntersectionObserver(l => l.forEach(e => {
if (!e.isIntersecting) return; probenwache.unobserve(e.target);
const v = schatten(e.target.firstElementChild); e.target.firstElementChild.inert = true;
const male = () => { const s = mitLogofarbe(ausStil(e.target.dataset.stil)); v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s, INHALT, {kurz: true}); };
male(); proben.push(male);
probenmass.observe(e.target); document.fonts.ready.then(() => { probenmass.unobserve(e.target); probenmass.observe(e.target); });
}), {rootMargin: "900px"});
$$(".probe[data-stil]").forEach(p => probenwache.observe(p));


let art = "Alle";
$("#schriftart").innerHTML = ["Alle", ...new Set(SCHRIFTEN.map(s => s.art))].map(a => `<button type="button">${a}</button>`).join("");
setzHTML($("#schriftliste"), SCHRIFTEN.map(s => `<article class="schrift" data-art="${s.art}"><p class="muster" data-css="font-family:'${s.name}',${s.ersatz.replace(/"/g, "'")}"></p><div><h3>${s.name}</h3>${s.text ? `<p>${s.text}</p>` : ""}<p><span data-css="color:var(--leise-h)">Passt zu:</span> ${s.gut}</p><div class="marken"><button type="button" data-als="hf" data-s="${s.id}">Als Überschrift</button><button type="button" data-als="tf" data-s="${s.id}">Als Fließtext</button><button type="button" data-als="paar" data-s="${s.id}">Paar mit ${finde(SCHRIFTEN, s.paar).name}</button></div></div></article>`).join(""));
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

const rang = x => ["Mono", "Grotesk", "Serife", "Handschrift", "Display"].indexOf(x.art), p = finde(SCHRIFTEN, s.paar);
const [k, t] = rang(s) >= rang(p) ? [s, p] : [p, s];
waehle(b.dataset.als === "paar" ? {hf: k.id, tf: t.id} : {[b.dataset.als]: s.id});
melde(b.dataset.als === "paar" ? `${k.name} und ${t.name} liegen im Baukasten` : `${s.name} liegt im Baukasten`);
});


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

$$("[data-raster]").forEach(b => b.setAttribute("aria-pressed", b.dataset.raster === rasterId));
}
$("#rasterwahl").addEventListener("click", e => { const b = e.target.closest("[data-raster]"); if (b) { rasterId = b.dataset.raster; zeichneRaster(); } });
for (const i of ["rb", "ra", "rs"]) $("#" + i).addEventListener("input", zeichneRaster);
$("#raster-nutzen").addEventListener("click", () => { waehle({gr: rasterId, sp: rasterRegler().sp, d: +$("#ra").value}); zumStudio(`Raster „${finde(RASTER, rasterId).name}“ liegt im Baukasten`); });


const DEMOS = {
karte: () => `<div class="mitte"><article class="karte">${bild(1)}<div class="karte-text"><h3>Lorem ipsum</h3><a class="verweis" href="#">Dolor sit</a></div></article></div>`,
links: () => `<div class="mitte"><header class="kopf"><nav data-css="display:flex"><a href="#">Lorem</a><a href="#">Ipsum</a><a href="#">Dolor</a></nav></header></div>`,
knopf: () => `<div class="mitte"><a class="knopf" href="#">Lorem ipsum</a></div>`,
titel: () => `<div class="mitte"><h1 data-text="Lorem ipsum"><span>Lorem ipsum</span></h1></div>`,
flaeche: () => `<section class="hero mitte"><h1 data-text="Lorem ipsum"><span>Lorem ipsum</span></h1></section>`,
scroll: e => e.id === "parallax" ? `<section class="hero mitte">${bild(2)}<h1><span>Lorem ipsum</span></h1></section>` : `<div class="mitte drei">${[0, 1, 2].map(n => `<article class="karte">${bild(n)}<div class="karte-text"><b>Lorem</b></div></article>`).join("")}</div>`,
band: () => `<div class="mitte">${BAND}</div>`
};
const DEMOCSS = `.seite{height:290px;overflow:hidden}.mitte.mitte{height:290px;display:grid;place-content:center;justify-items:center;padding:20px;min-height:0}.mitte h1{font-size:3.4rem;text-align:center}.mitte .karte{width:230px}.mitte .bild{aspect-ratio:3/2}.mitte .kopf{background:none;border:0}.mitte .knopf{font-size:1.25rem}.mitte nav a{font:700 1.5rem var(--text)}.mitte .band{width:100cqi;font-size:2rem}.mitte.drei{grid-template-columns:repeat(3,96px);gap:12px;align-items:center}.drei .karte{width:auto}.drei .karte-text{padding:10px}.hero.mitte>.bild{position:absolute;width:190px;aspect-ratio:1;left:50%;top:50%;margin:-95px;border-radius:50%}.hero.mitte h1{position:relative}`;
$("#effektliste").innerHTML = EFFEKTE.map(e => `<article class="effekt" data-id="${e.id}"><div class="feld" data-demo="${e.id}"></div><h3>${e.name}</h3>${""}<div class="marken"><button type="button" data-fx="${e.id}" aria-label="${e.name} im Baukasten"></button>${""}</div></article>`).join("");
$$("[data-demo]").forEach(d => {
const e = finde(EFFEKTE, d.dataset.demo), s = finde(STILE, {korn: "plakat", linie: "pop", marker: "bento"}[e.id]) || STILE.find(s => s.z.fx.includes(e.id)), v = schatten(d);
const zs = pruefe({...s.z, st: s.id, he: "plakat", fx: [e.id], d: 20});
v.css.textContent = baueCSS(zs) + (e.id === "parallax" ? ".hero .bild{display:block}.hero .bild path,.hero .bild circle{fill:var(--akzent)}" : "") + DEMOCSS;
setzHTML(v.inhalt, `<div class="seite">${DEMOS[e.demo](e)}</div>`);
$$("a", v.root).forEach(a => a.tabIndex = -1);
v.effekte([e.id]);
if (e.id === "einblenden") d.addEventListener("pointerenter", () => { $$(".karte", v.root).forEach(k => k.classList.remove("kommt")); v.effekte([e.id]); });
});



setzHTML($("#hblist"), HANDBUCH.map(e => `<details class="hb" id="${e.anchor}"><summary><span>${esc(e.id.replace("—", " "))}</span><b>${esc(e.title)}</b><span>${e.zone}</span><span class="${e.sev}">${e.sev}</span></summary><div>${KUNDE ? `<section class="ganz"><h4>Was passieren kann</h4><p>${esc(e.risk)}</p></section>` : ""}${""}</div></details>`).join(""));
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



const leer = () => ({branche: "", wirkung: "", zweck: "", slogan: "", logofarbe: true, name: "", ziel: "", termin: "", wer: "", mail: "", tel: "", weg: "", funktionen: ["kontakt"]});
const text = w => typeof w === "string" ? w : "";
var ABLAGEN = {webspace: "normaler Webspace", cloudflare: "Cloudflare, ohne PHP"};
function pruefeBrief(b) { const l = leer(); return b ? {branche: finde(BRANCHEN, b.branche)?.id || "", wirkung: finde(WIRKUNGEN, b.wirkung)?.id || "", zweck: finde(ZIELE, b.zweck)?.id || "", slogan: text(b.slogan).slice(0, 60), logofarbe: b.logofarbe !== false, name: text(b.name), ziel: text(b.ziel), termin: text(b.termin), wer: text(b.wer), mail: text(b.mail), tel: text(b.tel), weg: ["kauf", "angebot"].includes(b.weg) ? b.weg : "", ablage: b.ablage in ABLAGEN ? b.ablage : l.ablage, funktionen: FUNKTIONEN.map(f => f.id).filter(f => (b.funktionen || l.funktionen).includes(f))} : l; }
var brief = pruefeBrief(holeJSON("handbuch-briefing"));
$("#b-funktionen").innerHTML = FUNKTIONEN.map(f => `<button type="button" data-funktion="${f.id}">${f.name}</button>`).join("");


function posten() {
const p = ANBIETER.preise || {}, w = x => Number.isFinite(x) ? x : null, seiten = WEB.seiten.map(s => s.n);
if (brief.weg === "kauf") return [{name: `Fertige Webseite als Code, Stil ${finde(STILE, z.st).name}. Seiten: ${seiten.join(", ")}`, menge: 1, einzel: w(p.code)}];
return [{name: `Webseite im Stil ${finde(STILE, z.st).name}`, menge: 1, einzel: w(p.grund)}, {name: "Seiten: " + seiten.join(", "), menge: seiten.length, einzel: w(p.seite)}, {name: "Effekte: " + z.fx.map(f => finde(EFFEKTE, f).name).join(", "), menge: z.fx.length, einzel: w(p.effekt)},
...brief.funktionen.map(f => ({name: finde(FUNKTIONEN, f).name, menge: 1, einzel: w(p.funktion?.[f])}))].filter(x => x.menge);
}
function preis() {
const p = ANBIETER.preise; if (!Number.isFinite(brief.weg === "kauf" ? p?.code : p?.grund)) return null;
const liste = posten().map(x => ({name: /^(Seiten|Effekte):/.test(x.name) ? x.name.split(":")[0] + ": " + x.menge : x.name.split(",")[0], wert: x.einzel === null ? null : x.einzel * x.menge}));
const geld = n => n.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const offen = liste.some(x => x.wert === null), summe = liste.reduce((s, x) => s + (x.wert || 0), 0);
return {kurz: (offen ? "ab " : "") + geld(summe), text: (offen ? "ab " : "") + geld(summe) + (p.hinweis ? " " + p.hinweis : "") + (brief.weg === "kauf" ? "" : ", unverbindlich"), posten: liste.map(x => [x.name, x.wert === null ? "auf Anfrage" : x.wert === 0 ? "enthalten" : geld(x.wert)])};
}
const klein = schatten($("#bau-vorschau")); $("#bau-vorschau").inert = true;
function zeichneBau() {
const s = finde(STILE, z.st), hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf), n = z.fx.length, p = preis();
$("#bau-kurz").textContent = `${s.name}, ${n} ${n === 1 ? "Effekt" : "Effekte"}`;
$("#bau-preis").textContent = p ? p.kurz : "";
if ($("#bau-inhalt").hidden) return;
const zeile = (name, wert, ziel) => `<dt>${name}</dt><dd>${wert}</dd><a href="#${ziel}">Ändern</a>`;
$("#bau-liste").innerHTML = `<dl>${zeile("Seiten", WEB.seiten.map(x => esc(x.n)).join(", "), "studio")}${zeile("Stil", s.name, "stile")}${zeile("Schriften", hf === tf ? hf.name : `${hf.name} und ${tf.name}`, "schriften")}${zeile("Raster", finde(RASTER, z.gr).name, "raster")}${zeile("Effekte", `<span class="marken">${z.fx.map(f => `<button type="button" data-weg="${f}" aria-label="${finde(EFFEKTE, f).name} herausnehmen">${finde(EFFEKTE, f).name}<svg viewBox="0 0 10 10" width="10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button>`).join("") || "Noch keine gewählt"}</span>`, "effekte")}${zeile("Funktionen", brief.funktionen.map(f => finde(FUNKTIONEN, f).name).join(", ") || "Keine", "briefing")}</dl>${p ? `<table>${p.posten.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}<tr><th>${brief.weg === "kauf" ? "Preis" : "Richtpreis"}</th><th>${esc(p.text)}</th></tr></table>` : ""}`;
klein.css.textContent = baueCSS(z); klein.inhalt.innerHTML = baueSeite(z, INHALT, {kurz: true});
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


const auftritt = () => [brief.branche && "Branche: " + finde(BRANCHEN, brief.branche).name, brief.wirkung && "Wirkung: " + finde(WIRKUNGEN, brief.wirkung).name, brief.zweck && "Zweck: " + finde(ZIELE, brief.zweck).name, brief.slogan.trim() && "Slogan: " + brief.slogan.trim(), logo && "Logo: " + (bilderDabei ? "im Anhang" : "vorhanden, Datei folgt"), eigeneFotos().length && `Eigene Fotos: ${eigeneFotos().length}, ${!bilderDabei ? "Dateien folgen" : eigeneFotos().length > 14 ? "14 davon im Anhang" : "im Anhang"}`].filter(Boolean);
const DIREKT = KUNDE && !!ANBIETER.server && /^http/.test(location.protocol); 
let bilderDabei = DIREKT, verkauf = null; 
const eigeneFotos = () => [...new Set(WEB.seiten.flatMap(s => s.teile.flatMap(t => Object.values(t.b))))].filter(id => EIGENE.has(id));
const seitentext = () => punkte(WEB.seiten.map(s => `${s.n}: ${s.teile.map(t => finde(TEILE, t.t).name).join(", ")}`));
const punkte = l => l.map(t => "• " + t).join("\n") || "• noch offen";
function briefText(mit = DIREKT) {
bilderDabei = mit;
const s = finde(STILE, z.st), eigen = rezept(z) !== rezept(ausStil(z.st));
if (KUNDE) return `${brief.weg === "kauf" ? "Bestellung" : "Anfrage"}: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}${brief.weg === "kauf" ? `\n\nWunsch\n• Den Code der Webseite kaufen\n• Läuft auf: ${ABLAGEN[brief.ablage]}` : `

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}`}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}
${brief.weg === "kauf" ? "" : `
Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}
`}
Baukasten
• Stil: ${s.name}${eigen ? ", angepasst" : ""}
• Effekte: ${z.fx.map(f => finde(EFFEKTE, f).name).join(", ") || "keine"}
${preis() ? `• ${brief.weg === "kauf" ? "Preis" : "Richtpreis"}: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
return `Briefing: ${brief.name || "Projekt ohne Namen"}

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}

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

function zeigeBrief(t) { const i = t.search(/(#|entwurf-|rezept-)[\w.-]*~/), j = i < 0 ? t.length : t.slice(i).search(/\s|$/) + i, c = document.createElement("span"); c.className = "lang"; c.textContent = t.slice(i < 0 ? j : i, j); $("#btext").replaceChildren(t.slice(0, i < 0 ? j : i), c, t.slice(j)); }

function zeigeWeg() {
if (!KUNDE) return;
const kauf = brief.weg === "kauf", direkt = kauf && !!verkauf, p = ANBIETER.preise;
$$("[data-nur]").forEach(e => e.hidden = e.dataset.nur !== (kauf ? "kauf" : "angebot"));
$$('[name="weg"]').forEach(r => r.checked = r.value === (kauf ? "kauf" : "angebot"));
$("#kaufpreis").textContent = Number.isFinite(p?.code) ? p.code.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR"}) + (p.hinweis ? " " + p.hinweis : "") : "";
$("#agb-zeile").hidden = !direkt;
$("#b-senden").textContent = direkt ? "Zahlungspflichtig bestellen" : kauf ? "Kauf anfragen" : "Angebot anfordern";
$("#b-was").textContent = direkt ? (verkauf.testbetrieb ? "Testbetrieb: Es wird nichts abgebucht. " : "") + "Du bezahlst auf der gesicherten Seite von Stripe. Danach startet hier der Download." : kauf ? "Noch unverbindlich. Du bekommst eine Rechnung und nach der Zahlung deine Webseite als ZIP-Datei." : "Unverbindlich und kostenlos.";
}
function zeichneBriefing() {
zeigeWeg(); $("#ablage").value = brief.ablage;
const t = briefText(); zeigeBrief(t); zeichneBau();
$$("[data-funktion]").forEach(b => b.setAttribute("aria-pressed", brief.funktionen.includes(b.dataset.funktion)));
}
function aendereBrief(teil) { brief = pruefeBrief({...brief, ...teil}); merke("handbuch-briefing", brief); if (["name", "slogan", "branche", "wirkung", "zweck", "logofarbe"].some(k => k in teil)) zeichneInhalt(); zeichneBriefing();  }
$("#ablage").addEventListener("change", e => aendereBrief({ablage: e.target.value}));
const EINGABEN = {name: "#b-name", slogan: "#s-slogan", ziel: "#b-ziel", termin: "#b-termin", ...(KUNDE && {wer: "#b-wer", mail: "#b-mail2", tel: "#b-tel"})};
const fuelle = () => { for (const k in EINGABEN) $(EINGABEN[k]).value = brief[k]; $("#s-name").value = brief.name; };
for (const k in EINGABEN) $(EINGABEN[k]).addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); aendereBrief({[k]: e.target.value}); if (k === "name") $("#s-name").value = brief.name; });
$("#bform").addEventListener("click", e => {
const f = e.target.closest("[data-funktion]");
if (f) aendereBrief({funktionen: wechsle(brief.funktionen, f.dataset.funktion)});
});
$("#bform").addEventListener("submit", e => e.preventDefault());
$("#b-leeren").addEventListener("click", () => { aendereBrief({...leer(), branche: brief.branche, wirkung: brief.wirkung, zweck: brief.zweck, slogan: brief.slogan, logofarbe: brief.logofarbe}); fuelle(); });
$("#b-laden").addEventListener("click", () => ladeText($("#btext").textContent, "briefing.txt"));
fuelle();


var logo = (l => l && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(l.url) && /^[0-9a-f]{6}$/.test(l.ton) ? {url: l.url, ton: l.ton, farbe: /^[0-9a-f]{6}$/.test(l.farbe) ? l.farbe : null} : null)(holeJSON("handbuch-logo"));
const knoepfe = (ort, liste) => $(ort).innerHTML = liste.map(e => `<button type="button" data-wert="${e.id}">${e.name}</button>`).join("");
knoepfe("#s-branche", BRANCHEN); knoepfe("#s-wirkung", WIRKUNGEN); knoepfe("#s-zweck", ZIELE);

function vorschlaege() {
const punkteFuer = (liste, id, gewicht) => { const n = liste ? liste.indexOf(id) : -1; return n < 0 ? 0 : gewicht - n; };
const b = finde(BRANCHEN, brief.branche), w = finde(WIRKUNGEN, brief.wirkung), ziel = finde(ZIELE, brief.zweck);
const rang = b || w ? STILE.map(s => [s.id, punkteFuer(b?.stile, s.id, 5) + punkteFuer(w?.stile, s.id, 7)]).sort((x, y) => y[1] - x[1]).map(x => x[0]) : ["swiss", "organisch", "kino"];
return rang.slice(0, 3).map((id, n) => { const s = ausStil(id); if (ziel?.raster[n]) s.gr = ziel.raster[n]; return mitLogofarbe(s); });
}
$("#entwuerfe").innerHTML = [1, 2, 3].map(n => `<article><button type="button" class="probe" data-entwurf="${n - 1}"><div></div></button><h3></h3></article>`).join("");
const entwuerfe = $$("[data-entwurf]").map(b => { b.firstElementChild.inert = true; probenmass.observe(b); return {b, v: schatten(b.firstElementChild)}; });
let probenuhr;

function oeffneWeb(w) { if (!w) return; WEB = w.web; seiteNr = 0; wahl = -1; aendereBrief({name: w.name, slogan: w.slogan, branche: w.branche}); fuelle(); }
function zeichneInhalt() {
if (!WEB?.frei) { 
const neu = vorlageWeb(brief); if (JSON.stringify(neu) !== JSON.stringify(WEB)) { WEB = neu; seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; if (verlauf[stelle]) verlauf[stelle].web = WEB; }
}
INHALT = {name: brief.name.trim(), slogan: brief.slogan.trim(), branche: brief.branche, logo};
for (const k of ["branche", "wirkung", "zweck"]) $$(`#s-${k} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.wert === brief[k]));
$("#s-slogan").placeholder = finde(BRANCHEN, brief.branche)?.slogan || "Ein kurzer Satz";
$("#s-logobild").hidden = $("#s-logoweg").hidden = !logo; $("#s-logotext").textContent = logo ? "Anderes Logo" : "Logo auswählen";
$("#s-logobild").innerHTML = logo ? `<img src="${logo.url}" alt="Dein Logo">` : "";
$("#s-farbzeile").hidden = !logo?.farbe; $("#s-logofarbe").checked = brief.logofarbe;
maleEntwuerfe(); frischeProben(250); zeichne();
}
function maleEntwuerfe() {
vorschlaege().forEach((s, n) => {
const {b, v} = entwuerfe[n], name = finde(STILE, s.st).name;
v.css.textContent = baueCSS(s); v.inhalt.innerHTML = baueSeite(s, INHALT, {kurz: true}); b.setAttribute("aria-label", `Entwurf ${name} übernehmen`); b.parentElement.lastElementChild.textContent = name;
});
}

function frischeProben(warte) { clearTimeout(probenuhr); probenuhr = setTimeout(() => { maleEntwuerfe(); proben.forEach(f => f()); }, warte); }
$("#start").addEventListener("click", e => {
const w = e.target.closest("[data-wert]"), en = e.target.closest("[data-entwurf]");
if (en) { setze(vorschlaege()[en.dataset.entwurf]); merkeWahl(); zumStudio("Entwurf übernommen, jetzt kannst du ihn anpassen"); }
if (!w) return;
const k = w.parentElement.id.slice(2), wert = brief[k] === w.dataset.wert ? "" : w.dataset.wert, teil = {[k]: wert};
if (k === "zweck") { 
const alt = finde(ZIELE, brief.zweck), neu = finde(ZIELE, wert);
teil.funktionen = [...brief.funktionen.filter(x => !alt?.funktionen.includes(x) || x === "kontakt"), ...(neu?.funktionen || [])];
}
aendereBrief(teil);
});

$("#s-slogan").addEventListener("input", () => { const i = WEB.seiten[0].teile.findIndex(t => t.t === "kopfbild"); if (i >= 0 && "h" in WEB.seiten[0].teile[i].x) bauWeb(w => { delete w.seiten[0].teile[i].x.h; }); });
$("#s-name").addEventListener("input", e => { aendereBrief({name: e.target.value}); $("#b-name").value = brief.name; });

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


if (KUNDE) {
const BESTELLUNG = "handbuch-bestellung", knopf = $("#b-senden");
const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; const el = feld === "agb" ? $("#b-agb") : feld && $(EINGABEN[feld]); if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } };
const verweis = (text, ziel) => { const l = document.createElement("a"); l.href = ziel; l.target = "_blank"; l.rel = "noopener"; l.textContent = text; return l; };
$("#agb-text").append("Ich akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), " und möchte die Dateien sofort nach der Zahlung bekommen. Mir ist klar, dass mein ", verweis("Widerrufsrecht", ANBIETER.widerruf || "#"), " damit erlischt.");
$("#b-agb").addEventListener("change", e => { e.target.removeAttribute("aria-invalid"); fehler(""); });
if (ANBIETER.datenschutz) $("#b-hinweis").append(" Wie deine Angaben verarbeitet werden, steht in der ", verweis("Datenschutzerklärung", ANBIETER.datenschutz), ".");
$$('[name="weg"]').forEach(r => r.addEventListener("change", () => { fehler(""); $("#b-ersatz").hidden = true; aendereBrief({weg: r.value}); }));


function ersatz(grund) {
const e = $("#b-ersatz"), text = briefText(false); e.hidden = false;
e.innerHTML = `<p><b>${esc(grund)}</b> Deine Angaben sind noch da. ${ANBIETER.mail ? "Du kannst sie über dein Mailprogramm schicken." : "Du kannst sie kopieren oder als Datei sichern."}${logo || eigeneFotos().length ? " Logo und eigene Fotos hängst du bitte selbst an." : ""}</p><div class="knoepfe">${ANBIETER.mail ? `<a class="knopf" id="b-mail" target="_blank" rel="noopener">Im Mailprogramm öffnen</a>` : ""}<button type="button" class="knopf leer" id="b-kopie">Anfrage kopieren</button><button type="button" class="knopf leer" id="b-sichern">Als Datei sichern</button></div>`;
if (ANBIETER.mail) {

const lang = encodeURIComponent(text).length > 1800;
$("#b-mail").href = `mailto:${ANBIETER.mail}?subject=${encodeURIComponent("Anfrage: " + (brief.name || "neue Webseite"))}&body=${encodeURIComponent(lang ? "Bitte hier einfügen, die Anfrage ist schon kopiert (Strg+V, auf dem Mac Cmd+V):\n\n" : text)}`;
if (lang) $("#b-mail").addEventListener("click", () => kopiere(text, "Kopiert. Füge den Text jetzt in die Mail ein."));
}
$("#b-kopie").addEventListener("click", () => kopiere(text));
$("#b-sichern").addEventListener("click", () => ladeText(text, "anfrage.txt"));
e.scrollIntoView({block: "nearest"});
}
function danke(nummer, kauf, ohneBilder) {
const d = $("#b-danke"); $("#bform").hidden = true; d.hidden = false;
d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Deine ${kauf ? "Kaufanfrage" : "Anfrage"} ist verschickt.</h3><p>${kauf ? "Die Rechnung" : "Das Angebot"} bekommst du an <b>${esc(brief.mail)}</b>. ${kauf ? "Nach der Zahlung kommt deine Webseite als ZIP-Datei. " : ""}Deine Vorgangsnummer ist <b>${esc(nummer)}</b>.</p>${ohneBilder ? `<p><b>${logo ? "Logo und Fotos waren" : "Deine Fotos waren"} zu groß und fehlen in der Anfrage.</b> Schick sie bitte einfach als Antwort auf die nächste Mail.</p>` : ""}<p>Dein Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
$("button", d).addEventListener("click", () => { d.hidden = true; $("#bform").hidden = false; $("#b-name").focus(); });
d.focus({preventScroll: true}); d.scrollIntoView({block: "center"});
}


const entwurf = () => ({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", ablage: brief.ablage, logo, fotos: eigeneFotos()});
const ausText64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function sende(weg, felder, bilder) {
const {logo: l, fotos = []} = bilder || {}, f = new FormData(); f.append("felder", JSON.stringify(felder));
if (l) f.append("bild", new Blob([ausText64(l.url.split(",")[1])], {type: "image/png"}), "logo.png");
for (const id of fotos) if (EIGENE.has(id)) f.append("bild", EIGENE.get(id).blob, id + ".jpg");

return fetch(ANBIETER.server + weg, {method: "POST", headers: {"X-Baukasten": "1"}, body: f, signal: AbortSignal.timeout?.(90000)});
}
async function schicke(weg, felder, e) {
const auf = async mit => {
const r = await sende(weg, {...felder, wer: brief.wer, mail: brief.mail, weg: brief.weg, projekt: brief.name || "neue Webseite", text: briefText(!!mit), firma2: $("#b-firma2").value}, mit);
return {status: r.status, ...await r.json().catch(() => ({}))};
};
const bilder = e.logo || e.fotos.length ? e : null, r = await auf(bilder);

return bilder && weg === "anfrage" && [400, 413].includes(r.status) ? {...await auf(null), ohneBilder: true} : r;
}
knopf.addEventListener("click", async () => {
fehler(""); $("#b-ersatz").hidden = true;
const kauf = brief.weg === "kauf", direkt = kauf && !!verkauf;
if (!brief.wer.trim()) return fehler("Bitte trage deinen Namen ein.", "wer");
if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler(`Bitte prüfe deine E-Mail-Adresse, dorthin ${kauf ? "geht die Rechnung" : "kommt das Angebot"}.`, "mail");
if (direkt && !$("#b-agb").checked) return fehler("Bitte bestätige die Bedingungen.", "agb");
if (eigeneFotos().length > 24) return fehler("Bitte nimm höchstens 24 eigene Fotos.");
if (!DIREKT) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
knopf.disabled = true; knopf.textContent = direkt ? "Weiter zur Zahlung" : "Wird gesendet";
try {
await eigeneDa;
if (direkt) {
const auftrag = {...entwurf(), zeit: Date.now()};
merke(BESTELLUNG, auftrag);
const gesichert = auftrag.fotos.length ? await lager("readonly", s => s.getAllKeys()) || [] : [];
if (holeJSON(BESTELLUNG)?.zeit !== auftrag.zeit || !auftrag.fotos.every(f => gesichert.includes(f))) { localStorage.removeItem(BESTELLUNG); ersatz("Dein Browser merkt sich nichts, vielleicht ist es ein privates Fenster. Der Kauf braucht das für den Download."); }
else {
const r = await schicke("bestellen", {entwurf: auftrag.entwurf, ton: auftrag.ton, ablage: auftrag.ablage, zustimmung: true}, auftrag);
if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {...auftrag, sitzung: r.sitzung, nummer: r.nummer, url: r.url}); location.assign(r.url); return; }
localStorage.removeItem(BESTELLUNG);
if (r.status === 422) fehler(r.fehler, r.feld); else ersatz(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
}
} else {
const r = await schicke("anfrage", {}, entwurf());
if (r.ok) danke(r.nummer, kauf, r.ohneBilder);
else if (r.status === 422) fehler(r.fehler, r.feld);
else ersatz(r.fehler || "Der direkte Versand ist gerade nicht erreichbar.");
}
} catch { ersatz("Der direkte Versand ist gerade nicht erreichbar."); }
knopf.disabled = false; zeigeWeg();
});


const kasten = $("#b-bestellung");
function zeigeKasten(titel, text, knoepfe) {
kasten.hidden = false; kasten.innerHTML = `<h3>${esc(titel)}</h3><p>${esc(text)}</p><div class="knoepfe"></div>`;
for (const [name, tu, voll] of knoepfe) { const b = document.createElement("button"); b.type = "button"; b.className = "knopf" + (voll ? "" : " leer"); b.textContent = name; b.addEventListener("click", tu); kasten.lastElementChild.append(b); }
}
const verwerfe = () => { localStorage.removeItem(BESTELLUNG); kasten.hidden = true; };
async function hole(b) {
zeigeKasten("Einen Moment", "Deine Zahlung wird geprüft.", []); kasten.scrollIntoView({block: "center", behavior: "instant"});
const nochmal = ["Noch einmal prüfen", () => hole(b), true];
try {
await eigeneDa;
if (b.fotos?.some(id => !EIGENE.has(id))) return zeigeKasten(`Bestellung ${b.nummer}`, "Dieser Browser hat deine eigenen Fotos inzwischen gelöscht. Melde dich kurz mit der Bestellnummer, dann bekommst du deine Webseite zugeschickt.", []);
const a = await sende("abholen", {sitzung: b.sitzung, entwurf: b.entwurf, ton: b.ton, ablage: b.ablage}, b), r = a.ok ? {ok: true} : await a.json();
if (r.verfallen) return zeigeKasten(`Bestellung ${b.nummer} ist abgelaufen`, "Es wurde nichts abgebucht. Dein Entwurf ist noch da, du kannst ihn neu bestellen.", [["Schließen", verwerfe]]);
if (!r.ok) return zeigeKasten(`Bestellung ${b.nummer}`, r.fehler || "Der Server antwortet gerade nicht.", [...(r.offen ? [["Weiter zur Zahlung", () => location.assign(b.url), true], ["Bestellung verwerfen", verwerfe]] : [nochmal])]);
const zip = await a.blob(), los = () => lade(zip, "webseite.zip"); los();
merke(BESTELLUNG, {...b, geliefert: true});
zeigeKasten("Danke, deine Webseite ist fertig", `Bestellung ${b.nummer}. Die ZIP-Datei enthält ${+a.headers.get("X-Seiten")} Seiten mit allen Bildern und Schriften. Wie du sie online stellst, steht in der Datei LIESMICH.txt.`, [["ZIP noch einmal laden", los, true], ["Weiter am Entwurf arbeiten", () => { kasten.hidden = true; $("#studio").scrollIntoView(); }]]);
kasten.focus({preventScroll: true});
} catch { zeigeKasten(`Bestellung ${b.nummer}`, "Der Server antwortet gerade nicht. Deine Bestellung ist gespeichert.", [nochmal]); }
}
addEventListener("load", async () => {
if (!DIREKT) return;
const p = new URLSearchParams(location.search), bezahlt = p.get("bezahlt"), b = holeJSON(BESTELLUNG);
if (bezahlt || p.has("abgebrochen")) { p.delete("bezahlt"); p.delete("abgebrochen"); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "") + location.hash); }
if (b?.sitzung && b.geliefert && !bezahlt) {
if (Date.now() - b.zeit > 30 * 864e5) verwerfe();
else zeigeKasten(`Deine Bestellung ${b.nummer}`, "Du kannst deine gekaufte Webseite 30 Tage lang noch einmal laden.", [["ZIP laden", () => hole(b), true], ["Ausblenden", () => { kasten.hidden = true; }]]);
} else if (b?.sitzung) hole(b);
else if (bezahlt) zeigeKasten("Deine Bestellung liegt in einem anderen Browser", "Öffne diese Seite in dem Browser, in dem du bestellt hast. Dort startet der Download. Geht das nicht, melde dich kurz, dann bekommst du die Dateien.", []);
try {
const r = await (await fetch(ANBIETER.server + "status")).json();
if (r.kauf && ANBIETER.agb && ANBIETER.widerruf) { verkauf = r; ANBIETER.preise = {...ANBIETER.preise, code: r.preis, waehrung: r.waehrung}; zeichneBriefing(); }
} catch {}
});
}


if (KUNDE) { const r = [["Impressum", ANBIETER.impressum], ["Datenschutz", ANBIETER.datenschutz]].filter(x => x[1]); r.forEach(([t, u], n) => { const l = document.createElement("a"); l.href = u; l.textContent = t; $("#recht").append(n ? ", " : "", l); }); $("#recht").hidden = !r.length; }
$("#anbieter").textContent = KUNDE ? "Web-Baukasten" : "Werkstatt, nur für dich";

if (ANBIETER.name) { $("#markenname").textContent = ANBIETER.name; const a = $("#anbieter"); a.textContent = "Ein Angebot von "; const l = document.createElement(ANBIETER.webseite ? "a" : "span"); if (ANBIETER.webseite) l.href = ANBIETER.webseite; l.textContent = ANBIETER.name; a.append(l); }
if (window.DATEIEN) $('a[href="fonts/LIZENZEN.txt"]').href = "https://openfontlicense.org";
if (new URLSearchParams(location.search).get("nur") === "studio") document.documentElement.classList.add("nur-studio");

const gemerkt = hole("ki-sec-theme"); if (/^(dark|light)$/.test(gemerkt)) document.documentElement.dataset.theme = gemerkt;
$("#thema").addEventListener("click", () => {
const d = document.documentElement, dunkel = d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
d.dataset.theme = dunkel ? "light" : "dark"; merke("ki-sec-theme", d.dataset.theme);
});


if (!RUHIG) {
const tief = $$(".tief"); let wartet = false;
const los = () => { wartet = false; for (const t of tief) { const r = t.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) continue; const p = t.closest(".auftakt") ? Math.min(1, scrollY / innerHeight) * -1 : (r.top + r.height / 2) / innerHeight - .5; t.style.setProperty("--t", (Math.max(-1, Math.min(1, p)) * Math.min(26, innerWidth / 55)).toFixed(1)); } };
addEventListener("scroll", () => { if (!wartet) { wartet = true; requestAnimationFrame(los); } }, {passive: true}); los();
addEventListener("pointermove", e => { if (e.pointerType === "mouse") { const x = ((e.clientX / innerWidth - .5) * 18 * Math.min(1, innerWidth / 1200)).toFixed(1); for (const t of tief) t.style.setProperty("--mx", x); } }, {passive: true});
}
const kapitelwache = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) $$(".leiste nav a").forEach(a => { if (a.getAttribute("href") !== "#" + e.target.id) return a.removeAttribute("aria-current"); a.setAttribute("aria-current", "true"); a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 60; }); }), {rootMargin: "-40% 0px -55% 0px"});
$$("main>section[id]").forEach(s => kapitelwache.observe(s));

if (EINGEBETTET) document.addEventListener("click", e => {

const l = e.target.closest('a[href^="#"]'); if (!l) return;
e.preventDefault(); document.getElementById(l.getAttribute("href").slice(1))?.scrollIntoView();
});
function oeffneAnker() {
const h = location.hash.slice(1), r = ausRezept(h);
if (/^(rezept|entwurf)-/.test(h)) { if (r) { oeffneWeb(ausWebCode(h)); setze(r); merkeWahl(); zumStudio("Entwurf aus dem Link geladen"); } else melde("Dieser Link enthält keinen gültigen Entwurf"); return; }
const d = /^f-\d\d$/.test(h) && document.getElementById(h);
if (d) { if (d.hidden) { gewaehlt.clear(); $$("[data-f]").forEach(b => b.setAttribute("aria-pressed", "false")); $("#hbsuche").value = $("#hbzone").value = ""; $("#hbkritisch").checked = false; filtere(); } d.open = true; d.scrollIntoView(); }
}
addEventListener("hashchange", oeffneAnker);
$$("#breiten button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.b === breite));
zeichneSchriften(); zeichneRaster(); zeichneInhalt(); sichere(); zeichne(); passeAn(); oeffneAnker();
eigeneDa = ladeEigene();
}
