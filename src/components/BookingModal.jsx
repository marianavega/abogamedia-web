import { SITE_CONFIG, getWhatsAppUrl, TALLY_POPUP_ATTRS } from '../config/siteConfig';

export default function BookingModal({ isOpen, activeTab, onSwitchTab, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card wide">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <span className="modal-tag">Online · Presencial en Somos Prevalece</span>
        <h3>Agenda tu orientación o escríbenos</h3>

        <div className="tabs-bar">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'cal' ? 'active' : ''}`}
            onClick={() => onSwitchTab('cal')}
          >
            1. Reserva de hora (Cal.com)
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'correo' ? 'active' : ''}`}
            onClick={() => onSwitchTab('correo')}
          >
            2. Enviar consulta por correo
          </button>
        </div>

        {activeTab === 'cal' ? (
          <div>
            <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>
              Selecciona día, horario y modalidad (Google Meet o Presencial en Somos Prevalece):
            </p>
            <div
              style={{
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(137,158,134,0.4)',
                background: '#fff',
              }}
            >
              <iframe
                src={SITE_CONFIG.calEmbedUrl}
                width="100%"
                height="430"
                frameBorder="0"
                title="Agendar orientación en Cal.com"
              />
            </div>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '0.9rem', marginBottom: '14px' }}>
              Completa tus datos en nuestro formulario breve y tu consulta llegará directamente al correo de Carolina:
            </p>
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid rgba(137,158,134,0.45)',
                borderRadius: '10px',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <button
                type="button"
                className="btn-gold"
                onClick={onClose}
                style={{ marginBottom: '12px' }}
                {...TALLY_POPUP_ATTRS}
              >
                Abrir formulario de consulta
              </button>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 0 }}>
                También puedes escribirnos directo por{' '}
                <a
                  href={getWhatsAppUrl('Hola Carolina, quisiera hacer una consulta desde abogamedia.cl')}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--primary)', fontWeight: 600 }}
                >
                  WhatsApp
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}