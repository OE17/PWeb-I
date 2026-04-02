import React, { useState, useCallback } from 'react';
import './Gallery.css';

/**
 * Gallery Component
 * Carrossel interativo com navegação por setas e thumbnails opcionais.
 * @param {Object} props
 * @param {Array} props.images - Array de {src} objects
 * @param {string} props.width - Largura (ex: "700px")
 * @param {string} props.height - Altura (ex: "570px")
 * @param {string} props.radius - Border radius (ex: "4px")
 * @param {boolean} props.showThumbs - Se mostra thumbnails
 * @param {string} props.className - Classe CSS adicional
 */
export default function Gallery({
  images = [],
  width = '100%',
  height = '500px',
  radius = '4px',
  showThumbs = false,
  className = '',
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(images.length - 1, prev + 1));
  }, [images.length]);

  if (!images.length) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === images.length - 1;

  return (
    <div className={`gallery ${className}`} style={{ maxWidth: width }}>
      {/* Main Image */}
      <div
        className="gallery__main"
        style={{ height, borderRadius: radius }}
      >
        <img
          src={images[currentIndex].src}
          alt={`Slide ${currentIndex + 1}`}
          className="gallery__image"
          style={{ borderRadius: radius }}
        />

        {/* Navigation Arrows */}
        <button
          className={`gallery__arrow gallery__arrow--prev ${isFirst ? 'gallery__arrow--disabled' : ''}`}
          onClick={goToPrev}
          disabled={isFirst}
          aria-label="Anterior"
          id="gallery-prev-btn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button
          className={`gallery__arrow gallery__arrow--next ${isLast ? 'gallery__arrow--disabled' : ''}`}
          onClick={goToNext}
          disabled={isLast}
          aria-label="Próximo"
          id="gallery-next-btn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Dots */}
        <div className="gallery__dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`gallery__dot ${index === currentIndex ? 'gallery__dot--active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      {showThumbs && (
        <div className="gallery__thumbs">
          {images.map((img, index) => (
            <button
              key={index}
              className={`gallery__thumb ${index === currentIndex ? 'gallery__thumb--active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Miniatura ${index + 1}`}
            >
              <img
                src={img.src}
                alt={`Thumbnail ${index + 1}`}
                className="gallery__thumb-image"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
