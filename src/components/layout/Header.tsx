import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Globe,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FALLBACK_PRODUCTS, UIC_BRAND } from '../../data/fallbackData';
import { useDirection } from '../../context/DirectionContext';
import { ProductGlyph } from '../islamic/IslamicOrnaments';

export const Header: React.FC = () => {
  const { dir, toggleDir, t } = useDirection();
  const [plansOpen, setPlansOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleQuoteJump = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('quote-sanctuary');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      navigate('/#quote-sanctuary');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Emerald/Gold Shariah Utility Ribbon */}
      <div className="border-b border-[#C59B43]/35 bg-[#031F1B] text-[#F7F3EB]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`tel:${UIC_BRAND.uan.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#E6C775] transition-colors hover:text-[#FFFDF9]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>UAN {UIC_BRAND.uan}</span>
            </a>
            <span className="hidden h-3 w-px bg-[#C59B43]/40 sm:inline-block" />
            <span className="hidden items-center gap-1.5 text-[#F7F3EB]/85 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E6C775]" />
              {t(
                'SECP Licensed & Shariah Certified Window Takaful',
                'مرخص من هيئة الأوراق المالية ومعتمد شرعياً للتكافل'
              )}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden items-center gap-3 text-[11px] font-medium text-[#F7F3EB]/80 lg:flex">
              <Link to="/claims" className="transition-colors hover:text-[#E6C775]">
                {t('Verify Policy', 'التحقق من الوثيقة')}
              </Link>
              <span className="text-[#C59B43]/40">•</span>
              <Link to="/claims" className="transition-colors hover:text-[#E6C775]">
                {t('Track Claim', 'تتبع المطالبة')}
              </Link>
              <span className="text-[#C59B43]/40">•</span>
              <Link to="/contact-us" className="transition-colors hover:text-[#E6C775]">
                {t('Branches', 'الفروع')}
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleDir}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/50 bg-[#042A24] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#E6C775] transition-colors hover:border-[#E6C775] hover:bg-[#064E3B]"
              aria-label="Toggle LTR and RTL layout direction"
            >
              <Globe className="h-3 w-3" />
              <span>{dir === 'ltr' ? 'LTR / العربية' : 'RTL / EN'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Sculpted Glassmorphic Main Navbar */}
      <div className="px-3 pt-2.5 sm:px-6 lg:px-8">
        <nav
          aria-label="Main Navigation"
          className="glass-emerald mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[#C59B43]/35 px-4 py-3 shadow-[0_12px_40px_-10px_rgba(4,42,36,0.55)] sm:px-6"
        >
          {/* Brand Crest */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6C775]/50 bg-[#042A24] shadow-inner">
              <svg viewBox="0 0 44 44" className="h-8 w-8" fill="none" aria-hidden="true">
                <rect
                  x="10"
                  y="10"
                  width="24"
                  height="24"
                  stroke="#E6C775"
                  strokeWidth="1.4"
                />
                <rect
                  x="10"
                  y="10"
                  width="24"
                  height="24"
                  transform="rotate(45 22 22)"
                  stroke="#C59B43"
                  strokeWidth="1.4"
                />
                <circle cx="22" cy="22" r="5" fill="#E6C775" fillOpacity="0.88" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-wider text-[#FFFDF9] sm:text-lg">
                {t('UIC WINDOW TAKAFUL', 'التكافل — المتحدة للتأمين')}
              </div>
              <div className="text-[10px] font-medium tracking-[0.16em] text-[#E6C775]/90 uppercase">
                {t('United Insurance • Est. 1959', 'المتحدة للتأمين • تأسست ١٩٥٩')}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {/* Takaful Plans Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPlansOpen(true)}
              onMouseLeave={() => setPlansOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPlansOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#F7F3EB]/90 transition-colors hover:text-[#E6C775]"
                aria-expanded={plansOpen}
              >
                <span>{t('Takaful Plans', 'برامج التكافل')}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#E6C775] transition-transform duration-200 ${
                    plansOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {plansOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute start-0 top-full z-50 mt-2 w-[540px] rounded-2xl border border-[#C59B43]/45 bg-[#042A24]/98 p-4 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="mb-2.5 flex items-center justify-between border-b border-[#C59B43]/25 pb-2">
                      <span className="font-display text-xs tracking-[0.18em] text-[#E6C775] uppercase">
                        {t('Shariah Protection Portfolio', 'محفظة الحماية الشرعية')}
                      </span>
                      <span className="font-arabic text-sm text-[#E6C775]/80">
                        التكافل الإسلامي
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {FALLBACK_PRODUCTS.map((product) => (
                        <Link
                          key={product.slug}
                          to={`/products/${product.slug}`}
                          onClick={() => setPlansOpen(false)}
                          className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#C59B43]/40 hover:bg-[#064E3B]/60"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C59B43]/40 bg-[#031F1B] text-[#E6C775]">
                            <ProductGlyph icon={product.icon} className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#FFFDF9] group-hover:text-[#E6C775]">
                              {product.title}
                            </div>
                            <div className="text-[11px] text-[#F7F3EB]/70">
                              {product.subtitle}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/shariah-compliance"
              className="text-sm font-medium text-[#F7F3EB]/90 transition-colors hover:text-[#E6C775]"
            >
              {t('Shariah Governance', 'الحوكمة الشرعية')}
            </Link>
            <Link
              to="/claims"
              className="text-sm font-medium text-[#F7F3EB]/90 transition-colors hover:text-[#E6C775]"
            >
              {t('Claims', 'المطالبات')}
            </Link>
            <Link
              to="/about-us"
              className="text-sm font-medium text-[#F7F3EB]/90 transition-colors hover:text-[#E6C775]"
            >
              {t('Heritage', 'تراثنا')}
            </Link>
            <Link
              to="/contact-us"
              className="text-sm font-medium text-[#F7F3EB]/90 transition-colors hover:text-[#E6C775]"
            >
              {t('Contact', 'اتصل بنا')}
            </Link>
          </div>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleQuoteJump}
              className="btn-gold-shimmer hidden rounded-xl px-4 py-2.5 text-xs font-bold tracking-wide uppercase sm:inline-flex"
            >
              {t('Calculate Takaful Contribution', 'احسب مساهمة التكافل')}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C59B43]/40 bg-[#031F1B]/80 text-[#E6C775] lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden px-3 pt-2 lg:hidden"
          >
            <div className="rounded-2xl border border-[#C59B43]/40 bg-[#042A24] p-5 text-[#FFFDF9] shadow-2xl">
              <div className="mb-3 text-xs font-semibold tracking-widest text-[#E6C775] uppercase">
                {t('Takaful Plans', 'برامج التكافل')}
              </div>
              <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FALLBACK_PRODUCTS.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl border border-[#C59B43]/25 bg-[#031F1B]/60 px-3 py-2.5 text-sm font-medium text-[#FFFDF9] hover:border-[#E6C775]"
                  >
                    <ProductGlyph icon={p.icon} className="h-4 w-4 text-[#E6C775]" />
                    <span>{p.title}</span>
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-1 border-t border-[#C59B43]/25 pt-3 text-sm">
                <Link
                  to="/shariah-compliance"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 hover:bg-[#064E3B]"
                >
                  {t('Shariah Governance', 'الحوكمة الشرعية')}
                </Link>
                <Link
                  to="/claims"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 hover:bg-[#064E3B]"
                >
                  {t('Claims & Panel Network', 'المطالبات والشبكة')}
                </Link>
                <Link
                  to="/about-us"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 hover:bg-[#064E3B]"
                >
                  {t('About UIC Window Takaful', 'عن التكافل')}
                </Link>
                <Link
                  to="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 hover:bg-[#064E3B]"
                >
                  {t('Contact & Branches', 'اتصل بنا والفروع')}
                </Link>
              </div>
              <button
                type="button"
                onClick={handleQuoteJump}
                className="btn-gold-shimmer mt-4 w-full rounded-xl py-3 text-center text-xs font-bold tracking-wider uppercase"
              >
                {t('Calculate Takaful Contribution', 'احسب مساهمة التكافل')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
