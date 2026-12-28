/* Name, Kontakt und Preise. Leere Felder erscheinen nicht auf der Seite. */
const ANBIETER = {
  name: "",      // z. B. "Studio Muster"
  mail: "",      // z. B. "hallo@example.com", schaltet den Knopf „Anfrage senden“ frei
  webseite: "",  // z. B. "https://example.com"

  /* Ein Richtpreis erscheint, sobald bei grund eine Zahl steht.
     null heißt: Preis auf Anfrage. 0 heißt: im Grundpreis enthalten. */
  preise: {
    waehrung: "EUR",
    grund: null,   // Webseite mit Stil, Schriften und Raster
    seite: null,   // je Unterseite
    effekt: null,  // je Effekt
    funktion: {kontakt: null, login: null, shop: null, buchung: null, suche: null, upload: null, ki: null, import: null, kommentar: null},
    hinweis: ""    // z. B. "inkl. MwSt."
  }
};
