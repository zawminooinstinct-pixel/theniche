<?php
require_once __DIR__ . '/../includes/db.php';

header('Content-Type: application/json; charset=utf-8');

$pdo = get_db();

if (isset($_GET['slug'])) {
    $stmt = $pdo->prepare('SELECT title, slug, excerpt, content, updated_at FROM posts WHERE slug = ? AND published = 1');
    $stmt->execute([$_GET['slug']]);
    $post = $stmt->fetch();

    if (!$post) {
        http_response_code(404);
        echo json_encode(['error' => 'Not found']);
        exit;
    }

    echo json_encode($post);
    exit;
}

$posts = $pdo->query('SELECT title, slug, excerpt, updated_at FROM posts WHERE published = 1 ORDER BY updated_at DESC')->fetchAll();
echo json_encode($posts);
