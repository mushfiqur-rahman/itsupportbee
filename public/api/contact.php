<?php
/**
 * itsupportbee.com contact form handler.
 *
 * The site is static Astro, so this one PHP file is the only server code.
 * It checks Cloudflare Turnstile, validates the fields, and sends the message
 * over Hostinger SMTP from support@itsupportbee.com to hello@itsupportbee.com,
 * with Reply-To set to the visitor.
 *
 * NO SECRETS LIVE IN THIS FILE OR IN THE REPOSITORY. They are read from a PHP
 * config file that sits OUTSIDE public_html, so a redeploy never deletes it and
 * a browser can never download it. See docs/contact-form-setup.md.
 *
 * Config file (first one found wins):
 *   1. the path in the CONTACT_FORM_CONFIG environment variable
 *   2. <folder above the web root>/private/contact-form-config.php
 *      e.g. /home/u123456789/domains/itsupportbee.com/private/contact-form-config.php
 */

declare(strict_types=1);

const CF_SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RATE_LIMIT_MAX = 5;          // submissions allowed per IP ...
const RATE_LIMIT_WINDOW = 600;     // ... in this many seconds
const MAX_NAME = 100;
const MAX_COMPANY = 120;
const MAX_MESSAGE = 5000;
const TOPICS = [
    'email-migration' => 'Email migration',
    'spam-deliverability' => 'Email going to spam',
    'm365-workspace' => 'Microsoft 365 or Google Workspace',
    'it-support' => 'Ongoing IT support',
    'other' => 'Something else',
];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

/** Send the result as JSON (fetch) or as a redirect back to /contact/ (no JS). */
function finish(int $status, bool $ok, string $code, string $message): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'code' => $code, 'message' => $message]);
    } else {
        $query = $ok ? 'sent=1' : 'error=' . rawurlencode($code);
        header('Location: /contact/?' . $query . '#contact-form', true, 303);
    }
    exit;
}

function fail_log(string $what): void
{
    error_log('[contact-form] ' . $what);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, false, 'method', 'Use the form on the contact page.');
}

/* ---------- config ---------- */
$candidates = array_filter([
    getenv('CONTACT_FORM_CONFIG') ?: null,
    isset($_SERVER['DOCUMENT_ROOT']) && $_SERVER['DOCUMENT_ROOT'] !== ''
        ? dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/private/contact-form-config.php'
        : null,
    dirname(__DIR__, 2) . '/private/contact-form-config.php',
]);
$config = null;
foreach ($candidates as $path) {
    if (is_file($path) && is_readable($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $config = $loaded;
            break;
        }
    }
}
$required = ['turnstile_secret', 'smtp_host', 'smtp_port', 'smtp_user', 'smtp_pass', 'mail_from', 'mail_to', 'allowed_hosts'];
foreach ($required as $key) {
    if ($config === null || empty($config[$key])) {
        fail_log('config missing or incomplete (' . $key . ')');
        finish(503, false, 'config', 'The form is not available right now. Please email hello@itsupportbee.com.');
    }
}
$allowedHosts = array_map('strtolower', (array) $config['allowed_hosts']);

/* ---------- same-site check ---------- */
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if (!in_array($originHost, $allowedHosts, true)) {
        finish(403, false, 'origin', 'This form only accepts messages sent from itsupportbee.com.');
    }
}

/* ---------- rate limit (per IP, file based) ---------- */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/isb-contact-' . hash('sha256', $ip . '|' . $config['turnstile_secret']);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) @file_get_contents($rateFile))),
        static fn (int $t): bool => $t > $now - RATE_LIMIT_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT_MAX) {
    finish(429, false, 'rate', 'Too many messages from your connection. Please wait a few minutes or email hello@itsupportbee.com.');
}
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

