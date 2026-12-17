import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import schoolCampus from "../../assets/images/school-campus.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <img
        className="hero-image"
        src={schoolCampus}
        alt="Cổng trường THCS Huỳnh Tấn Phát"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">PHÒNG TRANH MỸ THUẬT HỌC ĐƯỜNG</p>
        <h1>HUỲNH TẤN PHÁT GALLERY</h1>
        <p className="hero-description">
          Khám phá những góc nhìn độc đáo qua các tác phẩm nghệ thuật của học sinh.
        </p>
        <Link to="/gallery" className="hero-button">
          <span>Khám phá phòng tranh</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default Hero;
