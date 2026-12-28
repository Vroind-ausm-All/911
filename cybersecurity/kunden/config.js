/* Name, Kontakt und Preise. Leere Felder erscheinen nicht auf der Seite. */
const ANBIETER = {
  name: "",         // z. B. "Studio Muster"
  webseite: "",     // z. B. "https://example.com"
  impressum: "",    // Link zu deinem Impressum
  datenschutz: "",  // Link zu deiner Datenschutzerklärung
  agb: "",          // Link zu deinen Geschäftsbedingungen, nötig für den direkten Verkauf
  widerruf: "",     // Link zu deiner Widerrufsbelehrung, nötig für den direkten Verkauf
  adresse: "",      // für das Angebot, Zeilen mit \n trennen: "Musterweg 1\n12345 Musterstadt"

  /* So kommen Anfragen zu dir. versand braucht Webspace mit PHP und die Datei empfaenger.php.
     mail ist der Ersatzweg über das Mailprogramm und steht sichtbar im Quelltext der Seite. */
  versand: "anfrage.php",
  kauf: "kaufen.php",   // direkter Verkauf, Preis und Schlüssel stehen in empfaenger.php
  mail: "",         // z. B. "hallo@example.com"

  /* Ein Richtpreis erscheint, sobald bei grund eine Zahl steht.
     null heißt: Preis auf Anfrage. 0 heißt: im Grundpreis enthalten. */
  preise: {
    waehrung: "EUR",
    code: null,    // fertiger Code zum Selbsteinbauen. Beim direkten Verkauf gilt der Preis aus empfaenger.php
    grund: null,   // Webseite mit Stil, Schriften und Raster
    seite: null,   // je Unterseite
    effekt: null,  // je Effekt
    funktion: {kontakt: null, login: null, shop: null, buchung: null, suche: null, upload: null, ki: null, import: null, kommentar: null},
    hinweis: ""    // z. B. "inkl. MwSt."
  }
};
