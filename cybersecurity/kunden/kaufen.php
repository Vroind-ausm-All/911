<?php
/* Verkauft den Code einer zusammengestellten Webseite über Stripe Checkout.
   bestellen: legt die Zahlung an und schickt dir die Bestellung per E-Mail.
   abholen:   prüft bei Stripe, ob bezahlt ist, und gibt erst dann den Code heraus.
   Preis und Schlüssel stehen in empfaenger.php, der Browser kann den Preis nicht bestimmen.
   Im Browser aufgerufen zeigt diese Datei, ob der Verkauf eingerichtet ist. */
declare(strict_types=1);
require __DIR__ . '/gemeinsam.php';
$e = einstellungen();
$schluessel = is_string($e['stripe_schluessel'] ?? null) ? trim($e['stripe_schluessel']) : '';
$waehrung = strtolower((string)($e['waehrung'] ?? 'eur'));
$cent = is_numeric($e['preis'] ?? null) ? (int)round((float)$e['preis'] * 100) : 0;
$modul = __DIR__ . '/export.inc.php';
$bereit = $e['bereit'] && preg_match('/^(sk|rk)_(live|test)_\w+$/D', $schluessel) && $cent >= 50 && preg_match('/^(eur|chf)$/D', $waehrung) && is_file($modul) && function_exists('curl_init');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    antwort(200, ['bereit' => $bereit] + ($bereit ? ['preis' => $cent / 100, 'waehrung' => strtoupper($waehrung), 'testbetrieb' => str_contains($schluessel, '_test_')] : []));
}
$d = eingabe(9000000);
if (!$bereit) antwort(503, ['fehler' => 'Der direkte Kauf ist noch nicht eingerichtet.']);

function stripe(string $weg, ?array $daten = null, string $einmalig = ''): array {
    global $schluessel, $e;
    $c = curl_init(rtrim((string)($e['stripe_adresse'] ?? 'https://api.stripe.com'), '/') . '/v1/' . $weg);
    curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_USERPWD => $schluessel . ':',
        CURLOPT_HTTPHEADER => array_filter([$einmalig ? "Idempotency-Key: $einmalig" : ''])]);
    if ($daten !== null) curl_setopt($c, CURLOPT_POSTFIELDS, http_build_query($daten));
    $r = json_decode((string)curl_exec($c), true);
    $status = curl_getinfo($c, CURLINFO_RESPONSE_CODE);
    if ($status !== 200 || !is_array($r)) {
        error_log('Web-Baukasten, Stripe: ' . $status . ' ' . ($r['error']['message'] ?? curl_error($c)));
        antwort($status === 404 ? 404 : 502, ['fehler' => $status === 404 ? 'Diese Bestellung gibt es nicht.' : 'Der Zahlungsdienst antwortet gerade nicht. Bitte versuche es gleich noch einmal.']);
    }
    return $r;
}

