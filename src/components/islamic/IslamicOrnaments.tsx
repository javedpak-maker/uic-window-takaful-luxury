import React from 'react';
import {
  Building2,
  CarFront,
  HardHat,
  HeartPulse,
  Plane,
  Ship,
} from 'lucide-react';
import type { ProductIconKey } from '../../types/takaful';

/**
 * Refined Geometric Arabesque Corner Brackets for key cards, sanctuary & certificates.
 */
export const ArabesqueCorners: React.FC<{ color?: string; size?: number }> = ({
  color = '#C59B43',
  size = 26,
}) => {
  const cornerPath =
    'M 2 24 L 2 6 Q 2 2 6 2 L 24 2 M 7 18 L 7 7 L 18 7 M 2 12 L 12 2';

  return (
    <>
      <svg
        width={size}
        height={size}
        viewBox="0 0 26 26"
        className="pointer-events-none absolute start-2.5 top-2.5"
        fill="none"
        aria-hidden="true"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 26 26"
        className="pointer-events-none absolute end-2.5 top-2.5 -scale-x-100"
        fill="none"
        aria-hidden="true"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 26 26"
        className="pointer-events-none absolute bottom-2.5 start-2.5 -scale-y-100"
        fill="none"
        aria-hidden="true"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 26 26"
        className="pointer-events-none absolute bottom-2.5 end-2.5 -scale-x-100 -scale-y-100"
        fill="none"
        aria-hidden="true"
      >
        <path d={cornerPath} stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      </svg>
    </>
  );
};

/**
 * Repeating Architectural Mashrabiya Cornice Border crowning the Grand Footer.
 */
export const MashrabiyaCornice: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-[#042A24]" aria-hidden="true">
      <svg className="h-9 w-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id="footer-cornice"
            width="64"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            {/* Pointed mini-arches & Rub el Hizb cornice frieze */}
            <path
              d="M 0 35 L 64 35 M 0 31 L 64 31"
              stroke="#C59B43"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <path
              d="M 0 31 L 0 18 Q 16 2 32 18 Q 48 2 64 18 L 64 31"
              fill="none"
              stroke="#E6C775"
              strokeWidth="1.15"
              strokeOpacity="0.8"
            />
            <polygon
              points="16,17 20,21 16,25 12,21"
              fill="#E6C775"
              fillOpacity="0.65"
            />
            <polygon
              points="48,17 52,21 48,25 44,21"
              fill="#E6C775"
              fillOpacity="0.65"
            />
            <circle cx="32" cy="23" r="2.2" fill="#B88A36" />
          </pattern>
        </defs>
        <rect width="100%" height="36" fill="url(#footer-cornice)" />
      </svg>
    </div>
  );
};

/**
 * Interactive Metallic Gold Shariah Compliance Seal
 */
export const ShariahGoldSeal: React.FC<{ className?: string }> = ({
  className = 'h-32 w-32',
}) => {
  const points = 16;
  const scallopPath = Array.from({ length: points * 2 })
    .map((_, i) => {
      const r = i % 2 === 0 ? 56 : 50;
      const angle = ((i * 180) / points - 90) * (Math.PI / 180);
      const x = 60 + r * Math.cos(angle);
      const y = 60 + r * Math.sin(angle);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ') + ' Z';

  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="seal-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88A36" />
          <stop offset="48%" stopColor="#E6C775" />
          <stop offset="100%" stopColor="#A67928" />
        </linearGradient>
      </defs>
      <path d={scallopPath} fill="url(#seal-gold-grad)" />
      <circle cx="60" cy="60" r="44" fill="#042A24" stroke="#E6C775" strokeWidth="1.4" />
      <circle
        cx="60"
        cy="60"
        r="38"
        stroke="#C59B43"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      {/* 8-Pointed Rub el Hizb Inner Emblem */}
      <rect
        x="43"
        y="43"
        width="34"
        height="34"
        stroke="#E6C775"
        strokeWidth="1.2"
        fill="rgba(230,199,117,0.1)"
      />
      <rect
        x="43"
        y="43"
        width="34"
        height="34"
        transform="rotate(45 60 60)"
        stroke="#E6C775"
        strokeWidth="1.2"
        fill="rgba(230,199,117,0.08)"
      />
      <text
        x="60"
        y="57"
        textAnchor="middle"
        fill="#E6C775"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.2"
      >
        SHARIAH
      </text>
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill="#FFFDF9"
        fontSize="6.5"
        fontWeight="600"
        letterSpacing="1.1"
      >
        CERTIFIED
      </text>
    </svg>
  );
};

export const ProductGlyph: React.FC<{
  icon: ProductIconKey;
  className?: string;
}> = ({ icon, className = 'h-6 w-6' }) => {
  switch (icon) {
    case 'motor':
      return <CarFront className={className} strokeWidth={1.6} />;
    case 'health':
      return <HeartPulse className={className} strokeWidth={1.6} />;
    case 'travel':
      return <Plane className={className} strokeWidth={1.6} />;
    case 'property':
      return <Building2 className={className} strokeWidth={1.6} />;
    case 'marine':
      return <Ship className={className} strokeWidth={1.6} />;
    case 'engineering':
      return <HardHat className={className} strokeWidth={1.6} />;
  }
};
