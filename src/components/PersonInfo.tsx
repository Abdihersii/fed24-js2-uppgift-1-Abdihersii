import { Link } from 'react-router-dom';
import type { PersonDetails as PersonDetailsType } from '../types/people';

type Props = {
  person: PersonDetailsType;
  onBack: () => void;
};

export default function PersonInfo({ person, onBack }: Props) {
  return (
    <div className="container my-5">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>⬅️ Tillbaka</button>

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
                  {person.films.map(film => (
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