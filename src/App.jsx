import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import ImageSearch from './components/ImageSearch';
import NotFound from './components/NotFound';

export default function App() {
  return (
    <div className="App">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<ImageSearch />} />
          {/* Kept for old links */}
          <Route path="/Pixxa" element={<ImageSearch />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
