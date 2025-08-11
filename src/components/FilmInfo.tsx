import { Link } from 'react-router-dom';
import type { FilmDetails } from '../types/film';

type Props = {
  film: FilmDetails;
  onBack: () => void;
};

export default function FilmInfo({ film, onBack }: Props) {
  return (
    <div className="container my-5">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>⬅️ Tillbaka</button>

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
                <strong>Regissör:</strong> {film.director}<br />
                <strong>Producent:</strong> {film.producer}<br />
                <strong>Premiärdatum:</strong> {film.release_date}
              </p>
              <p>{film.opening_crawl}</p>
              <div className="mt-4">
                <h3>Karaktärer</h3>
                <ul>
                  {film.characters.map(char => (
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
  );
}