
const express = require("express");
const supabase = require("../config/supabase");
const requireTeacher = require("../middleware/requireTeacher");

const router = express.Router();

// Tạo ID từ tên chủ đề
async function createThemeId(name) {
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

  while (true) {
    const { data, error } = await supabase
      .from("themes")
      .select("id")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return id;

    id = `${base}-${count}`;
    count++;
  }
}

// Lấy danh sách chủ đề kèm số tác phẩm
async function getThemes() {
  const { data: themes, error: themeError } = await supabase
    .from("themes")
    .select("id, name, subtitle");

  if (themeError) throw themeError;

  const { data: artworks, error: artworkError } = await supabase
    .from("artworks")
    .select("theme_id");

  if (artworkError) throw artworkError;

  return themes.map((theme) => ({
    ...theme,
    artworkCount: artworks.filter(
      (artwork) => artwork.theme_id === theme.id
    ).length
  }));
}

// Kiểm tra dữ liệu
function validateTheme(name, subtitle) {
  if (
    typeof name !== "string" ||
    typeof subtitle !== "string" ||
    !name.trim() ||
    !subtitle.trim()
  ) {
    return "Vui lòng nhập đầy đủ tên chủ đề và tên tiếng Anh.";
  }

  if (name.trim().length > 100 || subtitle.trim().length > 100) {
    return "Tên chủ đề không được vượt quá 100 ký tự.";
  }

  return null;
}

// GET: Lấy danh sách chủ đề
router.get("/", async (req, res, next) => {
  try {
    const themes = await getThemes();

    res.json({ themes });
  } catch (error) {
    next(error);
  }
});

// POST: Thêm chủ đề
router.post("/", requireTeacher, async (req, res, next) => {
  try {
    const { name, subtitle } = req.body;

    const validationError = validateTheme(name, subtitle);

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    const cleanName = name.trim();
    const cleanSubtitle = subtitle.trim();

    const id = await createThemeId(cleanName);

    const { data: theme, error } = await supabase
      .from("themes")
      .insert({
        id,
        name: cleanName,
        subtitle: cleanSubtitle
      })
      .select("id, name, subtitle")
      .single();

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({
          message: "Tên chủ đề này đã tồn tại."
        });
      }

      throw error;
    }

    res.status(201).json({
      message: "Thêm chủ đề thành công.",
      theme
    });
  } catch (error) {
    next(error);
  }
});

// PUT: Đổi tên chủ đề
router.put("/:id", requireTeacher, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, subtitle } = req.body;

    const validationError = validateTheme(name, subtitle);

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    const { data: existingTheme, error: findError } = await supabase
      .from("themes")
      .select("id")
      .eq("id", id)
      .maybeSingle();

    if (findError) throw findError;

    if (!existingTheme) {
      return res.status(404).json({
        message: "Không tìm thấy chủ đề."
      });
    }

    const { data: theme, error } = await supabase
      .from("themes")
      .update({
        name: name.trim(),
        subtitle: subtitle.trim()
      })
      .eq("id", id)
      .select("id, name, subtitle")
      .single();

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({
          message: "Tên chủ đề này đã tồn tại."
        });
      }

      throw error;
    }

    res.json({
      message: "Cập nhật chủ đề thành công.",
      theme
    });
  } catch (error) {
    next(error);
  }
});

// DELETE: Xóa chủ đề
router.delete("/:id", requireTeacher, async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data: theme, error: findError } = await supabase
      .from("themes")
      .select("id")
      .eq("id", id)
      .maybeSingle();

    if (findError) throw findError;

    if (!theme) {
      return res.status(404).json({
        message: "Không tìm thấy chủ đề."
      });
    }

    const { count, error: countError } = await supabase
      .from("artworks")
      .select("id", { count: "exact", head: true })
      .eq("theme_id", id);

    if (countError) throw countError;

    if (count > 0) {
      return res.status(409).json({
        message: `Chủ đề này đang có ${count} tác phẩm. Hãy chuyển hoặc xóa các tác phẩm trước khi xóa chủ đề.`
      });
    }

    const { error } = await supabase
      .from("themes")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({
      message: "Xóa chủ đề thành công."
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
