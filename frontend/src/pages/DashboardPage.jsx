
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  Images,
  Layers3,
  BookOpen,
  Plus,
  Trash2,
  ArrowUpRight,
  LogOut,
  Menu,
  X,
  Search,
  ChevronRight,
  UploadCloud,
  FileText,
  Download,
  Pencil,
  FileImage,
  FileSpreadsheet,
  Film,
  Eye,
  Presentation,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./DashboardPage.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const allowedResourceExtensions = [
  ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".pdf",
  ".jpg", ".jpeg", ".jfif", ".png", ".webp", ".gif", ".mp4",
];

const resourceTypeOptions = [
  { value: "all", label: "Tất cả định dạng" },
  { value: "document", label: "Tài liệu Office" },
  { value: "pdf", label: "PDF" },
  { value: "image", label: "Hình ảnh" },
  { value: "video", label: "Video" },
];

function getExtension(filename) {
  return filename.slice(filename.lastIndexOf(".")).toLowerCase();
}

function formatFileSize(sizeBytes) {
  if (sizeBytes < 1024) return `${sizeBytes} B`;
  if (sizeBytes < 1024 * 1024) {
    return `${(sizeBytes / 1024).toFixed(1)} KB`;
  }
  if (sizeBytes < 1024 * 1024 * 1024) {
    return `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(sizeBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getImageUrl(imageUrl) {
  if (!imageUrl) return "";

  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  return `${API_URL}${imageUrl}`;
}

async function readResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Đã xảy ra lỗi. Vui lòng thử lại.");
  }

  return data;
}

function DashboardPage() {
  const [activePage, setActivePage] = useState("home");

  const [artworkList, setArtworkList] = useState([]);
  const [themeList, setThemeList] = useState([]);
  const [resources, setResources] = useState([]);
  const [resourcesLoading, setResourcesLoading] = useState(true);
  const [resourcesError, setResourcesError] = useState("");
  const [resourceSearch, setResourceSearch] = useState("");
  const [resourceType, setResourceType] = useState("all");
  const [resourceSaving, setResourceSaving] = useState(false);
  const [previewResource, setPreviewResource] = useState(null);

  const [activeTheme, setActiveTheme] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [artworksLoading, setArtworksLoading] = useState(true);
  const [artworkError, setArtworkError] = useState("");
  const [artworkSaving, setArtworkSaving] = useState(false);

  const [showArtworkForm, setShowArtworkForm] = useState(false);
  const [editingArtwork, setEditingArtwork] = useState(null);
  const [artworkTitle, setArtworkTitle] = useState("");
  const [artworkAuthor, setArtworkAuthor] = useState("");
  const [artworkTheme, setArtworkTheme] = useState("");
  const [artworkFile, setArtworkFile] = useState(null);
  const [artworkDragOver, setArtworkDragOver] = useState(false);

  // Trạng thái quản lý chủ đề
  const [themesLoading, setThemesLoading] = useState(true);
  const [themeError, setThemeError] = useState("");
  const [themeSaving, setThemeSaving] = useState(false);

  const [showThemeForm, setShowThemeForm] = useState(false);
  const [editingTheme, setEditingTheme] = useState(null);
  const [themeName, setThemeName] = useState("");
  const [themeSubtitle, setThemeSubtitle] = useState("");

  const [showResourceForm, setShowResourceForm] = useState(false);
  const [resourceTitle, setResourceTitle] = useState("");
  const [resourceClass, setResourceClass] = useState("6");
  const [resourceFile, setResourceFile] = useState(null);
  const [resourceDragOver, setResourceDragOver] = useState(false);

  const artworkInputRef = useRef(null);
  const resourceInputRef = useRef(null);

  const navigation = [
    { id: "home", label: "Trang chủ", icon: LayoutDashboard },
    { id: "artworks", label: "Sửa tác phẩm", icon: Images },
    { id: "themes", label: "Sửa chủ đề", icon: Layers3 },
    { id: "resources", label: "Học liệu giáo viên", icon: BookOpen },
  ];

  const currentPage = navigation.find((item) => item.id === activePage);

  // Lấy tác phẩm từ API
  async function fetchArtworks() {
    const response = await fetch(`${API_URL}/api/artworks`, {
      method: "GET",
      credentials: "include",
    });

    const data = await readResponse(response);

    return (data.artworks || []).map((artwork) => ({
      ...artwork,
      image: getImageUrl(artwork.imageUrl || artwork.image),
      imageAlt: artwork.title,
    }));
  }

  async function loadArtworks() {
    setArtworksLoading(true);
    setArtworkError("");

    try {
      setArtworkList(await fetchArtworks());
    } catch (error) {
      setArtworkError(error.message);
    } finally {
      setArtworksLoading(false);
    }
  }

  async function fetchThemes() {
    const response = await fetch(`${API_URL}/api/themes`, {
      method: "GET",
      credentials: "include",
    });

    const data = await readResponse(response);
    return data.themes || [];
  }

  async function loadThemes() {
    setThemesLoading(true);
    setThemeError("");

    try {
      setThemeList(await fetchThemes());
    } catch (error) {
      setThemeError(error.message);
    } finally {
      setThemesLoading(false);
    }
  }

  async function fetchResources() {
    const response = await fetch(`${API_URL}/api/resources`, {
      credentials: "include",
    });
    const data = await readResponse(response);
    return data.resources || [];
  }

  async function loadResources() {
    setResourcesLoading(true);
    setResourcesError("");

    try {
      setResources(await fetchResources());
    } catch (error) {
      setResourcesError(error.message);
    } finally {
      setResourcesLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    fetchArtworks()
      .then((artworks) => {
        if (active) setArtworkList(artworks);
      })
      .catch((error) => {
        if (active) setArtworkError(error.message);
      })
      .finally(() => {
        if (active) setArtworksLoading(false);
      });

    fetchThemes()
      .then((themes) => {
        if (active) setThemeList(themes);
      })
      .catch((error) => {
        if (active) setThemeError(error.message);
      })
      .finally(() => {
        if (active) setThemesLoading(false);
      });

    fetchResources()
      .then((items) => {
        if (active) setResources(items);
      })
      .catch((error) => {
        if (active) setResourcesError(error.message);
      })
      .finally(() => {
        if (active) setResourcesLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!previewResource) return undefined;

    function closePreview(event) {
      if (event.key === "Escape") setPreviewResource(null);
    }

    window.addEventListener("keydown", closePreview);
    return () => window.removeEventListener("keydown", closePreview);
  }, [previewResource]);

  const filteredArtworks = artworkList.filter((artwork) => {
    const matchesTheme =
      activeTheme === "all" || artwork.themeId === activeTheme;

    const keyword = searchText.toLowerCase().trim();

    const matchesSearch =
      artwork.title?.toLowerCase().includes(keyword) ||
      artwork.author?.toLowerCase().includes(keyword);

    return matchesTheme && matchesSearch;
  });

  const filteredResources = resources.filter((resource) => {
    const keyword = resourceSearch.trim().toLocaleLowerCase();
    const matchesSearch =
      !keyword ||
      resource.title.toLocaleLowerCase().includes(keyword) ||
      resource.originalName.toLocaleLowerCase().includes(keyword) ||
      resource.relativePath.toLocaleLowerCase().includes(keyword);
    const matchesType =
      resourceType === "all" || resource.type === resourceType;

    return matchesSearch && matchesType;
  });

  // =========================
  // QUẢN LÝ TÁC PHẨM
  // =========================

  function selectArtworkFile(file) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      window.alert("Vui lòng chọn một tệp hình ảnh.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      window.alert("Ảnh không được vượt quá 8MB.");
      return;
    }

    setArtworkFile(file);
  }

  function resetArtworkForm() {
    setArtworkTitle("");
    setArtworkAuthor("");
    setArtworkTheme("");
    setArtworkFile(null);
    setEditingArtwork(null);
    setShowArtworkForm(false);
    setArtworkDragOver(false);

    if (artworkInputRef.current) {
      artworkInputRef.current.value = "";
    }
  }

  function openAddArtworkForm() {
    setEditingArtwork(null);
    setArtworkTitle("");
    setArtworkAuthor("");
    setArtworkTheme("");
    setArtworkFile(null);
    setShowArtworkForm(true);

    if (artworkInputRef.current) {
      artworkInputRef.current.value = "";
    }
  }

  function openEditArtworkForm(artwork) {
    setEditingArtwork(artwork);
    setArtworkTitle(artwork.title || "");
    setArtworkAuthor(artwork.author || "");
    setArtworkTheme(artwork.themeId || "");
    setArtworkFile(null);
    setShowArtworkForm(true);

    if (artworkInputRef.current) {
      artworkInputRef.current.value = "";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveArtwork(event) {
    event.preventDefault();

    if (!artworkTitle.trim() || !artworkAuthor.trim() || !artworkTheme) {
      window.alert("Vui lòng nhập tên tác phẩm, tên tác giả và chọn chủ đề.");
      return;
    }

    if (!editingArtwork && !artworkFile) {
      window.alert("Vui lòng chọn ảnh tác phẩm.");
      return;
    }

    const formData = new FormData();

    formData.append("title", artworkTitle.trim());
    formData.append("author", artworkAuthor.trim());
    formData.append("themeId", artworkTheme);

    if (artworkFile) {
      formData.append("image", artworkFile);
    }

    setArtworkSaving(true);

    try {
      const isEditing = Boolean(editingArtwork);

      const url = isEditing
        ? `${API_URL}/api/artworks/${editingArtwork.id}`
        : `${API_URL}/api/artworks`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        credentials: "include",
        body: formData,
      });

      const data = await readResponse(response);

      window.alert(data.message || "Lưu tác phẩm thành công.");

      resetArtworkForm();
      setActiveTheme("all");
      setSearchText("");

      await loadArtworks();
    } catch (error) {
      window.alert(error.message);
    } finally {
      setArtworkSaving(false);
    }
  }

  async function handleDeleteArtwork(artwork) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa tác phẩm "${artwork.title}" không? Thao tác này không thể hoàn tác.`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/api/artworks/${artwork.id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await readResponse(response);

      setArtworkList((previous) =>
        previous.filter((item) => item.id !== artwork.id)
      );

      window.alert(data.message || "Đã xóa tác phẩm.");
    } catch (error) {
      window.alert(error.message);
    }
  }

  function renderArtworkForm() {
    return (
      <form className="admin-form-panel" onSubmit={handleSaveArtwork}>
        <div className="admin-form-heading">
          <div>
            <h2>{editingArtwork ? "Chỉnh sửa tác phẩm" : "Thêm tác phẩm mới"}</h2>
            <p>
              {editingArtwork
                ? "Cập nhật thông tin hoặc thay ảnh tác phẩm."
                : "Nhập thông tin và tải ảnh tác phẩm lên."}
            </p>
          </div>

          <button
            type="button"
            className="admin-close-form"
            onClick={resetArtworkForm}
            aria-label="Đóng"
            disabled={artworkSaving}
          >
            <X size={19} />
          </button>
        </div>

        <label className="admin-field">
          <span>Tên tác phẩm</span>
          <input
            value={artworkTitle}
            onChange={(event) => setArtworkTitle(event.target.value)}
            placeholder="Nhập tên tác phẩm..."
            maxLength={150}
            required
          />
        </label>

        <label className="admin-field">
          <span>Tên tác giả</span>
          <input
            value={artworkAuthor}
            onChange={(event) => setArtworkAuthor(event.target.value)}
            placeholder="Nhập tên tác giả..."
            maxLength={150}
            required
          />
        </label>

        <label className="admin-field">
          <span>Chủ đề</span>
          <select
            value={artworkTheme}
            onChange={(event) => setArtworkTheme(event.target.value)}
            required
          >
            <option value="">Chọn chủ đề...</option>
            {themeList.map((theme) => (
              <option key={theme.id} value={theme.id}>
                {theme.name}
              </option>
            ))}
          </select>
        </label>

        <div className="admin-field">
          <span>Ảnh tác phẩm</span>

          {editingArtwork && !artworkFile && (
            <div className="admin-current-image">
              <img src={editingArtwork.image} alt={editingArtwork.title} />
              <span>Ảnh hiện tại</span>
            </div>
          )}

          <button
            type="button"
            className={`admin-dropzone ${artworkDragOver ? "drag-over" : ""}`}
            onClick={() => artworkInputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setArtworkDragOver(true);
            }}
            onDragLeave={() => setArtworkDragOver(false)}
            onDrop={(event) => {
              event.preventDefault();
              setArtworkDragOver(false);
              selectArtworkFile(event.dataTransfer.files?.[0]);
            }}
          >
            <UploadCloud size={30} />
            <strong>
              {artworkFile
                ? artworkFile.name
                : editingArtwork
                  ? "Chọn ảnh mới nếu muốn thay ảnh hiện tại"
                  : "Thả ảnh vào đây hoặc nhấn để chọn"}
            </strong>
            <small>JPG, PNG, WEBP hoặc GIF · Tối đa 8MB</small>
          </button>

          <input
            ref={artworkInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            hidden
            onChange={(event) => {
              selectArtworkFile(event.target.files?.[0]);
            }}
          />

          {artworkFile && (
            <button
              type="button"
              className="admin-file-clear"
              onClick={() => {
                setArtworkFile(null);
                if (artworkInputRef.current) {
                  artworkInputRef.current.value = "";
                }
              }}
            >
              Bỏ ảnh đã chọn
            </button>
          )}
        </div>

        <div className="admin-form-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={resetArtworkForm}
            disabled={artworkSaving}
          >
            Hủy
          </button>

          <button
            type="submit"
            className="admin-add-button"
            disabled={artworkSaving}
          >
            {artworkSaving ? (
              "Đang lưu..."
            ) : (
              <>
                {editingArtwork ? <Pencil size={17} /> : <Plus size={17} />}
                {editingArtwork ? "Lưu thay đổi" : "Thêm tác phẩm"}
              </>
            )}
          </button>
        </div>
      </form>
    );
  }

  function renderArtworks() {
    return (
      <section className="admin-content-section">
        <div className="admin-page-heading">
          <div>
            <span className="admin-eyebrow">ARTWORK MANAGEMENT</span>
            <h1>Quản lý tác phẩm.</h1>
            <p>Quản lý và sắp xếp các tác phẩm đang được trưng bày.</p>
          </div>

          <button className="admin-add-button" onClick={openAddArtworkForm}>
            <Plus size={18} /> Thêm tác phẩm
          </button>
        </div>

        {showArtworkForm && renderArtworkForm()}

        <div className="admin-artwork-toolbar">
          <div className="admin-filter-list">
            <button
              className={activeTheme === "all" ? "active" : ""}
              onClick={() => setActiveTheme("all")}
            >
              Tất cả
            </button>

            {themeList.map((theme) => (
              <button
                key={theme.id}
                className={activeTheme === theme.id ? "active" : ""}
                onClick={() => setActiveTheme(theme.id)}
              >
                {theme.name}
              </button>
            ))}
          </div>

          <label className="admin-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Tìm tên tác phẩm hoặc tác giả..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </label>
        </div>

        <div className="admin-artwork-count">
          Hiển thị <strong>{filteredArtworks.length}</strong> tác phẩm
        </div>

        {artworksLoading && (
          <div className="admin-empty">
            <Images size={35} />
            <h3>Đang tải tác phẩm...</h3>
            <p>Đang kết nối với cơ sở dữ liệu.</p>
          </div>
        )}

        {!artworksLoading && artworkError && (
          <div className="admin-empty">
            <Images size={35} />
            <h3>Không thể tải tác phẩm</h3>
            <p>{artworkError}</p>
            <button className="admin-add-button" onClick={loadArtworks}>
              Thử lại
            </button>
          </div>
        )}

        {!artworksLoading && !artworkError && (
          <>
            <div className="admin-artwork-grid">
              {filteredArtworks.map((artwork) => (
                <article className="admin-artwork-card" key={artwork.id}>
                  <div className="admin-artwork-image">
                    <img
                      src={artwork.image}
                      alt={artwork.imageAlt || artwork.title}
                    />

                    <button
                      className="admin-delete-button"
                      title="Xóa tác phẩm"
                      aria-label={`Xóa ${artwork.title}`}
                      onClick={() => handleDeleteArtwork(artwork)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="admin-artwork-info">
                    <div>
                      <h3>{artwork.title}</h3>
                      <p>{artwork.author}</p>
                      <span>{artwork.themeName}</span>
                    </div>

                    <button
                      type="button"
                      className="admin-artwork-edit"
                      title="Chỉnh sửa tác phẩm"
                      aria-label={`Chỉnh sửa ${artwork.title}`}
                      onClick={() => openEditArtworkForm(artwork)}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredArtworks.length === 0 && (
              <div className="admin-empty">
                <Images size={35} />
                <h3>
                  {artworkList.length === 0
                    ? "Chưa có tác phẩm nào"
                    : "Không tìm thấy tác phẩm"}
                </h3>
                <p>
                  {artworkList.length === 0
                    ? "Nhấn “Thêm tác phẩm” để đăng tác phẩm đầu tiên."
                    : "Thử thay đổi từ khóa hoặc chủ đề đang chọn."}
                </p>
              </div>
            )}
          </>
        )}
      </section>
    );
  }

  // =========================
  // QUẢN LÝ CHỦ ĐỀ
  // =========================

  function resetThemeForm() {
    setShowThemeForm(false);
    setEditingTheme(null);
    setThemeName("");
    setThemeSubtitle("");
  }

  function openAddThemeForm() {
    setEditingTheme(null);
    setThemeName("");
    setThemeSubtitle("");
    setShowThemeForm(true);
  }

  function openEditThemeForm(theme) {
    setEditingTheme(theme);
    setThemeName(theme.name || "");
    setThemeSubtitle(theme.subtitle || "");
    setShowThemeForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Thêm mới hoặc cập nhật chủ đề
  async function handleSaveTheme(event) {
    event.preventDefault();

    if (!themeName.trim() || !themeSubtitle.trim()) {
      window.alert("Vui lòng nhập tên chủ đề và tên tiếng Anh.");
      return;
    }

    setThemeSaving(true);

    try {
      const isEditing = Boolean(editingTheme);

      const url = isEditing
        ? `${API_URL}/api/themes/${editingTheme.id}`
        : `${API_URL}/api/themes`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: themeName.trim(),
          subtitle: themeSubtitle.trim(),
        }),
      });

      const data = await readResponse(response);

      window.alert(
        data.message ||
          (isEditing ? "Cập nhật chủ đề thành công." : "Thêm chủ đề thành công.")
      );

      resetThemeForm();

      await loadThemes();
      await loadArtworks();
    } catch (error) {
      window.alert(error.message);
    } finally {
      setThemeSaving(false);
    }
  }

  // Xóa chủ đề
  async function handleDeleteTheme(theme) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa chủ đề "${theme.name}" không?\n\nChủ đề chỉ có thể xóa khi không còn tác phẩm nào thuộc chủ đề này.`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/api/themes/${theme.id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await readResponse(response);

      if (activeTheme === theme.id) {
        setActiveTheme("all");
      }

      window.alert(data.message || "Đã xóa chủ đề.");

      await loadThemes();
      await loadArtworks();
    } catch (error) {
      window.alert(error.message);
    }
  }

  function renderThemeForm() {
    return (
      <form className="admin-form-panel" onSubmit={handleSaveTheme}>
        <div className="admin-form-heading">
          <div>
            <h2>
              {editingTheme ? "Chỉnh sửa chủ đề" : "Thêm chủ đề mới"}
            </h2>
            <p>
              {editingTheme
                ? "Cập nhật tên chủ đề và tên tiếng Anh."
                : "Tạo một chủ đề mới cho phòng tranh."}
            </p>
          </div>

          <button
            type="button"
            className="admin-close-form"
            onClick={resetThemeForm}
            aria-label="Đóng"
            disabled={themeSaving}
          >
            <X size={19} />
          </button>
        </div>

        <label className="admin-field">
          <span>Tên chủ đề</span>
          <input
            value={themeName}
            onChange={(event) => setThemeName(event.target.value)}
            placeholder="Ví dụ: Tranh phong cảnh"
            maxLength={100}
            required
          />
        </label>

        <label className="admin-field">
          <span>Tên tiếng Anh / Phụ đề</span>
          <input
            value={themeSubtitle}
            onChange={(event) => setThemeSubtitle(event.target.value)}
            placeholder="Ví dụ: LANDSCAPE ART"
            maxLength={100}
            required
          />
        </label>

        <div className="admin-form-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={resetThemeForm}
            disabled={themeSaving}
          >
            Hủy
          </button>

          <button
            type="submit"
            className="admin-add-button"
            disabled={themeSaving}
          >
            {themeSaving ? (
              "Đang lưu..."
            ) : (
              <>
                {editingTheme ? <Pencil size={17} /> : <Plus size={17} />}
                {editingTheme ? "Lưu thay đổi" : "Thêm chủ đề"}
              </>
            )}
          </button>
        </div>
      </form>
    );
  }

  function renderThemes() {
    return (
      <section className="admin-content-section">
        <div className="admin-page-heading">
          <div>
            <span className="admin-eyebrow">THEME MANAGEMENT</span>
            <h1>Quản lý chủ đề.</h1>
            <p>
              Thêm, chỉnh sửa và quản lý các chủ đề nghệ thuật trong phòng tranh.
            </p>
          </div>

          <button
            className="admin-add-button"
            onClick={openAddThemeForm}
          >
            <Plus size={18} /> Thêm chủ đề
          </button>
        </div>

        {showThemeForm && renderThemeForm()}

        {themesLoading && (
          <div className="admin-empty">
            <Layers3 size={35} />
            <h3>Đang tải chủ đề...</h3>
            <p>Đang kết nối với cơ sở dữ liệu.</p>
          </div>
        )}

        {!themesLoading && themeError && (
          <div className="admin-empty">
            <Layers3 size={35} />
            <h3>Không thể tải chủ đề</h3>
            <p>{themeError}</p>
            <button className="admin-add-button" onClick={loadThemes}>
              Thử lại
            </button>
          </div>
        )}

        {!themesLoading && !themeError && (
          <>
            <div className="admin-artwork-count">
              Hiện có <strong>{themeList.length}</strong> chủ đề
            </div>

            <div className="admin-theme-grid">
              {themeList.map((theme, index) => {
                const count = artworkList.filter(
                  (artwork) => artwork.themeId === theme.id
                ).length;

                return (
                  <article className="admin-theme-card" key={theme.id}>
                    <div className="admin-theme-card-top">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <Layers3 size={21} />
                    </div>

                    <span className="admin-theme-subtitle">
                      {theme.subtitle}
                    </span>

                    <h2>{theme.name}</h2>
                    <p>{count} tác phẩm</p>

                    <div className="admin-theme-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTheme(theme.id);
                          setActivePage("artworks");
                        }}
                      >
                        Xem tác phẩm <ArrowUpRight size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditThemeForm(theme)}
                        aria-label={`Sửa chủ đề ${theme.name}`}
                        title="Sửa chủ đề"
                      >
                        <Pencil size={16} />
                        Sửa
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteTheme(theme)}
                        aria-label={`Xóa chủ đề ${theme.name}`}
                        title="Xóa chủ đề"
                      >
                        <Trash2 size={16} />
                        Xóa
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {themeList.length === 0 && (
              <div className="admin-empty">
                <Layers3 size={35} />
                <h3>Chưa có chủ đề nào</h3>
                <p>Nhấn “Thêm chủ đề” để tạo chủ đề đầu tiên.</p>
              </div>
            )}
          </>
        )}
      </section>
    );
  }

  // =========================
  // HỌC LIỆU GIÁO VIÊN
  // =========================

  function selectResourceFile(file) {
    if (!file) return;

    const extension = getExtension(file.name);

    if (!allowedResourceExtensions.includes(extension)) {
      window.alert(
        "Định dạng chưa được hỗ trợ. Chọn tài liệu Office, PDF, hình ảnh hoặc video MP4."
      );
      return;
    }

    setResourceFile(file);
  }

  async function handleAddResource(event) {
    event.preventDefault();

    if (!resourceTitle.trim() || !resourceFile) {
      window.alert("Vui lòng nhập tên học liệu và chọn tệp.");
      return;
    }

    setResourceSaving(true);
    setResourcesError("");

    try {
      const formData = new FormData();
      formData.append("title", resourceTitle.trim());
      formData.append("schoolClass", resourceClass);
      formData.append("file", resourceFile);

      const response = await fetch(`${API_URL}/api/resources`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await readResponse(response);

      setResources((previous) => [data.resource, ...previous]);
      setResourceTitle("");
      setResourceClass("6");
      setResourceFile(null);
      setShowResourceForm(false);

      if (resourceInputRef.current) {
        resourceInputRef.current.value = "";
      }
    } catch (error) {
      setResourcesError(error.message);
    } finally {
      setResourceSaving(false);
    }
  }

  async function handleDeleteResource(resource) {
    if (!window.confirm(`Bạn có chắc muốn xóa học liệu "${resource.title}" không?`)) {
      return;
    }

    setResourcesError("");

    try {
      const response = await fetch(`${API_URL}/api/resources/${resource.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      await readResponse(response);
      setResources((previous) =>
        previous.filter((item) => item.id !== resource.id)
      );
      if (previewResource?.id === resource.id) setPreviewResource(null);
    } catch (error) {
      setResourcesError(error.message);
    }
  }

  function getResourceIcon(resource) {
    if (resource.type === "image") return FileImage;
    if (resource.type === "video") return Film;
    if (resource.type === "pdf") return BookOpen;
    if ([".xls", ".xlsx"].includes(resource.extension)) return FileSpreadsheet;
    if ([".ppt", ".pptx"].includes(resource.extension)) return Presentation;
    return FileText;
  }

  function renderResources() {
    return (
      <section className="admin-content-section">
        <div className="admin-page-heading">
          <div>
            <span className="admin-eyebrow">TEACHER RESOURCES</span>
            <h1>Học liệu giáo viên.</h1>
            <p>Lưu trữ tài liệu giảng dạy và sắp xếp theo từng khối lớp.</p>
          </div>

          <button
            className="admin-add-button"
            onClick={() => setShowResourceForm((value) => !value)}
          >
            <Plus size={18} /> Thêm học liệu
          </button>
        </div>

        {showResourceForm && (
          <form className="admin-form-panel" onSubmit={handleAddResource}>
            <div className="admin-form-heading">
              <div>
                <h2>Thêm học liệu mới</h2>
                <p>
                  Tài liệu Office, PDF, hình ảnh hoặc video MP4 (tối đa 512MB).
                </p>
              </div>

              <button
                type="button"
                className="admin-close-form"
                onClick={() => setShowResourceForm(false)}
                aria-label="Đóng"
              >
                <X size={19} />
              </button>
            </div>

            <label className="admin-field">
              <span>Tên học liệu</span>
              <input
                value={resourceTitle}
                onChange={(event) => setResourceTitle(event.target.value)}
                placeholder="Ví dụ: Ôn tập học kì I..."
                maxLength={100}
              />
            </label>

            <label className="admin-field">
              <span>Lớp</span>
              <select
                value={resourceClass}
                onChange={(event) => setResourceClass(event.target.value)}
              >
                <option value="6">Lớp 6</option>
                <option value="7">Lớp 7</option>
                <option value="8">Lớp 8</option>
                <option value="9">Lớp 9</option>
              </select>
            </label>

            <div className="admin-field">
              <span>Tệp học liệu</span>

              <button
                type="button"
                className={`admin-dropzone ${resourceDragOver ? "drag-over" : ""}`}
                onClick={() => resourceInputRef.current?.click()}
                onDragOver={(event) => {
                  event.preventDefault();
                  setResourceDragOver(true);
                }}
                onDragLeave={() => setResourceDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setResourceDragOver(false);
                  selectResourceFile(event.dataTransfer.files?.[0]);
                }}
              >
                <UploadCloud size={30} />
                <strong>
                  {resourceFile
                    ? resourceFile.name
                    : "Thả tệp vào đây hoặc nhấn để chọn"}
                </strong>
                <small>Office, PDF, JPG, PNG, GIF, WEBP, MP4</small>
              </button>

              <input
                ref={resourceInputRef}
                type="file"
                accept={allowedResourceExtensions.join(",")}
                hidden
                onChange={(event) => selectResourceFile(event.target.files?.[0])}
              />

              {resourceFile && (
                <button
                  type="button"
                  className="admin-file-clear"
                  onClick={() => {
                    setResourceFile(null);
                    if (resourceInputRef.current) {
                      resourceInputRef.current.value = "";
                    }
                  }}
                >
                  Bỏ tệp đã chọn
                </button>
              )}
            </div>

            <div className="admin-form-actions">
              <button
                type="button"
                className="admin-secondary-button"
                onClick={() => setShowResourceForm(false)}
              >
                Hủy
              </button>

              <button
                type="submit"
                className="admin-add-button"
                disabled={resourceSaving}
              >
                <Plus size={17} />
                {resourceSaving ? "Đang tải lên..." : "Đăng học liệu"}
              </button>
            </div>
          </form>
        )}

        <div className="admin-resource-toolbar">
          <label className="admin-search">
            <Search size={16} />
            <input
              value={resourceSearch}
              onChange={(event) => setResourceSearch(event.target.value)}
              placeholder="Tìm học liệu theo tên..."
              aria-label="Tìm học liệu theo tên"
            />
          </label>

          <label className="admin-resource-filter">
            <span>Lọc định dạng</span>
            <select
              value={resourceType}
              onChange={(event) => setResourceType(event.target.value)}
              aria-label="Lọc học liệu theo định dạng"
            >
              {resourceTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {resourcesError && (
          <div className="admin-resource-error" role="alert">
            {resourcesError}
            <button type="button" onClick={loadResources}>
              Thử tải lại
            </button>
          </div>
        )}

        <p className="admin-resource-count">
          Hiển thị <strong>{filteredResources.length}</strong> / {resources.length} học liệu
        </p>

        {resourcesLoading ? (
          <div className="admin-resource-state" role="status">
            Đang tải danh sách học liệu...
          </div>
        ) : filteredResources.length > 0 ? (
          <div className="admin-resource-list">
            {filteredResources.map((resource) => {
              const ResourceIcon = getResourceIcon(resource);
              const canPreview =
                resource.type === "pdf" || resource.type === "image";
              const resourcePath = resource.relativePath.replace(
                /^import[\\/]/,
                ""
              );
              const pathParts = resourcePath.split(/[\\/]/);
              const folderPath =
                pathParts.length > 1
                  ? pathParts.slice(0, -1).join(" / ")
                  : "Tệp mới tải lên";

              return (
                <article className="admin-resource-item" key={resource.id}>
                  <div className={`admin-resource-file-icon ${resource.type}`}>
                    <ResourceIcon size={23} />
                  </div>

                  <div className="admin-resource-details">
                    <h3 title={resource.title}>{resource.title}</h3>
                    <p>
                      <span>{resource.extension.replace(".", "").toUpperCase()}</span>
                      <span>{formatFileSize(resource.sizeBytes)}</span>
                      {resource.schoolClass && (
                        <span>Lớp {resource.schoolClass}</span>
                      )}
                    </p>
                    <small title={resource.relativePath}>{folderPath}</small>
                    {!resource.available && (
                      <small className="admin-resource-unavailable">
                        Chưa có trên máy chủ · Chỉ còn bản lưu cục bộ
                      </small>
                    )}
                  </div>

                  {resource.available && canPreview && (
                    <button
                      className="admin-resource-action"
                      type="button"
                      onClick={() => setPreviewResource(resource)}
                      aria-label={`Xem trước ${resource.title}`}
                      title="Xem trước"
                    >
                      <Eye size={18} />
                    </button>
                  )}

                  {resource.available ? (
                    <a
                      className="admin-resource-download"
                      href={`${API_URL}${resource.downloadUrl}`}
                      aria-label={`Tải ${resource.title}`}
                      title="Tải xuống"
                    >
                      <Download size={18} />
                    </a>
                  ) : (
                    <button
                      className="admin-resource-action"
                      type="button"
                      disabled
                      aria-label={`${resource.title} chưa có trên máy chủ`}
                      title="Tệp chưa được lưu trên máy chủ"
                    >
                      <Download size={18} />
                    </button>
                  )}

                  <button
                    className="admin-resource-delete"
                    type="button"
                    onClick={() => handleDeleteResource(resource)}
                    disabled={!resource.available}
                    aria-label={`Xóa ${resource.title}`}
                    title={
                      resource.available
                        ? "Xóa học liệu"
                        : "Không thể xóa mục chỉ lưu cục bộ trên production"
                    }
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              );
            })}
          </div>
        ) : resources.length === 0 && !showResourceForm ? (
          <div className="admin-resource-empty">
            <BookOpen size={42} strokeWidth={1.3} />
            <h2>Không gian học liệu</h2>
            <p>
              Chưa có học liệu nào. Nhấn “Thêm học liệu” để tải tài liệu giảng dạy lên.
            </p>
          </div>
        ) : (
          <div className="admin-resource-state">
            Không tìm thấy học liệu phù hợp với tìm kiếm hoặc bộ lọc.
          </div>
        )}

        {previewResource && (
          <div
            className="admin-resource-preview-overlay"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setPreviewResource(null);
              }
            }}
          >
            <section
              className="admin-resource-preview"
              role="dialog"
              aria-modal="true"
              aria-label={`Xem trước ${previewResource.title}`}
            >
              <header>
                <div>
                  <h2>{previewResource.title}</h2>
                  <p>
                    {previewResource.extension.replace(".", "").toUpperCase()}
                    {" · "}
                    {formatFileSize(previewResource.sizeBytes)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewResource(null)}
                  aria-label="Đóng xem trước"
                >
                  <X size={20} />
                </button>
              </header>

              <div className="admin-resource-preview-body">
                {previewResource.type === "image" ? (
                  <img
                    src={`${API_URL}${previewResource.url}`}
                    alt={previewResource.title}
                  />
                ) : (
                  <iframe
                    src={`${API_URL}${previewResource.url}`}
                    title={`Xem trước ${previewResource.title}`}
                  />
                )}
              </div>
            </section>
          </div>
        )}
      </section>
    );
  }

  // =========================
  // TRANG TỔNG QUAN
  // =========================

  function renderHome() {
    return (
      <>
        <section className="admin-welcome">
          <div>
            <span className="admin-eyebrow">TEACHER WORKSPACE</span>
            <h1>Không gian quản trị.</h1>
            <p>
              Chào mừng trở lại với hệ thống quản lý Huỳnh Tấn Phát Gallery.
              Hãy chọn một khu vực để bắt đầu công việc của bạn.
            </p>
          </div>

          <div className="admin-welcome-decoration">
            <Images size={48} strokeWidth={1} />
            <span>ART & CREATIVITY</span>
          </div>
        </section>

        <section className="admin-overview">
          <div className="admin-overview-heading">
            <div>
              <span className="admin-eyebrow">QUẢN LÝ HỆ THỐNG</span>
              <h2>Bạn muốn làm gì hôm nay?</h2>
            </div>
          </div>

          <div className="admin-action-grid">
            <button
              className="admin-action-card"
              onClick={() => setActivePage("artworks")}
            >
              <div className="admin-action-icon"><Images size={27} /></div>
              <span className="admin-action-number">01 / ARTWORKS</span>
              <h3>Sửa tác phẩm</h3>
              <p>Xem bộ sưu tập, thêm ảnh mới và quản lý các tác phẩm nghệ thuật.</p>
              <span className="admin-action-link">
                Mở quản lý tác phẩm <ArrowUpRight size={17} />
              </span>
            </button>

            <button
              className="admin-action-card"
              onClick={() => setActivePage("themes")}
            >
              <div className="admin-action-icon"><Layers3 size={27} /></div>
              <span className="admin-action-number">02 / THEMES</span>
              <h3>Sửa chủ đề</h3>
              <p>Thêm, đổi tên và quản lý các chủ đề nghệ thuật.</p>
              <span className="admin-action-link">
                Mở quản lý chủ đề <ArrowUpRight size={17} />
              </span>
            </button>

            <button
              className="admin-action-card"
              onClick={() => setActivePage("resources")}
            >
              <div className="admin-action-icon"><BookOpen size={27} /></div>
              <span className="admin-action-number">03 / RESOURCES</span>
              <h3>Học liệu giáo viên</h3>
              <p>Lưu trữ tài liệu giảng dạy theo từng khối lớp.</p>
              <span className="admin-action-link">
                Mở học liệu <ArrowUpRight size={17} />
              </span>
            </button>
          </div>
        </section>

        <section className="admin-summary">
          <div>
            <span>TỔNG SỐ TÁC PHẨM</span>
            <strong>{artworkList.length}</strong>
          </div>
          <div>
            <span>CHỦ ĐỀ HIỆN CÓ</span>
            <strong>{themeList.length}</strong>
          </div>
          <div>
            <span>HỌC LIỆU ĐÃ THÊM</span>
            <strong>{resources.length}</strong>
          </div>
        </section>
      </>
    );
  }

  // =========================
  // GIAO DIỆN CHÍNH
  // =========================

  async function handleLogout() {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Không thể kết nối để đăng xuất:", error);
    } finally {
      window.location.href = "/login";
    }
  }

  return (
    <main className="admin-layout">
      <button
        className="admin-mobile-toggle"
        onClick={() => setMobileMenu(!mobileMenu)}
        aria-label="Mở menu quản trị"
      >
        {mobileMenu ? <X size={22} /> : <Menu size={22} />}
      </button>

      {mobileMenu && (
        <button
          className="admin-mobile-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Đóng menu"
        />
      )}

      <aside className={`admin-sidebar ${mobileMenu ? "open" : ""}`}>
        <Link className="admin-brand" to="/" aria-label="Về trang chủ">
          <div className="admin-brand-mark">HTP</div>
          <div>
            <strong>HUỲNH TẤN PHÁT</strong>
            <span>GALLERY ADMIN</span>
          </div>
        </Link>

        <div className="admin-sidebar-label">WORKSPACE</div>

        <nav className="admin-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={activePage === item.id ? "active" : ""}
                onClick={() => {
                  setActivePage(item.id);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} strokeWidth={1.7} />
                <span>{item.label}</span>
                {activePage === item.id && (
                  <ChevronRight size={16} className="admin-nav-arrow" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-teacher-profile">
            <div className="admin-avatar">D</div>
            <div>
              <strong>Dung</strong>
              <span>Giáo viên</span>
            </div>
          </div>

          <button className="admin-logout" onClick={handleLogout}>
            <LogOut size={17} /> Đăng xuất
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <span>HUỲNH TẤN PHÁT GALLERY</span>
            <p>{currentPage?.label || "Trang chủ"}</p>
          </div>

          <div className="admin-topbar-right">
            <span>TEACHER WORKSPACE</span>
            <div className="admin-topbar-avatar">D</div>
          </div>
        </header>

        <div className="admin-main-content">
          {activePage === "home" && renderHome()}
          {activePage === "artworks" && renderArtworks()}
          {activePage === "themes" && renderThemes()}
          {activePage === "resources" && renderResources()}
        </div>

        <footer className="admin-footer">
          HUỲNH TẤN PHÁT GALLERY
          <span>ART · CREATIVITY · EDUCATION</span>
        </footer>
      </div>
    </main>
  );
}

export default DashboardPage;
