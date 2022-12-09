import React, { useEffect, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import ImageGallery from './components/ImageGallery';
import ImageDetailModal from './components/ImageDetailModal';
import { searchImages } from './api/nasaImages';

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [totalHits, setTotalHits] = useState(0);

  function runSearch(query) {
    setLoading(true);
    setError('');

    searchImages(query)
      .then(({ results, totalHits: hits }) => {
        setImages(results);
        setTotalHits(hits);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load images from the NASA archive');
        setLoading(false);
      });
  }

  useEffect(() => {
    runSearch('James Webb Space Telescope');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>James Webb Space Telescope Image Viewer</h1>
        <p>Browsing NASA's public image archive for JWST imagery</p>
      </header>

      <SearchBar onSearch={runSearch} />

      {!loading && !error && <p className="results-count">{totalHits.toLocaleString()} results found</p>}

      {error && <p className="error-message">{error}</p>}

      <ImageGallery images={images} loading={loading} onSelect={setSelectedImage} />

      {selectedImage && (
        <ImageDetailModal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
}

export default App;

// prep for review
