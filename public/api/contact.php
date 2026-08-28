<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, bool $success, string $error = ''): void
{
    http_response_code($status);
    echo json_encode($error === '' ? ['success' => $success] : ['success' => $success, 'error' => $error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload)) {
    respond(400, false, 'Invalid request.');
}

// Honeypot: a hidden field real visitors never fill in. If it's set, pretend
// success so the bot moves on, but never actually send the email.
if (!empty($payload['company'])) {
    respond(200, true);
}

$name = trim(strip_tags((string) ($payload['name'] ?? '')));
$email = trim((string) ($payload['email'] ?? ''));
$message = trim(strip_tags((string) ($payload['message'] ?? '')));

if ($name === '' || $email === '' || $message === '') {
    respond(422, false, 'Please fill in every field.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'That email address does not look right.');
}

if (mb_strlen($name) > 200 || mb_strlen($message) > 5000) {
    respond(422, false, 'That submission is too long.');
}

$to = 'zaw@theniche.dev';
$subject = 'TheNiche inquiry from ' . $name;

$body = "New inquiry from theniche.dev\n\n";
$body .= "Name: {$name}\n";
$body .= "Email: {$email}\n\n";
$body .= "Message:\n{$message}\n";

$headers = [
    'From: TheNiche Website <noreply@theniche.dev>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    respond(500, false, 'Could not send the message right now.');
}

respond(200, true);
