<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
ini_set('display_errors', '0');
function respond(int $status, string $message): never {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'message' => $message]);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Please use the contact form.');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') respond(415, 'Please use the contact form.');
$limit = 32768;
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > $limit) respond(413, 'Message is too long.');
$raw = file_get_contents('php://input', false, null, 0, $limit + 1);
if ($raw === false || strlen($raw) > $limit) respond(413, 'Message is too long.');
$data = json_decode($raw, true);
if (!is_array($data)) respond(400, 'Please review your form.');

// The private directory is a sibling of public_html, not accessible via HTTP.
$private = dirname(__DIR__, 2) . '/crx-mail';
try {
    require $private . '/inquiry.php';
    $clean = validateInquiry($data);
    if ($clean === null) respond(422, 'Review your details and privacy consent.');
    if (!is_file($private . '/config.php') || !is_file($private . '/vendor/autoload.php')) throw new RuntimeException();
    $cfg = require $private . '/config.php';
    require $private . '/vendor/autoload.php';
    if (!allowInquiry($private, $_SERVER['REMOTE_ADDR'] ?? 'unknown')) {
        header('Retry-After: 900');
        respond(429, 'Please wait 15 minutes before trying again.');
    }
    sendInquiry($cfg, $clean);
} catch (Throwable $e) {
    error_log('CRX inquiry delivery failed.');
    respond(503, 'Your message could not be sent. Please try again later.');
}
respond(200, 'Thank you. Your project inquiry has been sent.');
