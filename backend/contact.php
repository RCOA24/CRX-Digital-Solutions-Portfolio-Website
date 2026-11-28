<?php
declare(strict_types=1);
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function respond(int $status, string $message): never {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'message' => $message]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Please use the contact form.');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415, 'Please use the contact form.');
}
$limit = 32768;
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > $limit) respond(413, 'Message is too long.');
$raw = file_get_contents('php://input', false, null, 0, $limit + 1);
if ($raw === false || strlen($raw) > $limit) respond(413, 'Message is too long.');
$data = json_decode($raw, true);
if (!is_array($data)) respond(400, 'Please review your form.');
if (!empty($data['website'])) respond(422, 'Please use the contact form.');
$fields = ['name'=>100, 'email'=>254, 'company'=>160, 'service'=>80, 'budget'=>80, 'description'=>4000];
$clean = [];
foreach ($fields as $key => $max) {
    $value = $data[$key] ?? '';
    if (!is_string($value) || preg_match_all('/./us', $value) > $max ||
        ($key !== 'description' && preg_match('/[\r\n]/', $value))) respond(422, 'Check the ' . $key . ' field.');
    $clean[$key] = trim($value);
}
if (!$clean['name'] || !$clean['description'] || !filter_var($clean['email'], FILTER_VALIDATE_EMAIL)
    || ($data['consent'] ?? false) !== true ||
    !in_array($clean['service'], ['Web design & development','Software development','Digital marketing','Help me decide'], true) ||
    !in_array($clean['budget'], ['To be discussed','Under USD 5,000','USD 5,000–15,000','Above USD 15,000'], true)) {
    respond(422, 'Review your details and privacy consent.');
}
// Private state and mail configuration live beside public_html, never beneath it.
$private = dirname(__DIR__, 2) . '/crx-mail';
try {
    if (!is_file($private . '/config.php') || !is_file($private . '/vendor/autoload.php')) {
        respond(503, 'Email is temporarily unavailable. Please try again later.');
    }
    require $private . '/vendor/autoload.php';
    $cfg = require $private . '/config.php';
    foreach (['host','username','password','sender','recipient'] as $key) {
        if (empty($cfg[$key])) respond(503, 'Email is temporarily unavailable. Please try again later.');
    }
    // A bounded set of private counter files. Serialize the read/update across PHP workers.
    $bucket = substr(hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown'), 0, 3);
    $fp = fopen($private . '/rate-' . $bucket, 'c+');
    if (!$fp || !flock($fp, LOCK_EX)) throw new RuntimeException();
    $record = json_decode(stream_get_contents($fp), true);
    $now = time();
    if (!is_array($record) || $now >= $record[0]+900) $record = [$now, 0];
    $limited = $record[1] >= 5;
    if (!$limited) {
        $record[1]++;
        rewind($fp);
        if (!ftruncate($fp, 0) || !fwrite($fp, json_encode($record)) || !fflush($fp)) throw new RuntimeException();
    }
    fclose($fp);
    if ($limited) { header('Retry-After: 900'); respond(429, 'Please wait 15 minutes before trying again.'); }
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $cfg['host'];
    $mail->Port = (int)$cfg['port'];
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = $cfg['encryption'] === 'starttls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
    $mail->Username = $cfg['username'];
    $mail->Password = $cfg['password'];
    $mail->Timeout = 10;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($cfg['sender'], 'CRX Digital Solutions');
    $mail->addAddress($cfg['recipient']);
    $mail->addReplyTo($clean['email'], $clean['name']);
    $mail->Subject = 'New CRX project inquiry';
    $mail->Body = implode("\n\n", array_map(fn($k,$v) => ucfirst($k) . ": " . $v, array_keys($clean), $clean));
    $mail->send();
} catch (Throwable $e) {
    error_log('CRX contact submission failed.');
    respond(503, 'Your message could not be sent. Please try again later.');
}
respond(200, 'Thank you. Your project inquiry has been sent.');
