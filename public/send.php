<?php
/**
 * Contact form handler for Hostinger (or any PHP host).
 * Receives the "Start a project" form and emails it to TO_EMAIL.
 *
 * FROM_EMAIL must be a real mailbox on this domain (create it in
 * hPanel → Emails), otherwise the host may refuse or spam-folder the mail.
 */

const TO_EMAIL   = 'info@ansawan.dev';
const FROM_EMAIL = 'info@ansawan.dev';
const FROM_NAME  = 'ansawan.dev Website';
const MAX_PER_WINDOW = 5;      // submissions allowed per visitor…
const WINDOW_SECONDS = 600;    // …in this many seconds

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Spam bots fill in every field, including this hidden one. Pretend it worked.
if (!empty($_POST['_gotcha'])) {
    respond(200, ['ok' => true]);
}

// Simple per-IP rate limit, stored in the system temp folder
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/ansawan_form_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        (array) json_decode((string) file_get_contents($rateFile), true),
        fn($t) => is_int($t) && $t > $now - WINDOW_SECONDS
    );
}
if (count($hits) >= MAX_PER_WINDOW) {
    respond(429, ['ok' => false, 'error' => 'Too many messages. Please try again later.']);
}

/** Read a field as a single trimmed line (no line breaks, so it can't inject headers). */
function field(string $key, int $max = 200): string {
    $v = trim((string) ($_POST[$key] ?? ''));
    $v = preg_replace('/[\r\n\t]+/', ' ', $v);
    return mb_substr($v, 0, $max);
}

$name         = field('name', 100);
$email        = field('email', 150);
$phone        = field('phone', 50);
$company      = field('company', 150);
$website      = field('website', 200);
$businessType = field('businessType', 100);
$projectType  = field('projectType', 100);
$budget       = field('budget', 50);
$timeline     = field('timeline', 50);
$message      = mb_substr(trim((string) ($_POST['message'] ?? '')), 0, 5000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['ok' => false, 'error' => 'Please fill in your name, a valid email and your project details.']);
}

$or = fn(string $v) => $v === '' ? '-' : $v;

$body = implode("\n", [
    'New project enquiry from ansawan.dev',
    str_repeat('-', 40),
    'Name:           ' . $name,
    'Email:          ' . $email,
    'Phone/WhatsApp: ' . $or($phone),
    'Company:        ' . $or($company),
    'Website:        ' . $or($website),
    'Business type:  ' . $or($businessType),
    'Project type:   ' . $or($projectType),
    'Budget:         ' . $or($budget),
    'Timeline:       ' . $or($timeline),
    str_repeat('-', 40),
    '',
    $message,
    '',
    str_repeat('-', 40),
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC from ' . $ip,
    'Reply to this email to answer ' . $name . ' directly.',
]);

$subject = 'New enquiry: ' . $or($projectType) . ' from ' . $name;
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encodedFrom = '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=';

$headers = implode("\r\n", [
    'From: ' . $encodedFrom . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . phpversion(),
]);

// -f sets the envelope sender so the mail passes the host's SPF checks
$sent = mail(TO_EMAIL, $encodedSubject, $body, $headers, '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Could not send right now. Please email ' . TO_EMAIL . ' directly.']);
}

$hits[] = $now;
@file_put_contents($rateFile, json_encode(array_values($hits)));

respond(200, ['ok' => true]);
