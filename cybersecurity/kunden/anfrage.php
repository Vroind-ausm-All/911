<?php
/* Nimmt eine Anfrage aus dem Web-Baukasten entgegen und schickt sie dir als E-Mail.
   Logo und eigene Fotos hängen an. Einstellungen stehen in empfaenger.php. Es wird nichts gespeichert.
   Im Browser aufgerufen zeigt diese Datei, ob alles eingerichtet ist. */
declare(strict_types=1);
require __DIR__ . '/gemeinsam.php';
$e = einstellungen();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    antwort(200, ['bereit' => $e['bereit'], 'empfaenger_eingetragen' => (bool)$e['an'], 'absender_eingetragen' => (bool)$e['von'], 'mailversand_vorhanden' => function_exists('mail'), 'groesste_anfrage' => ini_get('post_max_size')]);
}
$d = eingabe(9000000);
if (!$e['bereit']) antwort(503, ['fehler' => 'Der Versand ist noch nicht eingerichtet.']);

/* Unsichtbares Feld: Menschen lassen es leer, Spamprogramme füllen es aus. */
if (($d['firma2'] ?? '') !== '') antwort(200, ['ok' => true, 'nummer' => 'A-0']);

[$name, $mail, $text] = angaben($d);
bremse('anfrage', 5);
$nummer = 'A-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));
$kauf = ($d['weg'] ?? '') === 'kauf';
$bilder = anhaenge($d['anhaenge'] ?? null);
$inhalt = ($kauf ? 'Neue Kaufanfrage' : 'Neue Anfrage') . " aus dem Web-Baukasten, Vorgang $nummer\n"
        . "Mit „Antworten“ schreibst du direkt an $name.\n"
        . ($kauf ? "Diese ganze Nachricht in der Werkstatt unter „Angebot“ einfügen, Rechnung schicken und nach der Zahlung die Webseite als ZIP laden.\n"
                 : "Für das Angebot: diese ganze Nachricht kopieren und in der Werkstatt unter „Angebot“ einfügen.\n")
        . ($bilder ? "Die Bilder im Anhang dort unter „Bilder aus der Mail laden“ auswählen.\n" : '')
        . "\n$text\n\nVorgang\n$nummer\n";
if (!sende($e['an'], $e['von'], $mail, ($kauf ? 'Kaufanfrage' : 'Anfrage') . " $nummer: " . zeile($d['projekt'] ?? '', 60), $inhalt, $bilder)) {
    antwort(502, ['fehler' => 'Der Server konnte die Nachricht nicht versenden.']);
}
antwort(200, ['ok' => true, 'nummer' => $nummer, 'bilder' => count($bilder)]);
