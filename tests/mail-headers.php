<?php
declare(strict_types=1);

require __DIR__ . '/../backend/vendor/autoload.php';
require __DIR__ . '/../backend/inquiry.php';

function checkHeader(bool $condition, string $message): void {
    if (!$condition) throw new RuntimeException($message);
}

$cfg = ['host'=>'example.invalid', 'port'=>465, 'encryption'=>'ssl', 'username'=>'test', 'password'=>'test', 'sender'=>'developer@crxsolution.com', 'recipient'=>'info@crxsolution.com'];
$ids = [];
for ($i = 0; $i < 2; $i++) {
    $mail = makeMailer($cfg);
    $mail->addAddress($cfg['recipient']);
    $mail->addReplyTo('customer@example.com', 'Test Customer');
    $mail->Subject = 'Header test';
    $mail->Body = 'Test only';
    checkHeader($mail->preSend(), 'Message preparation failed');
    $id = $mail->getLastMessageID();
    checkHeader((bool)preg_match('/^<[A-Za-z0-9]+@crxsolution\.com>$/D', $id), 'Unexpected Message-ID');
    $headers = $mail->getSentMIMEMessage();
    checkHeader(str_contains($headers, 'From: CRX Digital Solutions <developer@crxsolution.com>'), 'From header');
    checkHeader(str_contains($headers, 'Reply-To: Test Customer <customer@example.com>'), 'Reply-To header');
    checkHeader($mail->Hostname === 'crxsolution.com' && $mail->Helo === '', 'Hostname and EHLO configuration');
    $ids[] = $id;
}
checkHeader($ids[0] !== $ids[1], 'Message-IDs must be unique');
echo "PHPMailer header and Message-ID checks passed without sending mail.\n";
