
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import "./ThemesPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

const themeDescriptions = {
  fashion:
    "Nghệ thuật sáng tạo trang phục, nơi màu sắc, đường nét, chất liệu và ý tưởng được kết hợp để thể hiện phong cách và cá tính riêng.",

  bookcover:
    "Nghệ thuật truyền tải nội dung và tinh thần của một cuốn sách thông qua hình ảnh, kiểu chữ, màu sắc và bố cục.",

  stilllife:
    "Nghệ thuật quan sát và tái hiện các đồ vật quen thuộc bằng bút chì, chú trọng hình khối, ánh sáng, bóng đổ và sắc độ.",

  free:
    "Không gian sáng tạo tự do, nơi học sinh thể hiện trí tưởng tượng, cảm xúc, suy nghĩ và góc nhìn cá nhân thông qua hội họa.",
};

function ThemesPage() {
  const [openTheme, setOpenTheme] = useState(null);
  const [themes, setThemes] = useState([]);
  const [artworks, setArtworks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [themesResponse, artworksResponse] = await Promise.all([
          fetch(`${API_URL}/api/themes`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/artworks`, {
            credentials: "include",
          }),
        ]);

        if (!themesResponse.ok) {
          throw new Error("Không thể tải danh sách chủ đề.");
        }

        if (!artworksResponse.ok) {
          throw new Error("Không thể tải danh sách tác phẩm.");
        }

        const themesData = await themesResponse.json();
        const artworksData = await artworksResponse.json();

        setThemes(themesData.themes || []);

        const formattedArtworks = (artworksData.artworks || []).map(
          (artwork) => ({
            ...artwork,
            image: getImageUrl(artwork.imageUrl || artwork.image),
          })
        );

        setArtworks(formattedArtworks);
      } catch (err) {
        setError(err.message || "Đã xảy ra lỗi khi tải dữ liệu.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <main className="themes-page">
      <header className="themes-page__intro">
        <div className="themes-page__container">
          <span className="themes-page__eyebrow">KHÔNG GIAN SÁNG TẠO</span>
          <h1>Chủ đề nghệ thuật.</h1>
          <p>
            Mỗi chủ đề mở ra một cách nhìn riêng, từ nét chì tĩnh lặng
            đến những ý tưởng tự do đầy màu sắc.
          </p>
        </div>
      </header>

      <section
        className="themes-page__collection"
        aria-label="Các chủ đề nghệ thuật"
      >
        <div className="themes-page__container">
          {loading ? (
            <p>Đang tải chủ đề...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <div className="themes-page__accordion">
              {themes.map((theme, index) => {
                const isOpen = openTheme === theme.id;

                const artwork = artworks.find(
                  (item) => String(item.themeId) === String(theme.id)
                );

                const panelId = `themes-page-panel-${theme.id}`;
                const triggerId = `themes-page-trigger-${theme.id}`;

                return (
                  <article
                    className={`themes-page__item${isOpen ? " is-open" : ""}`}
                    key={theme.id}
                  >
                    <h2 className="themes-page__item-heading">
                      <button
                        className="themes-page__trigger"
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenTheme((current) =>
                            current === theme.id ? null : theme.id
                          )
                        }
                      >
                        <span className="themes-page__number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="themes-page__title">
                          <span className="themes-page__name">
                            {theme.name}
                          </span>

                          <span className="themes-page__subtitle">
                            {theme.subtitle}
                          </span>
                        </span>

                        <span
                          className="themes-page__chevron"
                          aria-hidden="true"
                        >
                          <ChevronDown size={20} strokeWidth={1.5} />
                        </span>
                      </button>
                    </h2>

                    <div
                      className="themes-page__panel"
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="themes-page__panel-inner">
                        <div className="themes-page__description">
                          <p>
                            {themeDescriptions[theme.id] ||
                              `Khám phá những tác phẩm sáng tạo của học sinh trong chủ đề ${theme.name}.`}
                          </p>

                          <Link className="themes-page__link" to="/gallery">
                            Khám phá tác phẩm
                            <ArrowUpRight size={17} strokeWidth={1.5} />
                          </Link>
                        </div>

                        {artwork && (
                          <figure className="themes-page__image">
                            <img
                              src={artwork.image}
                              alt={`${artwork.title} — ${theme.name}`}
                              loading="lazy"
                            />

                            <figcaption>{artwork.title}</figcaption>
                          </figure>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ThemesPage;
