import { useState, useEffect, useRef } from 'react';

export default function Navbar({ onOpenModal, onCloseModals, onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleNavAction = (action) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header ref={headerRef}>
      <div className="container nav-bar">
        <a
          href="#inicio"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavAction(onCloseModals);
          }}
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="#899E86"
              strokeWidth="3.5"
              strokeDasharray="110 40"
              strokeLinecap="round"
            />
            <path
              d="M35 16C25.6112 16 18 23.6112 18 33C18 42.3888 25.6112 50 35 50"
              stroke="#284457"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <circle cx="32" cy="33" r="4.5" fill="#284457" />
          </svg>
          <span className="brand-name">abogamedia.cl</span>
        </a>

        <div className="nav-right">
          <ul className="nav-links">
            <li>
              <button type="button" onClick={onCloseModals}>
                Inicio
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenModal('mediacion')}>
                Mediación
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenModal('servicios')}>
                Servicios
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenModal('sobreMi')}>
                Sobre mí
              </button>
            </li>
          </ul>

          <button
            type="button"
            className="btn-gold"
            onClick={() => handleNavAction(() => onOpenBooking('cal'))}
          >
            Agendar orientación
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </div>

      {/* Menú desplegable exclusivo para teléfonos */}
      <nav
        className={`mobile-dropdown ${mobileOpen ? 'open' : ''}`}
        aria-label="Menú móvil"
      >
        <button type="button" onClick={() => handleNavAction(onCloseModals)}>
          <span>Inicio</span>
          <span>→</span>
        </button>
        <button
          type="button"
          onClick={() => handleNavAction(() => onOpenModal('mediacion'))}
        >
          <span>Mediación</span>
          <span>→</span>
        </button>
        <button
          type="button"
          onClick={() => handleNavAction(() => onOpenModal('servicios'))}
        >
          <span>Servicios</span>
          <span>→</span>
        </button>
        <button
          type="button"
          onClick={() => handleNavAction(() => onOpenModal('sobreMi'))}
        >
          <span>Sobre mí</span>
          <span>→</span>
        </button>
      </nav>
    </header>
  );
}