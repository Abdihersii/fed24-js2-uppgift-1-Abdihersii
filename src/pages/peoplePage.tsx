import { useEffect, useState } from 'react';
import { getPeople } from '../services/swapiService';
import Pagination from '../components/pagination';
import { Link } from 'react-router-dom';
import type { PersonListItem } from '../types/people';

export default function PeoplePage() {
  const [people, setPeople] = useState<PersonListItem[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [previous, setPrevious] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  async function fetchPeople(url?: string) {
    setLoading(true);
    setError(false);
    try {
      const data = await getPeople(url);
      console.log("getPeople response:", data);
  
      if (!data || !Array.isArray(data.data)) {
        throw new Error('Felaktig datastruktur');
      }
  
      setPeople(data.data);
      setNext(data.next_page_url);
      setPrevious(data.prev_page_url);
    } catch (err: unknown) {
      console.error('Fel vid hämtning av personer:', err);
      setError(true);
      setPeople([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPeople();
  }, []);

  if (loading) return <p className="text-center">Laddar...</p>;
  if (error) return <p className="text-danger text-center">Kunde inte ladda personer.</p>;

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">Star Wars-karaktärer</h2>
      <div className="row">
        {people.map((person) => (
          <div className="col-md-4 mb-4" key={person.id}>
            <div className="card h-100 shadow">
              <img
                src={person.image_url}
                alt={person.name}
                className="card-img-top"
                style={{ height: "300px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{person.name}</h5>
                <p className="card-text">
                  <strong>Födelseår:</strong> {person.birth_year}<br />
                  <strong>Ögonfärg:</strong> {person.eye_color}<br />
                  <strong>Hårfärg:</strong> {person.hair_color}
                </p>
                <div className="mt-auto">
                  <Link to={`/people/${person.id}`} className="btn btn-primary w-100">
                    Visa mer
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Pagination next={next} previous={previous} onChangePage={fetchPeople} />
    </div>
  );
}