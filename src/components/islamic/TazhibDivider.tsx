import React from 'react';
import { motion } from 'framer-motion';

interface TazhibDividerProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export const TazhibDivider: React.FC<TazhibDividerProps> = ({
  theme = 'light',
  className = '',
}) => {
  const strokeMain = theme === 'dark' ? '#E6C775' : '#B88A36';
  const strokeSoft = theme === 'dark' ? 'rgba(230,199,117,0.4)' : 'rgba(184,138,54,0.38)';
  const fillCore = theme === 'dark' ? '#042A24' : '#F7F3EB';

  return (
    <div
      className={`mx-auto flex w-full max-w-4xl items-center justify-center py-4 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 800 56" className="h-12 w-full overflow-visible" fill="none">
        {/* Left tapering illuminated line */}
        <motion.path
          d="M 20 28 L 280 28 L 328 28"
          stroke={strokeMain}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 90 22 L 315 22 M 90 34 L 315 34"
          stroke={strokeSoft}
          strokeWidth="0.7"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Right tapering illuminated line */}
        <motion.path
          d="M 780 28 L 520 28 L 472 28"
          stroke={strokeMain}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 710 22 L 485 22 M 710 34 L 485 34"
          stroke={strokeSoft}
          strokeWidth="0.7"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Flanking diamond filigree accents */}
        <motion.polygon
          points="344,28 352,22 360,28 352,34"
          stroke={strokeMain}
          strokeWidth="1"
          fill={fillCore}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
        />
        <motion.polygon
          points="440,28 448,22 456,28 448,34"
          stroke={strokeMain}
          strokeWidth="1"
          fill={fillCore}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
        />

        {/* Centered 8-Pointed Rub el Hizb Medallion */}
        <motion.g
          style={{ originX: '400px', originY: '28px' }}
          initial={{ scale: 0.5, rotate: -30, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer Square */}
          <rect
            x="385"
            y="13"
            width="30"
            height="30"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillCore}
          />
          {/* Rotated 45deg Square (forming 8-pointed Rub el Hizb) */}
          <rect
            x="385"
            y="13"
            width="30"
            height="30"
            transform="rotate(45 400 28)"
            stroke={strokeMain}
            strokeWidth="1.3"
            fill={fillCore}
          />
          <circle cx="400" cy="28" r="7.5" stroke={strokeMain} strokeWidth="1" />
          <circle cx="400" cy="28" r="2.6" fill={strokeMain} />
        </motion.g>
      </svg>
    </div>
  );
};
