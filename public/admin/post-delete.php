<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/includes/auth.php';
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $id = (int) ($_POST['id'] ?? 0);
    if ($id) {
        $stmt = get_db()->prepare('DELETE FROM posts WHERE id = ?');
        $stmt->execute([$id]);
    }
}
header('Location: dashboard.php');
exit;
