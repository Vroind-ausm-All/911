const SCHRIFTEN = [
{id:"intertight",  name:"Inter Tight",      datei:"inter-tight",      min:100,max:900, art:"Grotesk", ersatz:"Helvetica, Arial, sans-serif", kursiv:true,   paar:"newsreader"},
{id:"archivo",     name:"Archivo",          datei:"archivo",          min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif", kursiv:true,   paar:"sourceserif"},
{id:"hanken",      name:"Hanken Grotesk",   datei:"hanken-grotesk",   min:100,max:900, art:"Grotesk", ersatz:"Arial, sans-serif", kursiv:true,   paar:"fraunces"},
{id:"manrope",     name:"Manrope",          datei:"manrope",          min:200,max:800, art:"Grotesk", ersatz:"Arial, sans-serif",   paar:"instrument"},
{id:"spacegrotesk",name:"Space Grotesk",    datei:"space-grotesk",    min:300,max:700, art:"Grotesk", ersatz:"Arial, sans-serif",   paar:"jetbrains"},
{id:"syne",        name:"Syne",             datei:"syne",             min:400,max:800, art:"Display", ersatz:"Arial, sans-serif",   paar:"hanken"},
{id:"unbounded",   name:"Unbounded",        datei:"unbounded",        min:200,max:900, art:"Display", ersatz:"Arial Black, sans-serif",   paar:"manrope"},
{id:"bigshoulders",name:"Big Shoulders",    datei:"big-shoulders",    min:100,max:900, art:"Display", ersatz:"Impact, sans-serif",   paar:"intertight"},
{id:"anton",       name:"Anton",            datei:"anton",            min:400,max:400, art:"Display", ersatz:"Impact, sans-serif",   paar:"newsreader"},
{id:"fraunces",    name:"Fraunces",         datei:"fraunces",         min:100,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,   paar:"hanken"},
{id:"playfair",    name:"Playfair Display", datei:"playfair-display", min:400,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,   paar:"sourceserif"},
{id:"sourceserif", name:"Source Serif 4",   datei:"source-serif-4",   min:200,max:900, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,   paar:"playfair"},
{id:"newsreader",  name:"Newsreader",       datei:"newsreader",       min:200,max:800, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,   paar:"anton"},
{id:"instrument",  name:"Instrument Serif", datei:"instrument-serif", min:400,max:400, art:"Serife",  ersatz:"Georgia, serif", kursiv:true,   paar:"manrope"},
{id:"jetbrains",   name:"JetBrains Mono",   datei:"jetbrains-mono",   min:100,max:800, art:"Mono",    ersatz:"Menlo, Consolas, monospace", kursiv:true,   paar:"spacegrotesk"},
{id:"caveat",      name:"Caveat",           datei:"caveat",           min:400,max:700, art:"Handschrift", ersatz:"cursive",   paar:"hanken"}
];


const RASTER = [
{id:"spalten", fest:false,   
css:z=>`.raster{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--raum)}\n.raster>*{grid-column:span ${12/z.sp}}`},
{id:"auto", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:var(--raum)}`},
{id:"bento", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(15rem,auto);gap:var(--raum)}\n.raster>:nth-child(6n+1){grid-column:span 2;grid-row:span 2}\n.raster>:nth-child(6n+2),.raster>:nth-child(6n+5),.raster>:nth-child(6n){grid-column:span 2}\n.raster .bild{flex:1 1 7rem;aspect-ratio:auto;min-height:0}`},
{id:"magazin", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:first-child{grid-column:span 2;grid-row:span 2}\n.raster>:first-child .bild{flex:1;aspect-ratio:auto}`},
{id:"asym", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum)}\n.raster>:nth-child(4n+1),.raster>:nth-child(4n){grid-column:span 2}\n.raster .bild{aspect-ratio:auto;height:15rem}`},
{id:"split", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}\n.raster>*{border-radius:0}`},
{id:"modul", fest:false,   
css:z=>`.raster{display:grid;grid-template-columns:repeat(${z.sp},minmax(0,1fr));gap:3px}\n.raster>*{aspect-ratio:1;border-radius:0}\n.raster .bild{flex:1;aspect-ratio:auto;min-height:0}\n.raster p{display:none}`},
{id:"mauer", fest:false,   
css:z=>`.raster{columns:${z.sp};column-gap:var(--raum)}\n.raster>*{break-inside:avoid;margin-bottom:var(--raum);height:auto}\n.raster>:nth-child(3n+1) .bild{aspect-ratio:4/5}\n.raster>:nth-child(3n) .bild{aspect-ratio:1}`},
{id:"versatz", fest:true,   
css:()=>`.raster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--raum);padding-bottom:calc(var(--raum)*2.5)}\n.raster>:nth-child(3n+2){translate:0 calc(var(--raum)*2.5)}`},
{id:"reihe", fest:true,   
css:()=>`.raster{display:flex;gap:var(--raum);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:1rem}\n.raster>*{flex:0 0 min(82%,21rem);height:auto;scroll-snap-align:start}`}
];


const EFFEKTE = [
{id:"heben", gruppe:"Hover", demo:"karte",  
css:`.karte{transition:translate .35s ease,box-shadow .35s ease}\n.karte:hover{translate:0 -8px;box-shadow:0 22px 40px -20px color-mix(in srgb,var(--tinte) 60%,transparent)}`},
{id:"zoom", gruppe:"Hover", demo:"karte",  
css:`.karte .bild :is(svg,img){transition:scale .6s cubic-bezier(.2,.7,.2,1)}\n.karte:hover .bild :is(svg,img){scale:1.09}`},
{id:"invert", gruppe:"Hover", demo:"karte",  
css:`.karte{transition:background-color .2s,color .2s}\n.karte:hover{background:var(--tinte);color:var(--papier)}\n.karte:hover p{color:inherit}`},
{id:"kippen", gruppe:"Hover", demo:"karte",  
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
{id:"linie", gruppe:"Hover", demo:"links",  
css:`.kopf nav a,.verweis{background:linear-gradient(var(--akzent),var(--akzent)) 0 100%/0 2px no-repeat;transition:background-size .35s ease;text-decoration:none}\n.verweis{background-size:35% 2px}\n.kopf nav a:hover,.verweis:hover,.karte:hover .verweis{background-size:100% 2px}`},
{id:"fluten", gruppe:"Hover", demo:"knopf",  
css:`.knopf{position:relative;overflow:hidden;isolation:isolate}\n.knopf::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--tinte);translate:0 101%;transition:translate .35s ease}\n.knopf:hover{color:var(--papier)}\n.knopf:hover::before{translate:0 0}`},
{id:"parallax", gruppe:"Scrollen", demo:"scroll",  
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
{id:"einblenden", gruppe:"Scrollen", demo:"scroll",  
css:`.wartet{opacity:0}\n.kommt{animation:auf .7s cubic-bezier(.2,.7,.2,1)}\n@keyframes auf{from{opacity:0;transform:translateY(34px)}}`,
js:function(root, stop){
if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
const io = new IntersectionObserver(liste => liste.forEach(e => {
if (e.isIntersecting) { e.target.classList.replace("wartet", "kommt"); io.unobserve(e.target); }
}), {threshold: .12});
for (const k of root.querySelectorAll(".karte, .zitat blockquote, .galerie>*, .schritte>*")) { k.classList.add("wartet"); io.observe(k); }
if (stop) stop.addEventListener("abort", () => io.disconnect());
}},
{id:"echo", gruppe:"Schrift", demo:"titel",  
css:`h1{position:relative;isolation:isolate}\nh1::before{content:attr(data-text);content:attr(data-text)/"";position:absolute;inset:0;z-index:-1;translate:.05em .06em;color:transparent;-webkit-text-stroke:.012em var(--akzent)}`},
{id:"marker", gruppe:"Schrift", demo:"titel",  
css:`h1 span,h2 span{background:linear-gradient(color-mix(in srgb,var(--akzent) 45%,transparent) 0 0) 0 82%/100% .32em no-repeat;box-decoration-break:clone;-webkit-box-decoration-break:clone}`},
{id:"korn", gruppe:"Fläche", demo:"flaeche",  
css:`.seite::after{content:"";position:absolute;inset:0;z-index:9;pointer-events:none;opacity:.17;mix-blend-mode:hard-light;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}`},
{id:"licht", gruppe:"Fläche", demo:"flaeche",  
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
{id:"glas", gruppe:"Fläche", demo:"karte",  
css:`.seite{background:radial-gradient(38rem at 12% 8%,color-mix(in srgb,var(--akzent) 55%,transparent),transparent 70%),radial-gradient(44rem at 95% 42%,color-mix(in srgb,var(--akzent) 38%,var(--flaeche)),transparent 70%),radial-gradient(40rem at 20% 92%,color-mix(in srgb,var(--akzent) 45%,transparent),transparent 70%),var(--papier)}\n.karte,.kopf{background:color-mix(in srgb,var(--flaeche) 68%,transparent);-webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5);border:1px solid color-mix(in srgb,var(--flaeche) 75%,transparent)}`},
{id:"laufband", gruppe:"Fläche", demo:"band",  
css:`.band{overflow:hidden;background:var(--akzent);color:var(--auf-akzent);font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);padding:.7em 0;white-space:nowrap}\n.band div{display:inline-block;animation:zug 26s linear infinite}\n.band:hover div{animation-play-state:paused}\n.band span{padding-inline:.9em}\n@keyframes zug{to{transform:translateX(-50%)}}`}
];


const STILE = [
{id:"swiss",   
z:{hf:"intertight",tf:"intertight",gr:"spalten",he:"geteilt",fx:["linie","parallax"],p:"ffffff",i:"111114",a:"e2001a",f:"f0f0ed",r:0,d:24,b:17,q:1.4,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"sw"}},
{id:"editorial",   
z:{hf:"playfair",tf:"sourceserif",gr:"magazin",he:"zentriert",fx:["zoom","linie"],p:"ffffff",i:"1b1b1d",a:"1f3d8a",f:"eceff6",r:0,d:28,b:18,q:1.38,w:500,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"brutal",   
z:{hf:"spacegrotesk",tf:"jetbrains",gr:"versatz",he:"plakat",fx:["invert","laufband"],p:"ffe500",i:"000000",a:"1a3cff",f:"ffffff",r:0,d:24,b:15,q:1.42,w:700,up:1,bw:3,sh:"hart",sp:3,fo:"duo"}},
{id:"bento",   
z:{hf:"manrope",tf:"manrope",gr:"bento",he:"zentriert",fx:["zoom","heben"],p:"eeeef1",i:"17171a",a:"0a5cff",f:"ffffff",r:28,d:18,b:16,q:1.34,w:700,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"glas",   
z:{hf:"hanken",tf:"hanken",gr:"auto",he:"geteilt",fx:["glas","heben"],p:"e6ecff",i:"101a3a",a:"3d5bff",f:"ffffff",r:22,d:24,b:17,q:1.36,w:600,up:0,bw:0,sh:"weich",sp:3,fo:"natur"}},
{id:"terminal",   
z:{hf:"jetbrains",tf:"jetbrains",gr:"modul",he:"geteilt",fx:["licht","linie"],p:"0a0f0c",i:"d3f5dc",a:"4dff7c",f:"121b15",r:0,d:20,b:15,q:1.28,w:600,up:0,bw:1,sh:"keine",sp:3,fo:"duo"}},
{id:"kino",   
z:{hf:"bigshoulders",tf:"intertight",gr:"reihe",he:"voll",fx:["korn","parallax","zoom"],p:"100e0e",i:"f6efe8",a:"ff6a2b",f:"1e1a19",r:4,d:26,b:17,q:1.48,w:800,up:1,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"organisch",   
z:{hf:"fraunces",tf:"hanken",gr:"mauer",he:"geteilt",fx:["einblenden","heben"],p:"f2f5ea",i:"22301d",a:"3f7030",f:"dde8ca",r:36,d:24,b:17,q:1.36,w:400,up:0,bw:0,sh:"keine",sp:3,fo:"natur"}},
{id:"pop",   
z:{hf:"unbounded",tf:"manrope",gr:"asym",he:"geteilt",fx:["kippen","laufband"],p:"ffd1e8",i:"1b1038",a:"d4124a",f:"fff27a",r:20,d:24,b:16,q:1.32,w:800,up:0,bw:3,sh:"hart",sp:3,fo:"natur"}},
{id:"plakat",   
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

{id:"feier",    name:"Hochzeit, Feier",    privat:true, still:true, beispiel:"Lorem und Ipsum", stile:["organisch","editorial","kino","pop"], slogan:"Wir feiern, und Sie sind dabei", knopf:["Zusagen","Zum Ablauf"], h2:"Gut zu wissen", karten:["Anreise","Übernachten","Essen","Kinder","Musik","Geschenke"],
fotos:["boot","torte","gastraum","waldweg","cafe","duenen","kueste","nebel","fruehstueck"], eigen:{ablauf:["Der Tag","Ankommen","Trauung","Essen","Tanzen"], zeiten:["Wann und wo","Trauung","Empfang","Feier"], ort:["So finden Sie hin","Gutshof Lorem\nMusterstraße 1\n12345 Musterstadt"], fragen:["Was ziehe ich an?","Wo kann ich schlafen?","Sind Kinder dabei?","Was wünschen Sie sich?"], kontakt:"Sind Sie dabei?", betreff:"Zusage"},
seiten:[["Ablauf","Ablauf"],["Anfahrt","Anfahrt"],["Zusagen","Kontakt"]], start:["kopfbild","textbild","ablauf","zeiten","galerie","aufruf"], ueber:"Wie alles anfing", ruf:"Feiern Sie mit?"},
{id:"ich",      name:"Bewerbung, über mich", privat:true, beispiel:"Lorem Ipsum", stile:["swiss","editorial","bento","glas"], slogan:"Schön, dass Sie hier sind", knopf:["Schreiben Sie mir","Mein Weg"], h2:"Das kann ich", karten:["Beruf","Projekte","Sprachen","Werkzeuge","Ehrenamt","Freizeit"],
fotos:["schreibtisch","laeufer","buecher","notizbuch","objektiv","wendeltreppe","schreiben"], eigen:{ablauf:["Mein Weg","Schule","Ausbildung","Erste Stelle","Heute"], fragen:["Wann könnte ich anfangen?","Wo möchte ich arbeiten?","Was ist mir wichtig?","Wie erreichen Sie mich?"], kontakt:"Schreiben Sie mir"},
seiten:[["Mein Weg","Ablauf"],["Projekte","Referenzen"],["Kontakt","Kontakt"]], start:["kopfbild","textbild","karten","ablauf","zitat","aufruf"], ueber:"Kurz zu mir", ruf:"Lernen wir uns kennen?"}
];

const PLATZ = {name:"Netlify", url:"https://app.netlify.com/drop", konto:"https://app.netlify.com/", anschrift:"Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA", regeln:"www.netlify.com/privacy"};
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
"Ablauf":     ["titel","ablauf","textbild"],
"Anfahrt":    ["titel","zeiten","fragen"],
"Kontakt":    ["titel","kontakt","zeiten"]
};
const WORTE = {
stil: {
swiss: "klar, streng, geordnet", editorial: "fein, ruhig, elegant", brutal: "roh, kantig, laut", bento: "rund, hell, übersichtlich", glas: "durchscheinend, leicht, kühl",
terminal: "dunkel, leuchtend, präzise", kino: "tief, glühend, groß", organisch: "weich, erdig, warm", pop: "bunt, fröhlich, frech", plakat: "knallig, riesig, direkt"
},
schrift: {
intertight: "nüchtern, klar, eng", archivo: "kräftig, stabil, direkt", hanken: "freundlich, ruhig, offen", manrope: "glatt, rund, modern", spacegrotesk: "eigenwillig, kantig, wach",
syne: "breit, kunstvoll, mutig", unbounded: "weit, kugelig, verspielt", bigshoulders: "schmal, hoch, markant", anton: "laut, dicht, wuchtig", fraunces: "weich, warm, nostalgisch",
playfair: "elegant, fein, festlich", sourceserif: "sachlich, gepflegt, ruhig", newsreader: "klassisch, kompakt, seriös", instrument: "schlank, zart, edel", jetbrains: "gleichmäßig, technisch, kühl", caveat: "handgeschrieben, locker, persönlich"
},
schnitt: {zart: "zart, leicht, leise", schlicht: "schlicht, ruhig, klar", fest: "fest, deutlich, sicher", fett: "satt, laut, kraftvoll", fliessend: "geneigt, fließend, fein", schwung: "geneigt, schwungvoll, stark"},
raster: {
spalten: "gleichmäßig, ruhig, geordnet", auto: "locker, offen, luftig", bento: "gebündelt, lebendig, abwechslungsreich", magazin: "groß beginnend, abgestuft, spannend", asym: "rhythmisch, wechselnd, bewegt",
split: "nahtlos, flächig, entschieden", modul: "dicht, quadratisch, streng", mauer: "verzahnt, natürlich, lebhaft", versatz: "versetzt, beschwingt, leicht", reihe: "gleitend, schmal, handlich"
},
kopf: {geteilt: "ausgewogen, offen, freundlich", zentriert: "ruhig, mittig, gesammelt", voll: "groß, eindringlich, bildstark", plakat: "laut, reduziert, wortstark"},
effekt: {
heben: "leicht, schwebend", zoom: "nah, neugierig", invert: "schlagartig, kontrastreich", kippen: "räumlich, greifbar", linie: "fein, dezent", fluten: "satt, aufsteigend", parallax: "tief, gleitend",
einblenden: "sanft, auftauchend", echo: "doppelt, frech", marker: "betont, leuchtend", korn: "rau, körnig", licht: "warm, glimmend", glas: "milchig, durchscheinend", laufband: "fließend, lebhaft"
},
foto: {natur: "echt, lebendig", sw: "zeitlos, ruhig", duo: "einfarbig, plakativ", grafik: "abstrakt, reduziert"},

funktion: {kontakt: "Nachrichten empfangen", login: "Eigener Bereich für Kunden", shop: "Waren verkaufen", buchung: "Termine vergeben", suche: "Etwas suchen", upload: "Dateien entgegennehmen", ki: "Fragen automatisch beantworten", import: "Inhalte anderer Seiten zeigen", kommentar: "Kommentare und Bewertungen"},
grund: ["hell", "getönt", "dunkel", "farbig"],
teil: {kopfbild: "Begrüßung", titel: "Titel der Seite", karten: "Kacheln", textbild: "Text mit Foto", galerie: "Fotos", produkte: "Produkte", preise: "Preise", ablauf: "Schritt für Schritt", team: "Team", zitat: "Stimme, Zitat", zeiten: "Zeiten und Anfahrt", fragen: "Häufige Fragen", text: "Text", kontakt: "Kontakt", aufruf: "Einladung mit Knopf"}
};

const ORTE = {
Hover: ["Wenn die Maus etwas berührt", "Am Handy bleiben diese Stellen ruhig."], Scrollen: ["Beim Herunterblättern", ""], Schrift: ["In der Überschrift", ""], "Fläche": ["Im Hintergrund", ""]
};
const PROBIEREN = {
heben: "Fahren Sie in der Vorschau über eine Kachel.", zoom: "Fahren Sie in der Vorschau über ein Foto in den Kacheln.", invert: "Fahren Sie in der Vorschau über eine Kachel.", kippen: "Fahren Sie in der Vorschau langsam über eine Kachel.",
linie: "Fahren Sie in der Vorschau über das Menü.", fluten: "Fahren Sie in der Vorschau über den farbigen Knopf.", parallax: "Blättern Sie in der Vorschau nach unten.", einblenden: "Blättern Sie in der Vorschau nach unten.", licht: "Bewegen Sie die Maus oben in der Vorschau."
};

const PALETTEN = [
{id: "rein", wort: "hell, frisch, auffällig", p: "ffffff", i: "111114", a: "c2127e", f: "f3eff2"},
{id: "tief", wort: "tief, kühl, verlässlich", p: "f5f8fb", i: "0c2036", a: "0a5a9c", f: "e1eaf3"},
{id: "wald", wort: "ruhig, grün, natürlich", p: "f4f7ef", i: "1b2a1c", a: "2f6b34", f: "dfe9d4"},
{id: "sand", wort: "warm, sandig, sanft", p: "faf5ec", i: "33271b", a: "9a5316", f: "efe3cf"},
{id: "beere", wort: "reif, samtig, sinnlich", p: "fbf3f5", i: "33101f", a: "9c1f4f", f: "f2dde4"},
{id: "meer", wort: "klar, salzig, erfrischend", p: "f1fafa", i: "07292d", a: "006d77", f: "d6eeee"},
{id: "sonne", wort: "sonnig, heiter, wach", p: "fff6d6", i: "2b2204", a: "a33b00", f: "ffe48a"},
{id: "flieder", wort: "zart, verträumt, leicht", p: "f7f4fc", i: "251a3d", a: "6a3fb5", f: "e6dcf6"},
{id: "stein", wort: "grau, sachlich, zurückhaltend", p: "f6f6f5", i: "26282b", a: "4b5563", f: "e4e5e6"},
{id: "nacht", wort: "dunkel, funkelnd, geheimnisvoll", p: "0e1320", i: "eef1f8", a: "f2b84b", f: "1b2335"},
{id: "glut", wort: "dunkel, heiß, dramatisch", p: "14100f", i: "f8eee8", a: "ff6a2b", f: "251d1a"},
{id: "neon", wort: "schwarz, grell, elektrisch", p: "08090a", i: "eafff2", a: "35f08a", f: "15191a"}
];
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
{id:"geteilt"}, {id:"zentriert"},
{id:"voll"}, {id:"plakat"}
];
const SCHATTEN = {
keine:{name:"Ohne", css:"none"},
weich:{name:"Weich", css:"0 24px 50px -28px color-mix(in srgb,var(--tinte) 55%,transparent)"},
hart:{name:"Hart", css:"7px 7px 0 var(--tinte)"}
};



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


const rezept = z => "rezept-" + FELDER.map(([k]) => k === "fx" ? (z.fx.join("_") || "0") : k === "q" ? Math.round(z.q * 100) : z[k]).join("-");

const kundencode = z => "entwurf-" + btoa(rezept(z).slice(7)).replace(/\+/g, ".").replace(/\//g, "_").replace(/=+$/, "");
function ausRezept(code) {
let roher = String(code).trim().replace(/^[^]*#/, "").split("~")[0].replace(/^rezept-/, "");
if (roher.startsWith("entwurf-")) try { roher = atob(roher.slice(8).replace(/\./g, "+").replace(/_/g, "/")); } catch { return null; }
const t = roher.split("-");

if (![0, 3, 4].includes(FELDER.length - t.length) || !finde(STILE, t[0])) return null;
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


const istKursiv = z => !!(z.ks && finde(SCHRIFTEN, z.hf).kursiv);
const weiter = z => (z.lw - VORGABE.lw) * .014;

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

const FEIN = {a: [0, 2], b: [0, 3], o: [0, 8], u: [0, 8], h: [0, 6], s: [1, 4], f: [0, 3]};
const FEIN_NUR = {a: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "preise", "ablauf", "team", "zitat", "text", "aufruf"], s: ["karten", "galerie", "produkte", "preise", "ablauf", "team"], f: ["kopfbild", "titel", "karten", "textbild", "galerie", "produkte", "team", "zeiten"]};
const RANDLOS = ["galerie", "karten", "produkte"];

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

function feinCSS(z, web) {
const da = web && new Set(web.seiten.flatMap(s => s.teile.flatMap(t => feinKlassen(t, z).trim().split(" "))));
const l = Object.entries(FEIN).flatMap(([k, [von, bis]]) => Array.from({length: bis - von + 1}, (_, i) => [k, von + i])).filter(([k, n]) => !da || da.has(`f${k}${n}`));
return l.length ? `\n\n${l.map(x => feinRegel(...x)).join("\n")}\n` : "";
}

function teileCSS(web) {
const da = web && new Set(["titel", "text", ...web.seiten.flatMap(s => s.teile.map(t => t.t))]), schon = new Set();
return TEILE.filter(t => t.css && (!da || da.has(t.id))).map(t => `\n${t.css.split("\n").filter(z => !schon.has(z) && schon.add(z)).join("\n")}\n`).join("");
}
function baueCSS(z, {fonts = false, web = null} = {}) {
const hf = finde(SCHRIFTEN, z.hf), tf = finde(SCHRIFTEN, z.tf);
const rem = n => +(n / 16).toFixed(3) + "rem";
const breit = {unbounded:.62, syne:.78, jetbrains:.74, bigshoulders:1.28, anton:1.12}[hf.id] || 1;
const h1 = z.b * z.q ** 5 * breit, schmaler = 1 / (1 + Math.max(0, weiter(z)) / .55);
const eng = +(({unbounded:-.03, jetbrains:-.05, bigshoulders:0, anton:0, caveat:0, instrument:-.015, playfair:-.015}[hf.id] ?? -.032) + weiter(z)).toFixed(3);
return `${fonts ? schriftCSS(schnitte(z)) + "\n\n" : ""}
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


