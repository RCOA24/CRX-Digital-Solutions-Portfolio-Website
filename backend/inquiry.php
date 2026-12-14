<?php
declare(strict_types=1);
use PHPMailer\PHPMailer\PHPMailer;

function validateInquiry(array $data): ?array {
    if (!isset($data['website']) || !is_string($data['website']) || $data['website'] !== '') return null;
    $clean = [];
    foreach (['name'=>100, 'email'=>254, 'company'=>160, 'service'=>80, 'budget'=>80, 'description'=>4000] as $key => $max) {
        $value = $data[$key] ?? '';
        if (!is_string($value) || !preg_match('//u', $value) || preg_match_all('/./us', $value) > $max ||
            preg_match($key === 'description' ? '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/' : '/[\x00-\x1F\x7F]/', $value)) return null;
        $clean[$key] = trim($value);
    }
    if ($clean['name'] === '' || $clean['description'] === '' || !filter_var($clean['email'], FILTER_VALIDATE_EMAIL) ||
        ($data['consent'] ?? false) !== true ||
        !in_array($clean['service'], ['Web design & development', 'Software development', 'Digital marketing', 'Help me decide'], true) ||
        !in_array($clean['budget'], ['To be discussed', 'Under USD 5,000', 'USD 5,000–15,000', 'Above USD 15,000'], true)) return null;
    return $clean;
}

function allowInquiry(string $private, string $ip): bool {
    // One locked, bounded file avoids unbounded per-address files and hash-prefix collisions.
    $fp = fopen($private . '/rate-limits.json', 'c+');
    if (!$fp || !flock($fp, LOCK_EX)) throw new RuntimeException();
    try {
        $now = time();
        $records = json_decode(stream_get_contents($fp), true);
        if (!is_array($records)) $records = [];
        $records = array_filter($records, fn($r) => is_array($r) && isset($r[0], $r[1]) && $r[0] > $now - 900);
        $key = hash('sha256', $ip);
        $record = $records[$key] ?? [$now, 0];
        $allowed = $record[1] < 5 && (isset($records[$key]) || count($records) < 10000);
        if ($allowed) { $record[1]++; $records[$key] = $record; }
        rewind($fp);
        if (!ftruncate($fp, 0) || fwrite($fp, json_encode($records)) === false || !fflush($fp)) throw new RuntimeException();
        return $allowed;
    } finally { flock($fp, LOCK_UN); fclose($fp); }
}

function makeMailer(array $cfg): PHPMailer {
    foreach (['host', 'port', 'encryption', 'username', 'password', 'sender', 'recipient'] as $key) {
        if (empty($cfg[$key])) throw new RuntimeException();
    }
    if (!in_array($cfg['encryption'], ['ssl', 'smtps', 'starttls'], true)) throw new RuntimeException();
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    // PHPMailer uses Hostname for its generated Message-ID domain and SMTP EHLO.
    $mail->Hostname = 'crxsolution.com';
    $mail->Host = $cfg['host'];
    $mail->Port = (int)$cfg['port'];
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = $cfg['encryption'] === 'starttls' ? PHPMailer::ENCRYPTION_STARTTLS : PHPMailer::ENCRYPTION_SMTPS;
    $mail->Username = $cfg['username'];
    $mail->Password = $cfg['password'];
    $mail->Timeout = 10;
    $mail->SMTPDebug = 0;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($cfg['sender'], $cfg['sender_name'] ?? 'CRX Digital Solutions');
    return $mail;
}

function acknowledgmentTemplate(string $name): array {
    $safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $html = '<!doctype html><html><body style="margin:0;background:#F7F9FC;color:#111827;font-family:Arial,sans-serif;line-height:1.6"><div style="max-width:600px;margin:0 auto;padding:32px"><p style="color:#3454F5;font-weight:bold">CRX DIGITAL SOLUTIONS</p><h1 style="font-size:26px">Thank you for getting in touch.</h1><p>Hi ' . $safeName . ',</p><p>We have received your project inquiry. Our team will review the details and get back to you.</p><p>Thank you for considering CRX Digital Solutions for your project.</p><p>CRX Digital Solutions<br>Create. Refine. eXpand.</p></div></body></html>';
    $text = "Hi $name,\n\nWe have received your project inquiry. Our team will review the details and get back to you.\n\nThank you for considering CRX Digital Solutions for your project.\n\nCRX Digital Solutions\nCreate. Refine. eXpand.";
    return [$html, $text];
}

function inquiryTemplate(array $clean, string $submitted): array {
    $fields = [
        'Submitted (UTC)' => $submitted . ' UTC',
        'Name' => $clean['name'],
        'Email' => $clean['email'],
        'Company' => $clean['company'] !== '' ? $clean['company'] : 'Not provided',
        'Service' => $clean['service'],
        'Budget' => $clean['budget'],
        'Project details' => $clean['description'],
        'Consent to respond' => 'Yes',
    ];
    $html = '<!doctype html><html><body style="margin:0;background:#F7F9FC;color:#111827;font-family:Arial,sans-serif;line-height:1.6"><div style="max-width:600px;margin:0 auto;padding:32px"><p style="color:#3454F5;font-weight:bold">CRX DIGITAL SOLUTIONS</p><h1 style="font-size:24px">New project inquiry</h1><p>A prospective client has submitted the following details through the website.</p>';
    $text = "New project inquiry\n\nA prospective client has submitted the following details through the website.\n\n";
    foreach ($fields as $label => $value) {
        $safeValue = htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $html .= '<p><strong>' . $label . '</strong><br>' . nl2br($safeValue, false) . '</p>';
        $text .= $label . ': ' . $value . "\n\n";
    }
    return [$html . '</div></body></html>', rtrim($text)];
}

function sendInquiry(array $cfg, array $clean): void {
    $mail = makeMailer($cfg);
    $mail->addAddress($cfg['recipient']);
    $mail->addReplyTo($clean['email'], $clean['name']);
    $mail->Subject = 'New project inquiry | CRX Digital Solutions';
    [$mail->Body, $mail->AltBody] = inquiryTemplate($clean, gmdate('Y-m-d H:i:s'));
    $mail->isHTML(true);
    $mail->send();
    try {
        $ack = makeMailer($cfg);
        $ack->addAddress($clean['email'], $clean['name']);
        $ack->Subject = 'We received your project inquiry';
        [$ack->Body, $ack->AltBody] = acknowledgmentTemplate($clean['name']);
        $ack->isHTML(true);
        $ack->send();
    } catch (Throwable $e) {
        error_log('CRX inquiry acknowledgment delivery failed.');
    }
}
