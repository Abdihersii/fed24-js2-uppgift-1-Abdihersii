import { Link } from 'react-router-dom';
import type { PersonListItem } from '../types/people';

type Props = {
  person: PersonListItem;
};

export default function PersonCard({ person }: Props) {
  return (
    <div className="col-md-4 mb-4">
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
  );
}