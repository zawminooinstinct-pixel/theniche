-- Run this once in phpMyAdmin (Hostinger hPanel → Databases) against the
-- database you create for this site. Creates the two tables the admin panel
-- and journal need.

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content LONGTEXT NOT NULL,
  published TINYINT(1) NOT NULL DEFAULT 0,
  lang VARCHAR(5) NOT NULL DEFAULT 'en',
  translation_slug VARCHAR(255) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- If you already created the posts table before lang/translation_slug
-- existed, run this instead of the CREATE TABLE above:
--
-- ALTER TABLE posts ADD COLUMN lang VARCHAR(5) NOT NULL DEFAULT 'en' AFTER published;
-- ALTER TABLE posts ADD COLUMN translation_slug VARCHAR(255) NULL AFTER lang;
