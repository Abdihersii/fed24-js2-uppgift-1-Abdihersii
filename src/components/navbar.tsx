import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <Link to="/" className="navbar-brand fw-bold text-dark">
          ⭐ Star Wars Encyclopedia
        </Link>

        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="nav-link text-dark">
            🏠 Home
          </Link>
          <Link to="/people" className="nav-link text-dark">
            🧑‍🚀 People
          </Link>
          <Link to="/films" className="nav-link text-dark">
            🎬 Films
          </Link>
        </div>
      </div>
    </nav>
  );
}