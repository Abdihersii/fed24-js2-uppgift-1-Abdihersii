import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'bg-dark navbar-dark' : 'bg-light navbar-light'} shadow mb-4`}>
      <div className="container-fluid">
        {/* Logga centrerad på små skärmar, vänster på större */}
        <Link to="/" className="navbar-brand fw-bold mx-auto mx-lg-0">
          Star Wars Encyclopedia
        </Link>

        {/* Hamburgarknapp */}
        <button
          ref={toggleButtonRef}
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menyn som öppnas/stängs */}
        <div className={`collapse navbar-collapse justify-content-center justify-content-lg-start ${isOpen ? 'show' : ''}`} id="navbarSupportedContent">
          <ul className="navbar-nav mb-2 mb-lg-0 gap-3">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/people" className="nav-link" onClick={() => setIsOpen(false)}>
                People
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/films" className="nav-link" onClick={() => setIsOpen(false)}>
                Films
              </Link>
            </li>
            <li className="nav-item d-flex align-items-center">
              <button
                onClick={() => {
                  toggleDarkMode();
                  setIsOpen(false);
                }}
                className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'}`}
                style={{ whiteSpace: 'nowrap' }}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={darkMode}
              >
                {darkMode ? 'Light mode' : 'Dark mode'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
