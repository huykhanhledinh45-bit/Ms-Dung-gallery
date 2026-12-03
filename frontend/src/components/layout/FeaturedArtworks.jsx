
import { useEffect, useState } from "react";
import ArtworkLightbox from "../common/ArtworkLightbox";
import "./FeaturedArtworks.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

function FeaturedArtworks() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [themesResponse, artworksResponse] = await Promise.all([
          fetch(`${API_URL}/api/themes`),
          fetch(`${API_URL}/api/artworks`),
        ]);

        if (!themesResponse.ok || !artworksResponse.ok) {
          throw new Error("Không thể tải dữ liệu tác phẩm.");
        }

        const themesData = await themesResponse.json();
        const artworksData = await artworksResponse.json();

        const allArtworks = (artworksData.artworks || []).map(
          (artwork) => ({
            ...artwork,
            image: getImageUrl(artwork.imageUrl || artwork.image),
            imageAlt: artwork.title,
          })
        );

        const featuredArtworks = (themesData.themes || []).flatMap(
          (theme) =>
            allArtworks
              .filter(
                (artwork) =>
                  String(artwork.themeId) === String(theme.id)
              )
              .slice(0, 3)
        );

        setArtworks(featuredArtworks);
      } catch (error) {
        console.error("Lỗi tải tác phẩm nổi bật:", error);
      }
    }

    loadData();
  }, []);

  return (
    <section className="featured-section">
      <div className="container">
        <div className="featured-heading">
          <div>
            <span className="featured-label">
              BỘ SƯU TẬP NGHỆ THUẬT
            </span>

            <h2>Những tác phẩm nổi bật.</h2>
          </div>

          <p>
            Khám phá những góc nhìn sáng tạo
            qua các tác phẩm nghệ thuật học đường.
          </p>
        </div>
      </div>

      <div className="artwork-slider">
        <div className="artwork-slider-track">
          {[0, 1].map((group) => (
            <div
              className="artwork-slider-group"
              key={group}
              aria-hidden={group === 1}
            >
              {artworks.map((artwork) => (
                <article
                  className="artwork-card"
                  key={`${group}-${artwork.id}`}
                >
                  <button
                    className="artwork-image"
                    type="button"
                    tabIndex={group === 1 ? -1 : 0}
                    onClick={() => {
                      if (group === 0) {
                        setSelectedArtwork(artwork);
                      }
                    }}
                    aria-label={`Xem ${artwork.title}`}
                  >
                    <img
                      src={artwork.image}
                      alt={group === 0 ? artwork.imageAlt : ""}
                    />
                  </button>

                  <div className="artwork-info">
                    <h4>{artwork.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      <ArtworkLightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </section>
  );
}

export default FeaturedArtworks;
