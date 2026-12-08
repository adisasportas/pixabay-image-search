export const ALLOWED_QUERIES = ['cats', 'dogs'];
const MAX_RESULTS = 4;

/** Searches Pixabay photos. Throws if the API key is missing or the request fails. */
export async function searchImages(query, { signal } = {}) {
  const key = import.meta.env.REACT_APP_PIXABAY_KEY;
  if (!key) {
    throw new Error('Missing REACT_APP_PIXABAY_KEY - see README');
  }

  const params = new URLSearchParams({ key, q: query, image_type: 'photo' });
  const response = await fetch(`https://pixabay.com/api/?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`HTTP status ${response.status}`);
  }

  const data = await response.json();
  return (data.hits || []).slice(0, MAX_RESULTS);
}
