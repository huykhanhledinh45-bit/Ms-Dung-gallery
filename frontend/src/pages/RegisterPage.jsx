
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { artworks } from "../data/artworks";
import "../styles/Auth.css";
import "./RegisterPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const artworkImage = artworks.find((artwork) => artwork.image)?.image;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Mật khẩu xác nhận không khớp.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Đăng ký thất bại.");
      }

      window.dispatchEvent(new Event("auth-changed"));
      navigate("/");
    } catch (error) {
      setMessage(
        error.message || "Không thể kết nối đến máy chủ."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="auth-page register-page"
      style={{
        "--auth-artwork-image": artworkImage
          ? `url("${artworkImage}")`
          : "none",
      }}
    >
      <div className="auth-background" />
      <div className="auth-background-overlay" />

      <Link to="/" className="auth-brand">
        HUỲNH TẤN PHÁT GALLERY
      </Link>

      <section className="auth-card">
        <Link to="/" className="auth-back">
          <ArrowRight size={15} />
          <span>Quay về trang chủ</span>
        </Link>

        <div className="auth-heading">
          <span className="auth-eyebrow">JOIN OUR GALLERY</span>
          <h1>Tạo tài khoản<br />mới.</h1>
          <p>
            Trở thành một phần của cộng đồng sáng tạo
            và khám phá nghệ thuật.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="register-name">Họ và tên</label>
            <input
              id="register-name"
              type="text"
              placeholder="Nhập họ và tên"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Địa chỉ email</label>
            <input
              id="register-email"
              type="email"
              placeholder="example@email.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">Mật khẩu</label>

            <div className="auth-password">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Tạo mật khẩu"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="register-confirm">Xác nhận mật khẩu</label>

            <div className="auth-password">
              <input
                id="register-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Nhập lại mật khẩu"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <label className="auth-checkbox auth-terms">
            <input type="checkbox" required />
            <span>Tôi đồng ý với các điều khoản sử dụng.</span>
          </label>

          {message && (
            <p role="alert" style={{ color: "#b33a32", fontSize: 13 }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            <span>{loading ? "ĐANG TẠO TÀI KHOẢN..." : "TẠO TÀI KHOẢN"}</span>
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="auth-switch">
          Đã có tài khoản?
          <Link to="/login">Đăng nhập</Link>
        </div>

        <div className="auth-footer">
          HUỲNH TẤN PHÁT GALLERY
        </div>
      </section>

      <p className="auth-side-caption">
        EVERY ARTWORK HAS A STORY · EST. 2026
      </p>
    </main>
  );
}

export default RegisterPage;
