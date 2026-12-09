
const express = require("express");
const bcrypt = require("bcryptjs");
const supabase = require("../config/supabase");

const router = express.Router();

const REMEMBER_LOGIN_DURATION = 30 * 24 * 60 * 60 * 1000;

function getSessionUser(req) {
  return req.session?.user || null;
}

// ĐĂNG KÝ CÔNG KHAI ĐÃ BỊ TẮT
router.post("/register", (req, res) => {
  return res.status(403).json({
    message:
      "Chức năng đăng ký đã bị tắt. Chỉ giáo viên được cấp tài khoản mới có thể đăng nhập."
  });
});

// ĐĂNG NHẬP GIÁO VIÊN BẰNG SUPABASE
router.post("/login", async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Vui lòng nhập email và mật khẩu."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, password_hash, role")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (error) {
      return next(error);
    }

    if (!user || user.role !== "teacher") {
      return res.status(401).json({
        message: "Email hoặc mật khẩu không chính xác."
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Email hoặc mật khẩu không chính xác."
      });
    }

    req.session.regenerate((error) => {
      if (error) return next(error);

      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      };

      // GHI NHỚ ĐĂNG NHẬP: 30 NGÀY
      if (rememberMe === true) {
        req.session.cookie.maxAge = REMEMBER_LOGIN_DURATION;
      } else {
        req.session.cookie.maxAge = null;
        req.session.cookie.expires = false;
      }

      req.session.save((saveError) => {
        if (saveError) return next(saveError);

        return res.json({
          message: "Đăng nhập thành công!",
          user: req.session.user
        });
      });
    });
  } catch (error) {
    next(error);
  }
});

// KIỂM TRA TÀI KHOẢN
router.get("/me", (req, res) => {
  const user = getSessionUser(req);

  if (!user || user.role !== "teacher") {
    return res.status(401).json({
      message: "Bạn chưa đăng nhập bằng tài khoản giáo viên."
    });
  }

  res.json({ user });
});

// ĐĂNG XUẤT
router.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("gallery.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/"
    });

    res.json({
      message: "Đăng xuất thành công."
    });
  });
});

module.exports = router;
