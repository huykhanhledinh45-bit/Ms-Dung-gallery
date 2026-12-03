
const express = require("express");
const db = require("../config/database");
const requireTeacher = require("../middleware/requireTeacher");

const router = express.Router();

// Tạo ID từ tên chủ đề
function createThemeId(name) {
  let base = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!base) base = "theme";

  let id = base;
  let count = 1;

  while (db.prepare("SELECT id FROM themes WHERE id = ?").get(id)) {
    id = `${base}-${count}`;
    count++;
  }

  return id;
}

// GET: Lấy danh sách chủ đề
router.get("/", (req, res) => {
  const themes = db.prepare(`
    SELECT
      themes.id,
      themes.name,
      themes.subtitle,
      COUNT(artworks.id) AS artworkCount
    FROM themes
    LEFT JOIN artworks ON artworks.theme_id = themes.id
    GROUP BY themes.id
    ORDER BY themes.rowid ASC
  `).all();

  res.json({ themes });
});

// POST: Thêm chủ đề
router.post("/", requireTeacher, (req, res) => {
  const { name, subtitle } = req.body;

  if (
    typeof name !== "string" ||
    typeof subtitle !== "string" ||
    !name.trim() ||
    !subtitle.trim()
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ tên chủ đề và tên tiếng Anh."
    });
  }

  if (name.trim().length > 100 || subtitle.trim().length > 100) {
    return res.status(400).json({
      message: "Tên chủ đề không được vượt quá 100 ký tự."
    });
  }

  const id = createThemeId(name.trim());

  try {
    db.prepare(`
      INSERT INTO themes (id, name, subtitle)
      VALUES (?, ?, ?)
    `).run(id, name.trim(), subtitle.trim());

    const theme = db.prepare(`
      SELECT id, name, subtitle
      FROM themes
      WHERE id = ?
    `).get(id);

    res.status(201).json({
      message: "Thêm chủ đề thành công.",
      theme
    });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        message: "Tên chủ đề này đã tồn tại."
      });
    }

    throw error;
  }
});

// PUT: Đổi tên chủ đề
router.put("/:id", requireTeacher, (req, res) => {
  const { id } = req.params;
  const { name, subtitle } = req.body;

  if (
    typeof name !== "string" ||
    typeof subtitle !== "string" ||
    !name.trim() ||
    !subtitle.trim()
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ tên chủ đề và tên tiếng Anh."
    });
  }

  if (name.trim().length > 100 || subtitle.trim().length > 100) {
    return res.status(400).json({
      message: "Tên chủ đề không được vượt quá 100 ký tự."
    });
  }

  const existingTheme = db.prepare(
    "SELECT id FROM themes WHERE id = ?"
  ).get(id);

  if (!existingTheme) {
    return res.status(404).json({
      message: "Không tìm thấy chủ đề."
    });
  }

  try {
    db.prepare(`
      UPDATE themes
      SET name = ?, subtitle = ?
      WHERE id = ?
    `).run(name.trim(), subtitle.trim(), id);

    const theme = db.prepare(`
      SELECT id, name, subtitle
      FROM themes
      WHERE id = ?
    `).get(id);

    res.json({
      message: "Cập nhật chủ đề thành công.",
      theme
    });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        message: "Tên chủ đề này đã tồn tại."
      });
    }

    throw error;
  }
});

// DELETE: Xóa chủ đề
router.delete("/:id", requireTeacher, (req, res) => {
  const { id } = req.params;

  const theme = db.prepare(
    "SELECT id FROM themes WHERE id = ?"
  ).get(id);

  if (!theme) {
    return res.status(404).json({
      message: "Không tìm thấy chủ đề."
    });
  }

  const artworkCount = db.prepare(`
    SELECT COUNT(*) AS count
    FROM artworks
    WHERE theme_id = ?
  `).get(id).count;

  if (artworkCount > 0) {
    return res.status(409).json({
      message: `Chủ đề này đang có ${artworkCount} tác phẩm. Hãy chuyển hoặc xóa các tác phẩm trước khi xóa chủ đề.`
    });
  }

  db.prepare(
    "DELETE FROM themes WHERE id = ?"
  ).run(id);

  res.json({
    message: "Xóa chủ đề thành công."
  });
});

module.exports = router;
