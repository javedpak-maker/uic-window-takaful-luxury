import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface MihrabArchCardProps {
  featured?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Sculpted Pointed Islamic Arch (Mihrab) Card Frame.
 * - Double hairline gold border
 * - Animated SVG gold filigree trace on hover (pathLength)
 * - Softly illuminating 8-pointed Rub el Hizb star watermark inside the arch crown
 */
export const MihrabArchCard: React.FC<MihrabArchCardProps> = ({
  featured = false,
  children,
  className = '',
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex h-full flex-col overflow-hidden mihrab-card-shadow ${
        featured
          ? 'bg-zamarrud text-[#FFFDF9]'
          : 'bg-[#FFFDF9] text-[#0A1F21]'
      } ${className}`}
      style={{
        borderTopLeftRadius: '180px 110px',
        borderTopRightRadius: '180px 110px',
        borderBottomLeftRadius: '16px',
        borderBottomRightRadius: '16px',
      }}
    >
      {/* Static Double Hairline Gold Border Frame */}
      <div
        className={`pointer-events-none absolute inset-0 border ${
          featured ? 'border-[#E6C775]/55' : 'border-[#C59B43]/40'
        }`}
        style={{
          borderTopLeftRadius: '180px 110px',
          borderTopRightRadius: '180px 110px',
          borderBottomLeftRadius: '16px',
          borderBottomRightRadius: '16px',
        }}
      />
      <div
        className={`pointer-events-none absolute inset-[7px] border ${
          featured ? 'border-[#E6C775]/25' : 'border-[#C59B43]/22'
        }`}
        style={{
          borderTopLeftRadius: '172px 104px',
          borderTopRightRadius: '172px 104px',
          borderBottomLeftRadius: '11px',
          borderBottomRightRadius: '11px',
        }}
      />

      {/* Animated SVG Pointed Mihrab Arch Filigree Trace on Hover */}
      <svg
        viewBox="0 0 360 480"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mihrab-gold-trace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B88A36" />
            <stop offset="50%" stopColor="#E6C775" />
            <stop offset="100%" stopColor="#C59B43" />
          </linearGradient>
        </defs>
        {/* Pointed Islamic Arch Path */}
        <motion.path
          d="M 14 468 L 14 148 Q 14 58 180 12 Q 346 58 346 148 L 346 468 Z"
          fill="none"
          stroke="url(#mihrab-gold-trace)"
          strokeWidth={featured ? '2.2' : '2'}
          initial={false}
          animate={{
            pathLength: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Illuminating 8-Pointed Star Watermark Inside the Arch Crown */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 flex justify-center"
        animate={{
          opacity: hovered ? (featured ? 0.36 : 0.24) : featured ? 0.16 : 0.08,
          scale: hovered ? 1.08 : 0.96,
          rotate: hovered ? 22.5 : 0,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <rect
            x="28"
            y="28"
            width="64"
            height="64"
            stroke="#C59B43"
            strokeWidth="1.2"
          />
          <rect
            x="28"
            y="28"
            width="64"
            height="64"
            transform="rotate(45 60 60)"
            stroke="#E6C775"
            strokeWidth="1.2"
          />
          <circle cx="60" cy="60" r="22" stroke="#C59B43" strokeWidth="0.9" strokeDasharray="2 3" />
          <circle cx="60" cy="60" r="6" stroke="#E6C775" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Arch Crown Apex Jewel */}
      <div className="pointer-events-none relative z-10 flex justify-center pt-5">
        <span
          className={`inline-block h-2 w-2 rotate-45 border ${
            featured
              ? 'border-[#E6C775] bg-[#E6C775]/80'
              : 'border-[#B88A36] bg-[#C59B43]/50'
          }`}
        />
      </div>

      {/* Card Inner Content */}
      <div className="relative z-10 flex flex-1 flex-col px-7 pb-8 pt-6">
        {children}
      </div>
    </motion.div>
  );
};
