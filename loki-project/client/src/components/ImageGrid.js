import React from 'react';

const ImageGrid = ({ images, selectedImages, onToggleSelection }) => {
  if (!images || images.length === 0) {
    return <div className="no-results">No images found. Try a different search term.</div>;
  }

  return (
    <div className="image-grid">
      {images.map((image) => (
        <div
          key={image.id}
          className={`image-item ${selectedImages.includes(image.id) ? 'selected' : ''}`}
          onClick={() => onToggleSelection(image.id)}
        >
          <img src={image.thumb} alt={image.description || 'Unsplash image'} />
          <div className="image-checkbox-overlay">
            <input
              type="checkbox"
              checked={selectedImages.includes(image.id)}
              onChange={() => onToggleSelection(image.id)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
