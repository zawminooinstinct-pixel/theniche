<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/includes/auth.php';
require_login();

$pdo = get_db();
$id = isset($_GET['id']) ? (int) $_GET['id'] : (isset($_POST['id']) ? (int) $_POST['id'] : 0);
$post = ['title' => '', 'slug' => '', 'excerpt' => '', 'content' => '', 'published' => 0];
$error = '';

if ($id) {
    $stmt = $pdo->prepare('SELECT * FROM posts WHERE id = ?');
    $stmt->execute([$id]);
    $found = $stmt->fetch();
    if ($found) {
        $post = $found;
    }
}

function slugify(string $text): string
{
    $text = strtolower(trim($text));
    $text = preg_replace('/[^a-z0-9]+/', '-', $text) ?? '';
    return trim($text, '-');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $title = trim($_POST['title'] ?? '');
    $slugInput = trim($_POST['slug'] ?? '');
    $slug = slugify($slugInput !== '' ? $slugInput : $title);
    $excerpt = trim($_POST['excerpt'] ?? '');
    $content = trim($_POST['content'] ?? '');
    $published = isset($_POST['published']) ? 1 : 0;

    if ($title === '' || $content === '' || $slug === '') {
        $error = 'Title and content are required.';
        $post = compact('title', 'slug', 'excerpt', 'content', 'published');
    } else {
        try {
            if ($id) {
                $stmt = $pdo->prepare('UPDATE posts SET title=?, slug=?, excerpt=?, content=?, published=?, updated_at=NOW() WHERE id=?');
                $stmt->execute([$title, $slug, $excerpt, $content, $published, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO posts (title, slug, excerpt, content, published) VALUES (?, ?, ?, ?, ?)');
                $stmt->execute([$title, $slug, $excerpt, $content, $published]);
            }
            header('Location: dashboard.php');
            exit;
        } catch (PDOException $e) {
            $error = str_contains($e->getMessage(), 'Duplicate') ? 'That slug is already used by another post — pick a different one.' : 'Could not save the post.';
            $post = compact('title', 'slug', 'excerpt', 'content', 'published');
        }
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title><?= $id ? 'Edit' : 'New' ?> post — Admin</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="admin-app">
  <header class="admin-header">
    <span>TheNiche admin</span>
    <nav><a href="dashboard.php">Back to dashboard</a><a href="logout.php">Log out</a></nav>
  </header>
  <main class="admin-main">
    <h1><?= $id ? 'Edit post' : 'New post' ?></h1>
    <?php if ($error): ?><p class="admin-error"><?= htmlspecialchars($error) ?></p><?php endif; ?>
    <form method="post" class="admin-form">
      <input type="hidden" name="id" value="<?= (int) $id ?>">
      <input type="hidden" name="csrf_token" value="<?= csrf_token() ?>">
      <label>Title<input type="text" name="title" required value="<?= htmlspecialchars($post['title']) ?>"></label>
      <label>Slug (used in the URL — leave blank to auto-generate from the title)<input type="text" name="slug" value="<?= htmlspecialchars($post['slug']) ?>"></label>
      <label>Excerpt (shown on the journal list page)<textarea name="excerpt" rows="2"><?= htmlspecialchars($post['excerpt']) ?></textarea></label>
      <label>Content — leave a blank line between paragraphs<textarea name="content" rows="18" required><?= htmlspecialchars($post['content']) ?></textarea></label>
      <label class="admin-checkbox"><input type="checkbox" name="published" <?= $post['published'] ? 'checked' : '' ?>> Published (visible on the live site)</label>
      <button type="submit">Save</button>
    </form>
  </main>
</body>
</html>
