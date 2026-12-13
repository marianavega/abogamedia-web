import { getWhatsAppUrl, TALLY_POPUP_ATTRS } from '../config/siteConfig';

export default function FooterProcess({ onOpenModal }) {
  return (
    <div className="bottom-stack">
      <div className="process-strip">
        <div className="container process-grid">
          <div className="process-step" onClick={() => onOpenModal('proceso')}>
            1. Orientación inicial
          </div>
          <div className="process-step" onClick={() => onOpenModal('proceso')}>
            2. Sesiones de diálogo
          </div>
          <div className="process-step" onClick={() => onOpenModal('proceso')}>
            3. Acuerdo con respaldo legal
          </div>
        </div>
      </div>

      <footer className="footer-strip">
        <span>abogamedia.cl · Online y presencial</span>
        <button type="button" {...TALLY_POPUP_ATTRS}>
          Formulario de correo
        </button>
        <a
          href={getWhatsAppUrl('Hola Carolina, vengo desde abogamedia.cl')}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp directo
        </a>
      </footer>
    </div>
  );
}