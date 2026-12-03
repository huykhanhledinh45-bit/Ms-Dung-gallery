
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./ExploreGallery.css";

function ExploreGallery() {
  return (
    <section className="explore-gallery">
      <Link to="/gallery" className="explore-gallery-button">
        <span>KHÁM PHÁ PHÒNG TRANH</span>
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

export default ExploreGallery;
