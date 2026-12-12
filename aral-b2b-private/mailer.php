<?php
// No work or network calls on include. The fixed config path is outside site/public_html.
// HTTP input cannot select the mode, transport or recipient.
declare(strict_types=1);
namespace Aral\B2B;

function loadConfig(?string $path = null): array {
    $path ??= __DIR__.'/config.php';
    if (!file_exists($path)) { return ['mode'=>'preview']; }
    $level = ob_get_level();
    ob_start();
    try {
        $config = @include $path;
        return is_array($config) ? $config : ['mode'=>'invalid'];
    } catch (\Throwable $e) {
        return ['mode'=>'invalid'];
    } finally {
        while (ob_get_level() > $level) { ob_end_clean(); }
    }
}

function validSmtpConfig(array $config): bool {
    foreach (['host','username','password','from_email','to_email'] as $key) {
        if (!isset($config[$key]) || !is_string($config[$key]) || trim($config[$key]) === '') { return false; }
    }
    foreach (['host','username','from_email','to_email'] as $key) {
        if (preg_match('/[\r\n\x00]/', $config[$key])) { return false; }
    }
    if (!filter_var($config['host'], FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME)) { return false; }
    if (!filter_var($config['from_email'], FILTER_VALIDATE_EMAIL) || !filter_var($config['to_email'], FILTER_VALIDATE_EMAIL)) { return false; }
    if (!isset($config['port']) || !is_int($config['port']) || $config['port'] < 1 || $config['port'] > 65535) { return false; }
    if (!in_array($config['encryption'] ?? null, ['tls','ssl'], true)) { return false; }
    return true;
}

function failure(int $status, string $mode): array {
    return ['status'=>$status, 'body'=>['ok'=>false, 'mode'=>$mode, 'test'=>false, 'sent'=>false,
        'message'=>'Письмо не отправлено.',
        'errors'=>['form'=>'Отправка заявки временно недоступна. Попробуйте позже.']]];
}

function loadLibrary(): void {
    require_once __DIR__.'/vendor/PHPMailer/src/Exception.php';
    require_once __DIR__.'/vendor/PHPMailer/src/PHPMailer.php';
    require_once __DIR__.'/vendor/PHPMailer/src/SMTP.php';
}

// Constructing a message is offline. Its body is the unmodified shared template.
function buildMessage(array $config, string $html, string $replyEmail, string $replyName): \PHPMailer\PHPMailer\PHPMailer {
    loadLibrary();
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->CharSet = 'UTF-8';
    $mail->SMTPDebug = 0;
    $mail->Debugoutput = static function (...$ignored): void {};
    $mail->Host = $config['host'];
    $mail->Port = $config['port'];
    $mail->SMTPSecure = $config['encryption'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['username'];
    $mail->Password = $config['password'];
    $mail->Timeout = 15;
    $mail->SMTPKeepAlive = false;
    $mail->SMTPOptions = ['ssl'=>['verify_peer'=>true, 'verify_peer_name'=>true, 'allow_self_signed'=>false]];
    $mail->setFrom($config['from_email'], 'ARAL');
    $mail->addAddress($config['to_email']);
    $mail->addReplyTo($replyEmail, $replyName);
    $mail->Subject = 'ARAL — заявка для бизнеса';
    $mail->isHTML(true);
    $mail->Body = $html;
    // Plain-text alternative is derived from the same HTML, not a second template.
    $mail->AltBody = $mail->html2text($html);
    return $mail;
}

// Save the original MIME message in the existing Sent mailbox.
function appendSentCopy(array $config, string $mime): bool {
    if (!extension_loaded('imap') || $mime === '') {
        return false;
    }

    $mailbox = '{imap.yandex.ru:993/imap/ssl/validate-cert}Sent';
    $connection = false;

    try {
        $connection = @\imap_open(
            $mailbox,
            $config['username'],
            $config['password'],
            0,
            1
        );

        if ($connection === false) {
            return false;
        }

        return @\imap_append(
            $connection,
            $mailbox,
            $mime,
            '\\Seen'
        );

    } finally {
        if ($connection !== false) {
            @\imap_close($connection);
        }

        @\imap_errors();
        @\imap_alerts();
    }
}

// PHP-only transport injection supports offline tests; it is never read from HTTP.
function processRequest(array $config, string $html, string $replyEmail, string $replyName, ?callable $transport = null, ?callable $archive = null): array {
    $mode = $config['mode'] ?? 'invalid';
    if ($mode === 'preview') {
        return ['status'=>200, 'body'=>['ok'=>true, 'mode'=>'preview', 'test'=>true, 'sent'=>false,
            'message'=>'Тестовая заявка. Письмо не отправлено', 'preview_html'=>$html]];
    }
    if ($mode !== 'smtp' || !validSmtpConfig($config)) {
        return failure(503, $mode === 'smtp' ? 'smtp' : 'error');
    }
    try {
        // Missing TLS support fails before constructing a transport or opening a socket.
        if ($transport === null && !extension_loaded('openssl')) { return failure(503, 'smtp'); }
        $mail = buildMessage($config, $html, $replyEmail, $replyName);
        $accepted = $transport === null ? $mail->send() : $transport($mail);
        if ($accepted !== true) { return failure(502, 'smtp'); }
        try {
            $mime = $mail->getSentMIMEMessage();
            if ($transport === null) {
                $archived = appendSentCopy($config, $mime);
            } elseif ($archive !== null) {
                $archived = $archive($config, $mime);
            } else {
                $archived = true;
            }
            if ($archived !== true) {
                error_log('ARAL sent-copy archive returned false.');
            }
        } catch (\Throwable $e) {
            error_log('ARAL sent-copy archive raised an exception.');
        }
        return ['status'=>200, 'body'=>['ok'=>true, 'mode'=>'smtp', 'test'=>false, 'sent'=>true,
            'message'=>'Заявка принята почтовым сервером.']];
    } catch (\Throwable $e) {
        // Never expose exception text, host, credentials or PHPMailer ErrorInfo.
        return failure(502, 'smtp');
    }
}
