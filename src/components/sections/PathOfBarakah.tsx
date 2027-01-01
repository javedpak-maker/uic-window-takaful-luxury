import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShieldCheck, X as XIcon } from 'lucide-react';
import { useDirection } from '../../context/DirectionContext';
import { ArabesqueCorners } from '../islamic/IslamicOrnaments';

interface BarakahNode {
  id: number;
  code: string;
  title: string;
  arabic: string;
  shortLabel: string;
  description: string;
  shariahBasis: string;
  x: number;
  y: number;
}

const NODES: BarakahNode[] = [
  {
    id: 0,
    code: '01',
    title: 'Tabarru (Sacred Contribution)',
    arabic: 'التبرع',
    shortLabel: 'Tabarru',
    description:
      'Participants make a voluntary, sincere contribution (Tabarru) with the noble intention of mutual assistance (Ta’awun)—replacing commercial risk-buying with brotherhood.',
    shariahBasis: 'Rooted in Quranic cooperation in righteousness (Al-Ma’idah 5:2).',
    x: 240,
    y: 74,
  },
  {
    id: 1,
    code: '02',
    title: 'Waqf Pool (PTF)',
    arabic: 'صندوق الوقف',
    shortLabel: 'Waqf Pool',
    description:
      'Contributions flow into an irrevocable Participants’ Takaful Fund (PTF) established as a Waqf. UIC acts strictly as Wakeel (manager) for a transparent Wakalah fee, investing funds only in 100% Riba-free Islamic instruments.',
    shariahBasis: 'Strictly segregated from Shareholders’ Fund under SECP Takaful Rules 2012.',
    x: 406,
    y: 240,
  },
  {
    id: 2,
    code: '03',
    title: 'Mutual Protection & Claims',
    arabic: 'الحماية والتعويض',
    shortLabel: 'Mutual Claims',
    description:
      'Whenever any participant faces an insured misfortune—accident, hospitalization, travel emergency, or property loss—claims are settled promptly and honorably from the shared Waqf Pool.',
    shariahBasis: 'Supported by A-rated Islamic Retakaful treaties & Qard-e-Hasana backstop.',
    x: 240,
    y: 406,
  },
  {
    id: 3,
    code: '04',
    title: 'Halal Surplus Sharing',
    arabic: 'توزيع الفائض',
    shortLabel: 'Halal Surplus',
    description:
      'After meeting claims, Retakaful costs, and prudent reserves, any net underwriting surplus belongs to the Waqf Pool and may be distributed back to claim-free participants as Halal Surplus.',
    shariahBasis: 'Zero Riba, zero Gharar, zero Maysir—ethical prosperity shared together.',
    x: 74,
    y: 240,
  },
];

const COMPARISON_ROWS = [
  {
    principle: 'Core Contract',
    takaful: 'Waqf-Wakalah & Tabarru (Mutual Cooperation & Brotherhood)',
    conventional: 'Commercial Risk Transfer (Sale & Purchase of Risk)',
  },
  {
    principle: 'Riba (Interest)',
    takaful: '100% Riba-Free — Invested exclusively in Islamic Sukuk & Banks',
    conventional: 'Invested in interest-bearing bonds & conventional deposits',
  },
  {
    principle: 'Gharar (Uncertainty)',
    takaful: 'Eliminated via Tabarru donation to an independent Waqf Pool',
    conventional: 'Present in bilateral commercial exchange of uncertain payouts',
  },
  {
    principle: 'Maysir (Gambling)',
    takaful: 'Absent — Participants mutually indemnify one another',
    conventional: 'Structured on asymmetric risk/return underwriting profit',
  },
  {
    principle: 'Underwriting Surplus',
    takaful: 'Belongs to the Waqf Pool & eligible for Halal Surplus Sharing',
    conventional: 'Retained exclusively as corporate shareholder profit',
  },
];