/* ---------- fields ---------- */
function field(string $key, int $max): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $value = trim(str_replace("\0", '', $value));
    if (!mb_check_encoding($value, 'UTF-8')) {
        return '';
    }
    return mb_substr($value, 0, $max, 'UTF-8');
}

// Honeypot: real people never see or fill this field.
if (field('website', 200) !== '') {
    finish(200, true, 'sent', 'Thanks, your message is on its way.');
}

$name = preg_replace('/[\r\n\t]+/', ' ', field('name', MAX_NAME));
$email = field('email', 254);
$company = preg_replace('/[\r\n\t]+/', ' ', field('company', MAX_COMPANY));
$topicKey = field('topic', 40);
$message = field('message', MAX_MESSAGE + 1);
$token = field('cf-turnstile-response', 2048);

if ($name === '' || mb_strlen($name) < 2) {
    finish(422, false, 'name', 'Please add your name.');
}
if (preg_match('/[\r\n]/', $email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    finish(422, false, 'email', 'Please add a valid email address so I can reply.');
}
if (!array_key_exists($topicKey, TOPICS)) {
    $topicKey = 'other';
}
if (mb_strlen($message) < 10) {
    finish(422, false, 'message', 'Please tell me a little more about what you need.');
}
if (mb_strlen($message) > MAX_MESSAGE) {
    finish(422, false, 'message', 'Please keep the message under 5,000 characters.');
}
if ($token === '') {
    finish(400, false, 'turnstile', 'Please complete the security check.');
}

/* ---------- Cloudflare Turnstile ---------- */
$verify = http_post_form(CF_SITEVERIFY, [
    'secret' => (string) $config['turnstile_secret'],
    'response' => $token,
    'idempotency_key' => bin2hex(random_bytes(16)),
]);
$result = $verify === null ? null : json_decode($verify, true);
if (!is_array($result) || empty($result['success'])) {
    fail_log('turnstile failed: ' . json_encode($result['error-codes'] ?? 'no response'));
    finish(400, false, 'turnstile', 'The security check failed. Please refresh the page and try again.');
}
if (isset($result['hostname']) && !in_array(strtolower((string) $result['hostname']), $allowedHosts, true)) {
    fail_log('turnstile hostname mismatch: ' . $result['hostname']);
    finish(400, false, 'turnstile', 'The security check failed. Please refresh the page and try again.');
}
if (isset($result['action']) && $result['action'] !== 'contact') {
    finish(400, false, 'turnstile', 'The security check failed. Please refresh the page and try again.');
}

/* ---------- build and send the email ---------- */
$topic = TOPICS[$topicKey];
$subject = 'Website enquiry: ' . $topic . ' from ' . $name;
$body = "New message from the contact form on itsupportbee.com\n"
    . "------------------------------------------------------\n"
    . 'Name:    ' . $name . "\n"
    . 'Email:   ' . $email . "\n"
    . 'Company: ' . ($company !== '' ? $company : '-') . "\n"
    . 'Topic:   ' . $topic . "\n"
    . 'Sent:    ' . gmdate('Y-m-d H:i') . " UTC\n"
    . "------------------------------------------------------\n\n"
    . $message . "\n\n"
    . "------------------------------------------------------\n"
    . "Reply to this email to answer " . $name . " directly.\n";

try {
    smtp_send($config, [
        'from' => (string) $config['mail_from'],
        'from_name' => (string) ($config['mail_from_name'] ?? 'IT Support Bee website'),
        'to' => (string) $config['mail_to'],
        'reply_to' => $email,
        'reply_to_name' => $name,
        'subject' => $subject,
        'body' => $body,
    ]);
} catch (Throwable $e) {
    fail_log('smtp: ' . $e->getMessage());
    finish(502, false, 'smtp', 'Your message could not be sent just now. Please email hello@itsupportbee.com.');
}

finish(200, true, 'sent', 'Thanks, your message is on its way. I will reply by email.');

/* ======================================================================= */

function http_post_form(string $url, array $data): ?string
{
    $payload = http_build_query($data);
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 10,
            CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
        ]);
        $out = curl_exec($ch);
        curl_close($ch);
        return is_string($out) ? $out : null;
    }
    $ctx = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
        'content' => $payload,
        'timeout' => 10,
    ]]);
    $out = @file_get_contents($url, false, $ctx);
    return $out === false ? null : $out;
}

