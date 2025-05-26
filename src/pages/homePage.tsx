import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4 mb-4">🌌 Star Wars Encyclopedia</h1>
      <p className="lead mb-5">Utforska galaxens mest ikoniska karaktärer och filmer.</p>

      <div className="d-flex justify-content-center gap-4">
        <Link to="/people" className="btn btn-primary btn-lg">
          👤 Utforska karaktärer
        </Link>
        <Link to="/films" className="btn btn-warning btn-lg">
          🎬 Se filmer
        </Link>
      </div>
    </div>
  );
}