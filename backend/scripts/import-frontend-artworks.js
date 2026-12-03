const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Database = require("better-sqlite3");

const root = path.resolve(__dirname, "../..");
const sourceFile = path.join(root, "frontend/src/data/artworks.js");
const imageRoot = path.join(root, "frontend/src/assets/images");
const uploadDir = path.join(root, "backend/uploads/artworks");
const dbFile = path.join(root, "backend/data/gallery.db");

const themes = {
  fashion: 19,
  bookcover: 20,
  stilllife: 14,
  free: 19,
};

const expectedTotal = 72;
const copiedFiles = [];

function getFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(fullPath) : [fullPath];
  });
}

const source = fs.readFileSync(sourceFile, "utf8");
const titleBlock = source.match(
  /const artworkTitles\s*=\s*\{([\s\S]*?)\n\};/
);

if (!titleBlock) {
  throw new Error("Không tìm thấy artworkTitles trong artworks.js");
}

const titles = {};
const titlePattern = /"([^"]+)"\s*:\s*"([^"]*)"/g;

for (const match of titleBlock[1].matchAll(titlePattern)) {
  titles[match[1]] = match[2];
}

const artworks = [];

for (const [themeId, count] of Object.entries(themes)) {
  for (let i = 1; i <= count; i++) {
    const number = String(i).padStart(2, "0");
    const id = `${themeId}-${number}`;
    const title = titles[id];
    const sourceImage = path.join(
      imageRoot,
      themeId,
      `${id}.jpg`
    );

    if (!title) {
      throw new Error(`Thiếu tiêu đề: ${id}`);
    }

    if (!fs.existsSync(sourceImage)) {
      throw new Error(`Không tìm thấy ảnh: ${sourceImage}`);
    }

    artworks.push({
      id,
      title,
      themeId,
      sourceImage,
    });
  }
}

if (artworks.length !== expectedTotal) {
  throw new Error(`Số tác phẩm không đúng: ${artworks.length}`);
}

if (!fs.existsSync(dbFile)) {
  throw new Error("Không tìm thấy gallery.db");
}

fs.mkdirSync(uploadDir, { recursive: true });

if (getFiles(uploadDir).length > 0) {
  throw new Error("Thư mục uploads/artworks không trống. Dừng để tránh ghi đè.");
}

const db = new Database(dbFile);
db.pragma("foreign_keys = ON");

try {
  const currentCount = db
    .prepare("SELECT COUNT(*) AS total FROM artworks")
    .get().total;

  if (currentCount !== 0) {
    throw new Error(`Database đã có ${currentCount} tác phẩm. Không nhập tiếp.`);
  }

  const existingThemes = db
    .prepare("SELECT id FROM themes")
    .all()
    .map((row) => row.id);

  for (const themeId of Object.keys(themes)) {
    if (!existingThemes.includes(themeId)) {
      throw new Error(`Database thiếu chủ đề: ${themeId}`);
    }
  }

  const insert = db.prepare(`
    INSERT INTO artworks (title, author, theme_id, image)
    VALUES (?, ?, ?, ?)
  `);

  for (const artwork of artworks) {
    const filename = `frontend-${artwork.id}-${crypto.randomUUID()}.jpg`;
    const destination = path.join(uploadDir, filename);

    fs.copyFileSync(artwork.sourceImage, destination);
    copiedFiles.push(destination);

    artwork.filename = filename;
  }

  const importTransaction = db.transaction(() => {
    for (const artwork of artworks) {
      insert.run(
        artwork.title,
        "Học sinh",
        artwork.themeId,
        artwork.filename
      );
    }
  });

  importTransaction.immediate();

  console.log("\nNHẬP DỮ LIỆU THÀNH CÔNG");
  console.log("Tổng tác phẩm:", artworks.length);

  for (const [themeId, count] of Object.entries(themes)) {
    console.log(`${themeId}: ${count}`);
  }

  console.log("Ảnh đã sao chép:", copiedFiles.length);
} catch (error) {
  for (const file of copiedFiles) {
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }

  throw error;
} finally {
  db.close();
}
