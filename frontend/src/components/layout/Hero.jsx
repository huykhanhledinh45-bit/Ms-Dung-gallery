import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroArtwork from "../../assets/images/hero-artwork.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-topline">
          <div className="hero-brand">
            <span className="hero-brand-dot"></span>
            HUỲNH TẤN PHÁT GALLERY
          </div>
          <span className="hero-edition">
            KHÔNG GIAN NGHỆ THUẬT HỌC ĐƯỜNG · 2026
          </span>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-eyebrow">
              <Sparkles size={15} />
              <span>NƠI Ý TƯỞNG TRỞ THÀNH TÁC PHẨM</span>
            </div>

            <h1>
              Mỗi nét vẽ
              <br />
              một thế giới
              <br />
              <span>riêng.</span>
            </h1>

            <div className="hero-highlight">
              <span></span>
              NGHỆ THUẬT KHÔNG CÓ GIỚI HẠN
            </div>

            <p className="hero-description">
              Khám phá những góc nhìn độc đáo và thế giới sáng tạo đầy màu sắc
              qua các tác phẩm nghệ thuật của học sinh trường THCS Huỳnh Tấn
              Phát.
            </p>

            <div className="hero-actions">
              <Link to="/gallery" className="hero-button">
                <span>Khám phá phòng tranh</span>
                <ArrowUpRight size={21} />
              </Link>

              <span className="hero-action-note">
                <span className="hero-note-line"></span>
                CÙNG KHÁM PHÁ NHỮNG Ý TƯỞNG MỚI
              </span>
            </div>

            <div className="hero-statistics">
              <div>
                <strong>04</strong>
                <span>CHỦ ĐỀ NGHỆ THUẬT</span>
              </div>
              <div>
                <strong>Ý TƯỞNG</strong>
                <span>Ý TƯỞNG SÁNG TẠO LÀ VÔ HẠN</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orange-shape"></div>
            <div className="hero-blue-shape"></div>

            <div className="hero-artwork-number">
              <span>01</span>
              <span>TÁC PHẨM TIÊU BIỂU</span>
            </div>

            <div className="hero-image-frame">
              <img
                src={heroArtwork}
                alt="Tác phẩm nghệ thuật tiêu biểu của học sinh"
              />
            </div>

            <div className="hero-sticker">
              <span>SÁNG TẠO</span>
              <span>MỖI NGÀY</span>
              <span>✳</span>
            </div>

            <div className="hero-image-caption">
              <div>
                <span>BỘ SƯU TẬP NGHỆ THUẬT</span>
                <p>Tác phẩm của học sinh</p>
              </div>
              <span className="hero-caption-number">01 / 04</span>
            </div>

            <span className="hero-side-label">
              SÁNG TẠO · KHÁM PHÁ · LAN TỎA
            </span>
          </div>
        </div>

        <div className="hero-bottomline">
          <span>MỖI TÁC PHẨM LÀ MỘT CÂU CHUYỆN</span>
          <span>KHÁM PHÁ THẾ GIỚI NGHỆ THUẬT ↓</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
