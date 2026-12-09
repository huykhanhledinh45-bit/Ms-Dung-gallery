
const express = require("express");
const multer = require("multer");
const crypto = require("crypto");

const supabase = require("../config/supabase");
const requireTeacher = require("../middleware/requireTeacher");

const router = express.Router();

const BUCKET_NAME = "artworks";

// Chỉ cho phép ảnh JPG, PNG, WEBP và GIF
const allowedTypes = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif"
};

// Nhận ảnh trực tiếp vào bộ nhớ, không lưu vào ổ cứng
const upload = multer({
  storage: multer.memoryStorage(),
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

// Tạo đường dẫn ảnh công khai từ Supabase
function getImageUrl(filename) {
  if (!filename) return null;

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filename);

  return data.publicUrl;
}

// Định dạng tác phẩm trả về frontend
function formatArtwork(artwork, theme) {
  if (!artwork) return null;

  return {
    id: artwork.id,
    title: artwork.title,
    author: artwork.author,
    themeId: artwork.theme_id,
    themeName: theme?.name || "",
    themeSubtitle: theme?.subtitle || "",
    image: artwork.image,
    imageUrl: getImageUrl(artwork.image),
    createdAt: artwork.created_at,
    updatedAt: artwork.updated_at
  };
}

// Lấy thông tin chủ đề
async function getTheme(themeId) {
  const { data, error } = await supabase
    .from("themes")
    .select("id, name, subtitle")
    .eq("id", themeId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

// Kiểm tra dữ liệu đầu vào
async function validateArtwork(title, author, themeId) {
  if (
    typeof title !== "string" ||
    typeof author !== "string" ||
    typeof themeId !== "string"
  ) {
    return {
      error: "Vui lòng nhập đầy đủ tên tác phẩm, tác giả và chủ đề."
    };
  }

  if (!title.trim() || !author.trim() || !themeId.trim()) {
    return {
      error: "Tên tác phẩm, tên tác giả và chủ đề không được để trống."
    };
  }

  if (title.trim().length > 150) {
    return {
      error: "Tên tác phẩm không được vượt quá 150 ký tự."
    };
  }

  if (author.trim().length > 100) {
    return {
      error: "Tên tác giả không được vượt quá 100 ký tự."
    };
  }

  const theme = await getTheme(themeId.trim());

  if (!theme) {
    return {
      error: "Chủ đề không tồn tại."
    };
  }

  return { theme };
}

// Tải ảnh lên Supabase Storage
async function uploadImage(file) {
  const extension = allowedTypes[file.mimetype];
  const filename = `${crypto.randomUUID()}${extension}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });

  if (error) throw error;

  return filename;
}

// Xóa ảnh khỏi Supabase Storage
async function removeImage(filename) {
  if (!filename) return;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([filename]);

  if (error) {
    console.error("Không thể xóa ảnh trên Supabase:", error.message);
  }
}

// Lấy tác phẩm kèm thông tin chủ đề
async function getArtworkById(id) {
  const { data: artwork, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!artwork) return null;

  const theme = await getTheme(artwork.theme_id);

  return formatArtwork(artwork, theme);
}

// GET: Lấy danh sách tác phẩm
router.get("/", async (req, res, next) => {
  try {
    const { search = "", themeId = "" } = req.query;

    let query = supabase
      .from("artworks")
      .select("*")
      .order("id", { ascending: false });

    if (typeof search === "string" && search.trim()) {
      const keyword = search.trim().replace(/[%_]/g, "\\$&");

      query = query.or(
        `title.ilike.%${keyword}%,author.ilike.%${keyword}%`
      );
    }

    if (typeof themeId === "string" && themeId.trim()) {
      query = query.eq("theme_id", themeId.trim());
    }

    const { data: artworks, error } = await query;

    if (error) throw error;

    const { data: themes, error: themeError } = await supabase
      .from("themes")
      .select("id, name, subtitle");

    if (themeError) throw themeError;

    const themeMap = new Map(
      themes.map((theme) => [theme.id, theme])
    );

    res.json({
      artworks: artworks.map((artwork) =>
        formatArtwork(artwork, themeMap.get(artwork.theme_id))
      )
    });
  } catch (error) {
    next(error);
  }
});

// GET: Lấy một tác phẩm
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Mã tác phẩm không hợp lệ."
      });
    }

    const artwork = await getArtworkById(id);

    if (!artwork) {
      return res.status(404).json({
        message: "Không tìm thấy tác phẩm."
      });
    }

    res.json({ artwork });
  } catch (error) {
    next(error);
  }
});

// POST: Thêm tác phẩm
router.post(
  "/",
  requireTeacher,
  handleUpload,
  async (req, res, next) => {
    let uploadedFilename = null;

    try {
      const { title, author, themeId } = req.body;

      const validation = await validateArtwork(
        title,
        author,
        themeId
      );

      if (validation.error) {
        return res.status(400).json({
          message: validation.error
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Vui lòng chọn ảnh tác phẩm."
        });
      }

      uploadedFilename = await uploadImage(req.file);

      const { data, error } = await supabase
        .from("artworks")
        .insert({
          title: title.trim(),
          author: author.trim(),
          theme_id: themeId.trim(),
          image: uploadedFilename
        })
        .select("*")
        .single();

      if (error) throw error;

      res.status(201).json({
        message: "Thêm tác phẩm thành công.",
        artwork: formatArtwork(data, validation.theme)
      });
    } catch (error) {
      if (uploadedFilename) {
        await removeImage(uploadedFilename);
      }

      next(error);
    }
  }
);

// PUT: Chỉnh sửa tác phẩm
router.put(
  "/:id",
  requireTeacher,
  handleUpload,
  async (req, res, next) => {
    let uploadedFilename = null;

    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          message: "Mã tác phẩm không hợp lệ."
        });
      }

      const { data: existingArtwork, error: findError } =
        await supabase
          .from("artworks")
          .select("*")
          .eq("id", id)
          .maybeSingle();

      if (findError) throw findError;

      if (!existingArtwork) {
        return res.status(404).json({
          message: "Không tìm thấy tác phẩm."
        });
      }

      const { title, author, themeId } = req.body;

      const validation = await validateArtwork(
        title,
        author,
        themeId
      );

      if (validation.error) {
        return res.status(400).json({
          message: validation.error
        });
      }

      if (req.file) {
        uploadedFilename = await uploadImage(req.file);
      }

      const newImage = uploadedFilename || existingArtwork.image;

      const { data, error } = await supabase
        .from("artworks")
        .update({
          title: title.trim(),
          author: author.trim(),
          theme_id: themeId.trim(),
          image: newImage,
          updated_at: new Date().toISOString()
        })
        .eq("id", id)
        .select("*")
        .single();

      if (error) throw error;

      // Chỉ xóa ảnh cũ sau khi cập nhật thành công
      if (uploadedFilename) {
        await removeImage(existingArtwork.image);
      }

      res.json({
        message: "Cập nhật tác phẩm thành công.",
        artwork: formatArtwork(data, validation.theme)
      });
    } catch (error) {
      if (uploadedFilename) {
        await removeImage(uploadedFilename);
      }

      next(error);
    }
  }
);

// DELETE: Xóa tác phẩm
router.delete("/:id", requireTeacher, async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Mã tác phẩm không hợp lệ."
      });
    }

    const { data: artwork, error: findError } = await supabase
      .from("artworks")
      .select("id, image")
      .eq("id", id)
      .maybeSingle();

    if (findError) throw findError;

    if (!artwork) {
      return res.status(404).json({
        message: "Không tìm thấy tác phẩm."
      });
    }

    const { error } = await supabase
      .from("artworks")
      .delete()
      .eq("id", id);

    if (error) throw error;

    await removeImage(artwork.image);

    res.json({
      message: "Xóa tác phẩm thành công."
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
