import React from 'react';

function ImageGallery({ images, loading, onSelect }) {
  if (loading) {
    return <p className="status-message">Loading images...</p>;
  }

  if (images.length === 0) {
    return <p className="status-message">No images found</p>;
  }

  return (
    <div className="image-gallery">
      {images.map((image) => (
        <div key={image.nasaId} className="image-card" onClick={() => onSelect(image)}>
          <img src={image.thumbnailUrl} alt={image.title} loading="lazy" />
          <div className="image-card-title">{image.title}</div>
        </div>
      ))}
    </div>
  );
}

export default ImageGallery;

// WIP