function encode_header(string $text): string
{
    return preg_match('/[^\x20-\x7E]/', $text)
        ? '=?UTF-8?B?' . base64_encode($text) . '?='
        : $text;
}

function address(string $email, string $name): string
{
    $name = trim(preg_replace('/[\r\n"\\\\]+/', ' ', $name));
    return $name === '' ? '<' . $email . '>' : '"' . encode_header($name) . '" <' . $email . '>';
}

/**
 * Minimal authenticated SMTP client (implicit TLS on 465, or STARTTLS on 587).
 * Enough for Hostinger mail; no external library needed.
 */
function smtp_send(array $config, array $mail): void
{
    $host = (string) $config['smtp_host'];
    $port = (int) $config['smtp_port'];
    $secure = $port === 465 ? 'ssl://' : 'tcp://';
    $context = stream_context_create(['ssl' => [
        'verify_peer' => true,
        'verify_peer_name' => true,
        'peer_name' => $host,
    ]]);
    $socket = @stream_socket_client($secure . $host . ':' . $port, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if ($socket === false) {
        throw new RuntimeException("connect failed: $errstr ($errno)");
    }
    stream_set_timeout($socket, 15);

    $read = static function () use ($socket): array {
        $text = '';
        while (($line = fgets($socket, 1024)) !== false) {
            $text .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return [(int) substr($text, 0, 3), $text];
    };
    $cmd = static function (string $line, array $expect, ?string $label = null) use ($socket, $read): string {
        fwrite($socket, $line . "\r\n");
        [$code, $text] = $read();
        if (!in_array($code, $expect, true)) {
            throw new RuntimeException("'" . ($label ?? $line) . "' got: " . trim($text));
        }
        return $text;
    };

    [$code, $greeting] = $read();
    if ($code !== 220) {
        throw new RuntimeException('bad greeting: ' . trim($greeting));
    }
    $ehloHost = 'itsupportbee.com';
    $ehlo = $cmd('EHLO ' . $ehloHost, [250]);
    if ($port !== 465) {
        if (stripos($ehlo, 'STARTTLS') === false) {
            throw new RuntimeException('server does not offer STARTTLS');
        }
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            throw new RuntimeException('STARTTLS handshake failed');
        }
        $cmd('EHLO ' . $ehloHost, [250]);
    }
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode((string) $config['smtp_user']), [334], 'AUTH user');
    $cmd(base64_encode((string) $config['smtp_pass']), [235], 'AUTH password');
    $cmd('MAIL FROM:<' . $mail['from'] . '>', [250]);
    $cmd('RCPT TO:<' . $mail['to'] . '>', [250, 251]);
    $cmd('DATA', [354]);

    $headers = [
        'Date: ' . date(DATE_RFC2822),
        'From: ' . address($mail['from'], $mail['from_name']),
        'To: <' . $mail['to'] . '>',
        'Reply-To: ' . address($mail['reply_to'], $mail['reply_to_name']),
        'Subject: ' . encode_header($mail['subject']),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@itsupportbee.com>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'X-Mailer: itsupportbee-contact-form',
    ];
    $data = implode("\r\n", $headers) . "\r\n\r\n"
        . rtrim(chunk_split(base64_encode(str_replace("\n", "\r\n", $mail['body'])), 76, "\r\n"));
    // Base64 never contains a line that is only ".", so no dot-stuffing is needed.
    $cmd($data . "\r\n.", [250], 'message body');
    @fwrite($socket, "QUIT\r\n");
    fclose($socket);
}
