
import { useState, useEffect, useRef } from "react";
import { ChevronDown, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import schoolLogo from "../../assets/images/school-logo.png";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const accountRef = useRef(null);

  useEffect(() => {
    let active = true;

    function checkUser() {
      fetch(`${API_URL}/api/auth/me`, {
        credentials: "include",
      })
        .then(async (response) => {
          if (!response.ok) return null;
          const data = await response.json();
          return data.user || data;
        })
        .then((currentUser) => {
          if (active) setUser(currentUser);
        })
        .catch((error) => {
          console.error("Không thể kiểm tra tài khoản:", error);
          if (active) setUser(null);
        })
        .finally(() => {
          if (active) setChecking(false);
        });
    }

    checkUser();

    function handleAuthChanged() {
      checkUser();
    }

    window.addEventListener("auth-changed", handleAuthChanged);

    return () => {
      active = false;
      window.removeEventListener("auth-changed", handleAuthChanged);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Đăng xuất thất bại.");
      }

      setUser(null);
      setIsOpen(false);
      window.dispatchEvent(new Event("auth-changed"));
    } catch (error) {
      console.error(error);
      alert(error.message || "Không thể kết nối đến máy chủ.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <img
            src={schoolLogo}
            alt="Logo trường Huỳnh Tấn Phát"
            className="navbar-brand-logo"
          />

          <span>HUỲNH TẤN PHÁT GALLERY</span>
        </Link>

        <nav className="navbar-right">
          <Link to="/gallery">Phòng tranh</Link>
          <Link to="/themes">Chủ đề</Link>

          <div className="account-dropdown" ref={accountRef}>
            <button
              className={`account-button ${isOpen ? "active" : ""}`}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-haspopup="true"
            >
              <span>
                {checking ? "Tài khoản" : user?.name || "Tài khoản"}
              </span>

              <ChevronDown
                size={14}
                strokeWidth={1.5}
                className="account-chevron"
              />
            </button>

            <div className={`account-menu ${isOpen ? "show" : ""}`}>
              {checking ? (
                <span>Đang kiểm tra...</span>
              ) : !user ? (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn size={16} />
                  Đăng nhập
                </Link>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    className="account-logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                  >
                    <LogOut size={16} />
                    {loggingOut ? "Đang đăng xuất..." : "Đăng xuất"}
                  </button>
                </>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
