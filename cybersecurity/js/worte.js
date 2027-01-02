/* ============================================================
   WORTE: So heißt jede Wahl beim Kunden.
   Nur Adjektive der Wahrnehmung, keine Fachbegriffe. Die echten Namen aus
   daten.js nimmt bauen.mjs aus der Kundenfassung heraus.
   ============================================================ */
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
  /* Funktionen in Alltagsworten statt Adjektiven */
  funktion: {kontakt: "Nachrichten empfangen", login: "Eigener Bereich für Kunden", shop: "Waren verkaufen", buchung: "Termine vergeben", suche: "Etwas suchen", upload: "Dateien entgegennehmen", ki: "Fragen automatisch beantworten", import: "Inhalte anderer Seiten zeigen", kommentar: "Kommentare und Bewertungen"},
  grund: ["hell", "getönt", "dunkel", "farbig"],
  teil: {kopfbild: "Begrüßung", titel: "Titel der Seite", karten: "Kacheln", textbild: "Text mit Foto", galerie: "Fotos", produkte: "Produkte", preise: "Preise", ablauf: "Schritt für Schritt", team: "Team", zitat: "Stimme, Zitat", zeiten: "Zeiten und Anfahrt", fragen: "Häufige Fragen", text: "Text", kontakt: "Kontakt", aufruf: "Einladung mit Knopf"}
};
/* Wo eine Bewegung passiert, und wie man sie in der großen Vorschau selbst erlebt */
const ORTE = {
  Hover: ["Wenn die Maus etwas berührt", "Am Handy bleiben diese Stellen ruhig."], Scrollen: ["Beim Herunterblättern", ""], Schrift: ["In der Überschrift", ""], "Fläche": ["Im Hintergrund", ""]
};
const PROBIEREN = {
  heben: "Fahren Sie in der Vorschau über eine Kachel.", zoom: "Fahren Sie in der Vorschau über ein Foto in den Kacheln.", invert: "Fahren Sie in der Vorschau über eine Kachel.", kippen: "Fahren Sie in der Vorschau langsam über eine Kachel.",
  linie: "Fahren Sie in der Vorschau über das Menü.", fluten: "Fahren Sie in der Vorschau über den farbigen Knopf.", parallax: "Blättern Sie in der Vorschau nach unten.", einblenden: "Blättern Sie in der Vorschau nach unten.", licht: "Bewegen Sie die Maus oben in der Vorschau."
};
/* Fertige Farbwelten: p Grund, i Text, a Akzent, f Flächen */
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