export const PathOfBarakah: React.FC = () => {
  const { t } = useDirection();
  const [activeNode, setActiveNode] = useState(0);
  const [comparisonMode, setComparisonMode] = useState<'takaful' | 'conventional'>('takaful');

  const current = NODES[activeNode];

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-arabic text-2xl text-[#B88A36]">مسار البركة والتكافل</div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-wide text-[#042A24] sm:text-4xl lg:text-5xl">
            {t('The Path of Barakah', 'مسار البركة')}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0A1F21]/75">
            {t(
              'Explore our sacred Waqf-Wakalah architecture. Select any node in the octagonal geometry to trace how your contribution becomes pure Islamic mutual protection.',
              'استكشف هيكلية الوقف والوكالة الشرعية. اختر أي نقطة في الشكل الهندسي لتتبع مسار التكافل الإسلامي.'
            )}
          </p>
        </div>

        {/* Interactive Octagonal Sacred Geometry Diagram + Illuminated Panel */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive 4-Node Octagonal SVG */}
          <div className="relative flex justify-center lg:col-span-6">
            <svg
              viewBox="0 0 480 480"
              className="w-full max-w-[460px] overflow-visible"
              role="img"
              aria-label="Interactive 4-Node Octagonal Islamic Waqf-Wakalah Takaful Flow"
            >
              <defs>
                <linearGradient id="barakah-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B88A36" />
                  <stop offset="50%" stopColor="#E6C775" />
                  <stop offset="100%" stopColor="#C59B43" />
                </linearGradient>
                <radialGradient id="barakah-center" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#064E3B" />
                  <stop offset="100%" stopColor="#042A24" />
                </radialGradient>
              </defs>

              {/* Outer Decorative Octagon & Inscribed Rub el Hizb */}
              <polygon
                points="240,26 391,89 454,240 391,391 240,454 89,391 26,240 89,89"
                fill="none"
                stroke="#C59B43"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                strokeDasharray="4 5"
              />
              <circle
                cx="240"
                cy="240"
                r="166"
                fill="none"
                stroke="#C59B43"
                strokeWidth="1.4"
                strokeOpacity="0.3"
              />

              {/* Animated Golden Light Paths Connecting the 4 Nodes */}
              {NODES.map((node, idx) => {
                const next = NODES[(idx + 1) % NODES.length];
                const isLit = idx === activeNode || (idx + 1) % NODES.length === activeNode;
                return (
                  <g key={`edge-${node.id}`}>
                    <line
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="#C59B43"
                      strokeOpacity="0.25"
                      strokeWidth="2"
                    />
                    <motion.line
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="url(#barakah-gold)"
                      strokeWidth={isLit ? '3.2' : '1.4'}
                      strokeLinecap="round"
                      initial={false}
                      animate={{
                        pathLength: isLit ? 1 : 0.35,
                        opacity: isLit ? 1 : 0.3,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </g>
                );
              })}

              {/* Center Medallion: Waqf-Wakalah Core */}
              <g>
                <rect
                  x="184"
                  y="184"
                  width="112"
                  height="112"
                  fill="url(#barakah-center)"
                  stroke="url(#barakah-gold)"
                  strokeWidth="1.8"
                />
                <rect
                  x="184"
                  y="184"
                  width="112"
                  height="112"
                  transform="rotate(45 240 240)"
                  fill="url(#barakah-center)"
                  stroke="url(#barakah-gold)"
                  strokeWidth="1.8"
                />
                <circle cx="240" cy="240" r="46" fill="#042A24" stroke="#E6C775" strokeWidth="1" />
                <text
                  x="240"
                  y="233"
                  textAnchor="middle"
                  fill="#E6C775"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  WAQF
                </text>
                <text
                  x="240"
                  y="251"
                  textAnchor="middle"
                  fill="#FFFDF9"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.3"
                >
                  WAKALAH
                </text>
              </g>

              {/* 4 Interactive Octagonal Nodes */}
              {NODES.map((node) => {
                const isActive = activeNode === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveNode(node.id)}
                    onMouseEnter={() => setActiveNode(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNode(node.id);
                      }
                    }}
                    aria-label={`${node.code} ${node.title}`}
                  >
                    {isActive && (
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r="54"
                        fill="none"
                        stroke="#E6C775"
                        strokeWidth="1.5"
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1.06, opacity: [0.35, 0.85, 0.35] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="44"
                      fill={isActive ? '#042A24' : '#FFFDF9'}
                      stroke={isActive ? '#E6C775' : '#C59B43'}
                      strokeWidth={isActive ? '2.6' : '1.6'}
                    />
                    <text
                      x={node.x}
                      y={node.y - 8}
                      textAnchor="middle"
                      fill={isActive ? '#E6C775' : '#B88A36'}
                      fontSize="12"
                      fontWeight="700"
                    >
                      {node.code}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 10}
                      textAnchor="middle"
                      fill={isActive ? '#FFFDF9' : '#042A24'}
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Illuminated Explanation Panel */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#C59B43]/45 bg-[#FFFDF9] p-7 shadow-xl sm:p-9">
              <ArabesqueCorners color="#B88A36" size={24} />

              {/* Step Selector Pills */}
              <div className="mb-6 flex flex-wrap gap-2">
                {NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveNode(n.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      activeNode === n.id
                        ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775]'
                        : 'border-[#C59B43]/30 bg-[#F7F3EB] text-[#0A1F21]/75 hover:border-[#C59B43]'
                    }`}
                  >
                    {n.code}. {n.shortLabel}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold tracking-[0.2em] text-[#B88A36] uppercase">
                      STAGE {current.code}
                    </span>
                    <span className="font-arabic text-2xl text-[#042A24]">
                      {current.arabic}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#042A24] sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#0A1F21]/80">
                    {current.description}
                  </p>

                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C59B43]/30 bg-[#F7F3EB]/80 p-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#042A24]" />
                    <div className="text-sm text-[#042A24]">
                      <span className="font-semibold">Shariah Foundation: </span>
                      <span className="text-[#0A1F21]/80">{current.shariahBasis}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Royal-Styled Comparison Toggle: Takaful vs Conventional Insurance */}
        <div className="mt-16 rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-6 shadow-lg sm:p-10">
          <div className="flex flex-col items-start justify-between gap-5 border-b border-[#C59B43]/25 pb-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#B88A36] uppercase">
                {t('Shariah Clarity', 'الوضوح الشرعي')}
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#042A24]">
                {t('Takaful vs. Conventional Insurance', 'التكافل الإسلامي مقابل التأمين التقليدي')}
              </h3>
            </div>

            {/* Interactive Highlight Toggle */}
            <div className="inline-flex rounded-full border border-[#C59B43]/40 bg-[#F7F3EB] p-1">
              <button
                type="button"
                onClick={() => setComparisonMode('takaful')}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  comparisonMode === 'takaful'
                    ? 'bg-[#042A24] text-[#E6C775] shadow'
                    : 'text-[#0A1F21]/70 hover:text-[#042A24]'
                }`}
              >
                {t('Islamic Takaful', 'التكافل الإسلامي')}
              </button>
              <button
                type="button"
                onClick={() => setComparisonMode('conventional')}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  comparisonMode === 'conventional'
                    ? 'bg-[#0A1F21] text-[#FFFDF9] shadow'
                    : 'text-[#0A1F21]/70 hover:text-[#042A24]'
                }`}
              >
                {t('Conventional Insurance', 'التأمين التقليدي')}
              </button>
            </div>
          </div>

          <div className="mt-6 divide-y divide-[#C59B43]/20">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.principle}
                className="grid grid-cols-1 gap-3 py-4 md:grid-cols-12 md:items-center"
              >
                <div className="font-display text-sm font-semibold text-[#042A24] md:col-span-3">
                  {row.principle}
                </div>
                <div
                  className={`flex items-start gap-2.5 rounded-xl p-3 text-sm transition-all md:col-span-5 ${
                    comparisonMode === 'takaful'
                      ? 'border border-[#C59B43]/45 bg-[#042A24] text-[#FFFDF9] shadow-md'
                      : 'bg-[#F7F3EB]/60 text-[#0A1F21]/75'
                  }`}
                >
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      comparisonMode === 'takaful' ? 'text-[#E6C775]' : 'text-emerald-700'
                    }`}
                  />
                  <span>{row.takaful}</span>
                </div>
                <div
                  className={`flex items-start gap-2.5 rounded-xl p-3 text-sm transition-all md:col-span-4 ${
                    comparisonMode === 'conventional'
                      ? 'border border-[#0A1F21]/30 bg-[#0A1F21]/10 font-medium text-[#0A1F21]'
                      : 'text-[#0A1F21]/60'
                  }`}
                >
                  <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-800/70" />
                  <span>{row.conventional}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
