<?php
// Copy to config.php in THIS directory, outside site/public_html.
// Keep mode=preview while filling settings. Switch to smtp only after approval.
return [
    'mode' => 'preview',          // preview | smtp
    'host' => '',                 // SMTP hostname from the mailbox provider
    'port' => 587,                // Provider's SMTP port (integer)
    'encryption' => 'tls',        // tls = STARTTLS; ssl = implicit TLS
    'username' => '',             // SMTP login
    'password' => '',             // SMTP password / app password
    'from_email' => '',           // Authorized sender mailbox
    'to_email' => '',             // Sole recipient; never taken from the form
];
