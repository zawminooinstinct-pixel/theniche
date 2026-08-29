<?php
require_once __DIR__ . '/../includes/db.php';

$pdo = get_db();
$existing = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();

$error = '';
$done = false;

if ($existing > 0) {
    $error = 'An admin account already exists. This file should be deleted from the server — it does nothing useful now, but leaving it up is an unnecessary risk.';
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirm = $_POST['confirm'] ?? '';

    if ($username === '' || $password === '') {
        $error = 'Fill in every field.';
    } elseif ($password !== $confirm) {
        $error = 'Passwords do not match.';
    } elseif (strlen($password) < 10) {
        $error = 'Use at least 10 characters.';
    } else {
        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)');
        $stmt->execute([$username, $hash]);
        $done = true;
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Set up admin account</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="admin-auth">
  <main class="admin-card">
    <h1>Create your admin account</h1>
    <?php if ($done): ?>
      <p class="admin-success">Account created. <strong>Delete setup.php from the server now</strong> — via Hostinger File Manager — then <a href="login.php">log in</a>.</p>
    <?php else: ?>
      <?php if ($error): ?><p class="admin-error"><?= htmlspecialchars($error) ?></p><?php endif; ?>
      <?php if ($existing === 0): ?>
      <form method="post">
        <label>Username<input type="text" name="username" required autofocus></label>
        <label>Password<input type="password" name="password" required minlength="10"></label>
        <label>Confirm password<input type="password" name="confirm" required minlength="10"></label>
        <button type="submit">Create account</button>
      </form>
      <?php endif; ?>
    <?php endif; ?>
  </main>
</body>
</html>