.seite,.seite *,.seite ::before{box-sizing:border-box}
.seite{position:relative;container-type:inline-size;overflow-x:clip;background:var(--papier);color:var(--tinte);font:${staerke(tf, z.tw)} var(--basis)/1.6 var(--text);overflow-wrap:break-word}
h1,h2,h3{font-family:var(--kopf);font-weight:var(--staerke);font-style:var(--lage);letter-spacing:${eng}em;line-height:1.04;margin:0;text-wrap:balance${z.up ? ";text-transform:uppercase" : ""}}
h1{font-size:max(calc(var(--basis)*1.5),calc(clamp(calc(var(--h1)*.42),${(h1 / 11.4).toFixed(2)}cqi,var(--h1))*var(--mass,1)*var(--gh,1)));overflow-wrap:break-word;line-height:.98;max-width:12em}
h2{font-size:calc(clamp(calc(var(--h2)*.66),${(z.b * z.q ** 3 * breit * schmaler / 10).toFixed(2)}cqi,var(--h2))*var(--gh,1))}
h3{font-size:var(--h3);line-height:1.15}
p{margin:0;text-wrap:pretty}
a{color:inherit}
:focus-visible{outline:3px solid var(--akzent);outline-offset:3px}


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


${HERO[z.he]}

.amtlich .lesen{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:.5em calc(var(--raum)*2);padding-block:calc(var(--raum)*1.1)}
.amtlich .lesen h2{font-size:var(--h3);line-height:1.25;margin:0}.amtlich{min-height:60vh}.amtlich .lesen p:first-of-type{margin-top:0}.amtlich .lesen:last-child{padding-bottom:calc(var(--raum)*4)}
@container (max-width:700px){.amtlich .lesen{grid-template-columns:minmax(0,1fr)}}
${teileCSS(web)}

${rasterCSS(z.gr, z)}
${feinCSS(z, web)}${z.fx.map(id => { const e = finde(EFFEKTE, id); return `\n\n${e.css}\n`; }).join("")}${["heben", "invert", "kippen"].filter(id => z.fx.includes(id)).length > 1 ? "\n\n.karte{transition:translate .35s ease,box-shadow .35s ease,background-color .2s,color .2s,transform .25s ease-out}\n" : ""}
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
const FOTOSTILE = [{id: "natur"}, {id: "sw"}, {id: "duo"}, {id: "grafik"}];
const GRUENDE = ["Hell", "Fläche", "Dunkel", "Akzent"];


var INHALT = {}, WEB = null;

const EIGENE = new Map();
var FOTOWEG = id => EIGENE.get(id)?.url || `fotos/klein/${id}.webp`;


const ANGABEN = {inhaber: 90, strasse: 80, ort: 80, tel: 40, mail: 120, register: 120, ustid: 40, aufsicht: 200, titel: 60, beschreibung: 160, wunsch: 40, domain: 100, suche: 3};
const pruefeAngaben = a => Object.fromEntries(Object.entries(ANGABEN).map(([k, max]) => [k, typeof a?.[k] === "string" ? [...a[k].replace(/[\p{C}\s]+/gu, " ").trim()].slice(0, max).join("") : ""]).filter(([, w]) => w));

const anschrift = m => m.a?.strasse || m.a?.ort ? [m.a.strasse, m.a.ort].filter(Boolean).join("\n") : m.a?.mail ? "" : "Musterstraße 1\n12345 Musterstadt";
const telefon = m => m.a?.tel ? "Telefon " + m.a.tel : m.a?.mail ? "" : "Telefon 01234 567890";
const istPrivat = m => !!finde(BRANCHEN, m.branche)?.privat;

const verborgen = m => m.a?.suche ? m.a.suche === "aus" : !!finde(BRANCHEN, m.branche)?.still;

const mitFormular = m => m.ablage !== "einfach";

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


const HOECHSTENS = {seiten: 12, teile: 20};
const neuerTeil = (web, t) => ({t, k: web.lauf++, v: 0, g: finde(TEILE, t).g, n: 0, x: {}, b: {}, l: {}, o: {}});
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
x: karte(t.x, w => typeof w === "string" ? kurztext(w, 900) : null), b: karte(t.b, w => FOTOKENNUNG.test(w) || finde(FOTOS, w) ? w : null), l: karte(t.l, w => Number.isInteger(w) ? w : null), o: pruefeFein(t.o)});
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
return packe64(JSON.stringify([m.name || "", m.slogan || "", m.branche || "", web.frei ? 1 : 0, web.seiten.map(s => [s.k, s.n, s.teile.map(t => { const r = [t.t, t.k, t.v, t.g, t.n, leer(t.x), leer(t.b), leer(t.l), leer(t.o || {})]; while (r.length > 4 && !r.at(-1)) r.pop(); return r; })]), ...(m.a && Object.keys(m.a).length ? [m.a] : [])]));
}

function ausWebCode(code) {
const teil = String(code).trim().split("~")[1]; if (!teil || teil.length > 120000) return null;
try {
const [name, slogan, branche, frei, seiten, a] = JSON.parse(entpacke64(teil));
const web = pruefeWeb({frei: !!frei, seiten: seiten.map(([k, n, teile]) => ({k, n, teile: teile.map(([t, k, v, g, n, x, b, l, o]) => ({t, k, v, g, n, x, b, l, o}))}))});
return web && {web, name: kurztext(name, 80), slogan: kurztext(slogan, 60), branche: finde(BRANCHEN, branche)?.id || "", a: pruefeAngaben(a)};
} catch { return null; }
}


function dateien(web) {
const da = new Set(["impressum", "datenschutz", "danke", "404", "kontakt.php"]), aus = new Map();
web.seiten.forEach((s, i) => {
let n = i ? s.n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "seite" : "index";
const stamm = n; for (let z = 2; da.has(n); z++) n = `${stamm}-${z}`;
da.add(n); aus.set(s.k, n + ".html");
});
return aus;
}



const fotosFuer = branche => { const fest = finde(BRANCHEN, branche)?.fotos; if (fest) return [...fest.map(id => finde(FOTOS, id)), ...FOTOS.filter(f => f.b.includes("alle") && !fest.includes(f.id))]; const rang = f => f.b[0] === branche ? 0 : f.b.includes(branche) ? 1 : f.b.includes("alle") ? 2 : 3; return [0, 1, 2].flatMap(r => FOTOS.filter(f => rang(f) === r)); };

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

const b = finde(BRANCHEN, m.branche), alle = fotosFuer(m.branche), eigene = alle.filter(f => f.b.includes(m.branche) || b?.fotos?.includes(f.id)), [platz, bedarf] = ersterPlatz(seite, teil);

const reicht = eigene.length > bedarf, l = reicht ? eigene : alle; return l.length ? l[teil.t === "kopfbild" || l.length < 2 ? 0 : 1 + ((reicht ? seite.k * 5 : 0) + platz + slot) % (l.length - 1)].id : "motiv-" + (teil.k + slot) % 6;
}
const motiv = n => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[...MOTIVE, PERSON][n]}</svg>`;


function masse(t, z, platz) {
const wort = Math.max(1, ...t.split(/[\s-]+/).map(w => w.length));
const m = Math.min(1, platz * (z.up ? .9 : 1) / (1 + Math.max(0, weiter(z)) / .55) / wort) * (t.length > 44 ? .72 : t.length > 26 ? .86 : 1);
return m < .97 ? ` class="m${Math.max(3, Math.floor(m * 10))}"` : "";
}


function band(web, b) {
const t = web.seiten[0].teile.find(t => ["karten", "produkte", "preise"].includes(t.t) && t.x.t0), n = t && (t.n || finde(TEILE, t.t).n[1]);
const worte = (t ? Array.from({length: n}, (_, i) => t.x["t" + i]) : b?.karten || []).filter(Boolean).slice(0, 6);
return worte.length ? `<div class="band"><div>${worte.map(w => `<span>${esc(w)}</span>`).join("").repeat(worte.length < 4 ? 12 : 6)}</div></div>` : BAND;
}


function baueSeite(z, m = INHALT, {web = WEB, nr = 0, edit = false, kurz = false} = {}) {
web ||= vorlageWeb(m);
const seite = web.seiten[nr] || web.seiten[0], namen = dateien(web), b = finde(BRANCHEN, m.branche);
const adresse = k => edit || kurz ? "#" : namen.get(k), html = t => esc(t).replace(/\n/g, "<br>");
const kontaktseite = web.seiten.find(s => s.teile.some(t => t.t === "kontakt") && s !== seite) || seite, zweite = web.seiten[1] || seite;
const abschnitt = (s, i) => {
const art = finde(TEILE, s.t), an = (k, w) => edit ? ` data-${w}="${k}"` : "";
const c = {z, m, b, s, seite, edit, branche: m.branche, v: s.v, n: art.n ? s.n || art.n[1] : 0,
attr: k => ` class="teil ${k}${s.v ? " v" + s.v : ""}${s.g ? " g" + s.g : ""}${feinKlassen(s, z)}"${edit ? ` data-teil="${i}"` : ""}`,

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

function baueNeben(z, web, m, name) {
const {n, teile} = nebenseiten(web, m)[name];
const s = {k: 1e6, n, teile: teile.map((t, i) => ({v: 0, g: 0, n: 0, b: {}, l: {}, ...t, k: 1e6 + 1 + i}))}, ganz = {...web, seiten: [...web.seiten, s]};
return baueSeite(z, m, {web: ganz, nr: web.seiten.length}).split(`<a href="${dateien(ganz).get(s.k)}" aria-current="page">${esc(n)}</a>`).join("").replace('<main>', '<main class="amtlich">');
}

function alsHost(w) {
let d = String(w || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/[/?#:].*$/, "").replace(/\.$/, "");
if (/[^\x20-\x7e]/.test(d)) try { d = new URL("https://" + d).hostname; } catch { return ""; }
return /^(?=.{4,100}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(d) ? d : "";
}

const ortsname = m => (m.a?.ort || "").replace(/^(?:[A-Z]{1,2}-)?\d{4,5}\s+/, "");
const suchtitel = m => m.a?.titel || (m.name || "Lorem ipsum") + (ortsname(m) ? " in " + ortsname(m) : "");
const suchtext = m => {
if (m.a?.beschreibung) return m.a.beschreibung;
const b = finde(BRANCHEN, m.branche), ort = ortsname(m), satz = t => t && t.replace(/[^.!?]$/, "$&.");
return [satz(m.slogan || b?.slogan || "Lorem ipsum dolor sit amet"), ort && satz(`${b ? b.name : m.name || "Willkommen"} in ${ort}`), m.a?.tel && satz("Telefon " + m.a.tel)].filter(Boolean).join(" ").slice(0, 160);
};

const symbolSVG = (z, m) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${Math.min(32, z.r)}" fill="#${z.a}"/><text x="32" y="46" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="40" fill="#${aufFarbe(z.a)}">${esc([...(m.name || "L").trim()][0]?.toUpperCase() || "L")}</text></svg>`;

const alsAdresse = t => String(t).toLowerCase().replace(/[äöüß]/g, b => ({ä: "ae", ö: "oe", ü: "ue", ß: "ss"})[b]).normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 40).replace(/-+$/, "");

const FEHLT = {inhaber: "Name oder Firma", strasse: "Straße", ort: "Ort", mail: "E-Mail"};

const fehlendeAngaben = m => Object.keys(FEHLT).filter(k => !(istPrivat(m) && (k === "strasse" || k === "ort"))).filter(k => !m.a?.[k] || (k === "mail" && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(m.a.mail)));
const ANGEBOTE = {
gastro: [["Mittagstisch", "Für die Pause zwischendurch. Was es heute gibt, erfahren Sie vor Ort oder am Telefon."], ["Abendkarte", "Für den Abend zu zweit oder mit vielen. Reservieren Sie am besten vorher."], ["Getränke", "Zum Essen, davor oder danach. [Wir helfen|Ich helfe] Ihnen gern beim Aussuchen."], ["Feiern", "Geburtstag, Hochzeit oder Firmenfest: Sagen Sie [uns|mir], wie viele kommen."], ["Team", "Lernen Sie die Menschen kennen, die kochen und servieren."], ["Gutscheine", "Ein Abend zum Verschenken. Fragen Sie einfach danach."], ["Frühstück", "Für einen langsamen Start in den Tag."], ["Kaffee und Kuchen", "Für den Nachmittag, allein oder in Gesellschaft."], ["Zum Mitnehmen", "Rufen Sie vorher an und holen Sie Ihr Essen ab."], ["Catering", "Essen für Ihre Feier, auch außer Haus. Sprechen Sie [uns|mich] an."]],
handwerk: [["Neubau", "Am besten sprechen Sie [uns|mich] an, solange noch geplant wird."], ["Sanierung", "Altes erhalten, wo es geht, und erneuern, wo es nötig ist."], ["Reparatur", "Beschreiben Sie kurz, was nicht mehr geht. Ein Foto hilft."], ["Beratung", "[Wir schauen uns alles|Ich schaue mir alles] mit Ihnen an, bevor Sie sich entscheiden."], ["Notdienst", "Wenn es eilt, rufen Sie an. Am Telefon geht es am schnellsten."], ["Ausbildung", "Lust auf das Handwerk? Schreiben Sie [uns|mir] ein paar Zeilen."], ["Wartung", "Regelmäßig nachsehen ist günstiger als reparieren."], ["Montage", "Aufbauen, anschließen, aufräumen."], ["Maßanfertigung", "Genau so, wie es bei Ihnen passt."], ["Kleine Arbeiten", "Auch für Kleinigkeiten dürfen Sie gern anrufen."]],
praxis: [["Erstgespräch", "Zeit zum Kennenlernen und für alle Fragen, die Sie mitbringen."], ["Vorsorge", "Besser früh nachsehen. [Wir sagen|Ich sage] Ihnen, was für Sie sinnvoll ist."], ["Therapie", "Schritt für Schritt und so, wie es zu Ihrem Alltag passt."], ["Kurse", "Gemeinsam in der Gruppe. Die nächsten Termine erfahren Sie am Telefon."], ["Team", "Lernen Sie die Menschen kennen, die sich um Sie kümmern."], ["Anfahrt", "So finden Sie zu [uns|mir]. Planen Sie gern ein paar Minuten extra ein."], ["Beratung", "Sie stellen die Fragen, [wir nehmen uns|ich nehme mir] Zeit für die Antworten."], ["Hausbesuche", "Wenn der Weg zu weit ist. Sprechen Sie [uns|mich] darauf an."], ["Massage", "Für alles, was verspannt ist. Kommen Sie in bequemer Kleidung."], ["Kinder", "Mit Geduld und ohne Eile. Eltern sind immer dabei."]],
laden: [["Neuheiten", "Gerade angekommen. Schauen Sie vorbei, solange es da ist."], ["Klassiker", "Was immer wieder gern gekauft wird."], ["Geschenke", "Sagen Sie [uns|mir], für wen es ist. [Wir finden|Ich finde] etwas Passendes."], ["Werkstatt", "Etwas ist kaputt? Bringen Sie es mit."], ["Marken", "Eine Auswahl, hinter der [wir stehen|ich stehe]."], ["Angebote", "Was es gerade günstiger gibt, sehen Sie vor Ort."], ["Bestellungen", "Nicht da? Fragen Sie nach, ob es sich bestellen lässt."], ["Beratung", "Anfassen, ausprobieren, nachfragen: Dafür ist der Laden da."], ["Gutscheine", "Wenn Sie nicht sicher sind, was gefällt."], ["Handgemachtes", "Jedes Stück ein wenig anders."]],
beratung: [["Gründung", "Sie haben eine Idee. [Wir ordnen|Ich ordne] mit Ihnen die nächsten Schritte."], ["Verträge", "Lesen, verstehen, verbessern, bevor Sie unterschreiben."], ["Steuern", "Bringen Sie Ihre Unterlagen mit, auch wenn sie nicht sortiert sind."], ["Nachfolge", "Wer früh darüber spricht, hat mehr Möglichkeiten."], ["Streitfall", "Erst in Ruhe ansehen, dann entscheiden, was sich lohnt."], ["Ablauf", "So arbeiten wir zusammen, vom ersten Gespräch an."], ["Erstgespräch", "Erzählen Sie, worum es geht. Danach wissen Sie, wie es weitergeht."], ["Workshops", "Gemeinsam an einem Tisch, mit einem klaren Ergebnis."], ["Coaching", "Ein Gegenüber, das nachfragt."], ["Vorträge", "Schreiben Sie [uns|mir] Thema, Ort und Datum."]],
kreativ: [["Fotografie", "Menschen, Orte und Dinge, so wie sie sind."], ["Grafik", "Zeichen, Plakate und alles, was gedruckt wird."], ["Raum", "Gestaltung, durch die man hindurchgehen kann."], ["Film", "Bewegte Bilder, kurz oder lang."], ["Buch", "Zum Blättern, Anfassen und Behalten."], ["Ausstellung", "Was gerade zu sehen ist und wo."], ["Illustration", "Gezeichnet, was sich schwer sagen lässt."], ["Musik", "Hören Sie hinein oder fragen Sie nach einem Termin."], ["Keramik", "Von Hand geformt, jedes Stück anders."], ["Auftragsarbeiten", "Erzählen Sie, was Ihnen vorschwebt."]],
technik: [["Übersicht", "Alles Wichtige auf einen Blick."], ["Automatik", "Was sich wiederholt, erledigt sich von selbst."], ["Berichte", "Zahlen so aufbereitet, dass man sie versteht."], ["Schnittstellen", "Fragen Sie, ob Ihre Programme dazupassen."], ["Sicherheit", "Wer darf was sehen? Das legen Sie fest."], ["Hilfe", "Schreiben Sie, wenn etwas hakt. Ein Mensch antwortet."], ["Einrichtung", "[Wir begleiten|Ich begleite] Sie beim Start."], ["Schulung", "Damit alle im Team damit umgehen können."], ["Entwicklung", "Gebaut wird, was Sie wirklich brauchen."], ["Wartung", "Auch nach dem Start ist jemand da."]],
verein: [["Kurse", "Für den Anfang und zum Weitermachen. Fragen Sie nach freien Plätzen."], ["Termine", "Was als Nächstes ansteht. Kommen Sie gern dazu."], ["Gruppen", "Finden Sie heraus, welche Gruppe zu Ihnen passt."], ["Räume", "Hier findet alles statt. Schauen Sie vorbei."], ["Spenden", "Jeder Beitrag hilft. Schreiben Sie [uns|mir], wenn Sie unterstützen möchten."], ["Mitglied werden", "Kommen Sie zum Reinschnuppern und entscheiden Sie danach."], ["Jugend", "Für alle, die Lust haben mitzumachen."], ["Feste", "Zusammen feiern gehört dazu."], ["Ehrenamt", "Helfende Hände sind immer willkommen."], ["Ausflüge", "Raus gehen und gemeinsam etwas erleben."]],
feier: [["Anreise", "Mit Bahn oder Auto: Den Weg finden Sie unter „Anfahrt“."], ["Übernachten", "Brauchen Sie ein Zimmer? Sagen Sie uns früh Bescheid."], ["Essen", "Essen Sie etwas nicht? Schreiben Sie es bei der Zusage dazu."], ["Kinder", "Bringen Sie Kinder mit? Sagen Sie uns, wie viele und wie alt."], ["Musik", "Haben Sie ein Lied, das nicht fehlen darf? Schreiben Sie es uns."], ["Geschenke", "Am meisten freuen wir uns, dass Sie kommen."], ["Kleidung", "Ziehen Sie an, worin Sie gern tanzen."], ["Fotos", "Machen Sie Bilder und schicken Sie uns hinterher die schönsten."]],
ich: [["Beruf", "Woran ich arbeite und was mir daran gefällt."], ["Projekte", "Arbeiten, auf die ich gern zurückblicke."], ["Sprachen", "Worin ich mich unterhalten kann."], ["Werkzeuge", "Womit ich umgehe und was ich noch lerne."], ["Ehrenamt", "Wofür ich mich in meiner freien Zeit einsetze."], ["Freizeit", "Was mich abseits der Arbeit beschäftigt."], ["Organisation", "Ich behalte gern den Überblick."], ["Gestaltung", "Ich mag es, wenn Dinge gut aussehen und funktionieren."], ["Handwerk", "Ich arbeite gern mit den Händen."], ["Schreiben", "Ich finde gern die passenden Worte."]]
};

const ZU_ALLEM = ["Was für Sie passt, klären wir am besten im Gespräch.", "Fragen Sie einfach nach, was möglich ist.", "Mehr dazu [erzählen wir|erzähle ich] Ihnen gern persönlich.", "Schreiben Sie kurz, was Sie sich vorstellen.", "[Wir beraten|Ich berate] Sie gern dazu.", "Rufen Sie an, wenn Sie mehr wissen möchten."];

const WERTE = [
{id: "persoenlich", name: "persönlich", s: ["Sie sprechen direkt mit [uns|mir].", "[Wir hören|Ich höre] erst zu und [schlagen|schlage] dann etwas vor."], p: "Ich rede lieber miteinander als übereinander."},
{id: "zuverlaessig", name: "zuverlässig", s: ["Was [wir zusagen, halten wir|ich zusage, halte ich] ein.", "Wenn sich etwas ändert, erfahren Sie es sofort."], p: "Was ich zusage, halte ich ein."},
{id: "gruendlich", name: "gründlich", s: ["[Wir schauen|Ich schaue] lieber zweimal hin.", "Fertig ist etwas erst, wenn auch die Kleinigkeiten stimmen."], p: "Ich schaue lieber zweimal hin."},
{id: "ehrlich", name: "ehrlich", s: ["[Wir sagen|Ich sage] Ihnen auch, wenn sich etwas nicht lohnt.", "Offene Worte sind [uns|mir] lieber als große Versprechen."], p: "Ich sage, was ich denke, und höre zu, wenn andere es anders sehen."},
{id: "schnell", name: "schnell", s: ["Auf eine Antwort sollen Sie nicht lange warten.", "[Wir halten|Ich halte] die Wege kurz und die Absprachen klar."], p: "In neue Themen arbeite ich mich zügig ein."},
{id: "ruhig", name: "ruhig", s: ["[Wir nehmen uns|Ich nehme mir] Zeit für Ihre Fragen.", "Hier muss nichts überstürzt werden."], p: "Auch wenn es hektisch wird, behalte ich die Ruhe."},
{id: "herzlich", name: "herzlich", s: ["Sie sind willkommen, so wie Sie sind.", "Ein freundliches Wort gehört für [uns|mich] dazu."], p: "Mir ist wichtig, dass sich andere willkommen fühlen."},
{id: "neugierig", name: "neugierig", s: ["[Wir probieren|Ich probiere] gern Neues aus.", "Ungewöhnliche Wünsche sind willkommen."], p: "Ich probiere gern Neues aus."},
{id: "erfahren", name: "erfahren", s: ["Vieles [haben wir|habe ich] schon gesehen. Das hilft, wenn es einmal schwierig wird.", "[Wir wissen|Ich weiß], worauf es ankommt."], p: "Ich bringe Erfahrung mit und lerne trotzdem gern dazu."},
{id: "bodenstaendig", name: "bodenständig", s: ["[Wir machen|Ich mache] wenig Worte und dafür die Arbeit ordentlich.", "Sie bekommen, was Sie brauchen, und nichts, was Sie nicht brauchen."], p: "Ich packe lieber an, als lange zu reden."}
];
const ABLAUFTEXT = {
sonst: ["Rufen Sie an oder schreiben Sie kurz, worum es geht.", "[Wir klären|Ich kläre] mit Ihnen alle Fragen und was es kostet.", "Der Termin steht, und Sie wissen, was wann passiert.", "Zum Schluss sehen Sie sich in Ruhe an, ob alles passt."],
feier: ["Kommen Sie gern etwas früher, dann bleibt Zeit zum Begrüßen.", "Bitte stellen Sie Ihr Handy vorher leise.", "Danach setzen wir uns zusammen.", "Und dann wird gefeiert."]
};
const ANTWORTEN = {
"Wie läuft es ab?": "Sie melden sich. In einem kurzen Gespräch klärt sich alles Weitere.", "Was kostet es?": "Das hängt von Ihrem Wunsch ab. Sie erfahren den Preis, bevor es losgeht.", "Wie schnell geht es?": "Fragen Sie kurz nach, dann [sagen wir|sage ich] Ihnen, wann es passt.",
"Was ziehe ich an?": "Worin Sie sich wohlfühlen und gern tanzen.", "Wo kann ich schlafen?": "Schreiben Sie uns, dann schicken wir Ihnen Adressen in der Nähe.", "Sind Kinder dabei?": "Sagen Sie uns bei der Zusage, ob Sie Kinder mitbringen.", "Was wünschen Sie sich?": "Dass Sie kommen. Alles andere ist eine Zugabe."
};

const ICHTITEL = {"Das machen wir": "Das mache ich", "Womit wir helfen": "Womit ich helfe", "Wir nehmen uns Zeit": "Ich nehme mir Zeit", "An unserem Tisch": "An meinem Tisch", "Sprechen Sie mit uns": "Sprechen Sie mit mir", "Unser Angebot": "Mein Angebot", "Das Team": "Wer für Sie da ist", "Schreiben Sie uns": "Schreiben Sie mir", "So finden Sie uns": "So finden Sie mich", "Aus unserer Küche": "Aus meiner Küche", "Über uns": "Über mich", "Wer wir sind": "Wer dahintersteckt"};

const SEITENSATZ = {preise: "Hier sehen Sie, was es gibt und was es kostet.", karten: "Ein Überblick. Fehlt Ihnen etwas, fragen Sie einfach nach.", textbild: "Schön, dass Sie mehr wissen möchten.", team: "Schön, dass Sie mehr wissen möchten.", galerie: "Ein paar Bilder sagen mehr als viele Worte.", produkte: "Eine Auswahl aus dem Sortiment.", kontakt: "[Wir freuen uns|Ich freue mich], von Ihnen zu hören.", zeiten: "So kommen Sie gut an.", ablauf: "Schritt für Schritt erklärt.", text: "Das Wichtigste in Kürze."};


