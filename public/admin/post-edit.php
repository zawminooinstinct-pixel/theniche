<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/includes/auth.php';
require_login();

$pdo = get_db();
$id = isset($_GET['id']) ? (int) $_GET['id'] : (isset($_POST['id']) ? (int) $_POST['id'] : 0);
$post = ['title' => '', 'slug' => '', 'excerpt' => '', 'content' => '', 'published' => 0, 'lang' => 'en', 'translation_slug' => '', 'updated_at' => date('Y-m-d H:i:s')];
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
    // Myanmar titles slugify to nothing (non-Latin script), so fall back to a
    // timestamp-based slug when that happens instead of failing validation.
    $slug = slugify($slugInput !== '' ? $slugInput : $title);
    if ($slug === '') {
        $slug = 'post-' . date('Ymd-His');
    }
    $excerpt = trim($_POST['excerpt'] ?? '');
    $content = trim($_POST['content'] ?? '');
    $published = isset($_POST['published']) ? 1 : 0;
    $lang = ($_POST['lang'] ?? 'en') === 'my' ? 'my' : 'en';
    $translationSlug = trim($_POST['translation_slug'] ?? '');
    $translationSlug = $translationSlug === '' ? null : $translationSlug;

    // Published date is editable (defaults to "now" for a brand-new post,
    // but existing posts can be backdated or corrected) instead of always
    // being silently stamped to the moment of saving.
    $publishedDateInput = trim($_POST['published_date'] ?? '');
    $publishedDate = date('Y-m-d');
    if ($publishedDateInput !== '') {
        $parsed = DateTime::createFromFormat('Y-m-d', $publishedDateInput);
        if ($parsed !== false) {
            $publishedDate = $parsed->format('Y-m-d');
        }
    }
    $updatedAt = $publishedDate . ' 00:00:00';

    if ($title === '' || $content === '') {
        $error = 'Title and content are required.';
        $post = compact('title', 'slug', 'excerpt', 'content', 'published', 'lang', 'translation_slug') + ['updated_at' => $updatedAt];
    } else {
        try {
            if ($id) {
                $stmt = $pdo->prepare('UPDATE posts SET title=?, slug=?, excerpt=?, content=?, published=?, lang=?, translation_slug=?, updated_at=? WHERE id=?');
                $stmt->execute([$title, $slug, $excerpt, $content, $published, $lang, $translationSlug, $updatedAt, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO posts (title, slug, excerpt, content, published, lang, translation_slug, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
                $stmt->execute([$title, $slug, $excerpt, $content, $published, $lang, $translationSlug, $updatedAt]);
            }
            header('Location: dashboard.php');
            exit;
        } catch (PDOException $e) {
            $error = str_contains($e->getMessage(), 'Duplicate') ? 'That slug is already used by another post — pick a different one.' : 'Could not save the post.';
            $post = compact('title', 'slug', 'excerpt', 'content', 'published', 'lang', 'translation_slug') + ['updated_at' => $updatedAt];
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
      <label>Language
        <select name="lang">
          <option value="en" <?= $post['lang'] === 'en' ? 'selected' : '' ?>>English</option>
          <option value="my" <?= $post['lang'] === 'my' ? 'selected' : '' ?>>Myanmar</option>
        </select>
      </label>
      <label>Title<input type="text" name="title" required value="<?= htmlspecialchars($post['title']) ?>"></label>
      <label>Slug (used in the URL — leave blank to auto-generate from the title. Myanmar titles need a slug typed manually, e.g. "post-name-my")<input type="text" name="slug" value="<?= htmlspecialchars($post['slug']) ?>"></label>
      <label>Excerpt (shown on the journal list page)<textarea name="excerpt" rows="2"><?= htmlspecialchars($post['excerpt']) ?></textarea></label>
      <label>Content — leave a blank line between paragraphs<textarea name="content" rows="18" required><?= htmlspecialchars($post['content']) ?></textarea></label>
      <label>Translation slug (optional — the slug of this post's English/Myanmar counterpart, if one exists, so readers can switch language)<input type="text" name="translation_slug" value="<?= htmlspecialchars($post['translation_slug'] ?? '') ?>"></label>
      <label>Published date (shown on the journal list and post page)<input type="date" name="published_date" value="<?= htmlspecialchars(substr($post['updated_at'] ?? date('Y-m-d H:i:s'), 0, 10)) ?>"></label>
      <label class="admin-checkbox"><input type="checkbox" name="published" <?= $post['published'] ? 'checked' : '' ?>> Published (visible on the live site)</label>
      <button type="submit">Save</button>
    </form>
  </main>
</body>
</html>
