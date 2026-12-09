
const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

const supabase = require("../config/supabase");
const requireTeacher = require("../middleware/requireTeacher");
const deleteResourceSafely = require("../services/deleteResourceSafely");

const router = express.Router();

const BUCKET = "resources";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const SIGNED_URL_SECONDS = 60 * 10;

const supportedTypes = {
  ".doc": { mimeType: "application/msword", type: "document" },
  ".docx": {
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    type: "document",
  },
  ".xls": { mimeType: "application/vnd.ms-excel", type: "document" },
  ".xlsx": {
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    type: "document",
  },
  ".ppt": { mimeType: "application/vnd.ms-powerpoint", type: "document" },
  ".pptx": {
    mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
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

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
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
        error instanceof multer.MulterError &&
        error.code === "LIMIT_FILE_SIZE"
          ? "Tệp học liệu không được vượt quá 50MB."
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
    available: Boolean(resource.storage_path),
    url: resource.storage_path
      ? `/api/resources/${resource.id}/file`
      : null,
    downloadUrl: resource.storage_path
      ? `/api/resources/${resource.id}/file?download=1`
      : null,
    createdAt: resource.created_at,
  };
}

async function findResource(id) {
  const resourceId = Number(id);

  if (!Number.isInteger(resourceId) || resourceId <= 0) {
    return null;
  }

  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .eq("id", resourceId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function getSignedUrl(resource, download = false) {
  if (!resource.storage_path) return null;

  const options = download
    ? { download: resource.original_name }
    : { download: false };

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(
      resource.storage_path,
      SIGNED_URL_SECONDS,
      options,
    );

  if (error) throw error;
  return data.signedUrl;
}

router.get("/", requireTeacher, async (_req, res) => {
  try {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false });

    if (error) throw error;

    return res.json({
      resources: (data || []).map(formatResource),
    });
  } catch (error) {
    console.error("Failed to get teacher resources:", error);
    return res.status(500).json({
      message: "Không thể tải danh sách học liệu.",
    });
  }
});

router.post("/", requireTeacher, handleUpload, async (req, res) => {
  let uploadedPath = null;

  try {
    const title =
      typeof req.body.title === "string" ? req.body.title.trim() : "";

    const schoolClass =
      typeof req.body.schoolClass === "string"
        ? req.body.schoolClass.trim()
        : "";

    if (!req.file) {
      return res.status(400).json({
        message: "Vui lòng chọn tệp học liệu.",
      });
    }

    if (!title || title.length > 150) {
      return res.status(400).json({
        message: "Tên học liệu không được để trống hoặc vượt quá 150 ký tự.",
      });
    }

    if (schoolClass && !["6", "7", "8", "9"].includes(schoolClass)) {
      return res.status(400).json({
        message: "Khối lớp không hợp lệ.",
      });
    }

    const extension = path.extname(req.file.originalname).toLowerCase();
    const type = supportedTypes[extension];

    const safeName = path
      .basename(req.file.originalname, extension)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 80);

    uploadedPath = `resources/${crypto.randomUUID()}-${safeName}${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(uploadedPath, req.file.buffer, {
        contentType: type.mimeType,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data: inserted, error: insertError } = await supabase
      .from("resources")
      .insert({
        title,
        original_name: req.file.originalname,
        relative_path: uploadedPath,
        mime_type: type.mimeType,
        size_bytes: req.file.size,
        school_class: schoolClass || null,
        storage_path: uploadedPath,
      })
      .select("*")
      .single();

    if (insertError) throw insertError;

    return res.status(201).json({
      message: "Thêm học liệu thành công.",
      resource: formatResource(inserted),
    });
  } catch (error) {
    if (uploadedPath) {
      await supabase.storage.from(BUCKET).remove([uploadedPath]);
    }

    console.error("Failed to upload teacher resource:", error);

    return res.status(500).json({
      message: "Không thể thêm học liệu. Vui lòng thử lại.",
    });
  }
});

router.get("/:id/file", requireTeacher, async (req, res) => {
  try {
    const resource = await findResource(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Không tìm thấy học liệu.",
      });
    }

    if (!resource.storage_path) {
      return res.status(404).json({
        message: "Tệp này chưa được tải lên bộ lưu trữ.",
      });
    }

    const isDownload = req.query.download === "1";
    const canPreview =
      resource.mime_type === "application/pdf" ||
      resource.mime_type.startsWith("image/");

    const signedUrl = await getSignedUrl(
      resource,
      isDownload || !canPreview,
    );

    if (!signedUrl) {
      return res.status(404).json({
        message: "Không tìm thấy tệp học liệu.",
      });
    }

    return res.redirect(302, signedUrl);
  } catch (error) {
    console.error("Failed to access teacher resource:", error);

    return res.status(500).json({
      message: "Không thể mở học liệu. Vui lòng thử lại.",
    });
  }
});

router.delete("/:id", requireTeacher, async (req, res) => {
  try {
    const resource = await findResource(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Không tìm thấy học liệu.",
      });
    }

    if (!resource.storage_path) {
      return res.status(404).json({
        message: "Tệp chưa có trên bộ lưu trữ nên không thể xóa.",
      });
    }

    const result = await deleteResourceSafely(supabase, resource);

    if (!result.ok) {
      if (result.stage === "metadata") {
        console.error("Failed to delete teacher resource metadata:", result.error);
        return res.status(500).json({
          message: "Không thể xóa thông tin học liệu. Tệp vẫn được giữ nguyên.",
        });
      }

      if (result.stage === "missing") {
        return res.status(404).json({
          message: "Học liệu đã được xóa hoặc không còn tồn tại.",
        });
      }

      console.error("Failed to delete teacher resource from Storage:", result.storageError);

      if (result.restoreError) {
        console.error("Failed to restore teacher resource metadata:", result.restoreError);
      }

      return res.status(500).json({
        message: "Không thể hoàn tất xóa học liệu. Vui lòng kiểm tra trạng thái trước khi thử lại.",
      });
    }

    return res.json({
      message: "Xóa học liệu thành công.",
    });
  } catch (error) {
    console.error("Failed to delete teacher resource:", error);

    return res.status(500).json({
      message: "Không thể xóa học liệu. Vui lòng thử lại.",
    });
  }
});

module.exports = router;
