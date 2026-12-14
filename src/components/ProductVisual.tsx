import React, { useState } from 'react';
import { VisualKind } from '../types';

interface ProductVisualProps {
  kind: VisualKind;
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  kind,
  src,
  alt,
  className = '',
  imgClassName = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (kind === 'image' && src && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F5F2EA] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#F7F4EC] via-[#F2EDE1] to-[#EAE2D0] ${className}`}
    >
      <GeometricBackdrop />
      <div className="relative z-10 w-3/4 h-3/4 flex items-center justify-center">
        {renderVectorArt(kind)}
      </div>
    </div>
  );
};

function GeometricBackdrop() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-[0.14] text-[#C89B3C]"
      viewBox="0 0 200 150"
      fill="none"
    >
      <circle cx="100" cy="75" r="56" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" />
      <polygon points="100,14 118,57 161,75 118,93 100,136 82,93 39,75 82,57" stroke="currentColor" strokeWidth="0.7" />
      <rect x="64" y="39" width="72" height="72" stroke="currentColor" strokeWidth="0.6" transform="rotate(45 100 75)" />
    </svg>
  );
}

function renderVectorArt(kind: VisualKind) {
  switch (kind) {
    case 'quran-set':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <path d="M38 112 L90 88 L142 112 L130 120 L90 101 L50 120 Z" fill="#6E4726" />
          <path d="M46 108 L90 86 L134 108" stroke="#C89B3C" strokeWidth="1.5" />
          <rect x="48" y="30" width="84" height="62" rx="4" fill="#0B1E33" stroke="#C89B3C" strokeWidth="2.5" />
          <rect x="56" y="37" width="68" height="48" rx="2" stroke="#DFB75B" strokeWidth="1" />
          <circle cx="90" cy="61" r="14" fill="#132B47" stroke="#DFB75B" strokeWidth="1.4" />
          <polygon points="90,50 94,58 102,61 94,64 90,72 86,64 78,61 86,58" fill="#DFB75B" />
          <rect x="52" y="92" width="76" height="6" rx="2" fill="#E9E2D0" />
        </svg>
      );
    case 'islamic-book':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <rect x="44" y="24" width="64" height="92" rx="4" fill="#0B1E33" stroke="#C89B3C" strokeWidth="2" />
          <rect x="52" y="33" width="48" height="74" rx="2" stroke="#DFB75B" strokeWidth="1" />
          <rect x="74" y="32" width="62" height="86" rx="4" fill="#132B47" stroke="#C89B3C" strokeWidth="2" />
          <circle cx="105" cy="70" r="13" stroke="#DFB75B" strokeWidth="1.5" />
          <path d="M105 60 L108 67 L115 70 L108 73 L105 80 L102 73 L95 70 L102 67 Z" fill="#DFB75B" />
          <rect x="85" y="92" width="40" height="4" rx="2" fill="#DFB75B" opacity="0.85" />
        </svg>
      );
    case 'panjabi-kufi':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-sm" fill="none">
          <path
            d="M65 24 L115 24 L142 54 L126 68 L116 54 L116 116 L64 116 L64 54 L54 68 L38 54 Z"
            fill="#FFFFFF"
            stroke="#0B1E33"
            strokeWidth="2"
          />
          <path d="M78 24 L90 36 L102 24" stroke="#C89B3C" strokeWidth="2.5" />
          <rect x="86" y="36" width="8" height="36" rx="2" fill="#0B1E33" />
          <circle cx="90" cy="44" r="1.6" fill="#DFB75B" />
          <circle cx="90" cy="54" r="1.6" fill="#DFB75B" />
          <circle cx="90" cy="64" r="1.6" fill="#DFB75B" />
          <path d="M122 96 C122 86, 152 86, 152 96 L154 112 L120 112 Z" fill="#0B1E33" stroke="#C89B3C" strokeWidth="1.8" />
          <path d="M124 104 L150 104" stroke="#DFB75B" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case 'kufi-cap':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-sm" fill="none">
          <path d="M46 84 C46 46, 134 46, 134 84 L138 106 C138 112, 42 112, 42 106 Z" fill="#0B1E33" stroke="#C89B3C" strokeWidth="2.5" />
          <path d="M45 94 L135 94" stroke="#DFB75B" strokeWidth="2" />
          <path d="M56 76 L68 64 L80 76 L92 64 L104 76 L116 64 L128 76" stroke="#C89B3C" strokeWidth="1.6" />
        </svg>
      );
    case 'honey-jar':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <rect x="44" y="42" width="52" height="74" rx="12" fill="#D98A1A" stroke="#8C5308" strokeWidth="2" />
          <rect x="50" y="28" width="40" height="14" rx="3" fill="#0B1E33" stroke="#C89B3C" strokeWidth="1.5" />
          <rect x="52" y="60" width="36" height="32" rx="4" fill="#FFFDF7" stroke="#C89B3C" strokeWidth="1" />
          <polygon points="70,67 78,72 78,80 70,85 62,80 62,72" fill="#C89B3C" opacity="0.85" />
          <ellipse cx="122" cy="96" rx="16" ry="11" fill="#4A2511" />
          <ellipse cx="136" cy="108" rx="15" ry="10" fill="#3B1C0B" />
          <ellipse cx="110" cy="110" rx="14" ry="9" fill="#592E16" />
        </svg>
      );
    case 'ajwa-dates':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <rect x="34" y="42" width="112" height="70" rx="8" fill="#0B1E33" stroke="#C89B3C" strokeWidth="2.2" />
          <ellipse cx="64" cy="70" rx="14" ry="9" fill="#3D1C0E" stroke="#C89B3C" strokeWidth="0.8" />
          <ellipse cx="90" cy="68" rx="14" ry="9" fill="#4E2614" stroke="#C89B3C" strokeWidth="0.8" />
          <ellipse cx="116" cy="70" rx="14" ry="9" fill="#36180B" stroke="#C89B3C" strokeWidth="0.8" />
          <ellipse cx="74" cy="90" rx="14" ry="9" fill="#4A2312" stroke="#C89B3C" strokeWidth="0.8" />
          <ellipse cx="104" cy="90" rx="14" ry="9" fill="#3D1C0E" stroke="#C89B3C" strokeWidth="0.8" />
        </svg>
      );
    case 'saffron-jar':
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <rect x="56" y="44" width="68" height="68" rx="10" fill="#FFFFFF" fillOpacity="0.85" stroke="#C89B3C" strokeWidth="2.2" />
          <rect x="64" y="28" width="52" height="16" rx="3" fill="#0B1E33" stroke="#C89B3C" strokeWidth="1.5" />
          <path d="M68 96 C74 70, 82 68, 90 96 M80 98 C86 64, 98 66, 102 98 M92 96 C98 72, 108 72, 112 96" stroke="#9E1B1B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M74 98 C82 78, 94 78, 104 98" stroke="#C92A2A" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'lantern-gift':
    default:
      return (
        <svg viewBox="0 0 180 140" className="w-full h-full drop-shadow-md" fill="none">
          <path d="M90 16 L108 38 L72 38 Z" fill="#C89B3C" />
          <rect x="68" y="38" width="44" height="68" rx="4" fill="#0B1E33" stroke="#C89B3C" strokeWidth="2.2" />
          <path d="M78 52 C78 44, 102 44, 102 52 L102 96 L78 96 Z" fill="#F5CA68" opacity="0.85" />
          <rect x="62" y="106" width="56" height="10" rx="2" fill="#C89B3C" />
        </svg>
      );
  }
}
