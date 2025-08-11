import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPerson } from '../services/swapiService';
import type { PersonDetails as PersonDetailsType } from '../types/people';
import PersonInfo from '../components/PersonInfo';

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
        <div
          className="spinner-border text-warning"
          role="status"
          style={{ width: '4rem', height: '4rem' }}
        >
          <span className="visually-hidden">Laddar...</span>
        </div>
      </div>
    );
  }

  if (error || !person) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger fs-4">Kunde inte ladda personen. Försök igen senare.</p>
        <button className="btn btn-outline-secondary mt-2" onClick={() => navigate(-1)}>
          ⬅️ Tillbaka
        </button>
      </div>
    );
  }

  return <PersonInfo person={person} onBack={() => navigate(-1)} />;
}