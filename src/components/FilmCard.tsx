import { Link } from 'react-router-dom';
import type { FilmSummary } from '../types/film';

type Props = {
  film: FilmSummary;
};

export default function FilmCard({ film }: Props) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow">
        <img
          src={film.image_url}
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
}