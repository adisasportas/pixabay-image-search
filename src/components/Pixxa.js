import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from "../css/Pixxa.module.css";

const ALLOWED = ['cats', 'dogs'];

function Pixxa() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('s') || '').toLowerCase();
  const [input, setInput] = useState(query);
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!ALLOWED.includes(query)) {
      setImages([]);
      return;
    }

    const key = process.env.REACT_APP_PIXABAY_KEY;
    if (!key) {
      setError('Missing REACT_APP_PIXABAY_KEY - see README');
      return;
    }

    let cancelled = false;
    setError(null);
    fetch(`https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(query)}&image_type=photo`)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP status ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (!cancelled) setImages((data.hits || []).slice(0, 4));
      })
      .catch(err => {
        if (!cancelled) setError(`Failed to load images: ${err.message}`);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const value = input.trim().toLowerCase();
    if (ALLOWED.includes(value)) {
      // Updates the URL (?s=cats) without reloading the page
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
          <a href={img.largeImageURL} target="_blank" rel="noreferrer" key={img.id} className={styles.imageLink}>
            <img src={img.webformatURL} alt={img.tags || query} className={styles.image} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Pixxa;
