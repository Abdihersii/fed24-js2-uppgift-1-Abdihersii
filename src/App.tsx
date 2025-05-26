import { Routes, Route, Navigate } from 'react-router-dom';
import navbar from './components/navbar';
import homePage from './pages/homePage';
import peoplePage from './pages/peoplePage';
import filmsPage from './pages/filmsPage';
import personDetails from './pages/personDetails';
import filmDetails from './pages/filmDetails';
import footer from './components/footer';

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <navbar />

      <main className="container flex-grow-1 py-4">
        <Routes>
          <Route path="/" element={<homePage />} />
          <Route path="/people" element={<peoplePage />} />
          <Route path="/people/:id" element={<personDetails />} />
          <Route path="/films" element={<filmsPage />} />
          <Route path="/films/:id" element={<filmDetails />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <footer />
    </div>
  );
}