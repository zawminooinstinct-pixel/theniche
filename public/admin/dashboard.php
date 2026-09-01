<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/includes/auth.php';
require_login();

$posts = get_db()->query('SELECT id, title, published, lang, updated_at FROM posts ORDER BY updated_at DESC')->fetchAll();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Dashboard — Admin</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="admin-app">
  <header class="admin-header">
    <span>TheNiche admin</span>
    <nav><a href="post-edit.php">New post</a><a href="https://theniche.dev/journal" target="_blank" rel="noreferrer">View journal</a><a href="logout.php">Log out</a></nav>
  </header>
  <main class="admin-main">
    <h1>Journal posts</h1>
    <table class="admin-table">
      <thead><tr><th>Title</th><th>Lang</th><th>Status</th><th>Updated</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($posts as $post): ?>
        <tr>
          <td><?= htmlspecialchars($post['title']) ?></td>
          <td><?= $post['lang'] === 'my' ? 'Myanmar' : 'English' ?></td>
          <td><?= $post['published'] ? 'Published' : 'Draft' ?></td>
          <td><?= htmlspecialchars($post['updated_at']) ?></td>
          <td>
            <a href="post-edit.php?id=<?= (int) $post['id'] ?>">Edit</a>
            <form method="post" action="post-delete.php" onsubmit="return confirm('Delete this post? This cannot be undone.');">
              <input type="hidden" name="id" value="<?= (int) $post['id'] ?>">
              <input type="hidden" name="csrf_token" value="<?= csrf_token() ?>">
              <button type="submit">Delete</button>
            </form>
          </td>
        </tr>
        <?php endforeach; ?>
        <?php if (!$posts): ?><tr><td colspan="5">No posts yet — start with "New post" above.</td></tr><?php endif; ?>
      </tbody>
    </table>
  </main>
</body>
</html>
