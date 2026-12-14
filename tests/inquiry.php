<?php
declare(strict_types=1);
namespace PHPMailer\PHPMailer {
    class PHPMailer {
        public const ENCRYPTION_STARTTLS = 'tls', ENCRYPTION_SMTPS = 'ssl';
        public static array $sent = [];
        public static int $failAt = 0;
        public $Host, $Hostname, $Port, $SMTPAuth, $SMTPSecure, $Username, $Password, $Timeout, $SMTPDebug, $CharSet, $Subject, $Body, $AltBody;
        public array $from = [];
        public bool $html = false;
        public array $addresses = [], $reply = [];
        public function __construct($exceptions = true) {}
        public function isSMTP() {}
        public function setFrom($address, $name) { $this->from = [$address, $name]; }
        public function addAddress($address, $name = '') { $this->addresses[] = $address; }
        public function addReplyTo($address, $name = '') { $this->reply[] = $address; }
        public function isHTML($html) { $this->html = $html; }
        public function send() {
            self::$sent[] = clone $this;
            if (count(self::$sent) === self::$failAt) throw new \RuntimeException('mock failure');
        }
    }
}
namespace {
    require __DIR__ . '/../backend/inquiry.php';
    use PHPMailer\PHPMailer\PHPMailer;
    function check(bool $condition, string $message): void { if (!$condition) throw new \RuntimeException($message); }
    $form = ['name'=>'<Test>', 'email'=>'test@example.com', 'company'=>'<script>bad</script>', 'service'=>'Help me decide', 'budget'=>'USD 5,000–15,000', 'description'=>"Project <img src=x onerror=alert(1)>\nsecond line", 'consent'=>true, 'website'=>''];
    $clean = validateInquiry($form);
    check($clean !== null, 'valid form');
    foreach ([['name'=>''], ['email'=>'invalid'], ['consent'=>false], ['service'=>'invalid'], ['budget'=>'invalid'], ['website'=>'bot'], ['name'=>"Name\r\nBcc: x"]] as $change) {
        check(validateInquiry(array_replace($form, $change)) === null, 'invalid form');
    }
    $cfg = ['host'=>'example.invalid', 'port'=>465, 'encryption'=>'ssl', 'username'=>'test', 'password'=>'test', 'sender'=>'sender@example.com', 'recipient'=>'info@example.com'];
    sendInquiry($cfg, $clean);
    check(count(PHPMailer::$sent) === 2, 'both messages');
    check(PHPMailer::$sent[0]->addresses === ['info@example.com'] && PHPMailer::$sent[0]->reply === ['test@example.com'], 'internal recipient and reply');
    check(PHPMailer::$sent[0]->from === ['sender@example.com', 'CRX Digital Solutions'] && PHPMailer::$sent[0]->Hostname === 'crxsolution.com', 'sender and hostname');
    check(PHPMailer::$sent[0]->Subject === 'New project inquiry | CRX Digital Solutions' && PHPMailer::$sent[0]->html, 'internal subject and HTML');
    check(str_contains(PHPMailer::$sent[0]->Body, '&lt;script&gt;bad&lt;/script&gt;') && str_contains(PHPMailer::$sent[0]->Body, '&lt;img') && !str_contains(PHPMailer::$sent[0]->Body, '<script>'), 'internal HTML escaping');
    check(str_contains(PHPMailer::$sent[0]->AltBody, 'Project <img') && str_contains(PHPMailer::$sent[0]->AltBody, 'Consent to respond: Yes'), 'internal plain text');
    check(PHPMailer::$sent[1]->Hostname === 'crxsolution.com' && PHPMailer::$sent[1]->from === PHPMailer::$sent[0]->from, 'acknowledgment hostname and sender');
    check(str_contains(PHPMailer::$sent[1]->Body, '&lt;Test&gt;') && PHPMailer::$sent[1]->AltBody !== '', 'escaped HTML and plain text');
    PHPMailer::$sent = []; PHPMailer::$failAt = 1;
    try { sendInquiry($cfg, $clean); throw new \RuntimeException('expected failure'); } catch (\RuntimeException $e) { check($e->getMessage() === 'mock failure', 'internal failure propagated'); }
    check(count(PHPMailer::$sent) === 1, 'no acknowledgment after internal failure');
    PHPMailer::$sent = []; PHPMailer::$failAt = 2;
    sendInquiry($cfg, $clean);
    check(count(PHPMailer::$sent) === 2, 'acknowledgment failure does not retry internal mail');
    echo "Mock delivery and validation checks passed.\n";
}
