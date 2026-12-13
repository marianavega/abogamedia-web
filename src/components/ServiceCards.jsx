export default function ServiceCards({ onOpenModal }) {
  return (
    <div className="container cards-row">
      <article className="pillar-card" onClick={() => onOpenModal('mediacion')}>
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          stroke="#284457"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 15C22 10.5817 17.9706 7 13 7C8.02944 7 4 10.5817 4 15C4 16.924 4.76472 18.6892 6.03947 20.0684L5 24L9.28695 22.4265C10.4366 22.8011 11.6901 23 13 23C17.9706 23 22 19.4183 22 15Z" />
          <path d="M22 14.5C26.4183 14.5 30 17.634 30 21.5C30 23.1835 29.3203 24.728 28.1871 25.9348L29.1111 29.375L25.3005 27.9982C24.2786 28.326 23.1643 28.5 22 28.5C18.3168 28.5 15.2156 26.3237 14.2837 23.356" />
        </svg>
        <h2>
          Mediación
          <br />
          Familiar
        </h2>
        <span className="pillar-hint">Ver alcances →</span>
      </article>

      <article className="pillar-card" onClick={() => onOpenModal('pensiones')}>
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          stroke="#284457"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 6H21L27 12V28C27 29.1046 26.1046 30 25 30H10C8.89543 30 8 29.1046 8 28V8C8 6.89543 8.89543 6 10 6Z" />
          <path d="M21 6V12H27" />
          <line x1="13" y1="17" x2="22" y2="17" />
          <line x1="13" y1="21" x2="22" y2="21" />
          <line x1="13" y1="25" x2="18" y2="25" />
        </svg>
        <h2>
          Pensiones
          <br />
          Efectivas
        </h2>
        <span className="pillar-hint">Ver alcances →</span>
      </article>

      <article className="pillar-card" onClick={() => onOpenModal('bienes')}>
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          stroke="#284457"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 17L18 7L30 17" />
          <path d="M9 15V28C9 28.5523 9.44772 29 10 29H26C26.5523 29 27 28.5523 27 28V15" />
          <path d="M15 29V21H21V29" />
        </svg>
        <h2>
          Bienes Raíces y
          <br />
          Corretaje
        </h2>
        <span className="pillar-hint">Ver alcances →</span>
      </article>
    </div>
  );
}