<?php
// Copy this file to config.php in this same folder, directly on the server
// via Hostinger File Manager — never through git, and never paste real
// credentials into chat with anyone, including an AI assistant.
//
// config.php is gitignored on purpose and protected from direct web access
// by the .htaccess in this folder. Deploys never touch it (see the
// `exclude` list in .github/workflows/deploy.yml), so it's safe to leave in
// place across pushes.

define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database_name');
define('DB_USER', 'your_database_username');
define('DB_PASS', 'your_database_password');
