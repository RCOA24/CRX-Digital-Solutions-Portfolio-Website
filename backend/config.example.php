<?php
// Copy as config.php alongside vendor/ in the private crx-mail directory.
return [
    'host' => 'smtp.hostinger.com', 'port' => 465, 'encryption' => 'ssl',
    'username' => 'developer@crxsolution.com', 'password' => 'REPLACE_WITH_SERVER_SIDE_SECRET',
    'sender' => 'developer@crxsolution.com', 'sender_name' => 'CRX Digital Solutions',
    'recipient' => 'info@crxsolution.com',
];
