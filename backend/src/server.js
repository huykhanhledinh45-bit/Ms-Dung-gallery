
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const PgSession = require("connect-pg-simple")(session);
const path = require("path");

const pool = require("./config/postgres");

const themeRoutes = require("./routes/themes");
const authRoutes = require("./routes/auth");
const artworkRoutes = require("./routes/artworks");
const resourceRoutes = require("./routes/resources");

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_URLS = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Kiểm tra cấu hình
if (!process.env.SESSION_SECRET) {
  throw new Error("Thiếu SESSION_SECRET trong file .env");
}

// Production
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// CORS
app.use(
  cors({
    origin(origin, callback) {
      callback(null, !origin || CLIENT_URLS.includes(origin));
    },
    credentials: true,
  }),
);

// Đọc JSON
app.use(express.json({ limit: "10kb" }));

// Chặn yêu cầu thay đổi dữ liệu từ website khác
app.use((req, res, next) => {
  const origin = req.get("Origin");

  if (
    origin &&
    !CLIENT_URLS.includes(origin) &&
    !["GET", "HEAD", "OPTIONS"].includes(req.method)
  ) {
    return res.status(403).json({
      message: "Nguồn truy cập không được phép."
    });
  }

  next();
});

// Session lưu trong PostgreSQL (Supabase)
app.use(session({
  name: "gallery.sid",

  store: new PgSession({
    pool,
    tableName: "user_sessions",
    createTableIfMissing: false,
    ttl: 30 * 24 * 60 * 60
  }),

  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
  }
}));

// API kiểm tra Backend và kết nối PostgreSQL
app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    return res.json({
      status: "OK",
      message: "Huỳnh Tấn Phát Gallery API is running.",
    });
  } catch (error) {
    console.error("Backend health check failed:", error.message);

    return res.status(503).json({
      status: "ERROR",
      message: "Dịch vụ hiện không khả dụng.",
    });
  }
});

// API đăng nhập, đăng xuất, kiểm tra tài khoản
app.use("/api/auth", authRoutes);

// API quản lý tác phẩm
app.use("/api/artworks", artworkRoutes);
app.use("/api/themes", themeRoutes);
app.use("/api/resources", resourceRoutes);

// Phục vụ ảnh tác phẩm
app.use(
  "/uploads/artworks",
  express.static(
    path.join(__dirname, "../uploads/artworks")
  )
);

// Xử lý lỗi chung
app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    message: "Đã xảy ra lỗi máy chủ."
  });
});

// Khởi chạy Server
app.listen(PORT, () => {
  console.log(`Backend running: http://localhost:${PORT}`);
});
