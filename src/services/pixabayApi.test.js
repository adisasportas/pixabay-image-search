import { searchImages } from './pixabayApi';

beforeEach(() => {
  process.env.REACT_APP_PIXABAY_KEY = 'k';
  global.fetch = jest.fn(() =>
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
  delete process.env.REACT_APP_PIXABAY_KEY;
  await expect(searchImages('cats')).rejects.toThrow('REACT_APP_PIXABAY_KEY');
});
