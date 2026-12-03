import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./ArtworkLightbox.css";

function ArtworkLightbox({ artwork, onClose }) {
  const [isClosing, setIsClosing] = useState(false);

  const closeLightbox = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 180);
  }, [isClosing, onClose]);

  useEffect(() => {
    if (!artwork) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [artwork, closeLightbox]);

  if (!artwork) return null;

  return createPortal(
    <div
      className={`artwork-lightbox${isClosing ? " is-closing" : ""}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeLightbox();
      }}
    >
      <div
        className="artwork-lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Xem lớn ${artwork.title}`}
      >
        <button
          className="artwork-lightbox__close"
          type="button"
          onClick={closeLightbox}
          aria-label="Đóng cửa sổ xem ảnh"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="artwork-lightbox__image-wrap">
          <img src={artwork.image} alt={artwork.imageAlt} />
        </div>

        <div className="artwork-lightbox__details">
          <div>
            <h2>{artwork.title}</h2>
            <p>{artwork.author}</p>
          </div>
          <span>{artwork.themeName}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ArtworkLightbox;
