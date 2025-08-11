import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getFilm } from '../services/swapiService';
import { type FilmDetails} from '../types/film'; 

export default function FilmDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [film, setFilm] = useState<FilmDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (id) {
          const data = await getFilm(id);
          setFilm(data);
          setError(false);
        } else {
          setError(true);
        }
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

  return (
    <div className="container my-5">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>⬅️ Tillbaka</button>
  
      <div className="card shadow-lg">
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={film.image_url}
              alt={film.title}
              className="img-fluid rounded-start"
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h2 className="card-title">{film.title}</h2>
              <p className="card-text">
                <strong>Episode:</strong> {film.episode_id}<br />
                <strong>Director:</strong> {film.director}<br />
                <strong>Producer:</strong> {film.producer}<br />
                <strong>Release Date:</strong> {film.release_date}
              </p>
              <p>{film.opening_crawl}</p>
              <div className="mt-4">
                <h3>Karaktärer</h3>
                <ul>
                  {film.characters.map((char) => (
                    <li key={char.id}>
                      <Link to={`/people/${char.id}`}>{char.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
  
            </div>
          </div>
        </div>
      </div>
    </div>
  );}