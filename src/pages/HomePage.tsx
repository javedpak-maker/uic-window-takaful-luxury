import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Building2,
  FileCheck2,
  FileText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useDirection } from '../context/DirectionContext';
import { getShariahComplianceData, getTakafulProducts } from '../services/wpApi';
import {
  FALLBACK_PRODUCTS,
  OFFICIAL_SHARIAH_CERTIFICATE,
  SHARIAH_BOARD,
} from '../data/fallbackData';
import type { ShariahCertificate, ShariahScholar, TakafulProduct } from '../types/takaful';
import { SacredAstrolabe } from '../components/islamic/SacredAstrolabe';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { MihrabArchCard } from '../components/islamic/MihrabArchCard';
import {
  ArabesqueCorners,
  ProductGlyph,
  ShariahGoldSeal,
} from '../components/islamic/IslamicOrnaments';
import { QuoteSanctuary } from '../components/sections/QuoteSanctuary';
import { PathOfBarakah } from '../components/sections/PathOfBarakah';
import { ShariahVaultModal } from '../components/sections/ShariahVaultModal';

export const HomePage: React.FC = () => {
  const { t } = useDirection();
  const [products, setProducts] = useState<TakafulProduct[]>(FALLBACK_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [scholars, setScholars] = useState<ShariahScholar[]>(SHARIAH_BOARD);
  const [certificate, setCertificate] = useState<ShariahCertificate>(OFFICIAL_SHARIAH_CERTIFICATE);
  const [certModalOpen, setCertModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [prodRes, shariahRes] = await Promise.all([
        getTakafulProducts(),
        getShariahComplianceData(),
      ]);
      if (!active) return;
      setProducts(prodRes.data);
      setScholars(shariahRes.scholars);
      setCertificate(shariahRes.certificate);
      setLoadingProducts(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const conciergePortals = [
    {
      title: t('Intimate a Claim', 'تقديم مطالبة'),
      desc: t('24/7 digital claim filing & rapid survey dispatch', 'تقديم المطالبات الرقمية على مدار الساعة'),
      to: '/claims',
      icon: <FileCheck2 className="h-5 w-5" />,
    },
    {
      title: t('Renew Takaful', 'تجديد التكافل'),
      desc: t('Seamless annual renewal & no-claim halal surplus', 'تجديد سلس مع أهلية الفائض الحلال'),
      to: '/contact-us',
      icon: <RefreshCw className="h-5 w-5" />,
    },
    {
      title: t('Panel Hospitals & Workshops', 'المستشفيات والورش المعتمدة'),
      desc: t('400+ cashless hospitals & authorized motor workshops', 'أكثر من ٤٠٠ مستشفى وورشة معتمدة'),
      to: '/claims#network',
      icon: <Building2 className="h-5 w-5" />,
    },
    {
      title: t('Financial & Shariah Reports', 'التقارير المالية والشرعية'),
      desc: t('Audited Waqf PTF statements & annual Shariah reviews', 'القوائم المالية المدققة والمراجعات الشرعية'),
      to: '/shariah-compliance#reports',
      icon: <FileText className="h-5 w-5" />,
    },
  ];

  return (
    <div className="bg-alabaster-grain">
      {/* 1. CINEMATIC ARCHITECTURAL HERO + TAKAFUL QUOTE SANCTUARY */}
      <section className="relative min-h-[88vh] overflow-hidden bg-zamarrud pb-20 pt-10 text-[#FFFDF9] sm:pt-14 lg:pb-24">
        <SacredAstrolabe />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Architectural Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              {/* Ornamental Arabic / English Badge */}
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E6C775]/45 bg-[#031F1B]/75 px-4 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#E6C775]" />
                <span className="text-xs font-semibold tracking-[0.16em] text-[#E6C775] uppercase">
                  {t('Shariah-Compliant Mutual Protection', 'حماية تكافلية متوافقة مع الشريعة')}
                </span>
                <span className="hidden h-3 w-px bg-[#C59B43]/40 sm:inline-block" />
                <span className="hidden font-arabic text-sm text-[#FFFDF9]/90 sm:inline">
                  التكافل الإسلامي
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl leading-[1.12] font-semibold tracking-wide text-[#FFFDF9] sm:text-5xl lg:text-[3.65rem]">
                {t('Sacred Trust.', 'أمانة راسخة.')}{' '}
                <span className="text-gold-metallic block">
                  {t('Modern Protection.', 'وحماية عصرية.')}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F3EB]/85 sm:text-lg">
                {t(
                  'Rooted in the timeless Islamic ethos of Ta’awun (mutual assistance) and backed by The United Insurance Company of Pakistan Ltd., UIC Window Takaful safeguards your family, pilgrimage, vehicles, and enterprise with pure Waqf-Wakalah governance.',
                  'مبنية على قيم التعاون الإسلامي الأصيلة وبدعم من الشركة المتحدة للتأمين، توفر عمليات التكافل حماية شرعية نقية لأسرتك ومركباتك ورحلات الحج والعمرة وأعمالك.'
                )}
              </p>

              {/* 3 Brass-Framed Trust Pillars */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {[
                  {
                    title: '100% Riba-Free',
                    sub: t('Pure Waqf-Wakalah Pool', 'صندوق وقف ووكالة نقي'),
                  },
                  {
                    title: 'AA+ Strength',
                    sub: t('Institutional Backing', 'قوة مؤسسية راسخة'),
                  },
                  {
                    title: 'Nationwide Claims',
                    sub: t('400+ Hospitals & Branches', '٤٠٠+ مستشفى وفرع'),
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#C59B43]/40 bg-[#031F1B]/70 px-4 py-3.5 backdrop-blur-md"
                  >
                    <div className="font-display text-sm font-bold text-[#E6C775]">
                      {pillar.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[#F7F3EB]/75">{pillar.sub}</div>
                  </div>
                ))}
              </div>

              {/* Secondary Hero Quick Links */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#mihrab-gallery"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E6C775] transition-colors hover:text-[#FFFDF9]"
                >
                  <span>{t('Explore 6 Takaful Plans', 'استكشف برامج التكافل الستة')}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="h-4 w-px bg-[#C59B43]/40" />
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F7F3EB]/85 transition-colors hover:text-[#E6C775]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#E6C775]" />
                  <span>{t('Inspect Shariah Certificate', 'عرض الشهادة الشرعية')}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Takaful Quote Sanctuary */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <QuoteSanctuary />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tazhib Illuminated Divider */}
      <div className="pt-8">
        <TazhibDivider theme="light" />
      </div>

      {/* 2. THE MIHRAB GALLERY — TAKAFUL PROTECTION PLANS */}
      <section id="mihrab-gallery" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="font-arabic text-2xl text-[#B88A36]">معرض برامج التكافل</div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-wide text-[#042A24] sm:text-4xl lg:text-5xl">
              {t('The Mihrab Gallery', 'معرض المحراب للحماية')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0A1F21]/75">
              {t(
                'Six signature Shariah-compliant protection sanctuaries—sculpted for personal dignity, sacred pilgrimage, and institutional resilience.',
                'ستة برامج تكافلية رائدة مصممة لحماية الأسرة ورحلات الحج والعمرة والممتلكات والمشاريع المؤسسية.'
              )}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {loadingProducts
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-[420px] animate-pulse rounded-t-[160px] rounded-b-2xl border border-[#C59B43]/30 bg-[#FFFDF9]/70"
                  />
                ))
              : products.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/products/${product.slug}`}
                    className="block h-full focus:outline-none"
                  >
                    <MihrabArchCard featured={product.featured}>
                      {/* Arch Header Icon & Arabic Calligraphy */}
                      <div className="flex flex-col items-center text-center">
                        {product.featured && (
                          <span className="mb-3 rounded-full border border-[#E6C775]/60 bg-[#E6C775]/15 px-3 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#E6C775] uppercase">
                            Featured Sacred Plan
                          </span>
                        )}
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                            product.featured
                              ? 'border-[#E6C775]/60 bg-[#031F1B] text-[#E6C775]'
                              : 'border-[#C59B43]/40 bg-[#F7F3EB] text-[#042A24]'
                          }`}
                        >
                          <ProductGlyph icon={product.icon} className="h-6 w-6" />
                        </div>

                        <div
                          className={`mt-4 font-arabic text-lg ${
                            product.featured ? 'text-[#E6C775]' : 'text-[#B88A36]'
                          }`}
                        >
                          {product.arabicTitle}
                        </div>

                        <h3
                          className={`mt-1 font-display text-xl font-semibold ${
                            product.featured ? 'text-[#FFFDF9]' : 'text-[#042A24]'
                          }`}
                        >
                          {product.title}
                        </h3>

                        <div
                          className={`mt-1 text-xs font-semibold tracking-wider uppercase ${
                            product.featured ? 'text-[#E6C775]/90' : 'text-[#B88A36]'
                          }`}
                        >
                          {product.subtitle}
                        </div>
                      </div>

                      <p
                        className={`mt-4 text-center text-sm leading-relaxed ${
                          product.featured ? 'text-[#F7F3EB]/85' : 'text-[#0A1F21]/75'
                        }`}
                      >
                        {product.shortDescription}
                      </p>

                      {/* Key Highlights */}
                      <ul className="mt-5 space-y-2 text-xs">
                        {product.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 ${
                              product.featured ? 'text-[#F7F3EB]/85' : 'text-[#0A1F21]/80'
                            }`}
                          >
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 ${
                                product.featured ? 'bg-[#E6C775]' : 'bg-[#B88A36]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Footer Strip */}
                      <div
                        className={`mt-auto flex items-center justify-between border-t pt-5 ${
                          product.featured ? 'border-[#E6C775]/25' : 'border-[#C59B43]/25'
                        }`}
                      >
                        <div>
                          <div
                            className={`text-[10px] uppercase tracking-wider ${
                              product.featured ? 'text-[#F7F3EB]/60' : 'text-[#0A1F21]/55'
                            }`}
                          >
                            Contribution
                          </div>
                          <div
                            className={`text-sm font-bold ${
                              product.featured ? 'text-[#E6C775]' : 'text-[#042A24]'
                            }`}
                          >
                            {product.startingContribution}
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-transform group-hover:translate-x-0.5 ${
                            product.featured
                              ? 'btn-gold-shimmer'
                              : 'border border-[#C59B43]/45 bg-[#F7F3EB] text-[#042A24] group-hover:bg-[#042A24] group-hover:text-[#E6C775]'
                          }`}
                        >
                          <span>{t('View Plan', 'عرض البرنامج')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </MihrabArchCard>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      <TazhibDivider theme="light" />

      {/* 3. THE PATH OF BARAKAH — INTERACTIVE SACRED GEOMETRY */}
      <PathOfBarakah />

      {/* 4. THE SHARIAH VAULT & SUPERVISORY BOARD */}
      <section className="relative overflow-hidden bg-zamarrud-vault py-20 text-[#FFFDF9] sm:py-24">
        {/* Subtle Geometric Wall-Carving Texture */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="vault-carving" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M40 0 L80 40 L40 80 L0 40 Z M40 16 L64 40 L40 64 L16 40 Z"
                fill="none"
                stroke="#E6C775"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vault-carving)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TazhibDivider theme="dark" className="mb-8" />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Heading + Supervisory Board */}
            <div className="lg:col-span-7">
              <div className="font-arabic text-2xl text-[#E6C775]">خزانة الحوكمة الشرعية</div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-wide text-[#FFFDF9] sm:text-4xl">
                {t('The Shariah Vault & Supervisory Board', 'الحوكمة الشرعية والهيئة الاستشارية')}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#F7F3EB]/80">
                {t(
                  'Every product wording, investment avenue, and Retakaful treaty is independently vetted and annually audited by distinguished Islamic jurists under SECP Takaful Rules 2012.',
                  'تخضع جميع وثائق التكافل واستثمارات الصندوق للمراجعة والتدقيق السنوي المستقل من قبل علماء الشريعة المعتمدين.'
                )}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {scholars.map((scholar) => (
                  <div
                    key={scholar.name}
                    className="relative rounded-2xl border border-[#C59B43]/40 bg-[#031F1B]/80 p-5 backdrop-blur-sm"
                  >
                    <div className="font-arabic text-base text-[#E6C775]">
                      {scholar.arabicName}
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#FFFDF9]">
                      {scholar.name}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-[#E6C775]/85">
                      {scholar.role}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#F7F3EB]/70">
                      {scholar.credentials}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Shariah Compliance Seal Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#E6C775]/50 bg-[#031F1B]/90 p-8 text-center shadow-2xl">
                <ArabesqueCorners color="#E6C775" size={28} />

                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="group mx-auto flex flex-col items-center focus:outline-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.06, rotate: 4 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    <ShariahGoldSeal className="h-36 w-36 drop-shadow-[0_10px_28px_rgba(230,199,117,0.35)]" />
                  </motion.div>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6C775]/45 bg-[#042A24] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#E6C775] uppercase">
                    <Award className="h-3.5 w-3.5" />
                    {t('Click to Inspect Official Certificate', 'انقر لعرض الشهادة الرسمية')}
                  </span>
                </button>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#FFFDF9]">
                  {certificate.title}
                </h3>
                <p className="mt-2 text-xs text-[#F7F3EB]/75">
                  Ref: {certificate.referenceNo} • SECP Licensed Window Takaful Operator
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCertModalOpen(true)}
                    className="btn-gold-shimmer rounded-xl px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                  >
                    {t('Open Certificate', 'فتح الشهادة')}
                  </button>
                  <Link
                    to="/shariah-compliance"
                    className="rounded-xl border border-[#C59B43]/50 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#E6C775] uppercase transition-colors hover:bg-[#064E3B]"
                  >
                    {t('Full Shariah Vault', 'خزانة الشريعة')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELF-SERVICE CONCIERGE BAR (4 TACTILE BRASS-BORDERED PORTALS) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#B88A36] uppercase">
                {t('Participant Services', 'خدمات المشاركين')}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#042A24] sm:text-3xl">
                {t('Self-Service Concierge Portals', 'بوابات الخدمة الذاتية')}
              </h2>
            </div>
            <Link
              to="/contact-us"
              className="text-sm font-semibold text-[#042A24] underline decoration-[#C59B43] underline-offset-4 hover:text-[#B88A36]"
            >
              {t('Need human assistance? Call UAN 111 000 014', 'هل تحتاج مساعدة؟ اتصل على 111 000 014')}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {conciergePortals.map((portal) => (
              <Link
                key={portal.title}
                to={portal.to}
                className="group relative flex flex-col rounded-2xl border border-[#C59B43]/45 bg-[#FFFDF9] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A36] hover:shadow-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C59B43]/40 bg-[#F7F3EB] text-[#042A24] transition-colors group-hover:bg-[#042A24] group-hover:text-[#E6C775]">
                  {portal.icon}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[#042A24]">
                  {portal.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0A1F21]/70">
                  {portal.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#B88A36] group-hover:text-[#042A24]">
                  <span>{t('Access Portal', 'الدخول للبوابة')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Shariah Certificate Modal */}
      <ShariahVaultModal
        open={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        certificate={certificate}
      />
    </div>
  );
};
