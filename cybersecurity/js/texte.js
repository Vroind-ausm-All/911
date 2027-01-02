/* ============================================================
   TEXTHELFER: schreibt die Texte einer Webseite aus wenigen Stichworten
   Alles entsteht im Browser. Jeder Satz kommt aus einer Antwort oder ist eine Einladung, die immer stimmt.
   Was nur der Kunde wissen kann (Preise, Namen, Lebenslauf, Zitate anderer), bleibt offen und zählt weiter als Beispiel.
   [wir|ich]: links die Fassung für mehrere, rechts die für eine Person.
   ============================================================ */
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
/* Eigene Einträge, zu denen es keinen Satz gibt. Alle Sätze passen zu jedem Wort. */
const ZU_ALLEM = ["Was für Sie passt, klären wir am besten im Gespräch.", "Fragen Sie einfach nach, was möglich ist.", "Mehr dazu [erzählen wir|erzähle ich] Ihnen gern persönlich.", "Schreiben Sie kurz, was Sie sich vorstellen.", "[Wir beraten|Ich berate] Sie gern dazu.", "Rufen Sie an, wenn Sie mehr wissen möchten."];
/* s: zwei Sätze eines Betriebs. p: derselbe Gedanke in einer Bewerbung */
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
/* Überschriften der Vorlagen, in denen mehrere sprechen, und was eine einzelne Person daraus macht */
const ICHTITEL = {"Das machen wir": "Das mache ich", "Womit wir helfen": "Womit ich helfe", "Wir nehmen uns Zeit": "Ich nehme mir Zeit", "An unserem Tisch": "An meinem Tisch", "Sprechen Sie mit uns": "Sprechen Sie mit mir", "Unser Angebot": "Mein Angebot", "Das Team": "Wer für Sie da ist", "Schreiben Sie uns": "Schreiben Sie mir", "So finden Sie uns": "So finden Sie mich", "Aus unserer Küche": "Aus meiner Küche", "Über uns": "Über mich", "Wer wir sind": "Wer dahintersteckt"};
/* Unterzeile einer Seite, je nachdem, was als Erstes darauf steht */
const SEITENSATZ = {preise: "Hier sehen Sie, was es gibt und was es kostet.", karten: "Ein Überblick. Fehlt Ihnen etwas, fragen Sie einfach nach.", textbild: "Schön, dass Sie mehr wissen möchten.", team: "Schön, dass Sie mehr wissen möchten.", galerie: "Ein paar Bilder sagen mehr als viele Worte.", produkte: "Eine Auswahl aus dem Sortiment.", kontakt: "[Wir freuen uns|Ich freue mich], von Ihnen zu hören.", zeiten: "So kommen Sie gut an.", ablauf: "Schritt für Schritt erklärt.", text: "Das Wichtigste in Kürze."};

/* ---------- Antworten prüfen ----------
   angebot: [[Name, Preis]], werte: Kennungen, ich: eine Person oder mehrere, seit: Jahr oder Datum, zeiten: je Zeile eine Uhrzeit, leute: [[Name, Aufgabe]] */
const leereAntworten = () => ({angebot: [], werte: [], ich: false, seit: "", zeiten: ["", "", ""], leute: ""});
function pruefeAntworten(h) {
  const t = (w, max) => typeof w === "string" ? [...w.replace(/[\p{C}\s]+/gu, " ")].slice(0, max).join("") : "", l = leereAntworten(); if (!h || typeof h !== "object") return l;
  return {angebot: (Array.isArray(h.angebot) ? h.angebot : []).slice(0, 12).filter(Array.isArray).map(([n, p]) => [t(n, 40), t(p, 20)]).filter(([n]) => n.trim()), werte: WERTE.map(w => w.id).filter(w => Array.isArray(h.werte) && h.werte.includes(w)).slice(0, 3), ich: h.ich === true, seit: t(h.seit, 40),
    zeiten: l.zeiten.map((_, i) => t(h.zeiten?.[i], 40)), leute: typeof h.leute === "string" ? h.leute.replace(/[^\P{C}\n]/gu, "").slice(0, 600) : ""};
}
/* „9,5“ wird 9,50 €, „ab 20“ wird ab 20 €. Alles andere bleibt, wie es getippt ist. */
const alsPreis = p => { const t = p.trim(), m = t.match(/^(ab |je )?(\d+)(?:[.,](\d{1,2}))?\s*(?:€|euro?)?$/i); return m ? `${(m[1] || "").toLowerCase()}${m[2]}${m[3] ? "," + m[3].padEnd(2, "0") : ""} €` : t; };
const aufzaehlung = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " und " + l.at(-1);