const leereAntworten = () => ({angebot: [], werte: [], ich: false, seit: "", zeiten: ["", "", ""], leute: ""});
function pruefeAntworten(h) {
const t = (w, max) => typeof w === "string" ? [...w.replace(/[\p{C}\s]+/gu, " ")].slice(0, max).join("") : "", l = leereAntworten(); if (!h || typeof h !== "object") return l;
return {angebot: (Array.isArray(h.angebot) ? h.angebot : []).slice(0, 12).filter(Array.isArray).map(([n, p]) => [t(n, 40), t(p, 20)]).filter(([n]) => n.trim()), werte: WERTE.map(w => w.id).filter(w => Array.isArray(h.werte) && h.werte.includes(w)).slice(0, 3), ich: h.ich === true, seit: t(h.seit, 40),
zeiten: l.zeiten.map((_, i) => t(h.zeiten?.[i], 40)), leute: typeof h.leute === "string" ? h.leute.replace(/[^\P{C}\n]/gu, "").slice(0, 600) : ""};
}

const alsPreis = p => { const t = p.trim(), m = t.match(/^(ab |je )?(\d+)(?:[.,](\d{1,2}))?\s*(?:€|euro?)?$/i); return m ? `${(m[1] || "").toLowerCase()}${m[2]}${m[3] ? "," + m[3].padEnd(2, "0") : ""} €` : t; };
const aufzaehlung = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " und " + l.at(-1);


function schreibeTexte(web, m, h, darf) {
const neu = structuredClone(web), b = m.branche, feier = b === "feier", person = b === "ich", ich = h.ich || person, ort = ortsname(m), gesetzt = [];
const s = t => t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, wir, eins) => ich ? eins : wir);
const satzZu = (name, i) => s((ANGEBOTE[b] || []).find(([n]) => n === name)?.[1] || Object.values(ANGEBOTE).flat().find(([n]) => n === name)?.[1] || ZU_ALLEM[i % ZU_ALLEM.length]);
const werte = feier ? [] : h.werte.map(w => finde(WERTE, w)), angebot = h.angebot.map(([n, p]) => [n.trim(), alsPreis(p)]), mitPreis = angebot.filter(([, p]) => p), namen = (angebot.length ? angebot.map(([n]) => n) : []).filter(n => n !== "Team" && n !== "Anfahrt" && n !== "Ablauf");
const wer = m.a?.inhaber || m.name || "", jahr = /^(19|20)\d\d$/.test(h.seit.trim()) && h.seit.trim();

const art = werte.length && !person ? aufzaehlung(werte.map(w => w.name)).replace(/^./, c => c.toUpperCase()) + "." : "";
const was = person ? "" : namen.length ? aufzaehlung(namen.slice(0, 3)) + (ort ? " in " + ort : "") + "." : ort ? `${ich ? "Ich bin" : "Wir sind"} in ${ort} für Sie da.` : "";
const auftakt = feier ? [(h.seit.trim() || ort) && [h.seit.trim(), ort && "in " + ort].filter(Boolean).join(" ").replace(/^./, c => c.toUpperCase()) + ".", "Wir freuen uns auf Sie."].filter(Boolean).join(" ") : person ? [(m.name || wer) + (ort ? " aus " + ort : ""), "Hier erfahren Sie mehr über mich"].filter(Boolean).join(". ") + "." : [was, art].filter(Boolean).join(" ") || s("Schön, dass Sie da sind. Schauen Sie sich in Ruhe um.");

const ueber = feier ? [] : person ? werte.slice(0, Math.max(1, werte.length - 1)).map(w => w.p) : [jahr && `Seit ${jahr} ${ich ? "bin ich" : "sind wir"} ${ort ? "in " + ort + " " : ""}für Sie da.`, ...werte.map(w => s(w.s[0])), ...werte.map(w => s(w.s[1]))].filter(Boolean);
const schluss = ["Haben Sie eine Frage? Dann melden Sie sich gern.", "Persönlich lässt sich vieles am einfachsten klären.", "Schreiben Sie, worum es geht. Alles Weitere klären wir zusammen."]; let absatz = 0;
const absaetze = () => { if (!ueber.length) return null; const n = Math.ceil(ueber.length / 2), a = absatz++ % 2 ? ueber.slice(n) : ueber.slice(0, n); return [(a.length ? a : ueber).join(" "), schluss[(absatz - 1) % 3]]; };
const kontaktweg = [m.a?.tel && `am Telefon unter ${m.a.tel}`, m.a?.mail && `per E-Mail an ${m.a.mail}`].filter(Boolean);

for (const seite of neu.seiten) {
if (!person && !feier) { if (ich && ICHTITEL[seite.n]) seite.n = ICHTITEL[seite.n]; else if (!ich && b !== "kreativ" && seite.n === "Über mich") seite.n = "Über uns"; }
for (const [stelle, t] of seite.teile.entries()) {
const setz = (k, w) => { if (w === undefined || w === null) return; const da = t.x[k]; if (da !== undefined && !darf(da)) return; if (w) gesetzt.push(w); t.x[k] = w; };
const [von, , bis] = finde(TEILE, t.t).n || [], anzahl = () => t.n || finde(TEILE, t.t).n[1], unberuehrt = () => Object.entries(t.x).every(([k, w]) => !/\d/.test(k) || darf(w));

const fuelle = (liste, tu) => { if (unberuehrt()) t.n = Math.min(bis, Math.max(von, liste.length)); for (let i = 0; i < anzahl() && i < liste.length; i++) tu(liste[i], i); };
const b0 = finde(BRANCHEN, b), vorgabe = b0 && !person && !feier && {karten: b0.h2, textbild: b0.ueber, aufruf: b0.ruf, produkte: b === "laden" ? b0.h2 : "Unser Angebot", team: "Das Team", kontakt: "Schreiben Sie uns", zeiten: "So finden Sie uns"}[t.t];
if (ICHTITEL[vorgabe]) { const k = t.t === "zeiten" ? "o" : "h"; if (ich) setz(k, ICHTITEL[vorgabe]); else if (t.x[k] === ICHTITEL[vorgabe]) delete t.x[k]; }
if (t.t === "kopfbild") setz("p", auftakt);
if (t.t === "titel") setz("p", s(SEITENSATZ[seite.teile[stelle + 1]?.t] || SEITENSATZ.text));
if (t.t === "karten" && angebot.length) fuelle(angebot, ([n], i) => { setz("t" + i, n); if (t.x["t" + i] === n) setz("p" + i, satzZu(n, i)); });
if (t.t === "produkte" && angebot.length) fuelle(angebot, ([n, p], i) => { setz("t" + i, n); setz("p" + i, p); });
if (t.t === "preise" && mitPreis.length) fuelle(mitPreis, ([n, p], i) => { setz("t" + i, n); setz("e" + i, p); setz("p" + i, satzZu(n, i)); });
if (t.t === "textbild" || t.t === "text") { const a = absaetze(); if (a) { setz("p", a[0]); setz("p2", a[1]); } }
if (t.t === "ablauf" && !person) (ABLAUFTEXT[b] || ABLAUFTEXT.sonst).slice(0, anzahl()).forEach((w, i) => setz("p" + i, s(w)));
if (t.t === "team") { const l = h.leute.split("\n").map(z => z.split(",").map(x => x.trim())).filter(([n]) => n); const wir = l.length ? l : ich && m.a?.inhaber ? [[m.a.inhaber, "Für Sie da"]] : []; if (wir.length) fuelle(wir, ([n, ...rest], i) => { setz("t" + i, n); setz("p" + i, rest.join(", ")); }); }

if (t.t === "zitat" && wer) { setz("q", feier ? "Am schönsten ist es, wenn alle da sind." : person ? werte[1] && werte.at(-1).p : werte.length ? s(werte.at(-1).s[1]) : s("Kommen Sie mit Ihren Fragen gern zu [uns|mir].")); if (t.x.q && !LATEIN.test(t.x.q)) setz("p", wer); }
if (t.t === "zeiten") h.zeiten.forEach((w, i) => { if (w.trim() && i < anzahl()) setz("e" + i, w.trim()); });
if (t.t === "fragen") for (let i = 0; i < anzahl(); i++) { const frage = t.x["t" + i] ?? (b0?.eigen?.fragen || ["Wie läuft es ab?", "Was kostet es?", "Wie schnell geht es?", "Wie erreiche ich Sie?"])[i]; setz("p" + i, /^Wie erreiche/.test(frage) ? (kontaktweg.length ? `Am einfachsten ${kontaktweg.join(" oder ")}.` : "Am einfachsten über die Seite „Kontakt“.") : frage === "Was ist mir wichtig?" ? werte[0]?.p : ANTWORTEN[frage] && s(ANTWORTEN[frage])); }
if (t.t === "kontakt") setz("p", feier ? "Schreiben Sie uns bis zum vereinbarten Tag, ob und mit wie vielen Sie kommen." : s("Schreiben Sie kurz, worum es geht. [Wir melden uns|Ich melde mich] bei Ihnen."));
}
}
return {web: neu, gesetzt: [...new Set(gesetzt)]};
}

const LATEIN = /\b(lorem|ipsum|dolor|amet|consectetur|consetetur|sadipscing|adipiscing|eiusmod|eirmod|tempor|incididunt|invidunt|labore|magna|aliqua|aliquyam|enim|veniam|voluptua|accusam|rebum|clita|kasd|gubergren|takimata|sanctus|nonumy|nostrud|ullamco|laboris|aliquip|commodo|aute|irure|velit|cillum|fugiat|pariatur)\b|Muster(?:stra|stadt)|(?<![\d.,:])00(?:,00)? (?:bis|Uhr|€)/i;


function kiAuftrag(stellen, m, h) {
const b = finde(BRANCHEN, m.branche), angaben = [m.name && `Name: ${m.name}`, b && `Thema: ${b.name}`, m.slogan && `Leitsatz: ${m.slogan}`, ortsname(m) && `Ort: ${ortsname(m)}`, h.angebot.length && `Angebot: ${h.angebot.map(([n, p]) => n + (p ? ` (${alsPreis(p)})` : "")).join(", ")}`, h.werte.length && `So möchten wir wirken: ${h.werte.map(w => finde(WERTE, w).name).join(", ")}`, h.seit && `Seit oder am: ${h.seit}`].filter(Boolean);
return `Schreibe kurze, natürliche Texte für eine Webseite, auf Deutsch.

Über die Webseite
${angaben.join("\n") || "Noch keine Angaben. Frage zuerst nach Name, Angebot und Ort."}

Regeln
- Besucher werden mit „Sie“ angesprochen. Geschrieben wird in der ${h.ich || m.branche === "ich" ? "Ich" : "Wir"}-Form.
- Erfinde nichts: keine Preise, Zahlen, Auszeichnungen, Namen oder Kundenstimmen. Fehlt eine Angabe, schreibe allgemein.
- Einfache Worte, kurze Sätze, keine Werbesprüche.
- Halte die angegebene Länge ein.
- Antworte nur mit nummerierten Zeilen in der Form „1: Text“, für jede Nummer genau eine Zeile.

Texte
${stellen.map((x, i) => `${i + 1}: ${x.was}, höchstens ${x.max} Zeichen`).join("\n")}`;
}

