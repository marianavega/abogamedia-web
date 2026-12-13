import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroVisual from './components/HeroVisual';
import ServiceCards from './components/ServiceCards';
import FooterProcess from './components/FooterProcess';
import InfoModal from './components/InfoModal';
import BookingModal from './components/BookingModal';
import { MODALS_CONTENT } from './data/modalsContent';
import { getWhatsAppUrl } from './config/siteConfig';

export default function App() {
  const [activeInfoModal, setActiveInfoModal] = useState(null);
  const [bookingState, setBookingState] = useState({ open: false, tab: 'cal' });

  const closeAllModals = () => {
    setActiveInfoModal(null);
    setBookingState((prev) => ({ ...prev, open: false }));
  };

  const openInfoModal = (key) => {
    closeAllModals();
    setActiveInfoModal(key);
  };

  const openBookingModal = (tab = 'cal') => {
    closeAllModals();
    setBookingState({ open: true, tab });
  };

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="page-shell">
      <Navbar
        onOpenModal={openInfoModal}
        onCloseModals={closeAllModals}
        onOpenBooking={openBookingModal}
      />

      <main className="main-stage">
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">
              Acuerdos claros,
              <br />
              diálogo sin
              <br />
              desgaste
            </h1>
            <p className="hero-subtitle">
              Carolina Beltrán · Abogada y Mediadora Familiar · En alianza con Somos Prevalece
            </p>
            <div className="hero-buttons">
              <button
                type="button"
                className="btn-slate"
                onClick={() => openInfoModal('proceso')}
              >
                Conocer cómo funciona
              </button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-inline"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <HeroVisual />
        </div>

        <ServiceCards onOpenModal={openInfoModal} />
      </main>

      <FooterProcess onOpenModal={openInfoModal} />

      <InfoModal
        data={activeInfoModal ? MODALS_CONTENT[activeInfoModal] : null}
        onClose={() => setActiveInfoModal(null)}
        onOpenBooking={openBookingModal}
      />

      <BookingModal
        isOpen={bookingState.open}
        activeTab={bookingState.tab}
        onSwitchTab={(tab) => setBookingState((prev) => ({ ...prev, tab }))}
        onClose={() => setBookingState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}