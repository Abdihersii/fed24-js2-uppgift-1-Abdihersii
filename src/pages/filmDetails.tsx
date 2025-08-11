import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFilm } from '../services/swapiService';
import type { FilmDetails } from '../types/film';
import FilmInfo from '../components/FilmInfo';

export default function FilmDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [film, setFilm] = useState<FilmDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        if (!id) throw new Error('ID saknas');
        const data = await getFilm(id);
        setFilm(data);
      } catch (err: unknown) {
        console.error('Fel vid hämtning av film:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <div className="spinner-border text-warning" role="status" style={{ width: '4rem', height: '4rem' }}>
          <span className="visually-hidden">Laddar...</span>
        </div>
      </div>
    );
  }

  if (error || !film) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger fs-4">Kunde inte ladda filmen. Försök igen senare.</p>
        <button className="btn btn-outline-secondary mt-2" onClick={() => navigate(-1)}>⬅️ Tillbaka</button>
      </div>
    );
  }

  return <FilmInfo film={film} onBack={() => navigate(-1)} />;
}