function liesAntwort(t, hoechstens) {
const aus = new Map();
for (const z of String(t).slice(0, 60000).split("\n")) {
const m = z.match(/^[\s*>-]*(\d{1,3})\**\s*[:.)]\**\s*(.+?)\s*$/); if (!m || +m[1] < 1 || +m[1] > hoechstens) continue;
const w = m[2].replace(/\*\*/g, "").replace(/^[„“"](.*)[“”"]$/, "$1").trim(); if (w) aus.set(+m[1], kurztext(w, 600));
}
return aus;
}
var Druck = (() => {
const wurzel = document.documentElement, ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches, nacht = matchMedia("(prefers-color-scheme: dark)");
const alle = new Set(), lager = {}; let strich, punkt;
const dunkel = () => wurzel.dataset.theme ? wurzel.dataset.theme === "dark" : nacht.matches;
const farben = () => { const s = getComputedStyle(wurzel); return ["--petrol", "--stein", "--gelb"].map(n => s.getPropertyValue(n).trim()); };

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
{
const KUNDE = document.documentElement.classList.contains("kunde");
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

const nenn = (art, e) => KUNDE ? WORTE[art][e.id] : e.name;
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
let seiteNr = 0, wahl = -1, edit = true, neben = ""; 

let verlauf = [], stelle = 0;

const WAHL = ["hf", "tf", "gr", "w", "ks"], gewollt = new Set(), dazu = new Set(), weg = new Set();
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

const nachher = []; 
function zeichne() {

buehne.css.textContent = baueCSS(z) + (edit ? ANFASSER : "");
const neu = malbar();
if (neu !== markup) {
markup = neu; buehne.inhalt.innerHTML = neu; nachZeichnen();
} else if (gemalt !== z.fx.join()) buehne.effekte(z.fx);
gemalt = z.fx.join();
zeichneAufbau();
$("#zurueck").disabled = stelle === 0; $("#vor").disabled = stelle === verlauf.length - 1;
zeichneBriefing(); nachher.forEach(f => f());
merke("handbuch-entwurf", z); merke("handbuch-web", WEB);
}
let gemalt = "";
function nachZeichnen() {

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

function stilMit(id) { const neu = mitLogofarbe(ausStil(id)); for (const k of gewollt) neu[k] = z[k]; neu.fx = [...neu.fx, ...dazu].filter(f => !weg.has(f)); return neu; }
function ladeStil(id) { setze(stilMit(id)); }
function schalteEffekt(id) { const an = !z.fx.includes(id); (an ? dazu : weg).add(id); (an ? weg : dazu).delete(id); setze({fx: wechsle(z.fx, id)}); }
function waehle(teil) { for (const k in teil) if (WAHL.includes(k)) gewollt.add(k); setze(teil); }
function springe(n) { sichere(); if (!verlauf[stelle + n]) return; stelle += n; ({z, web: WEB} = verlauf[stelle]); seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; zeichne(); }

function passeAn() {
const r = $("#rahmen"), v = $("#vorschau"), m = Math.min(1, r.clientWidth / breite);
v.style.width = breite + "px"; v.style.height = r.clientHeight / m + "px";
v.style.transform = `translateX(${Math.max(0, (r.clientWidth - breite * m) / 2)}px) scale(${m})`; v.style.setProperty("--m", m);
}
const rahmenWache = new ResizeObserver(passeAn); rahmenWache.observe($("#rahmen"));


$("#zurueck").addEventListener("click", () => springe(-1));
$("#vor").addEventListener("click", () => springe(1));
$("#breiten").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; breite = +b.dataset.b; $$("#breiten button").forEach(x => x.setAttribute("aria-pressed", x === b)); passeAn(); });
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
.bild[data-b]:is(:hover,:focus-visible)::after,:is(.hero,.aufruf):hover>.bild[data-b]::after{opacity:1}
@media(hover:none){.gewaehlt .bild[data-b]::after{opacity:1}}
.bild[data-b]:not(.hero>*,.aufruf>*){position:relative}
.werkzeug{position:absolute;top:calc(8*var(--1));right:calc(8*var(--1));z-index:30;display:flex;transform:none}
.werkzeug button{display:grid;place-items:center;width:calc(40*var(--1));height:calc(40*var(--1));margin:0;padding:0;border:0;background:#111114;color:#fff;cursor:pointer}
.werkzeug button:hover{background:#e2001a}.werkzeug button:disabled{opacity:.45;background:#111114}
.werkzeug svg{width:calc(18*var(--1));height:calc(18*var(--1));fill:none;stroke:currentColor;stroke-width:2}
@container (max-width:759px){.werkzeug{top:auto;bottom:0;right:0}}`.replaceAll("#e2001a", KUNDE ? "#bd2411" : "#e2001a");
const BILDER = {hoch: "M10 16V4M4 10l6-6 6 6", runter: "M10 4v12M4 10l6 6 6-6", doppelt: "M7 7h10v10H7zM13 7V3H3v10h4", weg: "M4 4l12 12M16 4 4 16", neu: "M10 3v14M3 10h14"};
const TATEN = {hoch: "Nach oben", runter: "Nach unten", doppelt: "Duplizieren", neu: "Abschnitt darunter einfügen", weg: "Entfernen"};
const taste = (tat, i, zu, extra = "") => `<button type="button" data-tat="${tat}" data-i="${i}" title="${TATEN[tat]}" aria-label="${TATEN[tat]}"${zu ? " disabled" : ""}${extra}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${BILDER[tat]}"/></svg></button>`;

const malbar = () => (neben ? baueNeben(z, WEB, INHALT, neben) : baueSeite(z, INHALT, {nr: seiteNr, edit})).replace(/<(\/?)main\b/g, "<$1div");
const zeigeNeben = n => { neben = n; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; };
const seite = () => WEB.seiten[seiteNr];


function bauWeb(tu, {still = false, sofort = !still} = {}) {
const neu = structuredClone(WEB); tu(neu, neu.seiten[seiteNr]); neu.frei = true; WEB = neu; neben = "";
if (still) markup = malbar();
sichere(sofort); zeichne(); frischeProben(700);
}
function zeigeSeite(n) { neben = ""; seiteNr = n; wahl = -1; zeichne(); $("#vorschau").scrollTop = 0; }


function bestuecke() {
if (!edit) return;
for (const t of $$("[data-t]", buehne.root)) {
try { t.contentEditable = "plaintext-only"; } catch { t.contentEditable = "true"; }
if (t.matches("a")) t.removeAttribute("href"); 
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
if (neben) { neben = ""; zeichne(); }
wahl = i; markiere(); zeichneAufbau();
const t = $$("[data-teil]", buehne.root)[i], r = $(".regler"), zeile = $(`#teileliste [data-zeile="${i}"]`);
if (hin && t) $("#vorschau").scrollTo({top: Math.max(0, t.offsetTop - 60), behavior: RUHIG ? "auto" : "smooth"});
if (!r) { if (!hin && zeile && innerWidth > 1080) zeile.scrollIntoView({block: "nearest", behavior: RUHIG ? "auto" : "smooth"}); return; }
if (!hin && zeile && r.scrollHeight > r.clientHeight + 4 && getComputedStyle(r).overflowY === "auto") r.scrollTop += zeile.getBoundingClientRect().top - r.getBoundingClientRect().top - 90;
}
function tat(was, i) {
const n = {hoch: i - 1, runter: i + 1}[was];
if (was === "neu") return oeffneTeile(i + 1);
if (n !== undefined) { wahl = n; bauWeb((w, s) => s.teile.splice(n, 0, ...s.teile.splice(i, 1))); }
if (was === "doppelt") { wahl = i + 1; bauWeb((w, s) => s.teile.splice(i + 1, 0, {...structuredClone(s.teile[i]), k: w.lauf++})); }
if (was === "weg") { wahl = -1; bauWeb((w, s) => s.teile.splice(i, 1)); melde("Abschnitt entfernt. „Rückgängig“ holt ihn zurück."); }
if (wahl >= 0) waehleTeil(wahl, true);
}


const auswahl = (name, attr, werte, jetzt) => `<label>${name}<select ${attr}>${werte.map(([w, t]) => `<option value="${esc(w)}"${String(w) === String(jetzt) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;

const FEINWORT = {
a: ["Ausrichtung", ["links", "mittig", "rechts"]], b: ["Breite", ["schmal", "mittel", "breit", "bis zum Rand"]], s: ["Nebeneinander", ["eins", "zwei", "drei", "vier"]], f: ["Form der Fotos", ["flach", "quer", "quadratisch", "hoch"]],
h: ["Überschrift", "leise", "laut", 3], o: ["Abstand oben", "eng", "luftig", 4], u: ["Abstand unten", "eng", "luftig", 4]
};
function feinschliff(t) {
const o = t.o || {}, n = Object.keys(o).filter(k => feinGeht(k, t, z)).length;
const zeilen = Object.entries(FEINWORT).filter(([k]) => feinGeht(k, t, z)).map(([k, [name, worte, ende, mitte]]) => Array.isArray(worte)
? `<div role="group" aria-label="${name}"><span class="feldname">${name}</span><div class="marken">${worte.map((w, i) => { const wert = i + FEIN[k][0]; return k === "b" && i === 3 && !RANDLOS.includes(t.t) ? "" : `<button type="button" data-fein="${k}" data-fw="${wert}" aria-pressed="${o[k] === wert}">${w}</button>`; }).join("")}</div></div>`
: `<div><span class="feldname">${name}</span><div class="zugfeld"><span>${worte}</span><input type="range" data-fein="${k}" min="${FEIN[k][0]}" max="${FEIN[k][1]}" value="${o[k] ?? mitte}" aria-label="${name}, von ${worte} bis ${ende}"><span>${ende}</span></div></div>`).join("");
return `<details data-auf="fein"><summary>Feinschliff${n ? ` <i>${n}</i>` : ""}</summary><div class="feinliste">${zeilen}<div class="knoepfe"><button type="button" class="knopf leer" data-feinalle${n ? "" : " disabled"}>Für die ganze Seite übernehmen</button><button type="button" class="knopf leer" data-feinweg${n ? "" : " disabled"}>Zurücknehmen</button></div></div></details>`;
}

const teilElement = i => $$("[data-teil]", buehne.root)[i];
const eintragsname = (el, i) => el && $(`[data-t="t${i}"]`, el)?.textContent.trim() || `Nummer ${i + 1}`;
function reihenfolge(t, i) {
const art = finde(TEILE, t.t), n = art.n && (t.n || art.n[1]), el = edit && teilElement(i); if (!n || !el) return "";
return `<details data-auf="folge"><summary>Reihenfolge</summary><ol class="folge">${Array.from({length: n}, (_, j) => { const name = esc(eintragsname(el, j)), b = $(`[data-b="f${j}"] img`, el); return `<li>${b ? `<img src="${b.getAttribute("src")}" alt="">` : ""}<span>${name}</span>${[["hoch", "nach oben", j === 0], ["runter", "nach unten", j === n - 1], ["weg", "entfernen", n <= art.n[0]]].map(([was, wort, zu]) => `<button type="button" data-folge="${was}" data-j="${j}" aria-label="${name} ${wort}"${zu ? " disabled" : ""}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${BILDER[was]}"/></svg></button>`).join("")}</li>`; }).join("")}</ol></details>`;
}

function ordne(was, j) {
const t = seite().teile[wahl], art = finde(TEILE, t.t), n = t.n || art.n[1], el = teilElement(wahl), nurListe = t.t === "zeiten" ? /^(t|e)(\d+)$/ : /^([a-z]+)(\d+)$/;
const worte = {}, bilder = {};
for (const e of $$("[data-t]", el)) if (nurListe.test(e.dataset.t)) { const k = e.cloneNode(true); $$("br", k).forEach(b => b.replaceWith("\n")); worte[e.dataset.t] = k.textContent; }
for (const e of $$("[data-b]", el)) if (nurListe.test(e.dataset.b)) bilder[e.dataset.b] = fotoVon({...z, fo: z.fo === "grafik" ? "natur" : z.fo}, INHALT, t, e.dataset.b, t.t === "team" ? "person" : "", seite());
bauWeb((w, s) => {
const p = s.teile[wahl]; p.x = {...worte, ...p.x}; p.b = {...bilder, ...p.b};
const tausche = (a, b) => { for (const m of [p.x, p.b, p.l]) for (const k of new Set(Object.keys(m).map(k => k.match(nurListe)).filter(x => x && (+x[2] === a || +x[2] === b)).map(x => x[1]))) { const [x, y] = [m[k + a], m[k + b]]; if (y === undefined) delete m[k + a]; else m[k + a] = y; if (x === undefined) delete m[k + b]; else m[k + b] = x; } };
if (was === "weg") { for (let a = j; a < n - 1; a++) tausche(a, a + 1); for (const m of [p.x, p.b, p.l]) for (const k in m) { const x = k.match(nurListe); if (x && +x[2] === n - 1) delete m[k]; } p.n = n - 1; }
else tausche(j, j + (was === "hoch" ? -1 : 1));
});
if (was === "weg") melde("Entfernt. „Rückgängig“ holt es zurück.");
}
function einstellungen(t, i) {
const art = finde(TEILE, t.t), anzahl = art.n && (t.n || art.n[1]), ziele = [["", "Wie vorgeschlagen"], ...WEB.seiten.map(s => [s.k, s.n])];
const links = edit ? $$("a[data-t]", $$("[data-teil]", buehne.root)[i] || buehne.inhalt) : [];
return `<div class="einstellung">
${art.v ? auswahl("Darstellung", 'data-e="v"', art.v.map((n, k) => [k, n]), t.v) : ""}${t.t === "kopfbild" ? auswahl("Wirkung", 'data-kopf="1"', KOPFBEREICHE.map(k => [k.id, nenn("kopf", k)]), z.he) : ""}
<div><span class="feldname">Hintergrund</span><div class="gruende">${GRUENDE.map((g, k) => { const n = KUNDE ? WORTE.grund[k] : g; return `<button type="button" data-grund="${k}" aria-pressed="${k === t.g}" title="${n}" aria-label="Hintergrund ${n}" data-css="background:#${z["pfia"[k]]}"></button>`; }).join("")}</div></div>
${art.n ? `<div><span class="feldname">Anzahl</span><div class="zaehler"><button type="button" data-zahl="-1" aria-label="Weniger"${anzahl <= art.n[0] ? " disabled" : ""}>−</button><output>${anzahl}</output><button type="button" data-zahl="1" aria-label="Mehr"${anzahl >= art.n[2] ? " disabled" : ""}>+</button></div></div>` : ""}
${reihenfolge(t, i)}
${feinschliff(t)}
${links.length ? `<details data-auf="links"><summary>Links</summary>${links.map(a => auswahl(`„${esc(a.textContent || "leer")}“${a.closest(".karte") ? ` bei „${esc($("h3", a.closest(".karte"))?.textContent || "")}“` : ""} führt zu`, `data-ziel="${a.dataset.t}"`, ziele, t.l[a.dataset.t] ?? "")).join("")}</details>` : ""}
</div>`;
}
let zieht = false; 
const NEBEN = [["impressum", "Impressum"], ["datenschutz", "Datenschutz"]];
function zeichneAufbau() {
const sn = WEB.seiten.length, tn = seite().teile.length;
const tippt = zieht || document.activeElement?.matches?.("#aufbau input[type=text]");
$("#seitenreiter").innerHTML = WEB.seiten.map((s, i) => `<button type="button" role="tab" data-nr="${i}" aria-selected="${i === seiteNr && !neben}">${esc(s.n)}</button>`).join("") + NEBEN.map(([k, n]) => `<button type="button" role="tab" data-neben="${k}" aria-selected="${k === neben}">${n}</button>`).join("");
$("#seite-neu").hidden = sn >= HOECHSTENS.seiten; $("#teil-neu").disabled = tn >= HOECHSTENS.teile;
if (tippt) return;
const offen = new Set($$("#teileliste details[open]").map(d => d.dataset.auf)), aktiv = document.activeElement?.closest?.("#aufbau") && document.activeElement;
const merker = aktiv && [["i", "tat"], ["grund"], ["zahl"], ["e"], ["ziel"], ["kopf"], ["nr"], ["fein", "fw"], ["fein"], ["folge", "j"]].map(l => l.every(k => k in aktiv.dataset) && l.map(k => `[data-${k}="${aktiv.dataset[k]}"]`).join("")).find(Boolean), inSeiten = aktiv?.closest?.("#seitenliste");
$("#seitenliste").innerHTML = WEB.seiten.map((s, i) => `<li data-zeile="${i}"><div class="zeile"${i ? ' draggable="true"' : ""}><button type="button" class="wahl" data-nr="${i}" aria-current="${i === seiteNr}">${esc(s.n)}</button>${i === seiteNr && i ? taste("hoch", i, i === 1) + taste("runter", i, i === sn - 1) + taste("weg", i) : ""}</div>${i === seiteNr ? `<div class="einstellung"><label>Name der Seite<input type="text" id="seitenname" maxlength="30" value="${esc(s.n)}"></label></div>` : ""}</li>`).join("");
$("#teiletitel").textContent = "Abschnitte auf „" + seite().n + "“";
setzHTML($("#teileliste"), seite().teile.map((t, i) => `<li data-zeile="${i}"${i === wahl ? ' class="gewaehlt"' : ""}><div class="zeile" draggable="true"><button type="button" class="wahl" data-teilwahl="${i}" aria-expanded="${i === wahl}">${nenn("teil", finde(TEILE, t.t))}</button>${i === wahl ? ["hoch", "runter", "doppelt", "weg"].map(a => taste(a, i, {hoch: i === 0, runter: i === tn - 1, doppelt: tn >= HOECHSTENS.teile, weg: tn === 1}[a])).join("") : ""}</div>${i === wahl ? einstellungen(t, i) : ""}</li>`).join(""));
for (const d of $$("#teileliste details")) d.open = offen.has(d.dataset.auf);
if (merker) ($((inSeiten ? "#seitenliste " : "#teileliste ") + merker) || $(`${inSeiten ? "#seitenliste" : "#teileliste"} .gewaehlt .wahl, #seitenliste [aria-current=true]`))?.focus({preventScroll: true});
}
$("#seitenvorlagen").innerHTML = [...Object.keys(VORLAGEN).filter(n => n !== "Startseite"), "Leere Seite"].map(n => `<button type="button" data-vorlage="${n}">${n}</button>`).join("");
$("#seitenvorlagen").addEventListener("click", e => {
const v = e.target.closest("[data-vorlage]")?.dataset.vorlage; if (!v || WEB.seiten.length >= HOECHSTENS.seiten) return;
$("#seite-neu").open = false; const n = WEB.seiten.length;
seiteNr = n; wahl = -1; bauWeb(w => { neueSeite(w, v === "Leere Seite" ? "Neue Seite" : v, v); if (v === "Leere Seite") w.seiten[n].teile.length = 2; });
$("#vorschau").scrollTop = 0; $("#seitenname").focus(); $("#seitenname").select();
});
$("#seitenreiter").addEventListener("click", e => { const k = e.target.closest("[data-neben]")?.dataset.neben; if (k) { zeigeNeben(k); $(`[data-neben="${k}"]`).focus({preventScroll: true}); return; } const b = e.target.closest("[data-nr]"); if (b) { const n = +b.dataset.nr; zeigeSeite(n); $(`#seitenreiter [data-nr="${n}"]`).focus({preventScroll: true}); } });
function schiebeSeite(von, nach) {
const offen = seite().k, n = Math.max(1, Math.min(WEB.seiten.length - 1, nach));
bauWeb(w => { w.seiten.splice(n, 0, ...w.seiten.splice(von, 1)); seiteNr = w.seiten.findIndex(s => s.k === offen); });
}
$("#seitenliste").addEventListener("click", e => {
const nr = e.target.closest("[data-nr]"), t = e.target.closest("[data-tat]");
if (nr) return zeigeSeite(+nr.dataset.nr);
if (!t) return; const i = +t.dataset.i;
if (t.dataset.tat === "weg") { seiteNr = i - 1; wahl = -1; bauWeb(w => w.seiten.splice(i, 1)); melde("Seite entfernt. „Rückgängig“ holt sie zurück."); }
else schiebeSeite(i, i + (t.dataset.tat === "hoch" ? -1 : 1));
});
$("#seitenliste").addEventListener("input", e => { if (e.target.id !== "seitenname") return; const n = e.target.value.trim() || "Seite"; bauWeb((w, s) => { s.n = n; }, {still: true}); buehne.inhalt.innerHTML = markup; nachZeichnen(); $("#teiletitel").textContent = "Abschnitte auf „" + n + "“"; });
$("#seitenliste").addEventListener("focusout", e => { if (e.target.id === "seitenname") setTimeout(zeichneAufbau); });
$("#seitenliste").addEventListener("keydown", e => { if (e.target.id === "seitenname" && e.key === "Enter") e.target.blur(); });

$("#teileliste").addEventListener("click", e => {
const w = e.target.closest("[data-teilwahl]"), t = e.target.closest("[data-tat]"), g = e.target.closest("[data-grund]"), n = e.target.closest("[data-zahl]"), art = () => finde(TEILE, seite().teile[wahl].t);
const f = e.target.closest("button[data-fein]"), o = e.target.closest("[data-folge]");
if (f) return bauWeb((x, s) => { const p = s.teile[wahl], k = f.dataset.fein, wert = +f.dataset.fw; p.o = {...p.o}; if (p.o[k] === wert) delete p.o[k]; else p.o[k] = wert; });
if (o) return ordne(o.dataset.folge, +o.dataset.j);
if (e.target.closest("[data-feinweg]")) return bauWeb((x, s) => { s.teile[wahl].o = {}; });
if (e.target.closest("[data-feinalle]")) { bauWeb((x, s) => { for (const p of s.teile) p.o = {...s.teile[wahl].o}; }); return melde("Gilt jetzt für alle Abschnitte dieser Seite. „Rückgängig“ nimmt es zurück."); }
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

$("#teileliste").addEventListener("pointerdown", e => { if (e.target.matches("input[type=range]")) zieht = true; });
for (const ende of ["pointerup", "pointercancel"]) addEventListener(ende, () => { if (zieht) setTimeout(() => { zieht = false; zeichneAufbau(); }); });
$("#teileliste").addEventListener("input", e => { const k = e.target.dataset.fein; if (k) bauWeb((x, s) => { s.teile[wahl].o = {...s.teile[wahl].o, [k]: +e.target.value}; }, {sofort: false}); });

let gezogen = null;
for (const [liste, tu] of [["#teileliste", (a, b) => { wahl = b; bauWeb((w, s) => s.teile.splice(b, 0, ...s.teile.splice(a, 1))); waehleTeil(b, true); }], ["#seitenliste", schiebeSeite]]) {
const l = $(liste), reihe = e => e.target.closest?.("[data-zeile]");
l.addEventListener("dragstart", e => { gezogen = {l, von: +reihe(e).dataset.zeile}; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); });
l.addEventListener("dragover", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); r.classList.add("ziel"); r.classList.toggle("danach", +r.dataset.zeile > gezogen.von); });
l.addEventListener("drop", e => { const r = reihe(e); if (gezogen?.l !== l || !r) return; e.preventDefault(); const nach = +r.dataset.zeile; if (nach !== gezogen.von) tu(gezogen.von, nach); });
l.addEventListener("dragend", () => { gezogen = null; $$(".ziel", l).forEach(x => x.classList.remove("ziel", "danach")); });
}
$$("[data-tafel]").forEach(b => b.addEventListener("click", () => $$("[data-tafel]").forEach(x => { x.setAttribute("aria-selected", x === b); $("#" + x.dataset.tafel).hidden = x !== b; })));
$("#web-neu").addEventListener("click", () => { WEB = vorlageWeb(brief); seiteNr = 0; wahl = -1; sichere(); zeichne(); frischeProben(0); melde("Aufbau zurückgesetzt. „Rückgängig“ holt ihn zurück."); });



const getippt = el => { el.style.textTransform = "none"; const t = el.innerText; el.style.textTransform = ""; return t; };
function tippe(el) {
const i = +el.closest("[data-teil]").dataset.teil, k = el.dataset.t, t = getippt(el).replace(/\u00a0/g, " ").replace(/\r/g, "").replace(/\n$/, "").slice(0, 900), h1 = el.closest("h1");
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
const a = e.target.closest("a"), t = e.target.closest("[data-teil]"), w = e.target.closest("[data-tat]");

const daneben = t && !a && !w && e.detail && !e.target.closest("[data-t]");
const f = e.target.closest("[data-b]") || daneben && $$("[data-b]", t).find(b => { const r = b.getBoundingClientRect(); return b.parentElement === t && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
if (a?.dataset.seite) return zeigeSeite(WEB.seiten.findIndex(s => s.k === +a.dataset.seite));
const recht = a?.getAttribute("href")?.match(/^(impressum|datenschutz)/); if (recht) return zeigeNeben(recht[1]);
if (!edit || neben) {
const n = a ? [...dateien(WEB).values()].indexOf(a.getAttribute("href")) : -1;
if (n >= 0) zeigeSeite(n);
return;
}
if (e.target.closest(".fragen summary")) e.preventDefault();
if (w) return tat(w.dataset.tat, +w.dataset.i);
if (!t) return;
if (+t.dataset.teil !== wahl) waehleTeil(+t.dataset.teil);
if (f) oeffneFoto(+t.dataset.teil, f.dataset.b);
});

function schalteGross(an) { $(".buehne").classList.toggle("voll", an); document.documentElement.classList.toggle("fest", an); $("#gross").setAttribute("aria-pressed", an); $("#gross").textContent = an ? "Schließen" : "Groß"; passeAn(); }
$("#gross").addEventListener("click", () => schalteGross(!$(".buehne").classList.contains("voll")));
addEventListener("keydown", e => { if (e.key === "Escape" && $(".buehne.voll") && !$("dialog[open]")) schalteGross(false); });


let einfuegen = 0;
$("#teilwahl").innerHTML = TEILE.map(t => `<button type="button" data-neu="${t.id}"><span class="teilbild"><div></div></span><b>${nenn("teil", t)}</b></button>`).join("");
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
const fotosZu = id => FOTOS.filter(f => f.b.includes(id) || finde(BRANCHEN, id)?.fotos?.includes(f.id));
const MEINE = "meine", GRAFIK = "grafik";
function oeffneFoto(i, k) {
fotoZiel = {i, k}; const t = seite().teile[i], jetzt = t.b[k];
thema = EIGENE.has(jetzt) ? MEINE : z.fo === "grafik" ? GRAFIK : fotosZu(brief.branche).length ? brief.branche : FOTOS.length ? "alle" : GRAFIK;
zeichneFotos(); $("#fotodialog").showModal();
}
function zeichneFotos() {
const t = seite().teile[fotoZiel.i], k = fotoZiel.k, jetzt = fotoVon(z, INHALT, t, k, t.t === "team" ? "person" : "", seite());
const themen = [EIGENE.size && [MEINE, "Meine Fotos"], ...BRANCHEN.filter(b => fotosZu(b.id).length).map(b => [b.id, b.name]), FOTOS.some(f => f.b.includes("alle")) && ["alle", "Allgemein"], [GRAFIK, "Grafik"]].filter(Boolean);
$("#fotothemen").innerHTML = themen.map(([id, n]) => `<button type="button" data-thema="${id}" aria-pressed="${id === thema}">${n}</button>`).join("");
const kachel = (id, innen, name) => `<button type="button" data-foto="${id}" aria-pressed="${id === jetzt}" aria-label="${esc(name)}">${innen}</button>`;
setzHTML($("#fotowahl"), thema === MEINE ? [...EIGENE].map(([id, f], n) => kachel(id, `<img src="${f.url}" alt="">`, `Eigenes Foto ${n + 1}`)).join("")
: thema === GRAFIK ? [0, 1, 2, 3, 4, 5, 6].map(n => kachel("motiv-" + n, `<span data-css="--akzent:#${z.a};--tinte:#${z.i};--papier:#${z.p};background:#${z.f}">${motiv(n)}</span>`, `Grafik ${n + 1}`)).join("")
: fotosZu(thema).map(f => kachel(f.id, `<img src="${quelle(`fotos/klein/${f.id}.webp`)}" alt="" loading="lazy">`, f.d)).join(""));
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

const linkZum = (mitAngaben = true) => (/^http/.test(location.protocol) ? location.href.split("#")[0] + "#" : "") + (KUNDE ? kundencode(z) : rezept(z)) + "~" + webCode(WEB, mitAngaben ? INHALT : {...INHALT, a: null});


$("#teilen").addEventListener("click", async () => {
const ohne = logo || eigeneFotos().length ? " Logo und eigene Fotos sind nicht dabei." : "", url = linkZum(false);
if (/^http/.test(url) && navigator.share && matchMedia("(pointer:coarse)").matches) {
try { await navigator.share({title: brief.name || "Entwurf einer Webseite", url}); if (ohne) melde("Geteilt." + ohne); return; } catch (f) { if (f.name === "AbortError") return; }
}
kopiere(url, "Link kopiert." + ohne);
});


const proben = [];
const probenmass = new ResizeObserver(l => l.forEach(({target: t}) => { const d = t.firstElementChild, m = t.clientWidth / 1200; d.style.transform = `scale(${m})`; t.style.setProperty("--fahrt", Math.max(0, d.offsetHeight * m - t.clientHeight)); }));



const leer = () => ({branche: "", wirkung: "", zweck: "", slogan: "", logofarbe: true, name: "", ziel: "", termin: "", wer: "", mail: "", tel: "", weg: "", ablage: KUNDE ? "einfach" : "cloudflare", funktionen: ["kontakt"], angaben: {}});
const text = w => typeof w === "string" ? w : "";

var ABLAGEN = {einfach: "eigenes Konto, nur Dateien", webspace: "normaler Webspace", cloudflare: "Cloudflare, ohne PHP"};
function pruefeBrief(b) { const l = leer(); return b ? {branche: finde(BRANCHEN, b.branche)?.id || "", wirkung: finde(WIRKUNGEN, b.wirkung)?.id || "", zweck: !finde(BRANCHEN, b.branche)?.still && finde(ZIELE, b.zweck)?.id || "", slogan: text(b.slogan).slice(0, 60), logofarbe: b.logofarbe !== false, name: text(b.name), ziel: text(b.ziel), termin: text(b.termin), wer: text(b.wer), mail: text(b.mail), tel: text(b.tel), angaben: pruefeAngaben(b.angaben), weg: ["online", "kauf", "angebot"].includes(b.weg) ? b.weg : "", ablage: b.ablage in ABLAGEN ? b.ablage : l.ablage, funktionen: FUNKTIONEN.map(f => f.id).filter(f => (b.funktionen || l.funktionen).includes(f))} : l; }
var brief = pruefeBrief(holeJSON("handbuch-briefing"));
$("#b-funktionen").innerHTML = FUNKTIONEN.map(f => `<button type="button" data-funktion="${f.id}">${nenn("funktion", f)}</button>`).join("");


var gehostet = false;
const wegJetzt = () => !KUNDE ? brief.weg || "angebot" : gehostet ? brief.weg || "online" : brief.weg === "angebot" ? "angebot" : "kauf", PREISFELD = {kauf: "code", online: "online", get angebot() { return Number.isFinite(ANBIETER.preise?.einrichten) ? "einrichten" : "grund"; }};


function posten() {
const p = ANBIETER.preise || {}, w = x => Number.isFinite(x) ? x : null, seiten = WEB.seiten.map(s => s.n);
if (wegJetzt() === "online") return [{name: `Webseite online, ${nenn("stil", finde(STILE, z.st))}. Seiten: ${seiten.join(", ")}`, menge: 1, einzel: w(p.online), endpreis: true}];
if (wegJetzt() === "kauf") return [{name: `Fertige Webseite als Dateien, ${nenn("stil", finde(STILE, z.st))}. Seiten: ${seiten.join(", ")}`, menge: 1, einzel: w(p.code), endpreis: true}];
const extras = fest => brief.funktionen.map(f => ({name: finde(FUNKTIONEN, f).name, menge: 1, einzel: fest && f === "kontakt" ? 0 : w(p.funktion?.[f])}));
if (Number.isFinite(p.einrichten)) return [{name: `Webseite einrichten, ${nenn("stil", finde(STILE, z.st))}. Seiten: ${seiten.join(", ")}`, menge: 1, einzel: p.einrichten, endpreis: true}, ...extras(true)];
return [{name: KUNDE ? `Webseite, ${nenn("stil", finde(STILE, z.st))}` : `Webseite im Stil ${finde(STILE, z.st).name}`, menge: 1, einzel: w(p.grund)}, {name: "Seiten: " + seiten.join(", "), menge: seiten.length, einzel: w(p.seite)}, {name: (KUNDE ? "Bewegungen: " : "Effekte: ") + z.fx.map(f => nenn("effekt", finde(EFFEKTE, f))).join(KUNDE ? "; " : ", "), menge: z.fx.length, einzel: w(p.effekt)},
...extras(false)].filter(x => x.menge);
}
function preis() {
const p = ANBIETER.preise; if (!Number.isFinite(p?.[PREISFELD[wegJetzt()]])) return null;
const liste = posten().map(x => ({name: /^(Seiten|Effekte|Bewegungen):/.test(x.name) ? x.name.split(":")[0] + ": " + x.menge : x.name.split(",")[0], wert: x.einzel === null ? null : x.einzel * x.menge}));
const geld = n => n.toLocaleString("de-DE", {style: "currency", currency: p.waehrung || "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const offen = liste.some(x => x.wert === null), summe = liste.reduce((s, x) => s + (x.wert || 0), 0);
return {kurz: (offen ? "ab " : "") + geld(summe), text: (offen ? "ab " : "") + geld(summe) + (p.hinweis ? " " + p.hinweis : "") + (wegJetzt() === "angebot" ? ", unverbindlich" : ""), posten: liste.map(x => [x.name, x.wert === null ? "auf Anfrage" : x.wert === 0 ? "enthalten" : geld(x.wert)])};
}


const auftritt = () => [brief.branche && "Branche: " + finde(BRANCHEN, brief.branche).name, brief.wirkung && "Wirkung: " + finde(WIRKUNGEN, brief.wirkung).name, brief.zweck && "Zweck: " + finde(ZIELE, brief.zweck).name, brief.slogan.trim() && "Slogan: " + brief.slogan.trim(), logo && "Logo: " + (bilderDabei ? "im Anhang" : "vorhanden, Datei folgt"), eigeneFotos().length && `Eigene Fotos: ${eigeneFotos().length}, ${!bilderDabei ? "Dateien folgen" : eigeneFotos().length > 14 ? "14 davon im Anhang" : "im Anhang"}`].filter(Boolean);
const DIREKT = KUNDE && !!ANBIETER.server && /^http/.test(location.protocol); 
let bilderDabei = DIREKT, verkauf = null; 
const eigeneFotos = () => [...new Set(WEB.seiten.flatMap(s => s.teile.flatMap(t => Object.values(t.b))))].filter(id => EIGENE.has(id));
const seitentext = () => punkte(WEB.seiten.map(s => `${s.n}: ${s.teile.map(t => nenn("teil", finde(TEILE, t.t))).join(", ")}`));
const punkte = l => l.map(t => "• " + t).join("\n") || "• noch offen";


function zeigeBrief(t) { const i = t.search(/(#|entwurf-|rezept-)[\w.-]*~/), j = i < 0 ? t.length : t.slice(i).search(/\s|$/) + i, c = document.createElement("span"); c.className = "lang"; c.textContent = t.slice(i < 0 ? j : i, j); $("#btext").replaceChildren(t.slice(0, i < 0 ? j : i), c, t.slice(j)); }
function zeichneBriefing() {
if (KUNDE) zeigeWeg();
$("#ablage").value = brief.ablage;
const t = briefText(); zeigeBrief(t); 
$$("[data-funktion]").forEach(b => b.setAttribute("aria-pressed", brief.funktionen.includes(b.dataset.funktion)));
}
function aendereBrief(teil) { brief = pruefeBrief({...brief, ...teil}); merke("handbuch-briefing", brief); if (["name", "slogan", "branche", "wirkung", "zweck", "logofarbe", "angaben", "weg", "ablage"].some(k => k in teil)) zeichneInhalt(); zeichneBriefing();  }
$("#ablage").addEventListener("change", e => aendereBrief({ablage: e.target.value}));
const EINGABEN = {name: "#b-name", slogan: "#s-slogan", ziel: "#b-ziel", termin: "#b-termin", ...(KUNDE && {wer: "#b-wer", mail: "#b-mail2", tel: "#b-tel"})};
const fuelle = () => { for (const k in EINGABEN) $(EINGABEN[k]).value = brief[k]; $("#s-name").value = brief.name; for (const e of $$("[data-angabe]")) e.value = brief.angaben[e.dataset.angabe] || ""; };
for (const e of $$("[data-angabe]")) { e.maxLength = ANGABEN[e.dataset.angabe]; e.addEventListener("input", () => { e.removeAttribute("aria-invalid"); aendereBrief({angaben: {...brief.angaben, [e.dataset.angabe]: e.value}}); }); }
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

function rangliste() {
const punkteFuer = (liste, id, gewicht) => { const n = liste ? liste.indexOf(id) : -1; return n < 0 ? 0 : gewicht - n; };
const b = finde(BRANCHEN, brief.branche), w = finde(WIRKUNGEN, brief.wirkung);
return b || w ? STILE.map(s => [s.id, punkteFuer(b?.stile, s.id, 5) + punkteFuer(w?.stile, s.id, 7)]).sort((x, y) => y[1] - x[1]).map(x => x[0]) : ["swiss", "organisch", "kino", ...STILE.map(s => s.id).filter(id => !["swiss", "organisch", "kino"].includes(id))];
}

let probenuhr;

function oeffneWeb(w) { if (!w) return; WEB = w.web; seiteNr = 0; wahl = -1; aendereBrief({name: w.name, slogan: w.slogan, branche: w.branche, ...(Object.keys(w.a).length && {angaben: w.a})}); fuelle(); }
function zeichneInhalt() {
if (!WEB?.frei) { 
const neu = vorlageWeb(brief); if (JSON.stringify(neu) !== JSON.stringify(WEB)) { WEB = neu; seiteNr = Math.min(seiteNr, WEB.seiten.length - 1); wahl = -1; if (verlauf[stelle]) verlauf[stelle].web = WEB; }
}
INHALT = {name: brief.name.trim(), slogan: brief.slogan.trim(), branche: brief.branche, logo, a: brief.angaben, ablage: !KUNDE || wegJetzt() === "kauf" ? brief.ablage : "cloudflare"};
$("#s-name").placeholder = finde(BRANCHEN, brief.branche)?.beispiel || "Bäckerei Lorem";
for (const k of ["branche", "wirkung", "zweck"]) $$(`#s-${k} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.wert === brief[k]));
$("#s-slogan").placeholder = finde(BRANCHEN, brief.branche)?.slogan || "Ein kurzer Satz";
$("#s-logobild").hidden = $("#s-logoweg").hidden = !logo; $("#s-logotext").textContent = logo ? "Anderes Logo" : "Logo auswählen";
$("#s-logobild").innerHTML = logo ? `<img src="${logo.url}" alt="Logo">` : "";
$("#s-farbzeile").hidden = !logo?.farbe; $("#s-logofarbe").checked = brief.logofarbe;
frischeProben(250); zeichne();
}


function frischeProben(warte) { clearTimeout(probenuhr); probenuhr = setTimeout(() => {  proben.forEach(f => f()); }, warte); }
$(KUNDE ? "#ablauf" : "#start").addEventListener("click", e => {
const w = e.target.closest("[data-wert]");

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


const SCHRITTE = $$("[data-schritt]").map(e => ({id: e.dataset.schritt, kurz: e.dataset.kurz, e}));
const zuletzt = holeJSON("handbuch-schritt") || {};
let schritt = 0, weit = Math.min(SCHRITTE.length - 1, Math.max(0, parseInt(zuletzt.weit) || 0));

let selbst = !!zuletzt.selbst;
$("#ablauf").addEventListener("click", e => { if (!selbst && e.target.closest("#s-branche,#s-wirkung") && e.target.closest("[data-wert]") && (brief.branche || brief.wirkung)) ladeStil(rangliste()[0]); });
const hier = id => SCHRITTE[schritt].id === id;
$("#schritte").innerHTML = SCHRITTE.map((s, n) => `<li><button type="button" data-geh="${s.id}"><canvas data-stein="${"beshawikoz"[n]}" data-paar="${n % 6}" aria-hidden="true"></canvas><span>${s.kurz}</span></button></li>`).join("");
const steine = $$("#schritte canvas").map(Druck.stein), wand = Druck.wand($("#wand"));
const nameSetzen = () => wand.setze(brief.name.trim());

const merkeSchritt = () => merke("handbuch-schritt", {id: SCHRITTE[schritt].id, weit, selbst});
function geh(id, {neu = true, fokus = true} = {}) {
const n = SCHRITTE.findIndex(s => s.id === id); if (n < 0) return;
schritt = n; weit = Math.max(weit, n); merkeSchritt(); zaehle(id);
SCHRITTE.forEach((s, i) => { s.e.hidden = i !== n; });
$("#ablauf").dataset.jetzt = id; $("#hinweis").textContent = "";
schalteGross(false); edit = id === "inhalt"; wahl = -1; neben = id === "kontakt" ? "impressum" : ""; if (!edit) seiteNr = 0;
if (id === "briefing") fuelleVor();
if (neu && !EINGEBETTET) history.pushState(null, "", "#" + id);
$$("#schritte button").forEach((b, i) => { b.classList.toggle("war", i <= weit && i !== n); i === n ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
steine.forEach((s, i) => i <= weit ? s.stempeln(i === n) : s.loesen());
const jetzt = $("#schritte [aria-current]"), leiste = $("#schritte"); leiste.scrollLeft = jetzt.offsetLeft - 60;
$("#f-zurueck").disabled = n === 0; $("#f-weiter").hidden = n === SCHRITTE.length - 1;
$("#f-weiter").innerHTML = "Weiter" + (SCHRITTE[n + 1] ? `<span>: ${SCHRITTE[n + 1].kurz}</span>` : "");
$("#f-stand").textContent = `Schritt ${n + 1} von ${SCHRITTE.length}`; document.documentElement.style.setProperty("--fortschritt", (n + 1) / SCHRITTE.length);
zeichne(); $("#vorschau").scrollTop = 0; maleKacheln();
if (fokus) { scrollTo({top: 0, behavior: "instant"}); $("h1", SCHRITTE[n].e).focus({preventScroll: true}); }
}


const offenePunkte = new Set(), gemeldet = new Set(); let zaehlt = false;
const zaehle = p => { if (!gemeldet.has(p)) { gemeldet.add(p); offenePunkte.add(p); } };
const meldePunkte = () => { if (!zaehlt || !offenePunkte.size || navigator.globalPrivacyControl) return; const f = new FormData(); f.append("felder", JSON.stringify({punkte: [...offenePunkte]})); offenePunkte.clear(); fetch(ANBIETER.server + "schritt", {method: "POST", headers: {"X-Baukasten": "1"}, body: f, keepalive: true}).catch(() => {}); };
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") meldePunkte(); }); addEventListener("pagehide", meldePunkte);
let gestartet = false, SCHNELL = null; 
function aufSchritt(h) {
if (h === "schnell" && SCHNELL) { history.replaceState(null, "", location.pathname + location.search); setTimeout(SCHNELL); }
const id = SCHRITTE.some(s => s.id === h) ? h : gestartet ? SCHRITTE[0].id : zuletzt.id || SCHRITTE[0].id, erstes = !gestartet; gestartet = true;
if (!erstes && hier(id)) return;
geh(SCHRITTE.some(s => s.id === id) ? id : SCHRITTE[0].id, {neu: false, fokus: !erstes});
}

function losgeht(h) {
const m = h.match(/^los-([\w-]{1,600})$/); if (!m) return false;
history.replaceState(null, "", location.pathname + location.search);
try {
const [name, branche, wirkung] = JSON.parse(entpacke64(m[1])); gestartet = true;
aendereBrief({...(typeof name === "string" && name.trim() && {name: name.slice(0, 80)}), ...(finde(BRANCHEN, branche) && {branche}), ...(finde(WIRKUNGEN, wirkung) && {wirkung})}); fuelle();
if (!selbst && (brief.branche || brief.wirkung)) ladeStil(rangliste()[0]);
geh("eindruck", {fokus: false}); return true;
} catch { return false; }
}
function zumStudio(text) { gestartet = selbst = true; geh("inhalt"); melde(text); }
document.addEventListener("click", e => { const b = e.target.closest("[data-geh]"); if (b) geh(b.dataset.geh); });
$("#f-weiter").addEventListener("click", () => geh(SCHRITTE[schritt + 1].id));
$("#f-zurueck").addEventListener("click", () => geh(SCHRITTE[schritt - 1].id));
$("#f-ansehen").addEventListener("click", () => { schalteGross(true); $("#gross").focus(); });


function zeigeStelle(wahlort) {
let nr = seiteNr;
if (wahlort && !$(wahlort, buehne.inhalt)) nr = WEB.seiten.findIndex((_, i) => { const d = document.createElement("template"); d.innerHTML = baueSeite(z, INHALT, {nr: i}); return $(wahlort, d.content); });
if (nr < 0) return false;
if (nr !== seiteNr) zeigeSeite(nr);
const el = wahlort && $(wahlort, buehne.inhalt), v = $("#vorschau"); let y = 0;
for (let e = el; e && e !== buehne.inhalt; e = e.offsetParent) y += e.offsetTop;
v.scrollTo({top: Math.max(0, y - 90), behavior: RUHIG ? "auto" : "smooth"}); return true;
}


const abschnittNur = t => { const web = {frei: true, lauf: 9, seiten: [{k: 0, n: "Start", teile: []}, ...WEB.seiten.slice(1)]}; web.seiten[0].teile = [WEB.seiten[0].teile.find(x => x.t === t) || neuerTeil(web, t)]; return web; };
const kleinbild = (s, t) => baueSeite(s, INHALT, {web: abschnittNur(t), kurz: true});
const erstesFoto = () => fotosFuer(brief.branche)[0]?.id;
const fotoHTML = (id, stil = z.fo) => stil === "grafik" || !id ? `<div class="bild">${motiv(1)}</div>` : `<div class="bild foto"><img src="${FOTOWEG(id)}" alt="" loading="lazy"></div>`;
const beispiel = () => esc(INHALT.name || "Ihr Name");
const FARBEN = ["p", "i", "a", "f"], farbenVon = s => Object.fromEntries(FARBEN.map(k => [k, s[k]]));
const stilfarben = () => farbenVon(mitLogofarbe(ausStil(z.st)));
const gleich = (a, b) => FARBEN.every(k => a[k] === b[k]);

const KACHELN = {
stil: {breite: 1200, liste: () => rangliste().map(id => finde(STILE, id)), wort: s => nenn("stil", s), vorschlag: n => (brief.branche || brief.wirkung) && n < 3, an: s => s.id === z.st, nimm: s => { selbst = true; ladeStil(s.id); zeigeStelle(); },
male: s => { const x = stilMit(s.id); return [baueCSS(x), baueSeite(x, INHALT, {kurz: true})]; }},
farbe: {breite: 460, liste: () => [{id: "stil", wort: "stimmig, passend zum Eindruck", ...stilfarben()}, ...PALETTEN], wort: p => p.wort, an: (p, l) => gleich(p, z) && l.find(x => gleich(x, z)) === p, nimm: p => setze(farbenVon(p)),
male: p => [baueCSS({...z, ...farbenVon(p), fx: [], b: 16}) + `.probe{display:grid;grid-template-columns:1fr 132px;height:300px}.probe>div:first-child{display:grid;align-content:center;justify-items:start;gap:20px;padding:28px}.probe h3{font-size:34px;line-height:1.05;overflow-wrap:anywhere}.probe>div+div{display:grid;grid-template-rows:2fr 1fr 1fr}`,
`<div class="seite"><div class="probe"><div><h3>${beispiel()}</h3><a class="knopf">Kontakt</a></div><div><i data-css="background:var(--akzent)"></i><i data-css="background:var(--flaeche)"></i><i data-css="background:var(--tinte)"></i></div></div></div>`]},
foto: {breite: 600, liste: () => FOTOSTILE, wort: f => nenn("foto", f), an: f => f.id === z.fo, nimm: f => { setze({fo: f.id}); },
male: f => [baueCSS({...z, fo: f.id, fx: []}) + ".seite>.bild{height:400px}", `<div class="seite">${fotoHTML(erstesFoto(), f.id)}</div>`]},
schrift: {breite: 460, liste: () => SCHRIFTEN, zeigt: s => alleSchriften || s.id === z.hf || ersteSchriften().includes(s.id), wort: s => nenn("schrift", s), an: s => s.id === z.hf, nimm: s => waehle({hf: s.id, tf: textZu(s)}),
male: s => { const n = INHALT.name || "Ihr Name"; return [baueCSS({...z, hf: s.id, tf: textZu(s), ks: 0, lw: VORGABE.lw, fx: [], b: 17}) + `.probe{height:230px;display:grid;align-content:center;gap:12px;padding:22px 28px}.probe h3{font-size:${Math.max(30, Math.min(62, 760 / Math.max(8, n.length)))}px;line-height:1.05;overflow-wrap:anywhere}.probe p{font-size:23px}`,
`<div class="seite"><div class="probe"><h3>${esc(n)}</h3><p>${esc(INHALT.slogan || finde(BRANCHEN, brief.branche)?.slogan || "Schön, dass Sie da sind.")}</p></div></div>`]; }},
schnitt: {breite: 460, liste: () => SCHNITTE, zeigt: s => schnitteVon().includes(s), wort: s => WORTE.schnitt[s.id], an: s => s === schnittJetzt(), nimm: s => waehle({w: s.w, ks: s.ks}),
male: s => { const n = INHALT.name || "Ihr Name"; return [baueCSS({...z, w: s.w, ks: s.ks, fx: [], b: 17}) + `.probe{height:230px;display:grid;align-content:center;padding:22px 28px}.probe h3{font-size:${Math.max(30, Math.min(66, 720 / Math.max(8, n.length)))}px;line-height:1.05;overflow-wrap:anywhere}`, `<div class="seite"><div class="probe"><h3>${esc(n)}</h3></div></div>`]; }},
lese: {breite: 460, liste: () => SCHRIFTEN, zeigt: s => LESESCHRIFTEN.includes(s.id) || s.id === z.tf, wort: s => nenn("schrift", s), an: s => s.id === z.tf, nimm: s => waehle({tf: s.id}),
male: s => [baueCSS({...z, tf: s.id, fx: [], b: 17}) + ".probe{height:230px;display:grid;align-content:center;padding:22px 28px}.probe p{font-size:27px;line-height:1.5}", `<div class="seite"><div class="probe"><p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy.</p></div></div>`]},
kopf: {breite: 1200, liste: () => KOPFBEREICHE, wort: k => nenn("kopf", k), an: k => k.id === z.he, nimm: k => { waehle({he: k.id}); zeigeStelle(); },
male: k => { const x = {...z, he: k.id, fx: []}; return [baueCSS(x) + ".fuss{display:none!important}.seite{min-height:750px}", kleinbild(x, "kopfbild")]; }},
raster: {breite: 1100, liste: () => RASTER.filter(r => r.id !== "auto"),  wort: r => nenn("raster", r), an: r => r.id === (z.gr === "auto" ? "spalten" : z.gr), nimm: r => { waehle({gr: r.id}); if (!zeigeStelle(".raster")) $("#hinweis").textContent = "Auf Ihren Seiten gibt es noch keine Kacheln. Im Schritt Inhalt fügen Sie welche hinzu."; },
male: r => { const x = {...z, gr: r.id, fx: []}; return [baueCSS(x) + ".kopf,.fuss,.teil>h2,.karte p,.karte .verweis{display:none!important}.teil{padding:34px}.karte-text{padding:14px 18px}.karte h3{font-size:26px}.seite{min-height:825px;display:grid;align-content:center}", kleinbild(x, "karten")]; }}
};

const lesbar = s => ["Display", "Handschrift", "Mono"].includes(s.art) || ["playfair", "instrument", "fraunces"].includes(s.id) ? s.paar : s.id;

const textZu = s => z.tf !== lesbar(finde(SCHRIFTEN, z.hf)) && z.tf !== ausStil(z.st).tf ? z.tf : lesbar(s);
const LESESCHRIFTEN = ["hanken", "intertight", "manrope", "archivo", "sourceserif", "newsreader"];

let alleSchriften = false;
const ersteSchriften = () => [...new Set([ausStil(z.st).hf, "intertight", "playfair", "bigshoulders", "hanken", "fraunces", "spacegrotesk", "caveat", "unbounded"])].slice(0, 8);
const SCHNITTE = [{id: "zart", w: 300, ks: 0}, {id: "schlicht", w: 400, ks: 0}, {id: "fest", w: 600, ks: 0}, {id: "fett", w: 800, ks: 0}, {id: "fliessend", w: 400, ks: 1}, {id: "schwung", w: 700, ks: 1}];

function schnitteVon() { const s = finde(SCHRIFTEN, z.hf), da = new Set(); return SCHNITTE.filter(x => x.w === 400 || staerke(s, x.w) !== staerke(s, 400)).filter(x => { const k = staerke(s, x.w) + "-" + x.ks; return (!x.ks || s.kursiv) && !da.has(k) && da.add(k); }); }
function schnittJetzt() { const s = finde(SCHRIFTEN, z.hf), w = staerke(s, z.w), l = schnitteVon().filter(x => x.ks === +istKursiv(z)); return l.reduce((a, b) => Math.abs(staerke(s, b.w) - w) < Math.abs(staerke(s, a.w) - w) ? b : a); }
const kachelmass = new ResizeObserver(l => l.forEach(({target: t}) => { if (t.clientWidth) t.firstElementChild.style.transform = `scale(${t.clientWidth / +t.dataset.breite})`; }));
const kachel = (id, breite, innen = "") => `<button type="button" class="kachel" data-kachel="${id}" aria-pressed="false"><span class="kachelbild" data-breite="${breite}"><div></div></span><b></b>${innen}</button>`;
for (const [art, k] of Object.entries(KACHELN)) {
const ort = $("#k-" + art); ort.dataset.art = art;
ort.innerHTML = k.liste().map(e => kachel(e.id, k.breite)).join("");
k.b = new Map($$(".kachel", ort).map(b => { const d = $("div", b); d.inert = true; d.style.width = k.breite + "px"; kachelmass.observe(d.parentElement); return [b.dataset.kachel, {b, v: schatten(d)}]; }));
ort.addEventListener("click", e => { const b = e.target.closest("[data-kachel]"); if (b) k.nimm(k.liste().find(x => x.id === b.dataset.kachel)); });
}
function markiereKacheln() {
for (const k of Object.values(KACHELN)) { const l = k.liste(); for (const e of l) k.b.get(e.id).b.setAttribute("aria-pressed", !!k.an(e, l)); }
for (const [id, {b}] of effektkacheln) { const an = z.fx.includes(id); b.setAttribute("aria-pressed", an); }
}

function maleKacheln() {
for (const [art, k] of Object.entries(KACHELN)) {
const ort = $("#k-" + art); if (ort.closest("[hidden]")) continue;
k.liste().forEach((e, n) => {
const t = k.b.get(e.id); t.b.hidden = !!k.zeigt && !k.zeigt(e); if (t.b.hidden) return;
const [css, html] = k.male(e);
if (ort.children[n] !== t.b) ort.insertBefore(t.b, ort.children[n]);
if (t.css !== css) t.v.css.textContent = t.css = css;
if (t.html !== html) setzHTML(t.v.inhalt, t.html = html);
$("b", t.b).textContent = k.wort(e); t.b.classList.toggle("vorschlag", !!k.vorschlag?.(n));
});
}
if (hier("bewegung")) maleEffekte();
}
let maluhr;
nachher.push(() => {
merkeSchritt(); markiereKacheln(); clearTimeout(maluhr); maluhr = setTimeout(maleKacheln, 180);
const hf = finde(SCHRIFTEN, z.hf); $("#z-w").disabled = hf.min === hf.max; $("#z-w").value = hf.min === hf.max ? 50 : (staerke(hf, z.w) - hf.min) / (hf.max - hf.min) * 100;
for (const k of ["q", "b", "d", "r", "lw", "tw", "sp", "bw"]) $("#z-" + k).value = z[k];
$("#l-sp").hidden = finde(RASTER, z.gr).fest; $$("[data-sh]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sh === z.sh));
$$("[data-up]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.up === z.up));
$("#mehr-schriften").setAttribute("aria-expanded", alleSchriften); $("#mehr-schriften").textContent = alleSchriften ? "Weniger Schriften zeigen" : "Alle Schriften zeigen";
if (document.activeElement !== $("#k-eigen")) $("#k-eigen").value = "#" + z.a;
zeigePreis();
nameSetzen(); zeichneFundorte();
if (hier("briefing")) { zeichneSumme(); zeichneStartklar(); }
});
$("#k-eigen").addEventListener("input", e => setze(repariere({...z, a: e.target.value.slice(1)}), {sofort: false}));
$("#z-w").addEventListener("input", e => { const hf = finde(SCHRIFTEN, z.hf); setze({w: Math.round((hf.min + (hf.max - hf.min) * e.target.value / 100) / 50) * 50}, {sofort: false}); });
$("#s-gross").addEventListener("click", e => { const b = e.target.closest("[data-up]"); if (b) setze({up: +b.dataset.up}); });
$("#mehr-schriften").addEventListener("click", () => { alleSchriften = !alleSchriften; zeichne(); });
for (const k of ["q", "b", "d", "r", "lw", "tw", "sp", "bw"]) $("#z-" + k).addEventListener("input", e => setze({[k]: +e.target.value}, {sofort: false}));
$("#s-tiefe").addEventListener("click", e => { const b = e.target.closest("[data-sh]"); if (b) { setze({sh: b.dataset.sh}); zeigeStelle(".karte"); } });

$("#fein-auf").addEventListener("click", () => {
geh("inhalt"); waehleTeil(Math.max(0, seite().teile.findIndex(t => finde(TEILE, t.t).n)), true);
const l = $$("#teileliste [data-auf=fein]"); l.forEach(x => { x.open = true; }); $("#teileliste .gewaehlt")?.scrollIntoView({block: "center", behavior: RUHIG ? "auto" : "smooth"}); $("summary", l[0])?.focus({preventScroll: true});
});


const STELLEN = {karte: ".karte", links: "nav a:nth-child(2)", knopf: ".knopf"}, UMSCHALTEN = ["echo", "marker", "korn", "licht", "glas", "laufband"];
const ZIELE_IM_BILD = {heben: ".raster", zoom: ".raster", invert: ".raster", kippen: ".raster", einblenden: ".raster", glas: ".raster", laufband: ".band"};
const BUEHNENCSS = `.seite{height:270px;overflow:hidden;position:relative}.mitte.mitte{height:270px;min-height:0;display:grid;place-content:center;justify-items:center;padding:16px}.mitte h1{font-size:60px;text-align:center;overflow-wrap:anywhere}.mitte .karte{width:210px}.mitte .bild{aspect-ratio:3/2}.mitte .karte-text{padding:12px 16px}.mitte .kopf{background:none;border:0;padding:0}.mitte nav{display:flex!important;gap:26px}.mitte nav a{font:700 24px var(--text)}.mitte .knopf{font-size:21px}.mitte .band{width:400px;font-size:30px}.mitte.drei{grid-template-columns:repeat(3,108px);gap:12px;align-items:center}.drei .karte{width:auto}.drei .karte-text{padding:8px 10px;font-size:14px}.hero.mitte>.bild{display:block;position:absolute;inset:auto;width:200px;aspect-ratio:1;left:50%;top:50%;margin:-100px;border-radius:50%}.hero.mitte h1{position:relative}
.tiefe :is(h1,.bild){transition:translate 1.5s cubic-bezier(.4,0,.2,1)}
.korn::after{opacity:.6!important;background-size:460px!important;filter:contrast(2.2)}
.zeiger{position:absolute;z-index:20;left:calc(50% + 34px);top:calc(50% + 26px);width:30px;height:30px;translate:110px 90px;opacity:0;transition:translate .6s cubic-bezier(.3,.7,.3,1),opacity .3s}.zeiger.da{translate:0 0;opacity:1}`;
const ZEIGER = `<svg class="zeiger" viewBox="0 0 24 24"><path d="M4 2l15 11.5-7 1.2 4 7-3.2 1.7-3.9-7L4 21z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg>`;
const KULISSE = {
karte: () => `<div class="mitte"><article class="karte">${fotoHTML(erstesFoto())}<div class="karte-text"><h3>${esc(finde(BRANCHEN, brief.branche)?.karten[0] || "Lorem ipsum")}</h3></div></article></div>`,
links: () => `<div class="mitte"><header class="kopf"><nav>${WEB.seiten.slice(1, 4).map(s => `<a>${esc(s.n.split(" ")[0])}</a>`).join("") || "<a>Lorem</a><a>Ipsum</a>"}</nav></header></div>`,
knopf: () => `<div class="mitte"><a class="knopf">${esc(finde(BRANCHEN, brief.branche)?.knopf[0] || "Lorem ipsum")}</a></div>`,
titel: () => `<div class="mitte"><h1 data-text="${beispiel()}"><span>${beispiel()}</span></h1></div>`,
flaeche: () => `<section class="hero mitte"><h1 data-text="${beispiel()}"><span>${beispiel()}</span></h1></section>`,
scroll: e => e.id === "parallax" ? `<section class="hero mitte tiefe">${fotoHTML(erstesFoto())}<h1><span>${beispiel()}</span></h1></section>` : `<div class="mitte drei">${fotosFuer(brief.branche).slice(0, 3).map(f => `<article class="karte">${fotoHTML(f.id)}<div class="karte-text"><b>Lorem</b></div></article>`).join("")}</div>`,
band: () => `<div class="mitte">${BAND}</div>`
};
$("#k-effekt").innerHTML = [...new Set(EFFEKTE.map(e => e.gruppe))].map(g => `<h2>${ORTE[g][0]}</h2>${ORTE[g][1] ? `<p class="klein">${ORTE[g][1]}</p>` : ""}<div class="kacheln">${EFFEKTE.filter(e => e.gruppe === g).map(e => kachel(e.id, 400, '<i class="zustand" aria-hidden="true"></i>')).join("")}</div>`).join("");
const effektkacheln = new Map($$("#k-effekt .kachel").map(b => { const d = $("div", b); d.inert = true; d.style.width = "400px"; kachelmass.observe(d.parentElement); return [b.dataset.kachel, {b, v: schatten(d), e: finde(EFFEKTE, b.dataset.kachel)}]; }));

function zeigeEffekt(k, an) {
const {e, v, b} = k, w = v.root;
if (UMSCHALTEN.includes(e.id)) { v.css.textContent = an ? k.mit : k.ohne; const l = $(".band", w); if (l) l.style.visibility = an ? "" : "hidden"; }
else if (e.id === "parallax") { $("h1", w).style.setProperty("--weg", an ? "-46px" : "46px"); $(".bild", w).style.setProperty("--weg", an ? "26px" : "-20px"); }
else if (e.id === "einblenden") $$(".karte", w).forEach((x, n) => { x.classList.toggle("wartet", !an); x.classList.toggle("kommt", an); x.style.animationDelay = n * 160 + "ms"; x.style.animationFillMode = "backwards"; });
else { const x = $(STELLEN[e.demo], w); x.classList.toggle("an", an); $(".zeiger", w).classList.toggle("da", an); if (e.id === "kippen") { x.style.setProperty("--rx", an ? "10deg" : "0deg"); x.style.setProperty("--ry", an ? "-16deg" : "0deg"); } }
$(".zustand", b).textContent = an ? "mit" : "ohne"; b.classList.toggle("mit", an);
}
function maleEffekte() {
for (const k of effektkacheln.values()) {
const s = pruefe({...z, he: "plakat", fx: [k.e.id], d: 20}), farbe = k.e.id === "parallax" ? ".hero .bild{display:block}" : "";
const mit = baueCSS(s).replace(/:hover/g, ".an") + farbe + BUEHNENCSS, html = `<div class="seite${k.e.id === "korn" ? " korn" : ""}">${KULISSE[k.e.demo](k.e)}${STELLEN[k.e.demo] && k.e.id !== "glas" ? ZEIGER : ""}</div>`;
if (k.mit === mit && k.html === html) continue;
k.mit = mit; k.ohne = baueCSS({...s, fx: []}) + BUEHNENCSS; k.html = html;
v0(k); $("b", k.b).textContent = nenn("effekt", k.e); effektwache.observe(k.b);
}
}
function v0(k) { k.v.css.textContent = k.mit; setzHTML(k.v.inhalt, k.html); zeigeEffekt(k, true); }
function spiele(k, immer = false) {
clearTimeout(k.uhr); if (RUHIG) return;
zeigeEffekt(k, false); k.uhr = setTimeout(() => { zeigeEffekt(k, true); if (immer) k.uhr = setTimeout(() => spiele(k, true), 2200); }, 1000);
}
const effektwache = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; effektwache.unobserve(e.target); const k = effektkacheln.get(e.target.dataset.kachel), n = $$(".kachel", e.target.parentElement).indexOf(e.target); setTimeout(() => spiele(k), 300 + n * 250); }), {threshold: .6});
for (const k of effektkacheln.values()) {
k.b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") spiele(k, true); });
k.b.addEventListener("focus", () => { if (k.b.matches(":focus-visible")) spiele(k, true); });
for (const t of ["pointerleave", "blur"]) k.b.addEventListener(t, () => { clearTimeout(k.uhr); zeigeEffekt(k, true); });
k.b.addEventListener("click", () => {
schalteEffekt(k.e.id); const an = z.fx.includes(k.e.id), maus = matchMedia("(hover:hover)").matches;
if (!matchMedia("(hover:hover)").matches) spiele(k);
$("#hinweis").textContent = !an ? "" : k.e.gruppe === "Hover" && !maus ? "Zu sehen am Computer, sobald die Maus die Stelle berührt." : PROBIEREN[k.e.id] || "";
zeigeStelle(ZIELE_IM_BILD[k.e.id]);
});
}


$("#ablauf").addEventListener("click", e => { if (e.target.closest(".kachel,.marken button")) steine[schritt].stempeln(true); });


let verkauf2 = null, geprueft = {}; 
const wunschname = () => alsAdresse(brief.angaben.wunsch || INHALT.name || "ihre-seite");
const adresseJetzt = () => alsHost(brief.angaben.domain) || (verkauf2 ? `${wunschname()}.${verkauf2.domain}` : `www.${wunschname()}.de`);
const symbolURL = () => "data:image/svg+xml," + encodeURIComponent(symbolSVG(z, INHALT));
function zeichneFundorte() {
const host = adresseJetzt(), titel = suchtitel(INHALT), text = suchtext(INHALT), zeichen = symbolURL();
$("#adresszeile").textContent = host + (neben ? "/" + neben : seiteNr ? "/" + [...dateien(WEB).values()][seiteNr].replace(".html", "") : ""); if ($("#adresszeichen").src !== zeichen) $("#adresszeichen").src = zeichen;
$("#a-titel").placeholder = suchtitel({...INHALT, a: {...INHALT.a, titel: ""}}); $("#a-beschreibung").placeholder = suchtext({...INHALT, a: {...INHALT.a, beschreibung: ""}});
if (!hier("adresse")) return;
const t = $(".treffer"), n = $(".nachricht");
$("img", t).src = zeichen; $("span", t).textContent = $("div>span", n).textContent = host; $("b", t).textContent = $("b", n).textContent = titel; $("p+b+p", t).textContent = $("p", n).textContent = text;
const foto = erstesFoto(); let b = $("img", n); if (foto) { if (!b) { b = new Image(); b.alt = ""; $("div", n).prepend(b); } if (b.dataset.id !== foto) { b.src = FOTOWEG(foto); b.dataset.id = foto; } } else b?.remove();
}
const wunsch = $("#a-wunsch"); let wunschuhr;
function zeichneWunsch() {
$("#wunschfeld").hidden = !verkauf2; if (!verkauf2) return;
$("#wunsch-ende").textContent = "." + verkauf2.domain;
if (document.activeElement !== wunsch) wunsch.value = wunschname();
}
function pruefeWunsch(warte = 700) {
clearTimeout(wunschuhr); if (!verkauf2 || meine) return;
const n = wunschname(), s = $("#wunsch-stand"), zeige = () => { const g = geprueft[n]; s.className = g ? "gut" : "nein"; s.textContent = g ? "Diese Adresse ist frei." : n.length < 3 ? "Bitte mindestens drei Buchstaben." : "Diese Adresse ist schon vergeben. Hängen Sie zum Beispiel Ihren Ort an."; if (hier("briefing")) zeichneStartklar(); };
if (n in geprueft) return zeige();
s.className = ""; s.textContent = "";
wunschuhr = setTimeout(async () => {
try { const a = await sende("frei", {name: n}), r = await a.json(); if (a.status === 429) return pruefeWunsch(15000); if (!r.ok) return; geprueft[n] = r.frei; if (n === wunschname()) zeige(); } catch {}
}, warte);
}
wunsch.addEventListener("input", () => { wunsch.removeAttribute("aria-invalid"); aendereBrief({angaben: {...brief.angaben, wunsch: alsAdresse(wunsch.value)}}); pruefeWunsch(); });
wunsch.addEventListener("blur", () => { wunsch.value = wunschname(); });

nachher.push(() => {
const p = istPrivat(INHALT), v = verborgen(INHALT);
$("#zweckfeld").hidden = !!finde(BRANCHEN, brief.branche)?.still; $("#firmenangaben").hidden = p;
$("#kontakt-text").textContent = p ? "Name und E-Mail zeigen Ihren Gästen, wer hinter der Webseite steht. Ist sie nur für Familie und Freunde, darf die Anschrift frei bleiben. Geht es um Ihren Beruf oder um Werbung, gehört sie dazu."
: "Jede geschäftliche Webseite braucht ein Impressum und eine Datenschutzerklärung. Beides entsteht aus diesen Angaben. In der Vorschau sehen Sie es sofort.";
$("#inhaber-frage").textContent = p ? "Ihr Name" : "Ihr Name oder Ihre Firma"; $("#a-inhaber").placeholder = p ? "Lorem Ipsum" : "Lorem Ipsum oder Ipsum GmbH, vertreten durch Lorem Dolor";
$("#a-verborgen").checked = v; $("#verborgen-text").hidden = !v; $(".treffer").hidden = v;
});
$("#a-verborgen").addEventListener("change", e => aendereBrief({angaben: {...brief.angaben, suche: e.target.checked ? "aus" : "an"}}));
nachher.push(() => { if (hier("adresse") || hier("briefing")) { zeichneWunsch(); pruefeWunsch(); } });

const zeigeDomain = () => { const w = (brief.angaben.domain || "").trim(), gut = !w || !!alsHost(w); $("#domain-stand").textContent = gut ? "" : "Diese Adresse ist noch nicht vollständig. Richtig wäre zum Beispiel www.beispiel.de."; $("#a-domain").toggleAttribute("aria-invalid", !gut); if (!gut) $("#a-domain").setAttribute("aria-invalid", "true"); };
$("#a-domain").addEventListener("change", zeigeDomain); $("#a-domain").addEventListener("input", () => { $("#domain-stand").textContent = ""; });



function fuelleVor() {
const a = brief.angaben, neu = {}; for (const [k, w] of [["wer", a.inhaber], ["mail", a.mail], ["tel", a.tel]]) if (!brief[k] && w) neu[k] = w;
if (Object.keys(neu).length) { aendereBrief(neu); fuelle(); }
}

let gezaehlt = {};
function beispiele() {
const marke = JSON.stringify([INHALT.name, INHALT.slogan, INHALT.branche, INHALT.a, z.fo]); if (gezaehlt.web === WEB && gezaehlt.marke === marke) return gezaehlt;
const liste = [];
WEB.seiten.forEach((s, nr) => { const d = document.createElement("template"); d.innerHTML = baueSeite(z, INHALT, {nr, edit: true}); $$("[data-t],[data-b]", d.content).forEach((e, ort) => {
const foto = "b" in e.dataset, bild = foto && $("img", e);
if (foto ? bild && !/^(blob:|data:image\/jpeg)/.test(bild.getAttribute("src")) : LATEIN.test(e.textContent)) liste.push({ort: nr * 1e5 + ort, nr, foto, wo: `[data-teil="${e.closest("[data-teil]")?.dataset.teil}"] [data-${foto ? "b" : "t"}="${foto ? e.dataset.b : e.dataset.t}"]`});
}); });
const fotos = liste.filter(x => x.foto).length;
return gezaehlt = {web: WEB, marke, liste, fotos, texte: liste.length - fotos};
}

let zuletztGezeigt = -1;
function naechstesBeispiel(foto) {
const l = beispiele().liste.filter(x => x.foto === foto), ab = Math.floor(zuletztGezeigt / 1e5) === seiteNr ? zuletztGezeigt : seiteNr * 1e5 - 1, x = l.find(x => x.ort > ab) || l[0]; if (!x) return;
zuletztGezeigt = x.ort; if (x.nr !== seiteNr || neben) zeigeSeite(x.nr);
const el = $(x.wo, buehne.inhalt), v = $("#vorschau"); if (!el) return;
for (let d = el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
const r = $("#rahmen").getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight / 2) $(".buehne").scrollIntoView({block: "start", behavior: "instant"});

const ruecke = () => { v.scrollTop += el.getBoundingClientRect().top - v.getBoundingClientRect().top - v.clientHeight / 3; }; ruecke();
if (foto) return el.click();
el.focus({preventScroll: true}); try { getSelection().selectAllChildren(el); } catch {}
ruecke(); requestAnimationFrame(ruecke);
}
function zeichneLuecken() {
$("#luecken").hidden = !hier("inhalt"); if (!hier("inhalt")) return; const {texte, fotos} = beispiele();
$("#l-stand").textContent = texte || fotos ? `Beispiele: ${[texte && zahlwort(texte, "Text", "Texte"), fotos && zahlwort(fotos, "Foto", "Fotos")].filter(Boolean).join(", ")}` : "Alles ist von Ihnen. Hier fehlt nichts mehr.";
$("#l-text").hidden = !texte; $("#l-foto").hidden = !fotos; $("#luecken").classList.toggle("gut", !texte && !fotos);
}
let lueckenuhr; const lueckenBald = () => { clearTimeout(lueckenuhr); lueckenuhr = setTimeout(zeichneLuecken, 250); };
nachher.push(() => { $("#luecken").hidden = !hier("inhalt"); lueckenBald(); }); buehne.root.addEventListener("focusout", lueckenBald);
$("#l-text").addEventListener("click", () => naechstesBeispiel(false)); $("#l-foto").addEventListener("click", () => naechstesBeispiel(true));
document.addEventListener("click", e => { const b = e.target.closest("[data-luecke]"); if (b) naechstesBeispiel(b.dataset.luecke === "foto"); });
const fehltWort = l => l.map(k => k === "inhaber" && istPrivat(INHALT) ? "Ihr Name" : FEHLT[k]).join(", ");
const zahlwort = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
function zeichneStartklar() {
const b = beispiele(), fehlt = fehlendeAngaben(INHALT), n = wunschname(), a = brief.angaben, spaeter = !gehostet && wegJetzt() === "kauf" && brief.ablage === "einfach";
const liste = [
[!!INHALT.name, "Name", INHALT.name || "Noch kein Name", "betrieb"],
[!b.texte, "Texte", b.texte ? `Noch ${zahlwort(b.texte, "Beispieltext", "Beispieltexte")}` : "Alle Texte sind Ihre eigenen", "inhalt"],
[!b.fotos, "Fotos", b.fotos ? `Noch ${zahlwort(b.fotos, "Beispielfoto", "Beispielfotos")}` : "Alle Bilder passen", "inhalt"],
[!fehlt.length, "Impressum und Datenschutz", fehlt.length ? "Es fehlt: " + fehltWort(fehlt) : "Fertig ausgefüllt", "kontakt"],
[verkauf2 ? geprueft[n] === true || !!meine : !!alsHost(a.domain) || spaeter && !a.domain, "Adresse", verkauf2 && geprueft[n] === false && !meine ? `${n} ist schon vergeben` : a.domain && !alsHost(a.domain) ? "Noch nicht vollständig" : verkauf2 || a.domain ? adresseJetzt() : spaeter ? "Zuerst eine kostenlose, die eigene geht auch später" : "Noch offen", "adresse"]
];
$("#b-luecken").textContent = (b.texte || b.fotos ? `Auf Ihrer Webseite stehen noch ${[b.texte && zahlwort(b.texte, "Beispieltext", "Beispieltexte"), b.fotos && zahlwort(b.fotos, "Beispielfoto", "Beispielfotos")].filter(Boolean).join(" und ")}. ` : "") + (direktVerkauf() ? "Nach dem Kauf können Sie 30 Tage lang alles ändern, ohne noch einmal zu bezahlen." : "");
const h = liste.map(([gut, was, wie, id], i) => `<li class="${gut ? "gut" : ""}"><canvas data-stein="${"ntfia"[i]}" data-paar="${i}" aria-hidden="true"></canvas><span><b>${was}</b>${esc(wie)}</span><button type="button" data-geh="${id}"${!gut && id === "inhalt" ? ` data-luecke="${was === "Fotos" ? "foto" : "text"}"` : ""} aria-label="${was} ${gut ? "ändern" : "ergänzen"}">${gut ? "Ändern" : "Ergänzen"}</button></li>`).join(""), l = $("#startklar");
if (l.dataset.stand === h) return;
l.dataset.stand = h; l.innerHTML = h; $$("canvas", l).forEach((c, i) => { const s = Druck.stein(c); if (liste[i][0]) setTimeout(() => s.stempeln(), 160 * i); });
}

const bildBeimTeilen = () => wegJetzt() === "online" || !!alsHost(brief.angaben.domain);
const erledigt = () => ["Passt sich an Handy, Tablet und Computer an", "Gut lesbar, auch mit schwachen Augen oder nur mit der Tastatur", "Lädt schnell, weil nur das Nötige geladen wird", "Seiten für Impressum und Datenschutz", "Kein Cookie-Banner nötig, weil es keine Cookies gibt", verborgen(INHALT) ? "Suchmaschinen werden gebeten, die Webseite nicht zu zeigen" : "Suchmaschinen finden jede Seite", bildBeimTeilen() ? "Schönes Bild und Titel, wenn jemand den Link teilt" : "Titel und Text, wenn jemand den Link teilt. Das Bild kommt dazu, sobald Ihre Adresse feststeht", hatFormular(WEB, INHALT) && "Kontaktformular mit Schutz vor Werbemüll", "Verschlüsselte Verbindung und Schutz vor Angriffen"].filter(Boolean).map(t => `<li>${t}</li>`).join("");
const farbwort = () => { const l = KACHELN.farbe.liste(); return l.slice(1).concat(l[0]).find(p => gleich(p, z))?.wort || "eigene Mischung"; };
const wahlworte = () => [["Eindruck", nenn("stil", finde(STILE, z.st)), "eindruck"], ["Farben", farbwort(), "farbe"], ["Fotos", nenn("foto", finde(FOTOSTILE, z.fo)), "farbe"], ["Schrift", nenn("schrift", finde(SCHRIFTEN, z.hf)), "schrift"], ["Überschriften", WORTE.schnitt[schnittJetzt().id] + (z.up ? ", alles groß" : ""), "schrift"], ["Texte", nenn("schrift", finde(SCHRIFTEN, z.tf)), "schrift"], ["Erster Blick", nenn("kopf", finde(KOPFBEREICHE, z.he)), "anordnung"], ["Anordnung", nenn("raster", finde(RASTER, z.gr)), "anordnung"], ["Bewegung", z.fx.map(f => nenn("effekt", finde(EFFEKTE, f))).join("; ") || "ruhig, still", "bewegung"]];
function zeichneSumme() { const h = [...wahlworte(), ["Seiten", WEB.seiten.map(s => s.n).join(", "), "inhalt"]].map(([n, w, id]) => `<dt>${n}</dt><dd>${esc(w)}</dd><dd><button type="button" data-geh="${id}" aria-label="${n} ändern">Ändern</button></dd>`).join(""); if ($("#k-summe").innerHTML !== h) $("#k-summe").innerHTML = h; }


function briefText(mit = DIREKT) {
bilderDabei = mit; const kauf = wegJetzt() === "kauf", online = wegJetzt() === "online";
return `${kauf ? "Bestellung" : "Anfrage"}: ${brief.name || "Projekt ohne Namen"}

Kontakt
• Name: ${brief.wer || "noch offen"}
• E-Mail: ${brief.mail || "noch offen"}${brief.tel ? `\n• Telefon: ${brief.tel}` : ""}${kauf ? `\n\nWunsch\n• Die Webseite als Dateien kaufen\n• Läuft auf: ${ABLAGEN[brief.ablage]}` : online ? `\n\nWunsch\n• Die Webseite online stellen\n• Adresse: ${adresseJetzt()}` : `

Ziel
${brief.ziel || "noch offen"}

Wunschtermin
${brief.termin || "noch offen"}`}${auftritt().length ? "\n\nAuftritt\n" + punkte(auftritt()) : ""}

Seiten
${seitentext()}
${wegJetzt() !== "angebot" ? "" : `
Funktionen
${punkte(brief.funktionen.map(f => finde(FUNKTIONEN, f).name))}
`}
Gestaltung
${punkte(wahlworte().map(([n, w]) => `${n}: ${w}`))}
${preis() ? `• ${wegJetzt() !== "angebot" ? "Preis" : "Richtpreis"}: ${preis().text}\n` : ""}
Entwurf
${linkZum()}`;
}


const direktVerkauf = () => istPrivat(INHALT) && !ANBIETER.widerruf ? null : ({online: verkauf2, kauf: verkauf})[wegJetzt()] || null;
const ABLAGETEXT = {
einfach: `Der Platz im Internet ist für kleine Webseiten kostenlos. Sie legen dafür ein eigenes Konto bei ${PLATZ.name} an, einem Anbieter aus den USA. Eine Adresse wie www.beispiel.de kostet extra. Nachrichten kommen als E-Mail: Statt eines Formulars gibt es einen Knopf, der das Mailprogramm öffnet.`,
webspace: "Das Kontaktformular richten Sie mit zwei E-Mail-Adressen ein. Wie das geht, steht in der Anleitung dabei.",
cloudflare: "Zum Hochladen brauchen Sie Übung mit dem Terminal. Das Kontaktformular ist dabei."
};

function ordneWege() {
const f = $(".wege"), karte = w => $(`[value="${w}"]`, f).closest("label"), oben = karte(gehostet ? "online" : "kauf");
karte("online").hidden = !gehostet; for (const w of ["online", "kauf"]) karte(w).classList.toggle("top", karte(w) === oben);
$("legend", f).after(oben); if (gehostet) f.append(karte("kauf"));
$("#kauf-titel").textContent = gehostet ? "Dateien mitnehmen" : "Selbst online stellen";
$("#kauf-text").textContent = gehostet ? "Sie bekommen die ganze Webseite als Dateien, für Ihren eigenen Anbieter." : "Sie bekommen Ihre fertige Webseite und legen sie in drei Schritten auf Ihr eigenes Konto. Sie gehört Ihnen, ganz ohne Abo.";
}
$("#domain-frage").textContent = "Haben Sie schon eine eigene Adresse?"; $("#a-domain").placeholder = "www.beispiel.de, sonst einfach frei lassen";
const geldwort = (n, w) => n.toLocaleString("de-DE", {style: "currency", currency: w || "EUR", minimumFractionDigits: n % 1 ? 2 : 0});
const zeigePreis = () => { $("#f-preis").textContent = gekauft ? "Bezahlt" : preis()?.kurz || ""; };
function zeigeWeg() {
zeigePreis();
const w = wegJetzt(), direkt = direktVerkauf(), p = ANBIETER.preise || {}, geld = n => Number.isFinite(n) ? geldwort(n, p.waehrung) + (p.hinweis ? " " + p.hinweis : "") : "";
$$("[data-nur]").forEach(e => e.hidden = !e.dataset.nur.split(" ").includes(w));
$$('[name="weg"]').forEach(r => r.checked = r.value === w);
$("#kaufpreis").textContent = geld(p.code); $("#onlinepreis").textContent = geld(p.online) + (verkauf2 ? ` für ${verkauf2.monate} Monate` : "");
$("#einrichtpreis").textContent = Number.isFinite(p.einrichten) ? geldwort(p.einrichten, p.waehrung) : "";
$("#s-preis").hidden = gehostet || !Number.isFinite(p.code); $("#s-preis").textContent = `Gestalten kostet nichts. Die fertige Webseite kostet ${geld(p.code)}.`;
$("#online-text").textContent = "Ihre Webseite geht so online, wie Sie sie hier sehen. Texte und Bilder ändern Sie später genauso einfach." + (verkauf2 ? " Es verlängert sich nichts von selbst." : "");
$("#ablage-text").textContent = ABLAGETEXT[brief.ablage]; $("#erledigt").innerHTML = erledigt();
$("#agb-zeile").hidden = !direkt; $("#agb-text").replaceChildren(...agbText(w));
$("#b-senden").textContent = direkt ? "Zahlungspflichtig bestellen" : {online: "Online stellen lassen", kauf: "Webseite anfragen", angebot: "Angebot anfordern"}[w];
$("#b-was").textContent = direkt ? (direkt.testbetrieb ? "Testbetrieb: Es wird nichts abgebucht. " : "") + "Sie bezahlen auf der gesicherten Seite von Stripe. " + (w === "online" ? "Sobald die Zahlung bestätigt ist, steht Ihre Webseite im Internet." : "Danach startet hier der Download.") : {online: "Noch unverbindlich. Sie bekommen eine Antwort mit Preis und Termin.", kauf: "Noch unverbindlich. Sie bekommen eine Rechnung und nach der Zahlung Ihre Webseite mit einer kurzen Anleitung.", angebot: "Unverbindlich und kostenlos."}[w];
}
const verweis = (text, ziel) => { const l = document.createElement("a"); l.href = ziel; l.target = "_blank"; l.rel = "noopener"; l.textContent = text; return l; };

const agbText = (w, sofort = "die Dateien sofort nach der Zahlung bekommen") => ANBIETER.widerruf && w === "kauf" ? ["Ich akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), ` und möchte ${sofort}. Mir ist klar, dass mein `, verweis("Widerrufsrecht", ANBIETER.widerruf), " damit erlischt."]
: ["Ich bestelle für meinen Betrieb oder Verein, nicht privat, und akzeptiere die ", verweis("Geschäftsbedingungen", ANBIETER.agb || "#"), "." + (w === "online" ? " Texte und Bilder darf ich verwenden." : "")];


const ausText64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function sende(weg, felder, bilder) {
const {logo: l, fotos = []} = bilder || {}, f = new FormData(); f.append("felder", JSON.stringify(felder));
if (l) f.append("bild", new Blob([ausText64(l.url.split(",")[1])], {type: "image/png"}), "logo.png");
for (const id of fotos) if (EIGENE.has(id)) f.append("bild", EIGENE.get(id).blob, id + ".jpg");

return fetch(ANBIETER.server + weg, {method: "POST", headers: {"X-Baukasten": "1"}, body: f, signal: AbortSignal.timeout?.(90000)});
}
let gekauft = null; 
let meine = null; 
{
const BESTELLUNG = "handbuch-bestellung", knopf = $("#b-senden");
const fehler = (text, feld) => { const f = $("#b-fehler"); f.textContent = text; f.hidden = !text; if (feld === "angaben" || feld === "wunsch") { geh(feld === "wunsch" ? "adresse" : "kontakt"); const e = feld === "wunsch" ? $("#a-wunsch") : $("#a-" + (fehlendeAngaben(INHALT)[0] || "inhaber")); e.setAttribute("aria-invalid", "true"); e.focus(); return melde(text); } const el = feld === "agb" ? $("#b-agb") : feld && $(EINGABEN[feld]); if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } };
$("#b-agb").addEventListener("change", e => { e.target.removeAttribute("aria-invalid"); fehler(""); });
if (ANBIETER.datenschutz) $("#b-hinweis").append(" Wie Ihre Angaben verarbeitet werden, steht in der ", verweis("Datenschutzerklärung", ANBIETER.datenschutz), ".");
$$('[name="weg"]').forEach(r => r.addEventListener("change", () => { fehler(""); $("#b-ersatz").hidden = true; aendereBrief({weg: r.value}); }));


function ersatz(grund) {
const e = $("#b-ersatz"), text = briefText(false); e.hidden = false;
e.innerHTML = `<p><b>${esc(grund)}</b> Ihre Angaben sind noch da. ${ANBIETER.mail ? "Sie können sie über Ihr Mailprogramm schicken." : "Sie können sie kopieren oder als Datei sichern."}${logo || eigeneFotos().length ? " Logo und eigene Fotos hängen Sie bitte selbst an." : ""}</p><div class="knoepfe">${ANBIETER.mail ? `<a class="knopf" id="b-mail" target="_blank" rel="noopener">Im Mailprogramm öffnen</a>` : ""}<button type="button" class="knopf leer" id="b-kopie">Anfrage kopieren</button><button type="button" class="knopf leer" id="b-sichern">Als Datei sichern</button></div>`;
if (ANBIETER.mail) {

const lang = encodeURIComponent(text).length > 1800;
$("#b-mail").href = `mailto:${ANBIETER.mail}?subject=${encodeURIComponent("Anfrage: " + (brief.name || "neue Webseite"))}&body=${encodeURIComponent(lang ? "Bitte hier einfügen, die Anfrage ist schon kopiert (Strg+V, auf dem Mac Cmd+V):\n\n" : text)}`;
if (lang) $("#b-mail").addEventListener("click", () => kopiere(text, "Kopiert. Fügen Sie den Text jetzt in die Mail ein."));
}
$("#b-kopie").addEventListener("click", () => kopiere(text));
$("#b-sichern").addEventListener("click", () => ladeText(text, "anfrage.txt"));
e.scrollIntoView({block: "nearest"});
}
function danke(nummer, kauf, ohneBilder) {
const d = $("#b-danke"); $("#bform").hidden = true; d.hidden = false;
d.innerHTML = `<h3>Danke, ${esc(brief.wer)}. Ihre Anfrage ist verschickt.</h3><p>${kauf ? "Die Rechnung" : wegJetzt() === "online" ? "Die Antwort" : "Das Angebot"} bekommen Sie an <b>${esc(brief.mail)}</b>. ${kauf ? "Nach der Zahlung kommt Ihre Webseite mit einer kurzen Anleitung. " : ""}Ihre Vorgangsnummer ist <b>${esc(nummer)}</b>.</p>${ohneBilder ? `<p><b>${logo ? "Logo und Fotos waren" : "Ihre Fotos waren"} zu groß und fehlen in der Anfrage.</b> Schicken Sie sie bitte einfach als Antwort auf die nächste Mail.</p>` : ""}<p>Ihr Entwurf bleibt in diesem Browser gespeichert.</p><button type="button" class="knopf leer">Weitere Anfrage stellen</button>`;
$("button", d).addEventListener("click", () => { d.hidden = true; $("#bform").hidden = false; $("#b-name").focus(); });
d.focus({preventScroll: true}); d.scrollIntoView({block: "center"});
}


const entwurf = () => ({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", ablage: brief.ablage, logo, fotos: eigeneFotos()});
async function schicke(weg, felder, e) {
const auf = async mit => {
const r = await sende(weg, {...felder, wer: brief.wer, mail: brief.mail, weg: wegJetzt(), fuer: ANBIETER.widerruf && wegJetzt() === "kauf" ? "privat" : "betrieb", projekt: brief.name || "neue Webseite", text: briefText(!!mit), firma2: $("#b-firma2").value}, mit);
return {status: r.status, ...await r.json().catch(() => ({}))};
};
const bilder = e.logo || e.fotos.length ? e : null, r = await auf(bilder);

return bilder && weg === "anfrage" && [400, 413].includes(r.status) ? {...await auf(null), ohneBilder: true} : r;
}
knopf.addEventListener("click", async () => {
fehler(""); $("#b-ersatz").hidden = true;
const w = wegJetzt(), kauf = w === "kauf", direkt = !!direktVerkauf();
if ((w === "online" || (kauf && direkt && brief.ablage === "einfach")) && fehlendeAngaben(INHALT).length) return fehler(`Es fehlt noch: ${fehltWort(fehlendeAngaben(INHALT))}.`, "angaben");
if (w === "online" && direkt && geprueft[wunschname()] === false) return fehler("Diese Adresse ist schon vergeben. Bitte wählen Sie eine andere.", "wunsch");
if (w === "online" && direkt && !brief.angaben.wunsch) aendereBrief({angaben: {...brief.angaben, wunsch: wunschname()}});
if (!brief.wer.trim()) return fehler("Bitte tragen Sie Ihren Namen ein.", "wer");
if (!brief.mail.trim() || !$("#b-mail2").checkValidity()) return fehler(`Bitte prüfen Sie Ihre E-Mail-Adresse, dorthin ${kauf ? "geht die Rechnung" : w === "online" ? "kommt die Bestätigung" : "kommt das Angebot"}.`, "mail");
if (direkt && !$("#b-agb").checked) return fehler("Bitte bestätigen Sie die Bedingungen.", "agb");
if (eigeneFotos().length > 24) return fehler("Bitte nehmen Sie höchstens 24 eigene Fotos.");
if (!DIREKT) return ersatz("Aus dieser Vorschau kann nichts direkt gesendet werden.");
knopf.disabled = true; knopf.textContent = direkt ? "Weiter zur Zahlung" : "Wird gesendet";
try {
await eigeneDa;
if (direkt) {
const {logo: l, fotos, ...felder} = entwurf(), stand = standJetzt(), r = await schicke("bestellen", {...felder, zustimmung: true}, {logo: l, fotos});
if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {sitzung: r.sitzung, nummer: r.nummer, url: r.url, zeit: Date.now(), stand}); zaehle("bestellung"); location.assign(r.url); return; }
if (r.status === 422) fehler(r.fehler, r.feld); else ersatz(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
} else {
const r = await schicke("anfrage", {}, entwurf());
if (r.ok) { zaehle("anfrage"); danke(r.nummer, kauf, r.ohneBilder); }
else if (r.status === 422) fehler(r.fehler, r.feld);
else ersatz(r.fehler || "Der direkte Versand ist gerade nicht erreichbar.");
}
} catch { ersatz("Der direkte Versand ist gerade nicht erreichbar."); }
knopf.disabled = false; zeigeWeg();
});


async function uebernimm({entwurf: code, ton, bilder}) {
const r = typeof code === "string" && code.length < 150000 && ausRezept(code), web = r && ausWebCode(code); if (!web) return false;
const neu = []; let l = null;
for (const [n, d] of Object.entries(bilder || {}).slice(0, 40)) {
if (!/^(logo\.png|eigen-[a-z0-9]{8}\.jpg)$/.test(n) || typeof d !== "string" || d.length > 3e6) return false;
const b = new Image(); b.src = `data:image/${n === "logo.png" ? "png" : "jpeg"};base64,` + d; await b.decode();
if (n === "logo.png") l = {...liesLogo(b), ton: /^[0-9a-f]{6}$/.test(ton) ? ton : "000000"}; else neu.push([n.slice(0, -4), ausText64(d)]);
}

for (const [id, daten] of neu) { const blob = new Blob([daten], {type: "image/jpeg"}); EIGENE.set(id, {blob, url: URL.createObjectURL(blob)}); await lager("readwrite", s => s.put({id, daten: daten.buffer})); }
logo = l; merke("handbuch-logo", l); oeffneWeb(web); setze(r); merkeWahl(); return true;
}



$("#spaeter-auf").addEventListener("click", () => {
const bilder = !!logo || eigeneFotos().length > 0, netz = /^http/.test(location.protocol);
$("#sp-link").hidden = !netz; $("#sp-teilen").hidden = !(navigator.share && matchMedia("(pointer:coarse)").matches);
$("#sp-bilder").textContent = bilder ? "Ihr Logo und Ihre Fotos passen nicht in den Link. Sichern Sie dafür den ganzen Entwurf als Datei." : "Den ganzen Entwurf können Sie auch als Datei sichern.";
$("#sp-sichern").classList.toggle("leer", netz && !bilder); $("#spaeter").showModal();
});
$("#sp-mail").addEventListener("click", () => {
const url = linkZum(), voll = "mailto:?subject=" + encodeURIComponent(`Mein Entwurf${brief.name ? ": " + brief.name : ""}`) + "&body=", lang = url.length > 1800;
if (lang) kopiere(url, "Link kopiert. Fügen Sie ihn jetzt in die Mail ein.");
const a = document.createElement("a"); a.href = voll + encodeURIComponent(lang ? "Bitte hier einfügen, der Link ist schon kopiert:\n\n" : "Hier geht es weiter:\n" + url); a.target = "_blank"; a.rel = "noopener"; a.click();
});
$("#sp-kopie").addEventListener("click", () => kopiere(linkZum(), "Link kopiert"));
$("#sp-teilen").addEventListener("click", () => navigator.share({title: brief.name || "Mein Entwurf", url: linkZum()}).catch(() => {}));
$("#sp-sichern").addEventListener("click", async () => {
await eigeneDa; const bilder = {}, lies = blob => new Promise((ok, weg) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = weg; r.readAsDataURL(blob); });
if (logo) bilder["logo.png"] = logo.url.split(",")[1];
for (const id of eigeneFotos()) bilder[id + ".jpg"] = await lies(EIGENE.get(id).blob);
lade(new Blob([JSON.stringify({entwurf: linkZum().split("#").pop(), ton: logo?.ton || "", bilder})], {type: "application/json"}), "mein-entwurf.json"); melde("Entwurf gesichert");
});
$("#sp-datei").addEventListener("change", async e => {
const d = e.target.files[0]; e.target.value = ""; if (!d) return;
let da = false; try { da = d.size < 60e6 && await uebernimm(JSON.parse(await d.text())); } catch {}
if (!da) return melde("In dieser Datei steckt kein Entwurf"); $("#spaeter").close(); zumStudio("Entwurf geöffnet");
});



const schluesselAusLink = location.hash.match(/^#meine-([0-9a-f]{48})$/)?.[1]; if (schluesselAusLink) history.replaceState(null, "", location.pathname + location.search + "#briefing");
const tag = ms => new Date(ms).toLocaleDateString("de-DE", {day: "numeric", month: "long", year: "numeric"});
const tu = async (tat, mehr = {}, bilder) => { const a = await sende("meine", {schluessel: meine.schluessel, tat, ...mehr}, bilder); return a.ok && !/json/.test(a.headers.get("Content-Type")) ? {ok: true, blob: await a.blob()} : a.json(); };
async function oeffneMeine(schluessel, {neu = false, laden = true} = {}) {
gestartet = selbst = true; if (!hier("briefing")) geh("briefing"); meine = {schluessel};
zeigeKasten("Einen Moment", "Ihre Webseite wird geladen.", []);
try {
const m = await tu("lies"); if (!m.ok) { meine = null; return zeigeKasten("Das hat nicht geklappt", m.fehler || "Der Server antwortet gerade nicht.", [["Schließen", () => { kasten.hidden = true; }]]); }
if (laden) {
await uebernimm(m);
}
meine = m; delete m.bilder; zeigeMeine(neu ? "Ihre Webseite ist online" : ""); kasten.focus({preventScroll: true}); scrollTo({top: 0, behavior: "instant"});
} catch { zeigeKasten("Der Server antwortet gerade nicht", "Bitte versuchen Sie es gleich noch einmal.", [["Noch einmal", () => oeffneMeine(schluessel, {neu, laden}), true]]); }
}
function zeigeMeine(titel = "", hinweis = "") {
const m = meine, los = (tat, mehr, bilder) => async e => {
const b = e?.currentTarget; if (b) b.disabled = true;
try { await eigeneDa; const r = await tu(tat, mehr?.() || {}, bilder?.()); if (!r.ok) { if (b) b.disabled = false; return zeigeMeine("", r.fehler); } if (r.url && r.sitzung) { merke(BESTELLUNG, {sitzung: r.sitzung, nummer: r.nummer, url: r.url, zeit: Date.now(), online: true}); return location.assign(r.url); } return r; }
catch { zeigeMeine("", "Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
};
const nach = (f, danach) => async e => { const r = await f(e); if (r) { Object.assign(m, r); danach(r); } };
zeigeKasten(titel || (m.an ? "Ihre Webseite" : "Ihre Webseite macht Pause"), "", [
["Änderungen veröffentlichen", nach(los("aendern", () => { const {logo: l, fotos, ...f} = entwurf(); return f; }, entwurf), () => zeigeMeine("Veröffentlicht", "Die neue Fassung ist jetzt online.")), true],
[`Um ${verkauf2?.monate || 12} Monate verlängern`, los("verlaengern")],
[m.an ? "Pause machen" : "Wieder online stellen", nach(los("pause"), () => zeigeMeine())],
["Dateien laden", async e => { const r = await los("zip", () => ({ablage: brief.ablage}))(e); if (r) { lade(r.blob, "webseite.zip"); zeigeMeine("", "Das ist Ihre Sicherung. Damit können Sie auch zu einem anderen Anbieter umziehen."); } }]]);
const p = $("p", kasten), l = verweis(m.adresse.replace(/^https?:\/\//, ""), m.adresse); l.className = "meineadresse"; p.replaceChildren(l, ` Online bis ${tag(m.bis)}, danach endet alles von selbst.`);
if (hinweis) { const h = document.createElement("p"); h.setAttribute("role", "status"); h.className = "wichtig"; h.textContent = hinweis; p.after(h); }
const mehr = document.createElement("div");
mehr.innerHTML = `${verkauf2?.eigene !== false ? `<details class="vertiefung"><summary>Eigene Adresse verbinden</summary><form><label>Ihre Adresse<input type="text" autocapitalize="none" spellcheck="false" placeholder="www.beispiel.de" value="${esc(m.domain || brief.angaben.domain || "")}"></label><div class="knoepfe"><button class="knopf">Verbinden</button></div><div role="status"></div></form></details>` : ""}<details class="vertiefung"><summary>Webseite löschen</summary><p>Damit verschwinden alle Texte und Bilder vom Server, sofort und für immer. Der Entwurf in diesem Browser bleibt.</p><div class="knoepfe"><button type="button" class="knopf leer">Endgültig löschen</button></div></details>`;
kasten.append(mehr);
$("details:last-child button", mehr).addEventListener("click", nach(los("loeschen"), () => { meine = null; localStorage.removeItem(BESTELLUNG); $("#bform").hidden = false; $("[data-schritt=briefing] h1 span").textContent = "Kann es losgehen?"; geprueft = {}; zeigeKasten("Gelöscht", "Ihre Webseite ist nicht mehr im Internet.", [["Schließen", () => { kasten.hidden = true; }]]); }));
$("form", mehr)?.addEventListener("submit", async e => {
e.preventDefault(); const s = $("[role=status]", mehr), k = $(".knopf", e.target); k.disabled = true; s.textContent = "Wird geprüft.";
try { const r = await tu("domain", {domain: $("input", e.target).value}); k.disabled = false;
if (!r.ok) { s.textContent = r.fehler; return; }
if (!r.warte) { Object.assign(m, r); return zeigeMeine("Ihre Adresse ist verbunden", "Beim ersten Aufruf kann es eine Minute dauern."); }
s.innerHTML = `<p><b>Noch ein Schritt.</b> Tragen Sie dort, wo Sie ${esc(r.eintrag.domain)} gekauft haben, unter „DNS“ diese Zeile ein. Oder schicken Sie die Zeile an die Person, die das für Sie macht.</p><dl class="eintrag"><dt>Art</dt><dd>CNAME</dd><dt>Name</dt><dd>${esc(r.eintrag.name)}</dd><dt>Ziel</dt><dd>${esc(r.eintrag.ziel)}</dd></dl><p>Danach hier noch einmal auf „Verbinden“ klicken. Manchmal dauert es ein paar Stunden, bis der Eintrag gilt.</p>`;
} catch { k.disabled = false; s.textContent = "Der Server antwortet gerade nicht."; }
});
$("#bform").hidden = true; const h = $("[data-schritt=briefing] h1"); h.dataset.t = $("span", h).textContent = m.an ? "Sie sind online" : "Kurze Pause"; zeichneStartklar();
}
$("#vform").addEventListener("submit", async e => { e.preventDefault(); const n = $("#v-name").value.trim(); if (!n) return; try { const a = await sende("vergessen", {name: n}); $("#v-stand").textContent = a.ok ? "Wenn es diese Webseite gibt, ist der Link jetzt unterwegs. Bitte sehen Sie in Ihre E-Mails." : (await a.json()).fehler; } catch { $("#v-stand").textContent = "Der Server antwortet gerade nicht."; } });


const kasten = $("#b-bestellung"), TAG30 = 30 * 864e5; let kastenstand = "";

function standJetzt() {
const e = entwurf(); let a = 7, b = 11; for (const c of JSON.stringify([e.entwurf, e.ton, e.logo?.url || "", e.ablage])) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
return (a >>> 0).toString(36) + "-" + (b >>> 0).toString(36);
}
function zeigeKasten(titel, text, knoepfe) {
kastenstand = gekauft?.stand ? standJetzt() : "";
kasten.hidden = false; kasten.innerHTML = `<h3>${esc(titel)}</h3><p>${esc(text)}</p><div class="knoepfe"></div>`;
for (const [name, tu, voll] of knoepfe) { const b = document.createElement("button"); b.type = "button"; b.className = "knopf" + (voll ? "" : " leer"); b.textContent = name; b.addEventListener("click", tu); kasten.lastElementChild.append(b); }
}

function merkeKauf(b) {
gekauft = b; if (b) merke(BESTELLUNG, b);
$("#bform").hidden = !!b; const h = $("[data-schritt=briefing] h1"); h.dataset.t = $("span", h).textContent = b ? "Ihre Webseite" : "Kann es losgehen?"; zeigePreis();
}
const wiederBestellen = ["Weitere Webseite bestellen", () => { merkeKauf(null); kasten.hidden = true; $("#b-name").focus(); }];
function zeigeGekauft() {
const neu = gekauft.stand && gekauft.stand !== standJetzt();
zeigeKasten(neu ? "Ihre Änderungen sind bereit" : `Ihre Bestellung ${gekauft.nummer || ""}`, neu ? "Laden Sie die neue Fassung. Sie ist schon bezahlt." : `Bis ${tag(gekauft.bis || gekauft.zeit + TAG30)} können Sie alles ändern und neu laden, so oft Sie möchten. Bezahlt ist es schon.`,
neu ? [["Neue Fassung laden", ladeNeu, true], ["Bisherige Fassung laden", () => hole(gekauft)], wiederBestellen] : [["Etwas ändern", aendereHier, true], ["Webseite laden", () => hole(gekauft)], wiederBestellen]);
if (!neu && brief.ablage === "einfach") frageAdresse();
}
nachher.push(() => { if (gekauft?.stand && hier("briefing") && !kasten.hidden && kastenstand !== standJetzt()) zeigeGekauft(); });

async function aendereHier() {
if (!gekauft.stand) {
zeigeKasten("Einen Moment", "Ihr Entwurf wird geladen.", []);
try {
const a = await sende("abholen", {sitzung: gekauft.sitzung, oeffnen: true}), r = await a.json();
if (r.nachkauf) return zeigeAbgelaufen(gekauft, r.nachkauf);
if (!a.ok || !await uebernimm(r)) return zeigeKasten("Das hat nicht geklappt", r.fehler || "Der Entwurf lässt sich nicht öffnen.", [["Noch einmal", aendereHier, true]]);
if (ABLAGEN[r.ablage]) aendereBrief({ablage: r.ablage});
merkeKauf({...gekauft, bis: r.bis, stand: standJetzt()});
} catch { return zeigeKasten("Der Server antwortet gerade nicht", "Bitte versuchen Sie es gleich noch einmal.", [["Noch einmal", aendereHier, true]]); }
}
kasten.hidden = false; zumStudio("Ändern Sie, was Sie möchten. Unter „Fertig“ laden Sie die neue Fassung.");
}
async function ladeNeu(e) {
const b = e.currentTarget; b.disabled = true; b.textContent = "Wird gepackt";
try {
await eigeneDa; const {logo: l, fotos, ...felder} = entwurf(), stand = standJetzt(), a = await sende("aendern", {...felder, sitzung: gekauft.sitzung}, {logo: l, fotos});
if (!a.ok) { const r = await a.json(); zeigeGekauft(); if (r.nachkauf) return zeigeAbgelaufen(gekauft, r.nachkauf); if (r.feld) return fehler(r.fehler, r.feld); return hinweisImKasten(r.fehler); }
const zip = await a.blob(), los = () => lade(zip, "webseite.zip"); los(); merkeKauf({...gekauft, stand}); zeigeNeueFassung(a.headers.get("X-Ablage"), los);
} catch { zeigeGekauft(); hinweisImKasten("Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
}
function hinweisImKasten(text) { const p = document.createElement("p"); p.className = "wichtig"; p.setAttribute("role", "alert"); p.textContent = text; $(".knoepfe", kasten).before(p); }

function frageAdresse() {
if (bildBeimTeilen() || !gekauft?.stand) return;
const f = document.createElement("form"); f.className = "nachtrag"; f.noValidate = true;
f.innerHTML = `<p><b>Mit Bild verschicken</b>Steht Ihre Webseite im Internet? Tragen Sie hier die Adresse ein, die Sie dort bekommen haben. Dann erscheint beim Verschicken des Links Ihr Foto.</p><div class="dazu"><label>Adresse Ihrer Webseite<input type="text" inputmode="url" id="nt-adresse" autocomplete="off" maxlength="120" placeholder="beispiel.netlify.app" autocapitalize="off" spellcheck="false"></label><button class="knopf leer">Neue Fassung laden</button></div>`;
f.addEventListener("submit", e => {
e.preventDefault(); const i = $("input", f), d = alsHost(i.value); $(".wichtig", kasten)?.remove();
if (!d) { i.setAttribute("aria-invalid", "true"); i.focus(); return hinweisImKasten("Diese Adresse ist noch nicht vollständig. Am einfachsten kopieren Sie sie oben aus dem Browser."); }
aendereBrief({angaben: {...brief.angaben, domain: d}}); fuelle(); ladeNeu({currentTarget: $("button", f)});
});
kasten.append(f);
}
function zeigeNeueFassung(ablage, los) {
const einfach = ablage === "einfach";
zeigeKasten("Die neue Fassung ist geladen", einfach ? "So ersetzen Sie die bisherige. Ihre Adresse bleibt gleich." : "Ersetzen Sie damit die bisherigen Dateien bei Ihrem Anbieter.", [...(einfach ? [[`Mein Konto bei ${PLATZ.name} öffnen`, () => window.open(PLATZ.konto, "_blank", "noopener"), true]] : []), ["Datei noch einmal laden", los, !einfach], ...(einfach ? [["Noch gar nicht online?", () => zeigeAnleitung(gekauft.nummer, los)]] : [])]);
if (einfach) { const l = document.createElement("ol"); l.className = "anleitung"; l.innerHTML = `<li><b>Konto öffnen</b>Melden Sie sich bei ${PLATZ.name} an und wählen Sie dort Ihre Webseite aus. Die Seite ist auf Englisch.</li><li><b>Hineinziehen</b>Ziehen Sie die neue Datei „webseite.zip“ auf das Feld bei „Production deploys“. Hat Ihr Gerät sie schon entpackt, nehmen Sie den Ordner.</li>`; $(".knoepfe", kasten).before(l); }
frageAdresse(); kasten.focus({preventScroll: true});
}

function zeigeAbgelaufen(b, v) {
merkeKauf(b);
const weiter = async e => {
const k = e.currentTarget, hk = $("#nk-agb"); $(".wichtig", kasten)?.remove();
if (!hk.checked) { hk.setAttribute("aria-invalid", "true"); hk.focus(); return hinweisImKasten("Bitte bestätigen Sie die Bedingungen."); }
k.disabled = true;
try {
const r = await (await sende("verlaengern", {sitzung: b.sitzung, zustimmung: true})).json();
if (r.ok && !r.url) return hole({...b, verlaengert: true});
if (r.ok && (/^https:\/\/([\w-]+\.)*stripe\.com\//.test(r.url) || /^http:\/\/(localhost|127\.0\.0\.1):/.test(r.url))) { merke(BESTELLUNG, {...b, verlaengert: true}); return location.assign(r.url); }
hinweisImKasten(r.fehler || "Die Bezahlung ist gerade nicht erreichbar.");
} catch { hinweisImKasten("Der Server antwortet gerade nicht. Bitte versuchen Sie es gleich noch einmal."); }
k.disabled = false;
};
zeigeKasten(`Die ${v.tage} Tage zum Ändern sind um`, `Ihre Webseite im Internet bleibt, wie sie ist. Möchten Sie noch etwas ändern, geht es für ${geldwort(v.preis, v.waehrung)} weitere ${v.tage} Tage weiter, so oft Sie möchten. Das ist ein einmaliger Preis, nichts verlängert sich von selbst.`, [["Zahlungspflichtig bestellen", weiter, true], ["Nein, danke", verwerfe]]);
const l = document.createElement("label"); l.className = "haken"; l.innerHTML = `<input type="checkbox" id="nk-agb"><span></span>`; $("span", l).append(...agbText("kauf", "sofort weiter ändern können")); $(".knoepfe", kasten).before(l);
kasten.focus({preventScroll: true});
}

function zeigeAnleitung(nr, los) {
zeigeKasten("Danke, Ihre Webseite ist fertig", "In drei Schritten steht sie im Internet. Am Computer geht es am einfachsten.", [[`${PLATZ.name} öffnen`, () => window.open(PLATZ.url, "_blank", "noopener"), true], ["Datei noch einmal laden", los], ["Etwas ändern", aendereHier]]);
const l = document.createElement("ol"); l.className = "anleitung";
l.innerHTML = `<li><b>Datei suchen</b>„webseite.zip“ liegt jetzt bei Ihren Downloads. Hat Ihr Gerät sie schon entpackt, nehmen Sie den Ordner.</li><li><b>Hineinziehen</b>Öffnen Sie ${PLATZ.name} mit dem Knopf unten und ziehen Sie die Datei auf das Feld. Die Seite ist auf Englisch.</li><li><b>Konto anlegen</b>Legen Sie dort gleich ein kostenloses Konto an. Ohne Konto verschwindet die Webseite nach etwa einer Stunde wieder.</li>`;
$(".knoepfe", kasten).before(l);
const p = document.createElement("p"); p.className = "klein"; p.textContent = `Bestellung ${nr}. Diese Schritte und den Link zur Datei bekommen Sie auch per E-Mail. Eine eigene Adresse verbinden Sie später in Ihrem Konto. Etwas vergessen? Bis ${tag(gekauft.bis)} ändern Sie alles, ohne neu zu bezahlen.`; kasten.append(p); frageAdresse();
kasten.focus({preventScroll: true});
}
const verwerfe = () => { localStorage.removeItem(BESTELLUNG); merkeKauf(null); kasten.hidden = true; };
async function hole(b) {
if (!hier("briefing")) geh("briefing"); gestartet = true;
zeigeKasten("Einen Moment", "Ihre Zahlung wird geprüft.", []); kasten.scrollIntoView({block: "center", behavior: "instant"});
const nochmal = ["Noch einmal prüfen", () => hole(b), true];
try {
const a = await sende("abholen", {sitzung: b.sitzung}), r = a.ok ? {ok: true, online: /json/.test(a.headers.get("Content-Type")), nummer: a.headers.get("X-Nummer"), ablage: a.headers.get("X-Ablage"), bis: +a.headers.get("X-Bis")} : await a.json();
if (a.ok && r.online) { const m = await a.json(); 
const laden = !b.url || !!b.geliefert; merke(BESTELLUNG, {...b, nummer: m.nummer, online: true, geliefert: true}); return oeffneMeine(m.schluessel, {neu: true, laden}); }
if (r.nummer) b = {...b, nummer: r.nummer};
if (r.nachkauf) return zeigeAbgelaufen(b, r.nachkauf);
if (r.verfallen) return zeigeKasten(`Bestellung ${b.nummer || ""} ist abgelaufen`, "Es wurde nichts abgebucht. Ihr Entwurf ist noch da, Sie können ihn neu bestellen.", [["Schließen", verwerfe]]);
if (!r.ok) return zeigeKasten(`Bestellung ${b.nummer || ""}`, r.fehler || "Der Server antwortet gerade nicht.", [...(r.offen && b.url ? [["Weiter zur Zahlung", () => location.assign(b.url), true], ["Bestellung verwerfen", verwerfe]] : [nochmal])]);
const zip = await a.blob(), los = () => lade(zip, "webseite.zip");
if (b.verlaengert) { const {verlaengert, ...rest} = b; merkeKauf({...rest, geliefert: true, bis: r.bis}); return zeigeGekauft(); }
los();

merkeKauf({...b, geliefert: true, bis: r.bis});

if (gekauft.stand && !b.geliefert && gekauft.stand !== standJetzt()) { zeigeGekauft(); return hinweisImKasten("Nach Ihrer Bestellung haben Sie noch etwas geändert. Geladen wurde die bestellte Fassung."); }
if (r.ablage === "einfach") return zeigeAnleitung(b.nummer, los);
zeigeKasten("Danke, Ihre Webseite ist fertig", `Bestellung ${b.nummer}. Die ZIP-Datei enthält ${+a.headers.get("X-Seiten")} Seiten mit allen Bildern und Schriften. Wie Sie sie online stellen, steht in der Datei LIESMICH.txt. Den Link dazu bekommen Sie auch per E-Mail. Bis ${tag(r.bis)} ändern Sie alles, ohne neu zu bezahlen.`, [["ZIP noch einmal laden", los, true], ["Etwas ändern", aendereHier]]);
kasten.focus({preventScroll: true});
} catch { zeigeKasten(`Bestellung ${b.nummer || ""}`, "Der Server antwortet gerade nicht. Ihre Bestellung ist gespeichert, den Link dazu bekommen Sie auch per E-Mail.", [nochmal]); }
}

if (ANBIETER.widerruf && DIREKT) {
const d = $("#widerruf"), f = $("#wform"), fertig = $("#w-danke"), felder = {wer: $("#w-wer"), bestellung: $("#w-bestellung"), mail: $("#w-mail")};
$("#widerrufzeile").hidden = false;
$("#w-auf").addEventListener("click", () => { f.hidden = false; fertig.hidden = true; felder.wer.value ||= brief.wer; felder.mail.value ||= brief.mail; felder.bestellung.value ||= holeJSON(BESTELLUNG)?.nummer || ""; d.showModal(); });
const melde2 = (text, feld) => { const m = $("#w-fehler"); m.textContent = text; m.hidden = !text; for (const k in felder) k === feld ? felder[k].setAttribute("aria-invalid", "true") : felder[k].removeAttribute("aria-invalid"); felder[feld]?.focus(); };
f.addEventListener("submit", async e => {
e.preventDefault(); melde2(""); const b = $("button", f); b.disabled = true;
try {
const a = await sende("widerruf", Object.fromEntries(Object.entries(felder).map(([k, i]) => [k, i.value]))), r = await a.json();
if (a.ok) { f.hidden = true; fertig.hidden = false; fertig.innerHTML = `<p><b>Ihr Widerruf ist am ${esc(r.wann)} Uhr eingegangen.</b></p><p>${r.bestaetigt ? `Die Bestätigung geht an ${esc(felder.mail.value.trim())}.` : "Die Bestätigung ließ sich nicht verschicken. Bitte notieren Sie sich Zeit und Nummer, wir melden uns bei Ihnen."} Vorgang ${esc(r.nummer)}.</p>`; fertig.focus(); }
else melde2(r.fehler, r.feld);
} catch { melde2(`Der Server antwortet gerade nicht.${ANBIETER.mail ? ` Schicken Sie den Widerruf bitte an ${ANBIETER.mail}.` : " Bitte versuchen Sie es gleich noch einmal, oder nutzen Sie die Kontaktwege im Impressum."}`); }
b.disabled = false;
});
}

addEventListener("load", async () => {
if (!DIREKT) return;
const p = new URLSearchParams(location.search), bezahlt = p.get("bezahlt"), b = holeJSON(BESTELLUNG); let abgelaufen = null;
if (bezahlt || p.has("abgebrochen")) { p.delete("bezahlt"); p.delete("abgebrochen"); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "") + location.hash); }

if (schluesselAusLink) oeffneMeine(schluesselAusLink);
else if (bezahlt && /^cs_\w+$/.test(bezahlt) && b?.sitzung !== bezahlt) hole({sitzung: bezahlt, zeit: Date.now()});
else if (b?.sitzung && b.geliefert && !bezahlt) {
if (Date.now() > (b.bis || b.zeit + TAG30)) { if (b.online) verwerfe(); else abgelaufen = b; }
else if (b.online) zeigeKasten("Ihre Webseite", "Sie können sie hier weiter bearbeiten.", [["Webseite ändern", () => hole(b), true], ["Ausblenden", () => { kasten.hidden = true; }]]);
else { merkeKauf(b); zeigeGekauft(); }
} else if (b?.sitzung) hole(b);
try {
const r = await (await fetch(ANBIETER.server + "status")).json();
zaehlt = !!r.zaehler;
if (abgelaufen) r.nachkauf ? zeigeAbgelaufen(abgelaufen, r.nachkauf) : verwerfe();
if (r.kauf && ANBIETER.agb) { verkauf = r; ANBIETER.preise = {...ANBIETER.preise, code: r.preis, waehrung: r.waehrung}; }

if (r.online && ANBIETER.agb && !ANBIETER.widerruf) { gehostet = true; ordneWege(); verkauf2 = {...r.online, testbetrieb: r.testbetrieb}; ANBIETER.preise = {...ANBIETER.preise, online: r.online.preis, waehrung: r.waehrung}; $("#vergessen").hidden = false; }
if (verkauf || verkauf2) { zeichneInhalt(); nachher.forEach(f => f()); }
} catch {}
});
}


{
const HILFE = "handbuch-hilfe", gemerktes = holeJSON(HILFE) || {}, d = $("#helfer"), f = $("#hform");
let antworten = pruefeAntworten(gemerktes.h), weg = "schnell", runde = 0, auswahl4 = [];

const eingesetzt = new Set(Array.isArray(gemerktes.s) ? gemerktes.s.filter(t => typeof t === "string").slice(-600) : []);
const merkeHilfe = () => merke(HILFE, {h: antworten, s: [...eingesetzt].slice(-600)});
const darf = t => LATEIN.test(t) || eingesetzt.has(t);
const hatEigenes = () => WEB.frei && WEB.seiten.some(s => s.teile.some(t => Object.values(t.x).some(w => w && !darf(w)) || Object.values(t.b).some(id => EIGENE.has(id))));
const marken = (attr, liste, an) => liste.map(([id, n]) => `<button type="button" data-${attr}="${esc(id)}" aria-pressed="${an(id)}">${esc(n)}</button>`).join("");


function zeichneFragen() {
const b = finde(BRANCHEN, brief.branche), feier = brief.branche === "feier", person = brief.branche === "ich", schnell = weg === "schnell";
$("#he-titel").textContent = schnell ? "Schnell zum Entwurf" : "Texte vorschlagen lassen";
for (const e of $$("[data-fuer]", d)) e.hidden = e.dataset.fuer !== weg;
$("#h-branche").innerHTML = marken("hb", BRANCHEN.map(x => [x.id, x.name]), id => id === brief.branche);
if (document.activeElement !== $("#h-name")) $("#h-name").value = brief.name; $("#h-name").placeholder = b?.beispiel || "Bäckerei Lorem";
const da = antworten.angebot.map(([n]) => n);
$("#h-angebotfeld").hidden = !b || feier; $("#h-angebotfrage").textContent = person ? "Was können Sie?" : brief.branche === "verein" ? "Was gibt es bei Ihnen zu erleben?" : "Was bieten Sie an?";
$("#h-vorschlaege").innerHTML = marken("ha", (ANGEBOTE[brief.branche] || []).map(([n]) => [n, n]), n => da.includes(n));
$("#h-angebot").innerHTML = antworten.angebot.map(([n, p], i) => `<li><span>${esc(n)}</span>${person ? "" : `<input type="text" data-hp="${i}" maxlength="20" value="${esc(p)}" inputmode="decimal" placeholder="Preis, wenn Sie möchten" aria-label="Preis für ${esc(n)}">`}<button type="button" data-hweg="${i}" aria-label="${esc(n)} entfernen"><svg viewBox="0 0 10 10" width="12" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.6"/></svg></button></li>`).join("");
$("#h-wertefeld").hidden = feier; $("#h-werte").innerHTML = marken("hw", WERTE.map(w => [w.id, w.name]), id => antworten.werte.includes(id));
$("#h-wer").hidden = feier || person; $("#h-stimme").innerHTML = marken("hi", [["wir", "Wir sind mehrere"], ["ich", "Ich arbeite allein"]], id => (id === "ich") === antworten.ich);
$("#h-seitfeld").hidden = person; $("#h-seitfeld span").textContent = feier ? "Wann wird gefeiert?" : "Seit welchem Jahr gibt es Sie?"; $("#h-seit").placeholder = feier ? "Samstag, 12. Juni" : "1998"; if (document.activeElement !== $("#h-seit")) $("#h-seit").value = antworten.seit;
const zeiten = b?.eigen?.zeiten?.slice(1) || ["Montag bis Freitag", "Samstag", "Sonntag"];
$("#h-mehr").hidden = schnell || person; $("#h-mehr summary").textContent = feier ? "Uhrzeiten" : "Öffnungszeiten und Menschen";
$$("[data-hz]", d).forEach((e, i) => { e.parentElement.firstChild.data = zeiten[i]; e.placeholder = feier ? "14 Uhr" : ["9 bis 18 Uhr", "10 bis 14 Uhr", "geschlossen"][i]; if (document.activeElement !== e) e.value = antworten.zeiten[i]; });
$("#h-leutefeld").hidden = feier; if (document.activeElement !== $("#h-leute")) $("#h-leute").value = antworten.leute;
$("#h-los").textContent = schnell ? "Vier Entwürfe ansehen" : "Texte einsetzen"; $("#h-los").disabled = !b;
$("#h-hinweis").textContent = !b ? "Wählen Sie zuerst, wofür die Webseite ist." : schnell && hatEigenes() ? "Ihre eigenen Texte und Fotos bleiben, wie sie sind." : "";
}
function setzeAntwort(teil) { antworten = pruefeAntworten({...antworten, ...teil}); merkeHilfe(); zeichneFragen(); }

const halte = (b, tu) => { const a = ["hb", "ha", "hw", "hi"].find(k => k in b.dataset), w = b.dataset[a]; tu(); $$(`[data-${a}]`, d).find(x => x.dataset[a] === w)?.focus({preventScroll: true}); };
f.addEventListener("click", e => {
const b = e.target.closest("button"); if (!b) return; const {hb, ha, hw, hi, hweg} = b.dataset;
if (hb) halte(b, () => { const alt = (ANGEBOTE[brief.branche] || []).map(([n]) => n); if (hb !== brief.branche) antworten.angebot = antworten.angebot.filter(([n]) => !alt.includes(n)); aendereBrief({branche: hb}); setzeAntwort({}); });
if (ha) halte(b, () => setzeAntwort({angebot: antworten.angebot.some(([n]) => n === ha) ? antworten.angebot.filter(([n]) => n !== ha) : [...antworten.angebot, [ha, ""]]}));
if (hw) halte(b, () => { if (!antworten.werte.includes(hw) && antworten.werte.length >= 3) return melde("Drei Worte genügen. Nehmen Sie zuerst eines heraus."); setzeAntwort({werte: wechsle(antworten.werte, hw)}); });
if (hi) halte(b, () => setzeAntwort({ich: hi === "ich"}));
if (hweg) { setzeAntwort({angebot: antworten.angebot.filter((_, i) => i !== +hweg)}); ($(`[data-hweg="${Math.min(+hweg, antworten.angebot.length - 1)}"]`, d) || $("#h-neu")).focus({preventScroll: true}); }
if (b.id === "h-dazu") nimmDazu();
});
function nimmDazu() { const e = $("#h-neu"), n = e.value.trim().slice(0, 40); if (!n) return e.focus(); if (!antworten.angebot.some(([x]) => x.toLowerCase() === n.toLowerCase())) { if (antworten.angebot.length >= 12) return melde("Zwölf Einträge sind das Höchste."); setzeAntwort({angebot: [...antworten.angebot, [n, ""]]}); } e.value = ""; e.focus(); }
$("#h-neu").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); nimmDazu(); } });
f.addEventListener("input", e => {
const i = e.target, {hp, hz} = i.dataset;
if (i.id === "h-name") { aendereBrief({name: i.value}); fuelle(); }
if (i.id === "h-seit") setzeAntwort({seit: i.value});
if (i.id === "h-leute") setzeAntwort({leute: i.value});
if (hp) { antworten.angebot[hp][1] = i.value; merkeHilfe(); }
if (hz) setzeAntwort({zeiten: antworten.zeiten.map((w, n) => n === +hz ? i.value : w)});
});

function oeffneHelfer(w) { weg = w; zeigeWahl(false); zeichneFragen(); $("#h-ki").open = false; $("#h-kistand").textContent = ""; d.showModal(); d.scrollTop = 0; $("#he-titel").focus({preventScroll: true}); }
$("#schnell-auf").addEventListener("click", () => oeffneHelfer("schnell"));
$("#texte-auf").addEventListener("click", () => oeffneHelfer("texte"));
function zeigeWahl(an) { $("#h-wahl").hidden = !an; f.hidden = an; $("#h-ki").hidden = an || weg !== "texte"; }



function variante(n) {
const reihe = rangliste(), s = ausStil(reihe[n % reihe.length]), lauf = Math.floor(n / reihe.length); if (!lauf) return mitLogofarbe(s);
const p = PALETTEN[(n * 5 + lauf) % PALETTEN.length], raster = RASTER.filter(r => r.id !== "auto");
return repariere(pruefe({...s, ...farbenVon(p), he: KOPFBEREICHE[(n + lauf) % KOPFBEREICHE.length].id, gr: raster[(n * 3 + lauf) % raster.length].id}));
}

const neueTexte = () => schreibeTexte(hatEigenes() ? WEB : vorlageWeb(brief), INHALT, antworten, darf);
const entwuerfe4 = $$("#h-entwuerfe .kachel").map(b => { const i = $("div", b); i.inert = true; i.style.width = "1200px"; kachelmass.observe(i.parentElement); return {b, v: schatten(i)}; });
function maleWahl() {
const {web} = neueTexte();
auswahl4 = entwuerfe4.map(({b, v}, i) => { const s = variante(runde * 4 + i); v.css.textContent = baueCSS({...s, fx: s.fx.filter(x => x !== "einblenden")}); setzHTML(v.inhalt, baueSeite(s, INHALT, {web, kurz: true})); $("b", b).textContent = nenn("stil", finde(STILE, s.st)); return s; });
}
f.addEventListener("submit", e => {
e.preventDefault(); if (!brief.branche) return;
if (weg === "texte") return setzeTexte();
runde = 0; maleWahl(); zeigeWahl(true); d.scrollTop = 0; $("#h-frage").focus({preventScroll: true});
});
$("#h-andere").addEventListener("click", () => { runde++; maleWahl(); $("#h-wahl").scrollIntoView({block: "start"}); $("#h-frage").focus({preventScroll: true}); });
$("#h-zurueck").addEventListener("click", () => { zeigeWahl(false); $("#h-los").focus(); });
$("#h-entwuerfe").addEventListener("click", e => {
const b = e.target.closest(".kachel"); if (!b) return; const s = auswahl4[entwuerfe4.findIndex(x => x.b === b)];
uebernimmTexte(s); zaehle("schnell"); merkeWahl(); d.close(); zumStudio("Ihr Entwurf steht. Jetzt können Sie alles anpassen.");
});
function uebernimmTexte(stil = z) {
const {web, gesetzt} = neueTexteFuer(stil); for (const t of gesetzt) eingesetzt.add(t); merkeHilfe();
WEB = {...web, frei: true}; seiteNr = 0; wahl = -1; neben = ""; markup = ""; setze(stil); return gesetzt.length;
}
const neueTexteFuer = stil => stil === z ? schreibeTexte(WEB, INHALT, antworten, darf) : neueTexte();
function setzeTexte() {
const vorher = beispiele().texte, n = uebernimmTexte(), rest = beispiele().texte; zaehle("texte"); d.close(); frischeProben(0);
melde(!n ? "Dafür fehlen noch Angaben." : rest ? `Texte eingesetzt. Noch ${zahlwort(rest, "Beispiel", "Beispiele")} übrig.` : vorher ? "Alle Beispieltexte sind ersetzt." : "Texte erneuert.");
}



function stellen() {
const aus = [];
WEB.seiten.forEach((s, nr) => { const v = document.createElement("template"); v.innerHTML = baueSeite(z, INHALT, {nr, edit: true});
for (const e of $$("[data-teil] [data-t]", v.content)) {
const i = +e.closest("[data-teil]").dataset.teil, t = s.teile[i], k = e.dataset.t, jetzt = e.textContent.trim(); if (!darf(jetzt) || antworten.angebot.some(([n]) => n === jetzt) || /^(Muster|\d)/.test(jetzt) || t.t === "zeiten" || t.t === "team" || t.t === "zitat" || k.startsWith("e") || t.t === "produkte" && k.startsWith("p")) continue;
const nrEintrag = k.match(/\d+$/)?.[0], titel = nrEintrag && !k.startsWith("t") && $(`[data-t="t${nrEintrag}"]`, e.closest("[data-teil]"))?.textContent.trim(), gross = /^(H1|H2)$/.test(e.closest("h1,h2")?.tagName || ""), klein = !!e.closest("h3,summary,a");
aus.push({nr, i, k, max: gross ? 45 : klein ? 30 : e.matches(".vorspann") ? 140 : nrEintrag && t.n !== 0 || titel ? 120 : 320, was: `${nenn("teil", finde(TEILE, t.t))} auf der Seite „${s.n}“, ${gross ? "Überschrift" : klein ? "kurzer Titel" : titel ? `Text zu „${titel}“` : "Text"}`});
} });
return aus.slice(0, 120);
}
let gefragt = [];
$("#h-kikopie").addEventListener("click", () => {
gefragt = stellen(); if (!gefragt.length) { $("#h-kistand").textContent = "Es gibt keine Beispieltexte mehr. Alles ist schon von Ihnen."; return; }
kopiere(kiAuftrag(gefragt, INHALT, antworten), "Kopiert. Fügen Sie es jetzt in Ihr KI-Programm ein.");
$("#h-kistand").textContent = `Kopiert, ${zahlwort(gefragt.length, "Text", "Texte")}. Ohne Ihre Anschrift, E-Mail und Telefonnummer.`; $("#h-kiantwort").focus();
});
$("#h-kinimm").addEventListener("click", () => {
const stand = $("#h-kistand"); if (!gefragt.length) { stand.textContent = "Kopieren Sie zuerst den Auftrag, dann passt die Antwort zu Ihrer Webseite."; return; }
const a = liesAntwort($("#h-kiantwort").value, gefragt.length); if (!a.size) { stand.textContent = "Darin stehen keine nummerierten Texte. Kopieren Sie bitte die ganze Antwort, mit den Zahlen davor."; return; }
for (const t of a.values()) eingesetzt.add(t); merkeHilfe(); const frage = gefragt;
bauWeb(w => { for (const [n, t] of a) { const x = frage[n - 1], p = w.seiten[x.nr]?.teile[x.i]; if (p && (p.x[x.k] === undefined || darf(p.x[x.k]))) p.x[x.k] = t; } });
$("#h-kiantwort").value = ""; gefragt = []; d.close(); melde(`${zahlwort(a.size, "Text", "Texte")} eingesetzt. Lesen Sie bitte alles einmal durch.`);
});
SCHNELL = () => oeffneHelfer("schnell");
}



if (/^#[0-9a-f]{6}$/i.test(ANBIETER.farbe || "")) { const f = ANBIETER.farbe.slice(1), dunkel = bisLesbar(f, ["121214", "1d1d20"], 4.5); vorlage(document).textContent = `:root:root:root{--rot:#${bisLesbar(f, ["ffffff"], 4.5)};--rot-text:#${bisLesbar(f, ["ffffff", "f1f1ef"], 4.5)}}@media (prefers-color-scheme:dark){:root:root:not([data-theme=light]){--rot-text:#${dunkel}}}:root:root[data-theme=dark]{--rot-text:#${dunkel}}`; }
if (KUNDE) { const r = [["Impressum", ANBIETER.impressum], ["Datenschutz", ANBIETER.datenschutz]].filter(x => x[1]); r.forEach(([t, u], n) => { const l = document.createElement("a"); l.href = u; l.textContent = t; $("#recht").append(n ? ", " : "", l); }); $("#recht").hidden = !r.length; }
if (KUNDE && ANBIETER.webseite) $("#marke").href = ANBIETER.webseite;
$("#anbieter").textContent = "Webseite selbst gestalten"; 

if (ANBIETER.name) { $("#markenname").textContent = ANBIETER.name; const a = $("#anbieter"); a.textContent = "Ein Angebot von "; const l = document.createElement(ANBIETER.webseite ? "a" : "span"); if (ANBIETER.webseite) l.href = ANBIETER.webseite; l.textContent = ANBIETER.name; a.append(l); }
if (window.DATEIEN) $('a[href="fonts/LIZENZEN.txt"]').href = "https://openfontlicense.org";
if (new URLSearchParams(location.search).get("nur") === "studio") document.documentElement.classList.add("nur-studio");

const gemerkt = hole("ki-sec-theme"); if (/^(dark|light)$/.test(gemerkt)) document.documentElement.dataset.theme = gemerkt;
$("#thema").addEventListener("click", () => {
const d = document.documentElement, dunkel = d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
d.dataset.theme = dunkel ? "light" : "dark"; merke("ki-sec-theme", d.dataset.theme); window.Druck?.neu();
});


if (!RUHIG) {
let wartet = false;
const los = () => { wartet = false; for (const t of $$(".tief")) { const r = t.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) continue; const p = t.closest(".auftakt") ? Math.min(1, scrollY / innerHeight) * -1 : (r.top + r.height / 2) / innerHeight - .5; t.style.setProperty("--t", (Math.max(-1, Math.min(1, p)) * Math.min(26, innerWidth / 55)).toFixed(1)); } };
addEventListener("scroll", () => { if (!wartet) { wartet = true; requestAnimationFrame(los); } }, {passive: true}); los();
addEventListener("pointermove", e => { if (e.pointerType === "mouse") { const x = ((e.clientX / innerWidth - .5) * 18 * Math.min(1, innerWidth / 1200)).toFixed(1); for (const t of $$(".tief")) t.style.setProperty("--mx", x); } }, {passive: true});
}

if (EINGEBETTET) document.addEventListener("click", e => {

const l = e.target.closest('a[href^="#"]'); if (!l) return;
e.preventDefault(); document.getElementById(l.getAttribute("href").slice(1))?.scrollIntoView();
});
function oeffneAnker() {
const h = location.hash.slice(1), r = ausRezept(h);
if (/^(rezept|entwurf)-/.test(h)) { if (r) { oeffneWeb(ausWebCode(h)); setze(r); merkeWahl(); zumStudio("Entwurf aus dem Link geladen"); } else melde("Dieser Link enthält keinen gültigen Entwurf"); if (!KUNDE || r) return; }
if (KUNDE && losgeht(h)) return;
if (KUNDE) return aufSchritt(h);

}
addEventListener("hashchange", oeffneAnker);
$$("#breiten button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.b === breite));
zeichneInhalt(); sichere(); zeichne(); passeAn(); oeffneAnker();
eigeneDa = ladeEigene();
}
