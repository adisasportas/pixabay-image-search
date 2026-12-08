import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ALLOWED_QUERIES, searchImages } from '../services/pixabayApi';
import styles from '../css/ImageSearch.module.css';

export default function ImageSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('s') || '').toLowerCase();
  const [input, setInput] = useState(query);
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);
    if (!ALLOWED_QUERIES.includes(query)) {
      setImages([]);
      return undefined;
    }

    const controller = new AbortController();
    searchImages(query, { signal: controller.signal })
      .then(setImages)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(`Failed to load images: ${err.message}`);
      });

    // Cancel the request if the query changes before it finishes
    return () => controller.abort();
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const value = input.trim().toLowerCase();
    if (ALLOWED_QUERIES.includes(value)) {
      setSearchParams({ s: value });
    } else {
      alert("Please search for 'cats' or 'dogs' only.");
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search for images (cats or dogs only)"
        />
        <button type="submit">Search</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className={styles.imageContainer}>
        {images.map((img) => (
          <a
            key={img.id}
            href={img.largeImageURL}
            target="_blank"
            rel="noreferrer"
            className={styles.imageLink}
          >
            <img src={img.webformatURL} alt={img.tags || query} className={styles.image} />
          </a>
        ))}
      </div>
    </div>
  );
}
