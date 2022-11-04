import React, { useEffect, useState } from 'react';
import { getImageDetails } from '../api/nasaImages';

function pickBestUrl(urls) {
  const large = urls.find((url) => url.includes('~large'));
  const medium = urls.find((url) => url.includes('~medium'));
  return large || medium || urls[0];
}

function ImageDetailModal({ image, onClose }) {
  const [fullUrl, setFullUrl] = useState(null);

  useEffect(() => {
    let isMounted = true;

    getImageDetails(image.nasaId).then((urls) => {
      if (isMounted) {
        setFullUrl(pickBestUrl(urls));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [image.nasaId]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          Close
        </button>
        <img src={fullUrl || image.thumbnailUrl} alt={image.title} />
        <h2>{image.title}</h2>
        <p className="modal-date">{new Date(image.dateCreated).toDateString()}</p>
        <p className="modal-description">{image.description}</p>
      </div>
    </div>
  );
}

export default ImageDetailModal;

// refactor later
