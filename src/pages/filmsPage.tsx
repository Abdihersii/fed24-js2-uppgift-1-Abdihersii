import { useEffect, useState } from 'react';
import { getFilms } from '../services/swapiService';
import Pagination from '../components/pagination';
import { Link } from 'react-router-dom';
import { type FilmSummary } from '../types/film';

export default function FilmPage() {
  const [films, setFilms] = useState<FilmSummary[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [previous, setPrevious] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  async function fetchFilms(url?: string) {
    setLoading(true);
    setError(false);
    try {
      const data = await getFilms(url);
      console.log("getFilms response:", data);
  
      if (!data || !Array.isArray(data.data)) {
        throw new Error('Felaktig datastruktur');
      }
  
      setFilms(data.data);
      setNext(data.next_page_url);
      setPrevious(data.prev_page_url);
    } catch (err: unknown) {
      console.error('Fel vid hämtning av filmer:', err);
      setError(true);
      setFilms([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFilms();
  }, []);

  if (loading) return <p className="text-center">Laddar filmer...</p>;
  if (error) return <p className="text-danger text-center">Kunde inte ladda filmer.</p>;

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">Star Wars-filmer</h2>
      <div className="row">
        {films.map((film) => {
          const imageSrc = film.image_url;

          return (
            <div className="col-md-4 mb-4" key={film.id}>
              <div className="card h-100 shadow">
                <img
                  src={imageSrc}
                  alt={film.title}
                  className="card-img-top"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{film.title}</h5>
                  <p className="card-text">
                    <strong>Regissör:</strong> {film.director}<br />
                    <strong>Premiärdatum:</strong> {film.release_date}
                  </p>
                  <div className="mt-auto">
                    <Link to={`/films/${film.id}`} className="btn btn-primary w-100">
                      Visa mer
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Pagination next={next} previous={previous} onChangePage={fetchFilms} />
    </div>
  );
}