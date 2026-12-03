
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const db = require("../config/database");
const requireTeacher = require("../middleware/requireTeacher");

const router = express.Router();

const uploadDirectory = path.join(
  __dirname,
  "../../uploads/artworks"
);

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Chỉ cho phép ảnh JPG, PNG, WEBP và GIF
const allowedTypes = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif"
};

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (req, file, callback) => {
    const extension = allowedTypes[file.mimetype];
    const filename = `${crypto.randomUUID()}${extension}`;

    callback(null, filename);
  }
});

const upload = multer({
  storage,

  limits: {
    fileSize: 8 * 1024 * 1024
  },

  fileFilter: (req, file, callback) => {
    if (!allowedTypes[file.mimetype]) {
      return callback(
        new Error("Chỉ chấp nhận ảnh JPG, PNG, WEBP hoặc GIF.")
      );
    }

    callback(null, true);
  }
});

// Xử lý lỗi upload
function handleUpload(req, res, next) {
  upload.single("image")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        message:
          error instanceof multer.MulterError &&
          error.code === "LIMIT_FILE_SIZE"
            ? "Ảnh không được vượt quá 8MB."
            : error.message
      });
    }

    next();
  });
}

// Xóa file ảnh
function removeImage(filename) {
  if (!filename) return;

  const safeFilename = path.basename(filename);
  const imagePath = path.join(uploadDirectory, safeFilename);

  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }
}

// Kiểm tra dữ liệu đầu vào
function validateArtwork(title, author, themeId) {
  if (
    typeof title !== "string" ||
    typeof author !== "string" ||
    typeof themeId !== "string"
  ) {
    return "Vui lòng nhập đầy đủ tên tác phẩm, tác giả và chủ đề.";
  }

  if (!title.trim() || !author.trim() || !themeId.trim()) {
    return "Tên tác phẩm, tên tác giả và chủ đề không được để trống.";
  }

  if (title.trim().length > 150) {
    return "Tên tác phẩm không được vượt quá 150 ký tự.";
  }

  if (author.trim().length > 100) {
    return "Tên tác giả không được vượt quá 100 ký tự.";
  }

  const theme = db.prepare(
    "SELECT id FROM themes WHERE id = ?"
  ).get(themeId.trim());

  if (!theme) {
    return "Chủ đề không tồn tại.";
  }

  return null;
}

// Truy vấn tác phẩm kèm tên chủ đề
const artworkSelect = `
  SELECT
    artworks.id,
    artworks.title,
    artworks.author,
    artworks.theme_id AS themeId,
    themes.name AS themeName,
    themes.subtitle AS themeSubtitle,
    artworks.image,
    artworks.created_at AS createdAt,
    artworks.updated_at AS updatedAt
  FROM artworks
  JOIN themes ON artworks.theme_id = themes.id
`;

// Định dạng đường dẫn ảnh trả về
function formatArtwork(artwork) {
  if (!artwork) return null;

  return {
    ...artwork,
    imageUrl: `/uploads/artworks/${encodeURIComponent(artwork.image)}`
  };
}

// GET: Lấy danh sách tác phẩm
router.get("/", (req, res) => {
  const { search = "", themeId = "" } = req.query;

  let sql = artworkSelect;
  const conditions = [];
  const params = [];

  if (typeof search === "string" && search.trim()) {
    conditions.push(
      "(artworks.title LIKE ? OR artworks.author LIKE ?)"
    );

    const keyword = `%${search.trim()}%`;
    params.push(keyword, keyword);
  }

  if (typeof themeId === "string" && themeId.trim()) {
    conditions.push("artworks.theme_id = ?");
    params.push(themeId.trim());
  }

  if (conditions.length) {
    sql += " WHERE " + conditions.join(" AND ");
  }

  sql += " ORDER BY artworks.id DESC";

  const artworks = db.prepare(sql).all(...params);

  res.json({
    artworks: artworks.map(formatArtwork)
  });
});

// GET: Lấy một tác phẩm
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Mã tác phẩm không hợp lệ."
    });
  }

  const artwork = db.prepare(
    artworkSelect + " WHERE artworks.id = ?"
  ).get(id);

  if (!artwork) {
    return res.status(404).json({
      message: "Không tìm thấy tác phẩm."
    });
  }

  res.json({
    artwork: formatArtwork(artwork)
  });
});

// POST: Thêm tác phẩm
router.post(
  "/",
  requireTeacher,
  handleUpload,
  (req, res) => {
    const { title, author, themeId } = req.body;

    const validationError = validateArtwork(
      title,
      author,
      themeId
    );

    if (validationError) {
      removeImage(req.file?.filename);

      return res.status(400).json({
        message: validationError
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Vui lòng chọn ảnh tác phẩm."
      });
    }

    try {
      const result = db.prepare(`
        INSERT INTO artworks (title, author, theme_id, image)
        VALUES (?, ?, ?, ?)
      `).run(
        title.trim(),
        author.trim(),
        themeId.trim(),
        req.file.filename
      );

      const artwork = db.prepare(
        artworkSelect + " WHERE artworks.id = ?"
      ).get(result.lastInsertRowid);

      res.status(201).json({
        message: "Thêm tác phẩm thành công.",
        artwork: formatArtwork(artwork)
      });
    } catch (error) {
      removeImage(req.file.filename);
      throw error;
    }
  }
);

// PUT: Chỉnh sửa tác phẩm
router.put(
  "/:id",
  requireTeacher,
  handleUpload,
  (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      removeImage(req.file?.filename);

      return res.status(400).json({
        message: "Mã tác phẩm không hợp lệ."
      });
    }

    const existingArtwork = db.prepare(
      "SELECT * FROM artworks WHERE id = ?"
    ).get(id);

    if (!existingArtwork) {
      removeImage(req.file?.filename);

      return res.status(404).json({
        message: "Không tìm thấy tác phẩm."
      });
    }

    const { title, author, themeId } = req.body;

    const validationError = validateArtwork(
      title,
      author,
      themeId
    );

    if (validationError) {
      removeImage(req.file?.filename);

      return res.status(400).json({
        message: validationError
      });
    }

    const newImage = req.file
      ? req.file.filename
      : existingArtwork.image;

    try {
      db.prepare(`
        UPDATE artworks
        SET
          title = ?,
          author = ?,
          theme_id = ?,
          image = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(
        title.trim(),
        author.trim(),
        themeId.trim(),
        newImage,
        id
      );

      if (req.file) {
        removeImage(existingArtwork.image);
      }

      const artwork = db.prepare(
        artworkSelect + " WHERE artworks.id = ?"
      ).get(id);

      res.json({
        message: "Cập nhật tác phẩm thành công.",
        artwork: formatArtwork(artwork)
      });
    } catch (error) {
      removeImage(req.file?.filename);
      throw error;
    }
  }
);

// DELETE: Xóa tác phẩm
router.delete("/:id", requireTeacher, (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Mã tác phẩm không hợp lệ."
    });
  }

  const artwork = db.prepare(
    "SELECT * FROM artworks WHERE id = ?"
  ).get(id);

  if (!artwork) {
    return res.status(404).json({
      message: "Không tìm thấy tác phẩm."
    });
  }

  db.prepare(
    "DELETE FROM artworks WHERE id = ?"
  ).run(id);

  removeImage(artwork.image);

  res.json({
    message: "Xóa tác phẩm thành công."
  });
});

module.exports = router;