if (($d['aktion'] ?? '') === 'bestellen') {
    if (($d['firma2'] ?? '') !== '') antwort(403, ['fehler' => 'Die Bestellung wurde nicht angenommen.']);
    [$name, $mail, $text] = angaben($d);
    if (($d['zustimmung'] ?? false) !== true) antwort(422, ['fehler' => 'Bitte bestätige die Bedingungen.', 'feld' => 'agb']);
    bremse('kauf', 10);
    $nummer = 'B-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));
    /* Zurück geht es auf dieselbe Seite. Der Rechnername ist mit dem Absender der Anfrage abgeglichen. */
    $sicher = ($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https' || str_starts_with($_SERVER['HTTP_ORIGIN'], 'https:');
    $seite = ($sicher ? 'https://' : 'http://') . $_SERVER['HTTP_HOST'] . rtrim(dirname($_SERVER['SCRIPT_NAME']), '/') . '/';
    $s = stripe('checkout/sessions', [
        'mode' => 'payment', 'locale' => 'de', 'customer_email' => $mail,
        'client_reference_id' => $nummer,
        'success_url' => $seite . '?bezahlt={CHECKOUT_SESSION_ID}#briefing',
        'cancel_url' => $seite . '?abgebrochen=1#briefing',
        'line_items' => [['quantity' => 1, 'price_data' => ['currency' => $waehrung, 'unit_amount' => $cent,
            'product_data' => ['name' => 'Webseite als Code: ' . (zeile($d['projekt'] ?? '', 60) ?: 'neue Webseite'), 'description' => "Bestellung $nummer, Download direkt nach der Zahlung"]]]],
        'metadata' => ['quelle' => 'web-baukasten', 'nummer' => $nummer],
        'payment_intent_data' => ['metadata' => ['quelle' => 'web-baukasten', 'nummer' => $nummer]],
    ], $nummer);
    if (!is_string($s['url'] ?? null) || !is_string($s['id'] ?? null)) antwort(502, ['fehler' => 'Der Zahlungsdienst antwortet gerade nicht. Bitte versuche es gleich noch einmal.']);
    $bilder = anhaenge($d['anhaenge'] ?? null);
    $betrag = number_format($cent / 100, 2, ',', '.') . ' ' . strtoupper($waehrung);
    sende($e['an'], $e['von'], $mail, "Bestellung $nummer begonnen: " . zeile($d['projekt'] ?? '', 60),
        "Bestellung $nummer aus dem Web-Baukasten, $betrag\n$name ist gerade zur Zahlung weitergegangen. Ob bezahlt wurde, siehst du bei Stripe unter der Bestellnummer. Der Download läuft danach von selbst.\nKlappt etwas nicht: diese Nachricht in der Werkstatt unter „Angebot“ einfügen und die Webseite dort als ZIP laden.\nBedingungen und sofortiger Beginn bestätigt am " . date('d.m.Y') . ' um ' . date('H:i') . " Uhr.\n\n$text\n\nVorgang\n$nummer\n", $bilder);
    antwort(200, ['ok' => true, 'nummer' => $nummer, 'sitzung' => $s['id'], 'url' => $s['url']]);
}

if (($d['aktion'] ?? '') === 'abholen') {
    $id = $d['sitzung'] ?? '';
    if (!is_string($id) || !preg_match('/^cs_(live|test)_\w{10,200}$/D', $id)) antwort(400, ['fehler' => 'Diese Bestellung gibt es nicht.']);
    bremse('abholen', 40);
    $s = stripe('checkout/sessions/' . $id);
    $m = $s['metadata'] ?? [];
    if (($m['quelle'] ?? '') !== 'web-baukasten') antwort(404, ['fehler' => 'Diese Bestellung gibt es nicht.']);
    if (($s['payment_status'] ?? '') !== 'paid') antwort(402, ['fehler' => ($s['status'] ?? '') === 'complete' ? 'Deine Zahlung ist unterwegs, aber noch nicht bestätigt. Schau später noch einmal hier vorbei.' : 'Diese Bestellung ist noch nicht bezahlt.', 'offen' => ($s['status'] ?? '') === 'open', 'verfallen' => ($s['status'] ?? '') === 'expired']);
    if ((int)($s['created'] ?? 0) < time() - 30 * 86400) antwort(410, ['fehler' => 'Der Download war 30 Tage lang möglich. Bitte melde dich kurz, dann bekommst du die Dateien noch einmal.']);
    $nummer = zeile($m['nummer'] ?? '', 20);
    $kunde = filter_var($s['customer_details']['email'] ?? $s['customer_email'] ?? '', FILTER_VALIDATE_EMAIL);
    /* Die Bestätigung geht nur beim ersten Abholen hinaus. */
    if ($kunde && ($m['geliefert'] ?? '') === '') {
        stripe('checkout/sessions/' . $id, ['metadata' => ['geliefert' => date('c')]]);
        $betrag = number_format((int)($s['amount_total'] ?? 0) / 100, 2, ',', '.') . ' ' . strtoupper(zeile($s['currency'] ?? '', 3));
        sende($kunde, $e['von'], $e['an'], "Deine Webseite, Bestellung $nummer",
            "Danke für deine Bestellung.\n\nBestellung: $nummer\nBezahlt: $betrag\nGeliefert: deine Webseite als ZIP-Datei, zum Herunterladen direkt nach der Zahlung\n\nDu hast zugestimmt, dass die Lieferung sofort beginnt, und bestätigt, dass dein Widerrufsrecht damit erlischt.\n\nIm selben Browser kannst du die Dateien 30 Tage lang noch einmal laden. Klappt etwas nicht, antworte einfach auf diese Nachricht.\n");
    }
    antwort(200, ['ok' => true, 'nummer' => $nummer, 'code' => (string)require $modul]);
}
antwort(400, ['fehler' => 'Unbekannte Aktion']);
