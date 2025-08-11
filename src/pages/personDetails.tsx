import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPerson } from '../services/swapiService';
import type { PersonDetails as PersonDetailsType } from '../types/people';

export default function PersonDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [person, setPerson] = useState<PersonDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPerson = async () => {
      setLoading(true);
      setError(false);
      try {
        if (!id) throw new Error('ID saknas');
        const data = await getPerson(id);
        setPerson(data);
      } catch (err: unknown) {
        console.error('Fel vid hämtning av person:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
  
    fetchPerson();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-warning" role="status" style={{ width: '4rem', height: '4rem' }}>
          <span className="visually-hidden">Laddar...</span>
        </div>
      </div>
    );
  }

  if (error || !person) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger fs-4">Kunde inte ladda personen. Försök igen senare.</p>
        <button className="btn btn-outline-secondary mt-2" onClick={() => navigate(-1)}>⬅️ Tillbaka</button>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>⬅️ Tillbaka</button>

      <div className="card shadow-lg">
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={person.image_url}
              alt={person.name}
              className="img-fluid rounded-start"
              style={{ height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h2 className="card-title">{person.name}</h2>
              <p className="card-text">
                <strong>Födelseår:</strong> {person.birth_year}<br />
                <strong>Längd:</strong> {person.height} cm<br />
                <strong>Vikt:</strong> {person.mass} kg<br />
                <strong>Hårfärg:</strong> {person.hair_color}<br />
                <strong>Hudfärg:</strong> {person.skin_color}<br />
                <strong>Ögonfärg:</strong> {person.eye_color}
              </p>
              <hr />
              <div>
                <strong>🎬 Filmer:</strong>
                <ul>
                  {person.films.map((film) => (
                    <li key={film.id}>
                      <Link to={`/films/${film.id}`}>{film.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}