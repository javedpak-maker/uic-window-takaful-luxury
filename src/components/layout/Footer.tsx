import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Calculator, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { FALLBACK_PRODUCTS, UIC_BRAND } from '../../data/fallbackData';
import { useDirection } from '../../context/DirectionContext';
import { MashrabiyaCornice } from '../islamic/IslamicOrnaments';

export const Footer: React.FC = () => {
  const { t } = useDirection();
  const location = useLocation();
  const navigate = useNavigate();

  const handleQuickQuote = () => {
    if (location.pathname === '/') {
      document.getElementById('quote-sanctuary')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#quote-sanctuary');
    }
  };

  return (
    <>
      <footer className="relative bg-zamarrud text-[#F7F3EB] pb-20 md:pb-0">
        {/* Crowning Geometric Mashrabiya Cornice Border */}
        <MashrabiyaCornice />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Institutional Identity */}
            <div className="lg:col-span-4">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#E6C775]/70 bg-[#FFFDF9] p-2 shadow-[0_8px_24px_-6px_rgba(230,199,117,0.3)]">
                  <img
                    src="/tameem-logo.png"
                    alt="Tameem — UIC Window Takaful Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-arabic text-xl text-[#E6C775]">
                    {UIC_BRAND.arabicName}
                  </div>
                  <h2 className="font-display text-2xl font-semibold tracking-wider text-[#FFFDF9]">
                    {UIC_BRAND.name}
                  </h2>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EB]/75">
                {UIC_BRAND.legalName}. {t(
                  'Delivering museum-grade institutional integrity and 100% Shariah-compliant Waqf-Wakalah mutual protection across Pakistan.',
                  'نقدم حماية تكافلية متوافقة ١٠٠٪ مع الشريعة الإسلامية وفق نموذج الوقف والوكالة.'
                )}
              </p>

              <div className="mt-6 space-y-3 text-sm text-[#F7F3EB]/85">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C775]" />
                  <span>{UIC_BRAND.headOffice}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#E6C775]" />
                  <a href={`tel:${UIC_BRAND.uan.replace(/\s+/g, '')}`} className="hover:text-[#E6C775]">
                    UAN: {UIC_BRAND.uan}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#E6C775]" />
                  <a href={`mailto:${UIC_BRAND.email}`} className="hover:text-[#E6C775]">
                    {UIC_BRAND.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Takaful Portfolio Links */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-[#E6C775] uppercase">
                {t('Takaful Protection Plans', 'برامج الحماية التكافلية')}
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
                {FALLBACK_PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/products/${p.slug}`}
                      className="inline-flex items-center gap-2 text-[#F7F3EB]/80 transition-colors hover:text-[#E6C775]"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#C59B43]" />
                      <span>{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Governance & Concierge */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-semibold tracking-[0.18em] text-[#E6C775] uppercase">
                {t('Governance & Concierge', 'الحوكمة وخدمة المشاركين')}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/shariah-compliance"
                    className="text-[#F7F3EB]/80 transition-colors hover:text-[#E6C775]"
                  >
                    {t('Shariah Supervisory Board & Certificates', 'الهيئة الشرعية والشهادات')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/claims"
                    className="text-[#F7F3EB]/80 transition-colors hover:text-[#E6C775]"
                  >
                    {t('Intimate a Claim & Panel Hospitals', 'تقديم مطالبة والمستشفيات المعتمدة')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about-us"
                    className="text-[#F7F3EB]/80 transition-colors hover:text-[#E6C775]"
                  >
                    {t('About UIC Window Takaful', 'عن عمليات التكافل')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    className="text-[#F7F3EB]/80 transition-colors hover:text-[#E6C775]"
                  >
                    {t('Nationwide Branches & Contact', 'الفروع والتواصل')}
                  </Link>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-[#C59B43]/35 bg-[#031F1B]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E6C775]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{UIC_BRAND.secpLicense}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F7F3EB]/65">
                  {UIC_BRAND.ifsRating}. Participants’ Takaful Fund (PTF) is strictly segregated as a Shariah Waqf.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C59B43]/25 pt-7 text-xs text-[#F7F3EB]/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {UIC_BRAND.legalName}. All rights reserved.
            </p>
            <p className="font-arabic text-sm text-[#E6C775]/80">
              وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile-Only Sticky Bottom Concierge Bar (44px+ Touch Targets) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C59B43]/45 bg-[#031F1B]/95 px-3 py-2 backdrop-blur-lg md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleQuickQuote}
            className="btn-gold-shimmer flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold"
          >
            <Calculator className="h-4 w-4" />
            <span>{t('Quick Quote', 'عرض سعر')}</span>
          </button>
          <a
            href={`tel:${UIC_BRAND.uan.replace(/\s+/g, '')}`}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#C59B43]/45 bg-[#042A24] px-2 text-xs font-semibold text-[#FFFDF9]"
          >
            <Phone className="h-4 w-4 text-[#E6C775]" />
            <span>{t('Call UAN', 'اتصال')}</span>
          </a>
          <a
            href={`https://wa.me/${UIC_BRAND.whatsapp}?text=${encodeURIComponent(
              'Assalam-o-Alaikum, I would like a Shariah-compliant Takaful quote from UIC Window Takaful.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-900/70 px-2 text-xs font-semibold text-[#FFFDF9]"
          >
            <MessageCircle className="h-4 w-4 text-[#E6C775]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
};
