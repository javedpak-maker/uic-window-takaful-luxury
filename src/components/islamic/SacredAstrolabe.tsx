import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildStarPath(cx: number, cy: number, outerR: number, innerR: number, points: number) {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * 180) / points;
    const p = polarToCartesian(cx, cy, r, angle);
    coords.push(`${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`);
  }
  coords.push('Z');
  return coords.join(' ');
}

function buildPetalRing(cx: number, cy: number, innerR: number, outerR: number, count: number) {
  const paths: string[] = [];
  const step = 360 / count;
  for (let i = 0; i < count; i++) {
    const a0 = i * step;
    const aMid = a0 + step / 2;
    const a1 = (i + 1) * step;
    const p0 = polarToCartesian(cx, cy, innerR, a0);
    const pTip = polarToCartesian(cx, cy, outerR, aMid);
    const p1 = polarToCartesian(cx, cy, innerR, a1);
    const c1 = polarToCartesian(cx, cy, (innerR + outerR) * 0.56, a0 + step * 0.16);
    const c2 = polarToCartesian(cx, cy, (innerR + outerR) * 0.56, a1 - step * 0.16);
    paths.push(
      `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} Q ${c1.x.toFixed(2)} ${c1.y.toFixed(2)} ${pTip.x.toFixed(2)} ${pTip.y.toFixed(2)} Q ${c2.x.toFixed(2)} ${c2.y.toFixed(2)} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`
    );
  }
  return paths.join(' ');
}

const OUTER_STAR_12 = buildStarPath(320, 320, 290, 245, 12);
const MIDDLE_STAR_12 = buildStarPath(320, 320, 212, 168, 12);
const INNER_STAR_12 = buildStarPath(320, 320, 122, 86, 12);
const CORE_STAR_12 = buildStarPath(320, 320, 66, 44, 12);
const OUTER_PETALS = buildPetalRing(320, 320, 218, 286, 12);
const INNER_PETALS = buildPetalRing(320, 320, 96, 166, 12);

export const SacredAstrolabe: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 35, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 35, damping: 24 });

  const translateX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const latticeX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const latticeY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Golden Ambient Light Rays filtering through architecture */}
      <div
        className="absolute -top-32 start-1/2 h-[680px] w-[920px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(230,199,117,0.34) 0%, rgba(197,155,67,0.12) 40%, rgba(4,42,36,0) 72%)',
        }}
      />

      {/* Mashrabiya Architectural Lattice Overlay */}
      <motion.svg
        style={{ x: latticeX, y: latticeY }}
        className="absolute inset-0 h-full w-full opacity-[0.075]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="mashrabiya-lattice"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Interlocking octagonal Islamic geometric lattice */}
            <path
              d="M48 0 L68 20 L96 20 M96 48 L76 68 L76 96 M48 96 L28 76 L0 76 M0 48 L20 28 L20 0"
              fill="none"
              stroke="#E6C775"
              strokeWidth="0.9"
            />
            <polygon
              points="48,14 62,28 82,28 82,48 68,62 68,82 48,82 34,68 14,68 14,48 28,34 28,14"
              fill="none"
              stroke="#C59B43"
              strokeWidth="0.7"
            />
            <circle cx="48" cy="48" r="10" fill="none" stroke="#E6C775" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mashrabiya-lattice)" />
      </motion.svg>

      {/* Centerpiece Multi-Layered 12-Pointed Sacred Astrolabe */}
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:start-[38%]"
      >
        <svg
          viewBox="0 0 640 640"
          className="h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] lg:h-[820px] lg:w-[820px]"
          fill="none"
        >
          <defs>
            <linearGradient id="astrolabe-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88A36" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#E6C775" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C59B43" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id="astrolabe-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E6C775" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#C59B43" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#042A24" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="320" cy="320" r="305" fill="url(#astrolabe-glow)" />

          {/* RING 1: Outer Celestial Ring — Slow Clockwise Rotation */}
          <motion.g
            style={{ originX: '320px', originY: '320px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="320"
              cy="320"
              r="306"
              stroke="url(#astrolabe-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              strokeDasharray="3 6"
            />
            <circle
              cx="320"
              cy="320"
              r="292"
              stroke="url(#astrolabe-gold)"
              strokeWidth="1.2"
              strokeOpacity="0.42"
            />
            <path
              d={OUTER_STAR_12}
              stroke="url(#astrolabe-gold)"
              strokeWidth="1.15"
              strokeOpacity="0.48"
            />
            <path
              d={OUTER_PETALS}
              stroke="#E6C775"
              strokeWidth="0.8"
              strokeOpacity="0.32"
            />
            {Array.from({ length: 24 }).map((_, i) => {
              const p1 = polarToCartesian(320, 320, 292, i * 15);
              const p2 = polarToCartesian(320, 320, 306, i * 15);
              return (
                <line
                  key={`tick-${i}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="#E6C775"
                  strokeWidth={i % 2 === 0 ? '1.3' : '0.7'}
                  strokeOpacity="0.45"
                />
              );
            })}
          </motion.g>

          {/* RING 2: Middle Geometric Rosette — Counter-Clockwise Rotation */}
          <motion.g
            style={{ originX: '320px', originY: '320px' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 96, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="320"
              cy="320"
              r="218"
              stroke="url(#astrolabe-gold)"
              strokeWidth="1"
              strokeOpacity="0.42"
            />
            <path
              d={MIDDLE_STAR_12}
              stroke="url(#astrolabe-gold)"
              strokeWidth="1.25"
              strokeOpacity="0.58"
            />
            <path
              d={INNER_PETALS}
              stroke="#E6C775"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            {Array.from({ length: 12 }).map((_, i) => {
              const p = polarToCartesian(320, 320, 212, i * 30);
              return (
                <circle
                  key={`node-mid-${i}`}
                  cx={p.x}
                  cy={p.y}
                  r="3.2"
                  fill="#E6C775"
                  fillOpacity="0.55"
                />
              );
            })}
          </motion.g>

          {/* RING 3: Inner Sacred Mandala — Gentle Clockwise Rotation */}
          <motion.g
            style={{ originX: '320px', originY: '320px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="320"
              cy="320"
              r="128"
              stroke="#E6C775"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              strokeDasharray="2 4"
            />
            <path
              d={INNER_STAR_12}
              stroke="url(#astrolabe-gold)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <path
              d={CORE_STAR_12}
              stroke="#E6C775"
              strokeWidth="1.1"
              strokeOpacity="0.7"
              fill="#E6C775"
              fillOpacity="0.06"
            />
            <circle
              cx="320"
              cy="320"
              r="22"
              stroke="#E6C775"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
            <circle cx="320" cy="320" r="6" fill="#E6C775" fillOpacity="0.75" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Bottom Architectural Vignette Fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, rgba(4,42,36,0.92), rgba(4,42,36,0))',
        }}
      />
    </div>
  );
};
