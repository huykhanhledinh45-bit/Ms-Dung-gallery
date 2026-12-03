
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./FeaturedThemes.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

function FeaturedThemes() {
  const [themes, setThemes] = useState([]);
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [themesResponse, artworksResponse] = await Promise.all([
          fetch(`${API_URL}/api/themes`),
          fetch(`${API_URL}/api/artworks`),
        ]);

        if (!themesResponse.ok || !artworksResponse.ok) {
          throw new Error("Không thể tải dữ liệu.");
        }

        const themesData = await themesResponse.json();
        const artworksData = await artworksResponse.json();

        setThemes(themesData.themes || []);

        setArtworks(
          (artworksData.artworks || []).map((artwork) => ({
            ...artwork,
            image: getImageUrl(artwork.imageUrl || artwork.image),
          }))
        );
      } catch (error) {
        console.error("Lỗi tải chủ đề nổi bật:", error);
      }
    }

    loadData();
  }, []);

  return (
    <section className="featured-themes">
      <div className="featured-themes-container">
        <div className="themes-heading">
          <div>
            <span className="themes-label">
              {String(themes.length).padStart(2, "0")} CHỦ ĐỀ NGHỆ THUẬT
            </span>

            <h2>Khám phá các chủ đề.</h2>
          </div>

          <p>
            Những không gian sáng tạo với các góc nhìn
            và phong cách nghệ thuật khác nhau.
          </p>
        </div>

        <div className="themes-grid">
          {themes.map((theme, index) => {
            const artwork = artworks.find(
              (item) => String(item.themeId) === String(theme.id)
            );

            return (
              <Link
                to="/gallery"
                className="theme-card"
                key={theme.id}
              >
                <div className="theme-image">
                  {artwork && (
                    <img
                      src={artwork.image}
                      alt={theme.name}
                    />
                  )}

                  <span className="theme-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="theme-content">
                  <div>
                    <span className="theme-subtitle">
                      {theme.subtitle}
                    </span>

                    <h3>{theme.name}</h3>
                  </div>

                  <span className="theme-explore">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedThemes;
