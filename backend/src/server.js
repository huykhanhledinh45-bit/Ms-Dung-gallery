
require("dotenv").config();
const themeRoutes = require("./routes/themes");
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const SQLiteStore = require("connect-sqlite3")(session);
const path = require("path");
const bcrypt = require("bcryptjs");

const db = require("./config/database");
const authRoutes = require("./routes/auth");
const artworkRoutes = require("./routes/artworks");
const resourceRoutes = require("./routes/resources");

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Kiểm tra cấu hình
if (!process.env.SESSION_SECRET) {
  throw new Error("Thiếu SESSION_SECRET trong file .env");
}

if (!process.env.TEACHER_EMAIL || !process.env.TEACHER_PASSWORD) {
  throw new Error("Thiếu TEACHER_EMAIL hoặc TEACHER_PASSWORD trong file .env");
}

// Tạo tài khoản giáo viên ban đầu
function initializeTeacherAccount() {
  const email = process.env.TEACHER_EMAIL.trim().toLowerCase();
  const password = process.env.TEACHER_PASSWORD;

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Mật khẩu giáo viên phải từ 8 ký tự và không vượt quá 72 byte.");
  }

  const existingUser = db.prepare(
    "SELECT id FROM users WHERE email = ?"
  ).get(email);

  if (existingUser) {
    db.prepare(`
      UPDATE users
      SET name = ?, role = 'teacher'
      WHERE id = ?
    `).run("Dung", existingUser.id);

    console.log("Tài khoản giáo viên Dung đã tồn tại.");
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 12);

  db.prepare(`
    INSERT INTO users (name, email, password_hash, role)
    VALUES (?, ?, ?, 'teacher')
  `).run("Dung", email, passwordHash);

  console.log("Đã tạo tài khoản giáo viên Dung.");
}

initializeTeacherAccount();

// Production
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// CORS
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

// Đọc JSON
app.use(express.json({ limit: "10kb" }));

// Chặn yêu cầu thay đổi dữ liệu từ website khác
app.use((req, res, next) => {
  const origin = req.get("Origin");

  if (
    origin &&
    origin !== CLIENT_URL &&
    !["GET", "HEAD", "OPTIONS"].includes(req.method)
  ) {
    return res.status(403).json({
      message: "Nguồn truy cập không được phép."
    });
  }

  next();
});

// Session lưu trong SQLite
app.use(session({
  name: "gallery.sid",

  store: new SQLiteStore({
    db: "sessions.sqlite",
    dir: path.join(__dirname, "../data"),
    table: "sessions",
    maxAge: 30 * 24 * 60 * 60 * 1000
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

// API kiểm tra Backend
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Ms Dung Gallery API is running."
  });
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
