export default function HeroVisual() {
  return (
    <div className="hero-visual">
      <svg
        viewBox="0 0 600 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Espacio luminoso y cálido de diálogo"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="600" y2="470" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECEAE2" />
            <stop offset="100%" stopColor="#D9D4C7" />
          </linearGradient>
          <linearGradient id="sunBeam" x1="110" y1="40" x2="480" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="woodTop" x1="140" y1="240" x2="470" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DFC39D" />
            <stop offset="100%" stopColor="#C49F6E" />
          </linearGradient>
        </defs>
        <rect width="600" height="470" fill="url(#wallGrad)" />
        <rect x="68" y="34" width="145" height="210" rx="4" fill="#F8F7F2" stroke="#C8C3B6" strokeWidth="4" />
        <line x1="140" y1="34" x2="140" y2="244" stroke="#C8C3B6" strokeWidth="4" />
        <line x1="68" y1="138" x2="213" y2="138" stroke="#C8C3B6" strokeWidth="4" />
        <polygon points="68,34 213,34 540,390 120,470" fill="url(#sunBeam)" />
        <path d="M225 225 C225 190, 295 190, 295 225" stroke="#B68F5E" strokeWidth="10" strokeLinecap="round" />
        <path d="M350 225 C350 190, 420 190, 420 225" stroke="#B68F5E" strokeWidth="10" strokeLinecap="round" />
        <rect x="175" y="295" width="14" height="155" rx="4" fill="#A67E4E" />
        <rect x="425" y="295" width="14" height="155" rx="4" fill="#9A7345" />
        <rect x="305" y="325" width="15" height="145" rx="4" fill="#B58C5A" />
        <polygon points="145,285 320,238 495,280 322,334" fill="url(#woodTop)" />
        <polygon points="145,285 322,334 322,348 145,298" fill="#B68E5C" />
        <polygon points="322,334 495,280 495,294 322,348" fill="#9E7748" />
        <ellipse cx="362" cy="272" rx="18" ry="6" fill="#B28C5C" opacity="0.45" />
        <rect x="348" y="250" width="24" height="21" rx="5" fill="#F4F2EC" stroke="#D2CCC0" strokeWidth="1.5" />
        <path d="M372 255 C380 255, 380 266, 372 266" stroke="#D2CCC0" strokeWidth="2.5" fill="none" />
        <path d="M135 320 C135 280, 215 280, 215 320" stroke="#C59E6D" strokeWidth="11" strokeLinecap="round" />
        <rect x="148" y="320" width="11" height="140" rx="4" fill="#B18958" />
        <rect x="198" y="335" width="11" height="135" rx="4" fill="#B18958" />
        <path d="M405 325 C405 282, 490 282, 490 325" stroke="#B68E5C" strokeWidth="11" strokeLinecap="round" />
        <rect x="420" y="325" width="11" height="140" rx="4" fill="#9E7748" />
        <rect x="472" y="315" width="11" height="145" rx="4" fill="#9E7748" />
      </svg>
    </div>
  );
}