/* ---------- Schreiben ----------
   Ersetzt nur Beispiele und eigene frühere Vorschläge. darf(text) sagt, ob ein vorhandener Text überschrieben werden darf.
   Liefert die neue Webseite und alle Sätze, die sie eingesetzt hat. */
function schreibeTexte(web, m, h, darf) {
  const neu = structuredClone(web), b = m.branche, feier = b === "feier", person = b === "ich", ich = h.ich || person, ort = ortsname(m), gesetzt = [];
  const s = t => t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, wir, eins) => ich ? eins : wir);
  const satzZu = (name, i) => s((ANGEBOTE[b] || []).find(([n]) => n === name)?.[1] || Object.values(ANGEBOTE).flat().find(([n]) => n === name)?.[1] || ZU_ALLEM[i % ZU_ALLEM.length]);
  const werte = feier ? [] : h.werte.map(w => finde(WERTE, w)), angebot = h.angebot.map(([n, p]) => [n.trim(), alsPreis(p)]), mitPreis = angebot.filter(([, p]) => p), namen = (angebot.length ? angebot.map(([n]) => n) : []).filter(n => n !== "Team" && n !== "Anfahrt" && n !== "Ablauf");
  const wer = m.a?.inhaber || m.name || "", jahr = /^(19|20)\d\d$/.test(h.seit.trim()) && h.seit.trim();
  /* Der Satz unter der Überschrift: was es gibt, wo, und wie es sich anfühlt */
  const art = werte.length && !person ? aufzaehlung(werte.map(w => w.name)).replace(/^./, c => c.toUpperCase()) + "." : "";
  const was = person ? "" : namen.length ? aufzaehlung(namen.slice(0, 3)) + (ort ? " in " + ort : "") + "." : ort ? `${ich ? "Ich bin" : "Wir sind"} in ${ort} für Sie da.` : "";
  const auftakt = feier ? [(h.seit.trim() || ort) && [h.seit.trim(), ort && "in " + ort].filter(Boolean).join(" ").replace(/^./, c => c.toUpperCase()) + ".", "Wir freuen uns auf Sie."].filter(Boolean).join(" ") : person ? [(m.name || wer) + (ort ? " aus " + ort : ""), "Hier erfahren Sie mehr über mich"].filter(Boolean).join(". ") + "." : [was, art].filter(Boolean).join(" ") || s("Schön, dass Sie da sind. Schauen Sie sich in Ruhe um.");
  /* Absätze über den Betrieb. Kommt der Abschnitt mehrmals vor, geht es mit dem nächsten Gedanken weiter. */
  const ueber = feier ? [] : person ? werte.slice(0, Math.max(1, werte.length - 1)).map(w => w.p) : [jahr && `Seit ${jahr} ${ich ? "bin ich" : "sind wir"} ${ort ? "in " + ort + " " : ""}für Sie da.`, ...werte.map(w => s(w.s[0])), ...werte.map(w => s(w.s[1]))].filter(Boolean);
  const schluss = ["Haben Sie eine Frage? Dann melden Sie sich gern.", "Persönlich lässt sich vieles am einfachsten klären.", "Schreiben Sie, worum es geht. Alles Weitere klären wir zusammen."]; let absatz = 0;
  const absaetze = () => { if (!ueber.length) return null; const n = Math.ceil(ueber.length / 2), a = absatz++ % 2 ? ueber.slice(n) : ueber.slice(0, n); return [(a.length ? a : ueber).join(" "), schluss[(absatz - 1) % 3]]; };
  const kontaktweg = [m.a?.tel && `am Telefon unter ${m.a.tel}`, m.a?.mail && `per E-Mail an ${m.a.mail}`].filter(Boolean);

  for (const seite of neu.seiten) {
    if (!person && !feier) { if (ich && ICHTITEL[seite.n]) seite.n = ICHTITEL[seite.n]; else if (!ich && b !== "kreativ" && seite.n === "Über mich") seite.n = "Über uns"; }
   for (const [stelle, t] of seite.teile.entries()) {
    const setz = (k, w) => { if (w === undefined || w === null) return; const da = t.x[k]; if (da !== undefined && !darf(da)) return; if (w) gesetzt.push(w); t.x[k] = w; };
    const [von, , bis] = finde(TEILE, t.t).n || [], anzahl = () => t.n || finde(TEILE, t.t).n[1], unberuehrt = () => Object.entries(t.x).every(([k, w]) => !/\d/.test(k) || darf(w));
    /* Genau so viele Einträge, wie es Angebote gibt. Wer schon selbst etwas eingetragen hat, behält seine Zahl. */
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
    /* Niemandem etwas in den Mund legen: Hier spricht immer der Betrieb selbst. */
    if (t.t === "zitat" && wer) { setz("q", feier ? "Am schönsten ist es, wenn alle da sind." : person ? werte[1] && werte.at(-1).p : werte.length ? s(werte.at(-1).s[1]) : s("Kommen Sie mit Ihren Fragen gern zu [uns|mir].")); if (t.x.q && !LATEIN.test(t.x.q)) setz("p", wer); }
    if (t.t === "zeiten") h.zeiten.forEach((w, i) => { if (w.trim() && i < anzahl()) setz("e" + i, w.trim()); });
    if (t.t === "fragen") for (let i = 0; i < anzahl(); i++) { const frage = t.x["t" + i] ?? (b0?.eigen?.fragen || ["Wie läuft es ab?", "Was kostet es?", "Wie schnell geht es?", "Wie erreiche ich Sie?"])[i]; setz("p" + i, /^Wie erreiche/.test(frage) ? (kontaktweg.length ? `Am einfachsten ${kontaktweg.join(" oder ")}.` : "Am einfachsten über die Seite „Kontakt“.") : frage === "Was ist mir wichtig?" ? werte[0]?.p : ANTWORTEN[frage] && s(ANTWORTEN[frage])); }
    if (t.t === "kontakt") setz("p", feier ? "Schreiben Sie uns bis zum vereinbarten Tag, ob und mit wie vielen Sie kommen." : s("Schreiben Sie kurz, worum es geht. [Wir melden uns|Ich melde mich] bei Ihnen."));
   }
  }
  return {web: neu, gesetzt: [...new Set(gesetzt)]};
}
/* Daran sind Beispieltexte zu erkennen. */
const LATEIN = /\b(lorem|ipsum|dolor|amet|consectetur|consetetur|sadipscing|adipiscing|eiusmod|eirmod|tempor|incididunt|invidunt|labore|magna|aliqua|aliquyam|enim|veniam|voluptua|accusam|rebum|clita|kasd|gubergren|takimata|sanctus|nonumy|nostrud|ullamco|laboris|aliquip|commodo|aute|irure|velit|cillum|fugiat|pariatur)\b|Muster(?:stra|stadt)|(?<![\d.,:])00(?:,00)? (?:bis|Uhr|€)/i;

/* ---------- Mit dem eigenen KI-Assistenten ----------
   Der Kunde kopiert den Auftrag in ein Programm seiner Wahl und fügt die Antwort wieder ein. Von hier aus wird nichts verschickt. */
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
/* Liest „1: Text“, auch wenn Sternchen, Punkte oder Anführungszeichen drumherum stehen. Liefert Nummer -> Text */
function liesAntwort(t, hoechstens) {
  const aus = new Map();
  for (const z of String(t).slice(0, 60000).split("\n")) {
    const m = z.match(/^[\s*>-]*(\d{1,3})\**\s*[:.)]\**\s*(.+?)\s*$/); if (!m || +m[1] < 1 || +m[1] > hoechstens) continue;
    const w = m[2].replace(/\*\*/g, "").replace(/^[„“"](.*)[“”"]$/, "$1").trim(); if (w) aus.set(+m[1], kurztext(w, 600));
  }
  return aus;
}
