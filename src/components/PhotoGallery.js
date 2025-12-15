import React, { useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './PhotoGallery.css';

function PhotoGallery({ photos }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedPhoto(photos[index]);
  };

  if (photos.length === 0) {
    return (
      <div className="photo-gallery empty">
        <p>No photos yet</p>
      </div>
    );
  }

  return (
    <>
      <div className="photo-gallery">
        <div className="photos-grid">
          {photos.map((photo, idx) => (
            <div
              key={idx}
              className="photo-item"
              onClick={() => openLightbox(idx)}
              role="button"
              tabIndex={0}
            >
              <img src={photo} alt={`Photo ${idx + 1}`} />
              <div className="photo-overlay">View</div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="lightbox-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
            >
              <FiX size={24} />
            </button>

            <button className="lightbox-nav lightbox-prev" onClick={handlePrevious}>
              <FiChevronLeft size={32} />
            </button>

            <img
              src={photos[currentIndex]}
              alt="Lightbox"
              className="lightbox-image"
            />

            <button className="lightbox-nav lightbox-next" onClick={handleNext}>
              <FiChevronRight size={32} />
            </button>

            <div className="lightbox-counter">
              {currentIndex + 1} / {photos.length}
            </div>

            <div className="lightbox-thumbnails">
              {photos.map((photo, idx) => (
                <img
                  key={idx}
                  src={photo}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`thumbnail ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default PhotoGallery;
