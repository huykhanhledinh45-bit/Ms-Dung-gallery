
import "./Footer.css";
import schoolLogo from "../../assets/images/school-logo.png";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={schoolLogo} alt="Logo trường Huỳnh Tấn Phát" />

            <span>HUỲNH TẤN PHÁT GALLERY</span>
          </div>

          <p>
            Không gian trưng bày những tác phẩm nghệ thuật sáng tạo
            của học sinh trường THCS Huỳnh Tấn Phát.
          </p>
        </div>

        <div className="footer-links">
          <h3>KHÁM PHÁ</h3>
          <a href="/">Trang chủ</a>
          <a href="/gallery">Phòng tranh</a>
          <a href="/themes">Chủ đề</a>
        </div>

        <div className="footer-info">
          <h3>VỀ CHÚNG TÔI</h3>
          <p>HUỲNH TẤN PHÁT GALLERY</p>
          <p>Bảo tàng Nghệ thuật học đường</p>
          <p>Nơi lưu giữ những dấu ấn sáng tạo.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 HUỲNH TẤN PHÁT GALLERY</p>
        <span>Made with creativity and passion.</span>
      </div>
    </footer>
  );
}

export default Footer;
