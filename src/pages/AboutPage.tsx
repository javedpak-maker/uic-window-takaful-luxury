import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Building2, ShieldCheck, Users } from 'lucide-react';
import { getWPPage } from '../services/wpApi';
import { FALLBACK_PAGES, UIC_BRAND } from '../data/fallbackData';
import type { WPPageContent } from '../types/takaful';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { ArabesqueCorners } from '../components/islamic/IslamicOrnaments';

export const AboutPage: React.FC = () => {
  const [page, setPage] = useState<WPPageContent>(FALLBACK_PAGES['about-us']);

  useEffect(() => {
    getWPPage('about-us').then((data) => setPage(data));
  }, []);

  const metrics = [
    { label: 'Institutional Legacy', value: 'Since 1959', icon: <Award className="h-5 w-5" /> },
    { label: 'Financial Strength', value: 'AA+ Rated', icon: <ShieldCheck className="h-5 w-5" /> },
    { label: 'Nationwide Reach', value: '100+ Branches', icon: <Building2 className="h-5 w-5" /> },
    { label: 'Panel Healthcare', value: '400+ Hospitals', icon: <Users className="h-5 w-5" /> },
  ];

  return (
    <div className="bg-alabaster-grain pb-20">
      <section className="bg-zamarrud py-16 text-[#FFFDF9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-arabic text-2xl text-[#E6C775]">{page.arabicSubtitle}</div>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">{page.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F7F3EB]/85">
            {page.excerpt}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#C59B43]/40 bg-[#031F1B]/75 p-5"
              >
                <div className="text-[#E6C775]">{m.icon}</div>
                <div className="mt-3 font-display text-2xl font-bold text-[#FFFDF9]">{m.value}</div>
                <div className="mt-0.5 text-xs text-[#F7F3EB]/70">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TazhibDivider theme="light" className="my-4" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {page.sections.map((sec, idx) => (
            <div
              key={sec.heading}
              className="relative rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-7 shadow-sm sm:p-9"
            >
              <ArabesqueCorners color="#B88A36" size={20} />
              <div className="font-display text-xs font-bold tracking-[0.2em] text-[#B88A36] uppercase">
                PILLAR 0{idx + 1}
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#042A24]">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#0A1F21]/80">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#C59B43]/45 bg-zamarrud p-8 text-center text-[#FFFDF9] sm:flex-row sm:text-start">
          <div>
            <h3 className="font-display text-xl font-semibold">
              Experience Pure Shariah Protection
            </h3>
            <p className="mt-1 text-sm text-[#F7F3EB]/75">{UIC_BRAND.secpLicense}</p>
          </div>
          <Link
            to="/shariah-compliance"
            className="btn-gold-shimmer shrink-0 rounded-xl px-6 py-3 text-xs font-bold tracking-wider uppercase"
          >
            Inspect Shariah Governance
          </Link>
        </div>
      </div>
    </div>
  );
};
