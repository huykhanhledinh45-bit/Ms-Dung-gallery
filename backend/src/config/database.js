
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const dataDirectory = path.join(__dirname, "../../data");

if (!fs.existsSync(dataDirectory)) {
  fs.mkdirSync(dataDirectory, { recursive: true });
}

const db = new Database(path.join(dataDirectory, "gallery.db"));

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Bảng tài khoản
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'visitor',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Bổ sung role cho Database cũ nếu chưa có
const userColumns = db.prepare("PRAGMA table_info(users)").all();
const hasRoleColumn = userColumns.some(
  (column) => column.name === "role"
);

if (!hasRoleColumn) {
  db.exec(`
    ALTER TABLE users
    ADD COLUMN role TEXT NOT NULL DEFAULT 'visitor'
  `);
}

// Bảng chủ đề
db.exec(`
  CREATE TABLE IF NOT EXISTS themes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    subtitle TEXT NOT NULL
  );
`);

// Khởi tạo 4 chủ đề ban đầu
const insertTheme = db.prepare(`
  INSERT OR IGNORE INTO themes (id, name, subtitle)
  VALUES (?, ?, ?)
`);

const initialThemes = [
  ["fashion", "Thiết kế thời trang", "FASHION DESIGN"],
  ["bookcover", "Thiết kế bìa sách", "BOOK COVER DESIGN"],
  ["stilllife", "Vẽ tĩnh vật chì", "PENCIL STILL LIFE"],
  ["free", "Tranh vẽ chủ đề tự do", "FREE THEME ARTWORK"]
];

const seedThemes = db.transaction(() => {
  for (const theme of initialThemes) {
    insertTheme.run(...theme);
  }
});

seedThemes();

// Bảng tác phẩm
db.exec(`
  CREATE TABLE IF NOT EXISTS artworks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    theme_id TEXT NOT NULL,
    image TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (theme_id)
      REFERENCES themes(id)
      ON UPDATE CASCADE
      ON DELETE RESTRICT
  );
`);

// Metadata học liệu giáo viên; tệp được lưu riêng trong uploads/resources.
db.exec(`
  CREATE TABLE IF NOT EXISTS resources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    original_name TEXT NOT NULL,
    relative_path TEXT NOT NULL UNIQUE,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    school_class TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;
