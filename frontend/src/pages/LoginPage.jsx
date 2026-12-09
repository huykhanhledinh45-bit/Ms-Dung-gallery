
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { artworks } from "../data/artworks";
import "../styles/Auth.css";
import "./LoginPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const artworkImage = artworks.find((artwork) => artwork.image)?.image;

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Đăng nhập thất bại.");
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
      className="auth-page login-page"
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
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>
            Chào mừng
            <br />
            trở lại.
          </h1>
          <p>
            Đăng nhập để tiếp tục khám phá không gian
            nghệ thuật của chúng mình.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Địa chỉ email</label>
            <input
              id="login-email"
              type="email"
              placeholder="example@email.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Mật khẩu</label>

            <div className="auth-password">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                autoComplete="current-password"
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

          {message && (
            <p role="alert" style={{ color: "#b33a32", fontSize: 13 }}>
              {message}
            </p>
          )}

          <div className="auth-options">
            <label className="auth-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>Ghi nhớ đăng nhập</span>
            </label>

            <button type="button" className="auth-text-button">
              Quên mật khẩu?
            </button>
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            <span>{loading ? "ĐANG ĐĂNG NHẬP..." : "ĐĂNG NHẬP"}</span>
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="auth-switch">
          Chưa có tài khoản?
          <Link to="/register">Đăng ký ngay</Link>
        </div>

        <div className="auth-footer">
          HUỲNH TẤN PHÁT GALLERY
        </div>
      </section>

      <p className="auth-side-caption">
        ART IS A WAY OF EXPRESSION · EST. 2026
      </p>
    </main>
  );
}

export default LoginPage;
