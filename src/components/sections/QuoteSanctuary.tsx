import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  CarFront,
  CheckCircle2,
  HeartPulse,
  MessageCircle,
  Plane,
  Sparkles,
} from 'lucide-react';
import { UIC_BRAND } from '../../data/fallbackData';
import { useDirection } from '../../context/DirectionContext';
import { ArabesqueCorners } from '../islamic/IslamicOrnaments';

type QuoteTab = 'motor' | 'health' | 'travel' | 'property';

interface QuoteSanctuaryProps {
  defaultTab?: QuoteTab;
}

export const QuoteSanctuary: React.FC<QuoteSanctuaryProps> = ({
  defaultTab = 'motor',
}) => {
  const { t } = useDirection();
  const [tab, setTab] = useState<QuoteTab>(defaultTab);
  const [submitted, setSubmitted] = useState(false);

  // Motor state
  const [vehicleValue, setVehicleValue] = useState(4500000);
  const [trackerInstalled, setTrackerInstalled] = useState(true);

  // Health state
  const [familyMembers, setFamilyMembers] = useState(4);
  const [annualLimit, setAnnualLimit] = useState(1000000);

  // Travel state
  const [travelPlan, setTravelPlan] = useState<'umrah' | 'hajj' | 'schengen'>('umrah');
  const [travelDays, setTravelDays] = useState(14);
  const [travelers, setTravelers] = useState(2);

  // Property state
  const [propertyValue, setPropertyValue] = useState(25000000);
  const [propertyType, setPropertyType] = useState<'home' | 'commercial'>('home');

  // Contact quick capture
  const [phoneInput, setPhoneInput] = useState('');

  const estimate = useMemo(() => {
    if (tab === 'motor') {
      const rate = trackerInstalled ? 0.0185 : 0.0225;
      return Math.round(vehicleValue * rate);
    }
    if (tab === 'health') {
      const basePerPerson = annualLimit === 500000 ? 11500 : annualLimit === 1000000 ? 16800 : 25500;
      return Math.round(basePerPerson * familyMembers * 0.92);
    }
    if (tab === 'travel') {
      const dailyRate = travelPlan === 'umrah' ? 260 : travelPlan === 'hajj' ? 320 : 410;
      return Math.round((1800 + travelDays * dailyRate) * travelers);
    }
    const propRate = propertyType === 'home' ? 0.0012 : 0.0019;
    return Math.round(propertyValue * propRate);
  }, [
    tab,
    vehicleValue,
    trackerInstalled,
    familyMembers,
    annualLimit,
    travelPlan,
    travelDays,
    travelers,
    propertyValue,
    propertyType,
  ]);

  const formattedEstimate = `PKR ${estimate.toLocaleString('en-PK')}`;

  const whatsappSummary = `Assalam-o-Alaikum UIC Window Takaful! I would like an official ${tab.toUpperCase()} Takaful quote. Estimated Contribution: ${formattedEstimate}.`;

  const handleRequestQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4500);
  };

  const tabs: { id: QuoteTab; label: string; icon: React.ReactNode }[] = [
    { id: 'motor', label: t('Motor', 'المركبات'), icon: <CarFront className="h-4 w-4" /> },
    { id: 'health', label: t('Health', 'الصحة'), icon: <HeartPulse className="h-4 w-4" /> },
    { id: 'travel', label: t('Travel / Hajj', 'الحج والسفر'), icon: <Plane className="h-4 w-4" /> },
    { id: 'property', label: t('Property', 'الممتلكات'), icon: <Building2 className="h-4 w-4" /> },
  ];

  return (
    <div
      id="quote-sanctuary"
      className="relative overflow-hidden rounded-3xl border border-[#C59B43]/55 bg-[#FFFDF9] p-6 text-[#0A1F21] shadow-[0_28px_70px_-15px_rgba(2,28,24,0.65)] sm:p-8"
    >
      <ArabesqueCorners color="#B88A36" size={26} />

      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-[#C59B43]/25 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#B88A36] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {t('Takaful Quote Sanctuary', 'حاسبة مساهمة التكافل')}
          </span>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#042A24] sm:text-2xl">
            {t('Instant Tabarru Estimator', 'تقدير فوري للمساهمة')}
          </h2>
        </div>
        <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-[#C59B43]/40 bg-[#F7F3EB] px-3 py-1 text-[11px] font-semibold text-[#042A24] sm:inline-block">
          100% Riba-Free
        </span>
      </div>

      {/* Category Tabs */}
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSubmitted(false);
              }}
              className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-2 py-2.5 text-[11px] font-semibold transition-all ${
                active
                  ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775] shadow-md'
                  : 'border-[#C59B43]/25 bg-[#F7F3EB]/70 text-[#0A1F21]/80 hover:border-[#C59B43]/60 hover:bg-[#F7F3EB]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Calculator Controls */}
      <form onSubmit={handleRequestQuote} className="space-y-5">
        {tab === 'motor' && (
          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#0A1F21]">
                <span>{t('Vehicle Market Value', 'القيمة السوقية للمركبة')}</span>
                <span className="font-mono text-sm text-[#042A24]">
                  PKR {(vehicleValue / 1000000).toFixed(1)}M
                </span>
              </div>
              <input
                type="range"
                min={1500000}
                max={20000000}
                step={250000}
                value={vehicleValue}
                onChange={(e) => setVehicleValue(Number(e.target.value))}
                className="takaful-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[#0A1F21]/55">
                <span>PKR 1.5M</span>
                <span>PKR 20M</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#C59B43]/25 bg-[#F7F3EB]/65 px-4 py-3">
              <div>
                <div className="text-xs font-semibold text-[#042A24]">
                  {t('Satellite Tracker Discount', 'خصم جهاز التتبع')}
                </div>
                <div className="text-[11px] text-[#0A1F21]/65">
                  {t('Preferential 1.85% comprehensive rate', 'معدل تفضيلي ١.٨٥٪ شامل')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTrackerInstalled((v) => !v)}
                className={`flex h-6 w-11 items-center rounded-full p-1 transition-colors ${
                  trackerInstalled ? 'justify-end bg-[#042A24]' : 'justify-start bg-[#0A1F21]/25'
                }`}
                aria-pressed={trackerInstalled}
              >
                <span className="block h-4 w-4 rounded-full bg-[#E6C775] transition-all" />
              </button>
            </div>
          </div>
        )}

        {tab === 'health' && (
          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span>{t('Covered Family Members', 'عدد أفراد الأسرة')}</span>
                <span className="font-mono text-sm text-[#042A24]">{familyMembers}</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={familyMembers}
                onChange={(e) => setFamilyMembers(Number(e.target.value))}
                className="takaful-slider w-full"
              />
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold">
                {t('Annual Hospitalization Limit', 'الحد السنوي للاستشفاء')}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[500000, 1000000, 2000000].map((lim) => (
                  <button
                    key={lim}
                    type="button"
                    onClick={() => setAnnualLimit(lim)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                      annualLimit === lim
                        ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775]'
                        : 'border-[#C59B43]/30 bg-[#F7F3EB]/60 text-[#0A1F21]'
                    }`}
                  >
                    PKR {lim >= 1000000 ? `${lim / 1000000}M` : '500K'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'travel' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'umrah' as const, label: 'Umrah' },
                { id: 'hajj' as const, label: 'Hajj' },
                { id: 'schengen' as const, label: 'Schengen / Global' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTravelPlan(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                    travelPlan === opt.id
                      ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775]'
                      : 'border-[#C59B43]/30 bg-[#F7F3EB]/60 text-[#0A1F21]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-semibold">
                  <span>{t('Duration', 'المدة')}</span>
                  <span className="text-[#042A24]">{travelDays} days</span>
                </div>
                <input
                  type="range"
                  min={7}
                  max={60}
                  step={1}
                  value={travelDays}
                  onChange={(e) => setTravelDays(Number(e.target.value))}
                  className="takaful-slider w-full"
                />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-semibold">
                  <span>{t('Pilgrims / Travelers', 'المسافرون')}</span>
                  <span className="text-[#042A24]">{travelers}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="takaful-slider w-full"
                />
              </div>
            </div>
          </div>
        )}

        {tab === 'property' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'home' as const, label: t('Private Residence', 'منزل خاص') },
                { id: 'commercial' as const, label: t('Commercial / Factory', 'تجاري / صناعي') },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPropertyType(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                    propertyType === opt.id
                      ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775]'
                      : 'border-[#C59B43]/30 bg-[#F7F3EB]/60 text-[#0A1F21]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span>{t('Property Reinstatement Value', 'قيمة الممتلكات')}</span>
                <span className="font-mono text-sm text-[#042A24]">
                  PKR {(propertyValue / 1000000).toFixed(0)}M
                </span>
              </div>
              <input
                type="range"
                min={5000000}
                max={150000000}
                step={5000000}
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="takaful-slider w-full"
              />
            </div>
          </div>
        )}

        {/* Live Animated Contribution Readout */}
        <div className="rounded-2xl border border-[#C59B43]/40 bg-zamarrud p-4 text-[#FFFDF9]">
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium tracking-wider text-[#E6C775] uppercase">
                {t('Estimated Tabarru Contribution', 'المساهمة التقديرية للتكافل')}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={formattedEstimate}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-1 font-display text-2xl font-bold tracking-wide text-[#FFFDF9] sm:text-3xl"
                >
                  {formattedEstimate}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="text-end text-[11px] text-[#F7F3EB]/75">
              <div>{tab === 'travel' ? t('Per Trip', 'للرحلة') : t('Annual Estimate', 'تقدير سنوي')}</div>
              <div className="text-[#E6C775]">Waqf PTF Eligible</div>
            </div>
          </div>
        </div>

        {/* Optional Phone Input for Official Callback */}
        <div>
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder={t('Your Mobile / WhatsApp (e.g. 0300-1234567)', 'رقم الجوال للتواصل الفوري')}
            className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#0A1F21] placeholder:text-[#0A1F21]/45 focus:border-[#042A24] focus:outline-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="submit"
            className="btn-gold-shimmer flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold tracking-wider uppercase"
          >
            {submitted ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>{t('Quote Request Logged', 'تم تسجيل طلبك')}</span>
              </>
            ) : (
              <span>{t('Get Official Quote', 'احصل على عرض رسمي')}</span>
            )}
          </button>

          <a
            href={`https://wa.me/${UIC_BRAND.whatsapp}?text=${encodeURIComponent(whatsappSummary)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#042A24]/25 bg-[#F7F3EB] px-4 text-xs font-bold tracking-wider text-[#042A24] uppercase transition-colors hover:border-[#042A24] hover:bg-[#042A24] hover:text-[#E6C775]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t('WhatsApp Advisor', 'مستشار واتساب')}</span>
          </a>
        </div>
      </form>
    </div>
  );
};
