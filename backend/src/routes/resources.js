const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const db = require("../config/database");
const requireTeacher = require("../middleware/requireTeacher");

const router = express.Router();
const uploadDirectory = path.resolve(__dirname, "../../uploads/resources");

fs.mkdirSync(uploadDirectory, { recursive: true });

const supportedTypes = {
  ".doc": { mimeType: "application/msword", type: "document" },
  ".docx": {
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    type: "document",
  },
  ".xls": { mimeType: "application/vnd.ms-excel", type: "document" },
  ".xlsx": {
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    type: "document",
  },
  ".ppt": { mimeType: "application/vnd.ms-powerpoint", type: "document" },
  ".pptx": {
    mimeType:
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    type: "document",
  },
  ".pdf": { mimeType: "application/pdf", type: "pdf" },
  ".jpg": { mimeType: "image/jpeg", type: "image" },
  ".jpeg": { mimeType: "image/jpeg", type: "image" },
  ".jfif": { mimeType: "image/jpeg", type: "image" },
  ".png": { mimeType: "image/png", type: "image" },
  ".webp": { mimeType: "image/webp", type: "image" },
  ".gif": { mimeType: "image/gif", type: "image" },
  ".mp4": { mimeType: "video/mp4", type: "video" },
};

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDirectory),
  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 512 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!supportedTypes[extension]) {
      return callback(
        new Error("Định dạng tệp chưa được hỗ trợ cho học liệu."),
      );
    }

    callback(null, true);
  },
});

function handleUpload(req, res, next) {
  upload.single("file")(req, res, (error) => {
    if (!error) return next();

    return res.status(400).json({
      message:
        error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE"
          ? "Tệp học liệu không được vượt quá 512MB."
          : error.message,
    });
  });
}

function formatResource(resource) {
  const extension = path.extname(resource.original_name).toLowerCase();
  const supportedType = supportedTypes[extension];

  return {
    id: resource.id,
    title: resource.title,
    originalName: resource.original_name,
    relativePath: resource.relative_path,
    mimeType: resource.mime_type,
    sizeBytes: resource.size_bytes,
    schoolClass: resource.school_class,
    extension,
    type: supportedType?.type || "other",
    url: `/api/resources/${resource.id}/file`,
    downloadUrl: `/api/resources/${resource.id}/file?download=1`,
    createdAt: resource.created_at,
  };
}

function getResourceFilePath(resource) {
  const candidate = path.resolve(uploadDirectory, resource.relative_path);
  const relative = path.relative(uploadDirectory, candidate);

  if (
    !relative ||
    relative.startsWith(`..${path.sep}`) ||
    relative === ".." ||
    path.isAbsolute(relative)
  ) {
    return null;
  }

  try {
    const realPath = fs.realpathSync(candidate);
    const realRelative = path.relative(uploadDirectory, realPath);
    if (
      realRelative.startsWith(`..${path.sep}`) ||
      realRelative === ".." ||
      path.isAbsolute(realRelative)
    ) {
      return null;
    }
    return realPath;
  } catch {
    return null;
  }
}

function findResource(id) {
  const resourceId = Number(id);
  if (!Number.isInteger(resourceId) || resourceId <= 0) return null;

  return db.prepare(`
    SELECT
      id,
      title,
      original_name,
      relative_path,
      mime_type,
      size_bytes,
      school_class,
      created_at
    FROM resources
    WHERE id = ?
  `).get(resourceId);
}

router.get("/", requireTeacher, (_req, res) => {
  const resources = db.prepare(`
    SELECT
      id,
      title,
      original_name,
      relative_path,
      mime_type,
      size_bytes,
      school_class,
      created_at
    FROM resources
    ORDER BY created_at DESC, id DESC
  `).all();

  res.json({ resources: resources.map(formatResource) });
});

router.post("/", requireTeacher, handleUpload, (req, res) => {
  const title =
    typeof req.body.title === "string" ? req.body.title.trim() : "";
  const schoolClass =
    typeof req.body.schoolClass === "string" ? req.body.schoolClass.trim() : "";

  if (!req.file) {
    return res.status(400).json({ message: "Vui lòng chọn tệp học liệu." });
  }

  if (!title || title.length > 150) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({
      message: "Tên học liệu không được để trống hoặc vượt quá 150 ký tự.",
    });
  }

  if (schoolClass && !["6", "7", "8", "9"].includes(schoolClass)) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ message: "Khối lớp không hợp lệ." });
  }

  const extension = path.extname(req.file.originalname).toLowerCase();
  const type = supportedTypes[extension];
  const relativePath = path.relative(uploadDirectory, req.file.path);

  try {
    const result = db.prepare(`
      INSERT INTO resources (
        title,
        original_name,
        relative_path,
        mime_type,
        size_bytes,
        school_class
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      title,
      req.file.originalname,
      relativePath,
      type.mimeType,
      req.file.size,
      schoolClass,
    );

    res.status(201).json({
      message: "Thêm học liệu thành công.",
      resource: formatResource(findResource(result.lastInsertRowid)),
    });
  } catch (error) {
    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    throw error;
  }
});

router.get("/:id/file", requireTeacher, (req, res, next) => {
  const resource = findResource(req.params.id);
  if (!resource) {
    return res.status(404).json({ message: "Không tìm thấy học liệu." });
  }

  const filePath = getResourceFilePath(resource);
  if (!filePath) {
    return res.status(404).json({ message: "Không tìm thấy tệp học liệu." });
  }

  const isDownload = req.query.download === "1";
  const canPreview =
    resource.mime_type === "application/pdf" ||
    resource.mime_type.startsWith("image/");

  if (isDownload || !canPreview) {
    return res.download(filePath, resource.original_name, (error) => {
      if (error && !res.headersSent) next(error);
    });
  }

  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Content-Disposition",
    `inline; filename*=UTF-8''${encodeURIComponent(resource.original_name)}`,
  );
  res.type(resource.mime_type);
  return res.sendFile(filePath, (error) => {
    if (error && !res.headersSent) next(error);
  });
});

router.delete("/:id", requireTeacher, (req, res) => {
  const resource = findResource(req.params.id);
  if (!resource) {
    return res.status(404).json({ message: "Không tìm thấy học liệu." });
  }

  const filePath = getResourceFilePath(resource);
  if (!filePath) {
    return res.status(404).json({ message: "Không tìm thấy tệp học liệu." });
  }

  try {
    fs.unlinkSync(filePath);
    db.prepare("DELETE FROM resources WHERE id = ?").run(resource.id);
  } catch (error) {
    console.error("Failed to delete teacher resource:", error);
    return res.status(500).json({
      message: "Không thể xóa học liệu. Vui lòng thử lại.",
    });
  }

  return res.json({ message: "Xóa học liệu thành công." });
});

module.exports = router;
