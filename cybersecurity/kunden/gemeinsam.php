<?php
/* Gemeinsames für anfrage.php und kaufen.php. Zeigt selbst nichts an. */
declare(strict_types=1);

function antwort(int $status, array $daten): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store');
    echo json_encode($daten, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
/* Eine Zeile ohne Steuerzeichen: verhindert eingeschleuste Mail-Kopfzeilen. */
function zeile(mixed $w, int $max): string {
    $w = preg_replace('/[\p{C}\s]+/u', ' ', is_string($w) ? $w : '') ?? '';
    return preg_match('/^.{0,' . $max . '}/us', trim($w), $t) ? $t[0] : '';
}
function betreff(string $t): string {
    return '=?UTF-8?B?' . base64_encode($t) . '?=';
}
/* Einstellungen aus empfaenger.php */
function einstellungen(): array {
    $datei = __DIR__ . '/empfaenger.php';
    $e = is_file($datei) ? require $datei : [];
    $e = is_array($e) ? $e : [];
    $e['an'] = filter_var($e['empfaenger'] ?? '', FILTER_VALIDATE_EMAIL);
    $e['von'] = filter_var($e['absender'] ?? '', FILTER_VALIDATE_EMAIL);
    $e['bereit'] = $e['an'] && $e['von'] && function_exists('mail');
    return $e;
}
/* Nimmt nur JSON von der eigenen Seite an. Bei fremden Seiten verlangt JSON zusätzlich eine Vorabfrage des Browsers. */
function eingabe(int $max): array {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') antwort(405, ['fehler' => 'Methode nicht erlaubt']);
    $teile = parse_url($_SERVER['HTTP_ORIGIN'] ?? '') ?: [];
    $host = ($teile['host'] ?? '') . (isset($teile['port']) ? ':' . $teile['port'] : '');
    if ($host === '' || strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) antwort(403, ['fehler' => 'Diese Anfrage kommt nicht von der eigenen Seite.']);
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) antwort(415, ['fehler' => 'Falsches Format']);
    $roh = (string)file_get_contents('php://input', false, null, 0, $max + 1);
    if (strlen($roh) > $max || ($roh === '' && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0)) antwort(413, ['fehler' => 'Die Anfrage ist zu groß.']);
    $d = json_decode($roh, true);
    if (!is_array($d)) antwort(400, ['fehler' => 'Die Anfrage ist unvollständig.']);
    return $d;
}
/* Kontaktangaben und Text prüfen. Liefert [Name, E-Mail, Text]. */
function angaben(array $d): array {
    $name = zeile($d['wer'] ?? '', 80);
    $mail = filter_var(zeile($d['mail'] ?? '', 120), FILTER_VALIDATE_EMAIL);
    $text = is_string($d['text'] ?? null) ? $d['text'] : '';
    $text = trim(preg_replace('/[^\P{C}\n]+/u', '', str_replace("\r\n", "\n", $text)) ?? '');
    if ($name === '') antwort(422, ['fehler' => 'Bitte trage deinen Namen ein.', 'feld' => 'wer']);
    if (!$mail) antwort(422, ['fehler' => 'Bitte prüfe deine E-Mail-Adresse.', 'feld' => 'mail']);
    if ($text === '' || strlen($text) > 150000) antwort(422, ['fehler' => 'Die Anfrage ist leer oder zu lang.']);
    return [$name, $mail, $text];
}
/* Begrenzt Anfragen je Stunde und Anschluss. Gemerkt wird nur ein Prüfwert, nicht die IP-Adresse. */
function bremse(string $zweck, int $hoechstens): void {
    $f = @fopen(sys_get_temp_dir() . "/baukasten-$zweck-" . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', __DIR__ . (einstellungen()['an'] ?: '')), 'c+');
    if (!$f) return;
    flock($f, LOCK_EX);
    $zeiten = array_filter(array_map('intval', explode(',', (string)stream_get_contents($f))), fn($t) => $t > time() - 3600);
    if (count($zeiten) >= $hoechstens) antwort(429, ['fehler' => 'Das waren viele Anfragen kurz hintereinander. Bitte versuche es in einer Stunde noch einmal.']);
    $zeiten[] = time();
    ftruncate($f, 0); rewind($f); fwrite($f, implode(',', $zeiten)); fclose($f);
}
/* Logo und eigene Fotos: nur echte Bilder, nur bekannte Namen, begrenzte Größe */
function anhaenge(mixed $liste): array {
    $aus = [];
    foreach (is_array($liste) ? array_slice($liste, 0, 15) : [] as $a) {
        $name = is_array($a) && is_string($a['name'] ?? null) ? $a['name'] : '';
        $daten = is_string($a['daten'] ?? null) ? base64_decode($a['daten'], true) : false;
        if (!preg_match('/^(logo\.png|eigen-[a-z0-9]{8}\.jpg)$/D', $name) || !$daten || strlen($daten) > 2000000) continue;
        $art = @getimagesizefromstring($daten)['mime'] ?? '';
        if ($art !== (str_ends_with($name, '.png') ? 'image/png' : 'image/jpeg')) continue;
        $aus[$name] = [$art, $daten];
    }
    return $aus;
}
function sende(string $an, string $von, string $antwortAn, string $betreff, string $text, array $anhaenge = []): bool {
    $kopf = ['From' => $von, 'Reply-To' => $antwortAn, 'MIME-Version' => '1.0'];
    $koerper = chunk_split(base64_encode($text));
    if ($anhaenge) {
        $grenze = 'teil-' . bin2hex(random_bytes(12));
        $kopf['Content-Type'] = "multipart/mixed; boundary=\"$grenze\"";
        $koerper = "--$grenze\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n$koerper";
        foreach ($anhaenge as $name => [$art, $daten]) {
            $koerper .= "--$grenze\r\nContent-Type: $art; name=\"$name\"\r\nContent-Disposition: attachment; filename=\"$name\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($daten));
        }
        $koerper .= "--$grenze--\r\n";
    } else {
        $kopf += ['Content-Type' => 'text/plain; charset=utf-8', 'Content-Transfer-Encoding' => 'base64'];
    }
    return @mail($an, betreff($betreff), $koerper, $kopf, '-f' . $von);
}
