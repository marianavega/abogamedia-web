import { TALLY_POPUP_ATTRS } from '../config/siteConfig';

export default function InfoModal({ data, onClose, onOpenBooking }) {
  if (!data) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <span className="modal-tag">{data.tag}</span>
        <h3>{data.title}</h3>

        {data.paragraphs?.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}

        {data.bullets && (
          <ul className="modal-list">
            {data.bullets.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {data.richBullets && (
          <ul className="modal-list">
            {data.richBullets.map((item, idx) => (
              <li key={idx}>
                <strong>{item.strong}</strong> {item.text}
              </li>
            ))}
          </ul>
        )}

        <div className="hero-buttons">
          <button
            type="button"
            className={data.primaryBtnStyle === 'gold' ? 'btn-gold' : 'btn-slate'}
            onClick={() => {
              onClose();
              onOpenBooking('cal');
            }}
          >
            {data.primaryActionLabel}
          </button>

          {data.secondaryTallyLabel && (
            <button
              type="button"
              className="btn-gold"
              onClick={onClose}
              {...TALLY_POPUP_ATTRS}
            >
              {data.secondaryTallyLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}