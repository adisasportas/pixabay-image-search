import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  process.env.REACT_APP_PIXABAY_KEY = 'test-key';
  window.history.pushState({}, '', '/');
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          hits: [{ id: 1, tags: 'cute cat', webformatURL: 'a.jpg', largeImageURL: 'a-big.jpg' }],
        }),
    })
  );
});

test('searching for cats shows images without reloading the page', async () => {
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/cats or dogs/i), { target: { value: 'Cats' } });
  fireEvent.click(screen.getByText('Search'));
  expect(await screen.findByAltText('cute cat')).toBeInTheDocument();
  expect(window.location.search).toBe('?s=cats');
  expect(global.fetch.mock.calls[0][0]).toContain('q=cats');
});

test('other searches are rejected', () => {
  window.alert = jest.fn();
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/cats or dogs/i), { target: { value: 'birds' } });
  fireEvent.click(screen.getByText('Search'));
  expect(window.alert).toHaveBeenCalled();
  expect(global.fetch).not.toHaveBeenCalled();
});
