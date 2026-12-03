
import { useEffect, useState } from "react";
import ArtworkLightbox from "../components/common/ArtworkLightbox";
import "./GalleryPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

function GalleryPage() {
  const [activeTheme, setActiveTheme] = useState("all");
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const [artworks, setArtworks] = useState([]);
  const [themes, setThemes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [artworksResponse, themesResponse] = await Promise.all([
          fetch(`${API_URL}/api/artworks`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/themes`, {
            credentials: "include",
          }),
        ]);

        if (!artworksResponse.ok) {
          throw new Error("Không thể tải danh sách tác phẩm.");
        }

        if (!themesResponse.ok) {
          throw new Error("Không thể tải danh sách chủ đề.");
        }

        const artworksData = await artworksResponse.json();
        const themesData = await themesResponse.json();

        const formattedArtworks = (artworksData.artworks || []).map(
          (artwork) => ({
            ...artwork,
            image: getImageUrl(artwork.imageUrl || artwork.image),
            imageAlt: artwork.title,
          })
        );

        setArtworks(formattedArtworks);
        setThemes(themesData.themes || []);
      } catch (err) {
        setError(err.message || "Đã xảy ra lỗi khi tải dữ liệu.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const visibleArtworks =
    activeTheme === "all"
      ? artworks
      : artworks.filter(
          (artwork) => String(artwork.themeId) === String(activeTheme)
        );

  return (
    <main className="gallery-page">
      <section className="gallery-page__header">
        <div className="container">
          <span className="gallery-page__label">ART GALLERY</span>
          <h1>Phòng tranh.</h1>
          <p>
            Khám phá các tác phẩm của học sinh qua những chủ đề sáng tạo,
            được tuyển chọn trong không gian trưng bày hiện đại.
          </p>
        </div>
      </section>

      <section className="gallery-page__collection">
        <div className="container">
          <div className="gallery-filter" aria-label="Lọc tác phẩm theo chủ đề">
            <button
              type="button"
              className={activeTheme === "all" ? "active" : ""}
              onClick={() => setActiveTheme("all")}
            >
              Tất cả tác phẩm
            </button>

            {themes.map((theme) => (
              <button
                type="button"
                key={theme.id}
                className={activeTheme === theme.id ? "active" : ""}
                onClick={() => setActiveTheme(theme.id)}
              >
                {theme.name}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="gallery-page__count">Đang tải tác phẩm...</p>
          ) : error ? (
            <p className="gallery-page__count">{error}</p>
          ) : (
            <>
              <p className="gallery-page__count">
                Hiển thị <strong>{visibleArtworks.length}</strong> tác phẩm
              </p>

              <div className="gallery-grid">
                {visibleArtworks.map((artwork) => (
                  <article className="gallery-card" key={artwork.id}>
                    <button
                      className="gallery-card__image"
                      type="button"
                      onClick={() => setSelectedArtwork(artwork)}
                      aria-label={`Phóng to ${artwork.title}`}
                    >
                      <img
                        src={artwork.image}
                        alt={artwork.imageAlt}
                        loading="lazy"
                      />
                    </button>

                    <div className="gallery-card__info">
                      <h2>{artwork.title}</h2>
                      <p>{artwork.author}</p>
                      <span>{artwork.themeName}</span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <ArtworkLightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </main>
  );
}

export default GalleryPage;
