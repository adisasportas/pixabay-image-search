import { searchImages } from './pixabayApi';

beforeEach(() => {
  vi.stubEnv('REACT_APP_PIXABAY_KEY', 'k');
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ hits: [1, 2, 3, 4, 5, 6].map((id) => ({ id })) }),
    })
  );
});

test('returns at most 4 images and encodes the query', async () => {
  expect(await searchImages('cats')).toHaveLength(4);
  expect(global.fetch.mock.calls[0][0]).toContain('q=cats');
});

test('throws without an API key', async () => {
  vi.stubEnv('REACT_APP_PIXABAY_KEY', '');
  await expect(searchImages('cats')).rejects.toThrow('REACT_APP_PIXABAY_KEY');
});
