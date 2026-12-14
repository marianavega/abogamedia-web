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
          <img scr="/logo.png" alt="abogamedia.cl" />       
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