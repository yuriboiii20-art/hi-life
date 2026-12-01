import React from 'react';

/**
 * Vector logos strictly for the vehicle brands present in the official Hi-Life Excel price list.
 */
export function BrandLogo({ brandId, className = "w-20 h-20" }) {
  switch (brandId) {
    case 'maruti-suzuki':
      return (
        <svg viewBox="0 0 100 80" className={className} fill="currentColor">
          <path d="M72 16 L34 16 C30 16, 26 20, 26 24 C26 28, 30 32, 34 32 L64 36 C72 37, 76 43, 76 49 C76 56, 70 62, 62 62 L22 62 L28 52 L62 52 C65 52, 67 50, 67 48 C67 46, 65 44, 62 44 L32 40 C24 39, 20 33, 20 27 C20 20, 26 14, 34 14 L78 14 Z" />
        </svg>
      );

    case 'hyundai':
      return (
        <svg viewBox="0 0 120 70" className={className} fill="currentColor">
          <ellipse cx="60" cy="35" rx="54" ry="28" fill="none" stroke="currentColor" strokeWidth="4" transform="rotate(-8 60 35)" />
          <path d="M42 22 L40 48 L46 48 L47 38 L72 38 L73 48 L79 48 L81 22 L75 22 L74 32 L49 32 L48 22 Z" transform="skewX(-16)" />
        </svg>
      );

    case 'tata':
      return (
        <svg viewBox="0 0 110 70" className={className}>
          <ellipse cx="55" cy="35" rx="50" ry="30" fill="#0066B3" />
          <path d="M30 22 C45 22, 52 35, 52 50 C48 38, 42 30, 30 28 Z" fill="#fff" />
          <path d="M80 22 C65 22, 58 35, 58 50 C62 38, 68 30, 80 28 Z" fill="#fff" />
          <rect x="52" y="24" width="6" height="26" fill="#fff" rx="2" />
        </svg>
      );

    case 'mahindra':
      return (
        <svg viewBox="0 0 100 80" className={className} fill="currentColor">
          <path d="M22 60 L45 20 C48 15, 52 15, 55 20 L78 60 L68 60 L50 28 L32 60 Z" />
          <path d="M44 60 L50 48 L56 60 Z" />
          <text x="50" y="74" fontSize="9" fontWeight="900" letterSpacing="1" fontFamily="sans-serif" textAnchor="middle">MAHINDRA</text>
        </svg>
      );

    case 'toyota':
      return (
        <svg viewBox="0 0 120 80" className={className} fill="none" stroke="currentColor" strokeWidth="4.5">
          <ellipse cx="60" cy="40" rx="55" ry="35" />
          <ellipse cx="60" cy="32" rx="35" ry="14" />
          <ellipse cx="60" cy="45" rx="14" ry="26" />
        </svg>
      );

    case 'honda':
      return (
        <svg viewBox="0 0 100 80" className={className} fill="currentColor">
          <path d="M15 10 C15 5, 85 5, 85 10 L80 72 C80 77, 20 77, 20 72 Z" fill="none" stroke="currentColor" strokeWidth="3.5" rx="10" />
          <path d="M30 18 L34 68 L42 68 L42 44 L58 44 L58 68 L66 68 L70 18 L62 18 L60 36 L40 36 L38 18 Z" />
        </svg>
      );

    case 'kia':
      return (
        <svg viewBox="0 0 110 40" className={className} fill="currentColor">
          <path d="M12 32 L12 8 L22 8 L22 17 L30 8 L42 8 L32 20 L44 32 L31 32 L22 21 L22 32 Z" />
          <path d="M47 32 L47 8 L57 8 L57 32 Z" />
          <path d="M63 32 L75 8 L87 8 L99 32 L87 32 L84 25 L78 25 L75 32 Z M81 18 L83 21 L79 21 Z" />
        </svg>
      );

    case 'ford':
      return (
        <svg viewBox="0 0 120 60" className={className}>
          <ellipse cx="60" cy="30" rx="56" ry="26" fill="#002C6C" stroke="#B0C4DE" strokeWidth="2.5" />
          <ellipse cx="60" cy="30" rx="52" ry="22" fill="none" stroke="#fff" strokeWidth="1" />
          <text x="60" y="38" fill="#fff" fontSize="24" fontStyle="italic" fontWeight="bold" fontFamily="serif" textAnchor="middle">Ford</text>
        </svg>
      );

    case 'renault':
      return (
        <svg viewBox="0 0 80 100" className={className} fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="miter">
          <polygon points="40,10 70,50 40,90 10,50" />
          <polygon points="40,28 55,50 40,72 25,50" strokeWidth="3" />
        </svg>
      );

    case 'nissan-datsun':
      return (
        <svg viewBox="0 0 120 70" className={className} fill="currentColor">
          <circle cx="60" cy="35" r="28" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="8" y="25" width="104" height="20" fill="#fff" stroke="currentColor" strokeWidth="2.5" rx="3" />
          <text x="60" y="39" fontSize="11" fontWeight="900" letterSpacing="1.5" fontFamily="sans-serif" textAnchor="middle">NISSAN</text>
        </svg>
      );

    case 'volkswagen-skoda':
      return (
        <svg viewBox="0 0 140 70" className={className}>
          {/* VW Emblem */}
          <circle cx="40" cy="35" r="26" fill="#001E50" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="40" cy="35" r="23" fill="none" stroke="#fff" strokeWidth="1.5" />
          <path d="M28 21 L35 37 L40 27 L45 37 L52 21 L48 21 L43 32 L40 25 L37 32 L32 21 Z" fill="#fff" />
          <path d="M26 32 L36 50 L40 43 L44 50 L54 32 L50 32 L43 45 L40 39 L37 45 L30 32 Z" fill="#fff" />
          {/* Skoda Emblem */}
          <circle cx="100" cy="35" r="25" fill="none" stroke="#2D8C3C" strokeWidth="3.5" />
          <path d="M95 21 C102 21, 110 26, 112 32 L101 34 C99 30, 96 28, 92 28 Z" fill="#2D8C3C" />
          <path d="M85 43 L114 36 L104 41 L97 49 Z" fill="#2D8C3C" />
        </svg>
      );

    case 'mg':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="#8B0000" stroke="#C0C0C0" strokeWidth="4" />
          <polygon points="50,12 82,31 82,69 50,88 18,69 18,31" fill="none" stroke="#fff" strokeWidth="1.5" />
          <text x="50" y="58" fill="#fff" fontSize="30" fontWeight="900" fontFamily="serif" textAnchor="middle">MG</text>
        </svg>
      );

    case 'chevrolet':
      return (
        <svg viewBox="0 0 120 60" className={className}>
          <polygon
            points="10,24 42,24 45,14 75,14 78,24 110,24 104,36 78,36 75,46 45,46 42,36 16,36"
            fill="#D4AF37"
            stroke="#78716c"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="16,27 45,27 48,18 72,18 75,27 104,27 100,33 75,33 72,42 48,42 45,33 20,33"
            fill="#EAB308"
          />
        </svg>
      );

    case 'audi':
      return (
        <svg viewBox="0 0 100 50" className={className} fill="none" stroke="currentColor" strokeWidth="2.8">
          <circle cx="20" cy="25" r="14" />
          <circle cx="40" cy="25" r="14" />
          <circle cx="60" cy="25" r="14" />
          <circle cx="80" cy="25" r="14" />
        </svg>
      );

    case 'citroen':
      return (
        <svg viewBox="0 0 100 80" className={className} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 30 L50 12 L78 30" />
          <path d="M22 55 L50 37 L78 55" />
        </svg>
      );

    case 'fiat':
      return (
        <svg viewBox="0 0 90 90" className={className}>
          <circle cx="45" cy="45" r="38" fill="#991B1B" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="45" cy="45" r="32" fill="none" stroke="#fff" strokeWidth="1.5" />
          <text x="45" y="53" fill="#fff" fontSize="22" fontWeight="900" fontFamily="serif" letterSpacing="2" textAnchor="middle">FIAT</text>
        </svg>
      );

    case 'jeep-mitsubishi':
      return (
        <svg viewBox="0 0 130 65" className={className}>
          {/* Jeep Wordmark */}
          <text x="36" y="40" fill="currentColor" fontSize="22" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">Jeep</text>
          {/* Mitsubishi Three Diamonds */}
          <g fill="#DC2626" transform="translate(76, 10)">
            <polygon points="22,2 30,16 22,28 14,16" />
            <polygon points="22,28 38,28 46,42 30,42" />
            <polygon points="22,28 6,28 -2,42 14,42" />
          </g>
        </svg>
      );

    case 'special-utility':
      return (
        <svg viewBox="0 0 110 70" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="18" width="62" height="34" rx="6" />
          <path d="M78 26 L92 26 L98 38 L98 52 L78 52 Z" />
          <circle cx="34" cy="54" r="6" fill="currentColor" />
          <circle cx="84" cy="54" r="6" fill="currentColor" />
          <line x1="26" y1="30" x2="66" y2="30" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 60" className={className} fill="currentColor">
          <text x="50" y="35" fontSize="14" fontWeight="bold" textAnchor="middle">HI-LIFE</text>
        </svg>
      );
  }
}
