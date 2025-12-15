import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import './Modal.css';

const COVER_PRESETS = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=1200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1497206365907-0ff1630b0d12?w=1200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=300&fit=crop'
];

function CoverPhotoEdit({ onClose, onSave }) {
  const [selectedCover, setSelectedCover] = useState(COVER_PRESETS[0]);
  const [customUrl, setCustomUrl] = useState('');

  const handleSave = () => {
    onSave(customUrl || selectedCover);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Cover Photo</h2>
          <button className="modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          <div className="cover-preview">
            <img src={customUrl || selectedCover} alt="Cover preview" />
          </div>

          <div className="section">
            <h3>Choose a preset cover</h3>
            <div className="cover-grid">
              {COVER_PRESETS.map((cover, idx) => (
                <div
                  key={idx}
                  className={`cover-option ${(customUrl || selectedCover) === cover ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedCover(cover);
                    setCustomUrl('');
                  }}
                >
                  <img src={cover} alt={`Cover ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="section">
            <h3>Or use a custom URL</h3>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="button button-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="button button-primary" onClick={handleSave}>
            Save Cover Photo
          </button>
        </div>
      </div>
    </div>
  );
}

export default CoverPhotoEdit;
