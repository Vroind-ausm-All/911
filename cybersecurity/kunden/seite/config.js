/* Name, Kontakt und Preise. Leere Felder erscheinen nicht auf der Seite. */
const ANBIETER = {
  name: "",         // z. B. "Studio Muster"
  webseite: "",     // z. B. "https://example.com", dorthin führt auch der Name oben links
  impressum: "",    // Link zu deinem Impressum
  datenschutz: "",  // Link zu deiner Datenschutzerklärung
  agb: "",          // Link zu deinen Geschäftsbedingungen, nötig für den direkten Verkauf
  widerruf: "",     // Link zur Widerrufsbelehrung. Damit kaufen auch Privatleute sofort, und unten steht „Vertrag widerrufen“. Leer: Sofortkauf nur für Betriebe und Vereine
  farbe: "",        // Hausfarbe für Knöpfe und Markierungen im Baukasten, z. B. "#006d77"
  adresse: "",      // für das Angebot, Zeilen mit \n trennen: "Musterweg 1\n12345 Musterstadt"

  /* So kommen Anfragen zu dir. server ist das Programm in kunden/server/, leer heißt: nur über das Mailprogramm.
     mail ist der Ersatzweg über das Mailprogramm und steht sichtbar im Quelltext der Seite. */
  server: "/api/",
  mail: "",         // z. B. "hallo@example.com"

  /* Eigene Webseiten, die den Baukasten einbetten dürfen, mit Leerzeichen getrennt: "https://www.example.com".
     Danach einmal node cybersecurity/bauen.mjs ausführen. */
  einbetten: "",

  /* Ein Richtpreis erscheint, sobald bei grund eine Zahl steht.
     null heißt: Preis auf Anfrage. 0 heißt: im Grundpreis enthalten. */
  preise: {
    waehrung: "EUR",
    code: 19.99,   // fertige Webseite als Dateien, selbst gestaltet und selbst online gestellt. Endpreis mit Steuer. Beim direkten Verkauf gilt PREIS aus wrangler.jsonc
    online: null,  // nur wenn du Webseiten selbst hostest. Beim direkten Verkauf gilt SEITEN_PREIS
    einrichten: null, // Festpreis für „Einrichten lassen“ mit allen Seiten, Endpreis mit Steuer. Steht gleich auf der Karte. null: es gelten die Preise darunter
    grund: null,   // Webseite mit Stil, Schriften und Raster
    seite: null,   // je Unterseite
    effekt: null,  // je Effekt
    funktion: {kontakt: null, login: null, shop: null, buchung: null, suche: null, upload: null, ki: null, import: null, kommentar: null},
    hinweis: "einmalig"  // steht hinter dem Preis, z. B. "einmalig, inkl. MwSt."
  }
};
