<?php
/* Nimmt eine Anfrage aus dem Web-Baukasten entgegen und schickt sie dir als E-Mail.
   Einstellungen stehen in empfaenger.php. Es wird nichts gespeichert.
   Im Browser aufgerufen zeigt diese Datei, ob alles eingerichtet ist. */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function antwort(int $status, array $daten): never {
    http_response_code($status);
    echo json_encode($daten, JSON_UNESCAPED_UNICODE);
    exit;
}
/* Eine Zeile ohne Steuerzeichen: verhindert eingeschleuste Mail-Kopfzeilen. */
function zeile(mixed $w, int $max): string {
    $w = is_string($w) ? $w : '';
    $w = preg_replace('/[\p{C}\s]+/u', ' ', $w) ?? '';
    preg_match('/^.{0,' . $max . '}/us', trim($w), $t);
    return $t[0] ?? '';
}
function betreff(string $t): string {
    return '=?UTF-8?B?' . base64_encode($t) . '?=';
}

$datei = __DIR__ . '/empfaenger.php';
$e = is_file($datei) ? require $datei : [];
$an = filter_var($e['empfaenger'] ?? '', FILTER_VALIDATE_EMAIL);
$von = filter_var($e['absender'] ?? '', FILTER_VALIDATE_EMAIL);
$bereit = $an && $von && function_exists('mail');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    antwort(200, ['bereit' => $bereit, 'empfaenger_eingetragen' => (bool)$an, 'absender_eingetragen' => (bool)$von, 'mailversand_vorhanden' => function_exists('mail')]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') antwort(405, ['fehler' => 'Methode nicht erlaubt']);

/* Nur von der eigenen Seite. JSON erzwingt bei fremden Seiten zusätzlich eine Vorabfrage des Browsers. */
$herkunft = $_SERVER['HTTP_ORIGIN'] ?? '';
$teile = parse_url($herkunft) ?: [];
$host = ($teile['host'] ?? '') . (isset($teile['port']) ? ':' . $teile['port'] : '');
if ($host === '' || strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) antwort(403, ['fehler' => 'Diese Anfrage kommt nicht von der eigenen Seite.']);
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) antwort(415, ['fehler' => 'Falsches Format']);
if (!$bereit) antwort(503, ['fehler' => 'Der Versand ist noch nicht eingerichtet.']);

$roh = file_get_contents('php://input', false, null, 0, 20001);
if ($roh === false || strlen($roh) > 20000) antwort(413, ['fehler' => 'Die Anfrage ist zu lang.']);
$d = json_decode($roh, true);
if (!is_array($d)) antwort(400, ['fehler' => 'Die Anfrage ist unvollständig.']);

/* Unsichtbares Feld: Menschen lassen es leer, Spamprogramme füllen es aus. */
if (($d['firma2'] ?? '') !== '') antwort(200, ['ok' => true, 'nummer' => 'A-0']);

$name = zeile($d['wer'] ?? '', 80);
$mail = filter_var(zeile($d['mail'] ?? '', 120), FILTER_VALIDATE_EMAIL);
$text = is_string($d['text'] ?? null) ? $d['text'] : '';
$text = trim(preg_replace('/[^\P{C}\n]+/u', '', str_replace("\r\n", "\n", $text)) ?? '');
if ($name === '') antwort(422, ['fehler' => 'Bitte trage deinen Namen ein.', 'feld' => 'wer']);
if (!$mail) antwort(422, ['fehler' => 'Bitte prüfe deine E-Mail-Adresse.', 'feld' => 'mail']);
if ($text === '' || strlen($text) > 12000) antwort(422, ['fehler' => 'Die Anfrage ist leer oder zu lang.']);

/* Höchstens fünf Anfragen je Stunde und Anschluss. Gemerkt wird nur ein Prüfwert, nicht die IP-Adresse. */
$merker = sys_get_temp_dir() . '/baukasten-' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', __DIR__ . $an);
if ($f = @fopen($merker, 'c+')) {
    flock($f, LOCK_EX);
    $zeiten = array_filter(array_map('intval', explode(',', (string)stream_get_contents($f))), fn($t) => $t > time() - 3600);
    if (count($zeiten) >= 5) antwort(429, ['fehler' => 'Das waren viele Anfragen kurz hintereinander. Bitte versuche es in einer Stunde noch einmal.']);
    $zeiten[] = time();
    ftruncate($f, 0); rewind($f); fwrite($f, implode(',', $zeiten)); fclose($f);
}

$nummer = 'A-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));
$inhalt = "Neue Anfrage aus dem Web-Baukasten, Vorgang $nummer\n"
        . "Mit „Antworten“ schreibst du direkt an $name.\n"
        . "Für das Angebot: diese ganze Nachricht kopieren und in der Werkstatt unter „Angebot“ einfügen.\n\n"
        . $text . "\n\nVorgang\n$nummer\n";
$kopf = [
    'From' => $von,
    'Reply-To' => $mail,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8',
    'Content-Transfer-Encoding' => 'base64',
];
$ok = @mail($an, betreff("Anfrage $nummer: " . zeile($d['projekt'] ?? '', 60)), chunk_split(base64_encode($inhalt)), $kopf, '-f' . $von);
if (!$ok) antwort(502, ['fehler' => 'Der Server konnte die Nachricht nicht versenden.']);
antwort(200, ['ok' => true, 'nummer' => $nummer]);
