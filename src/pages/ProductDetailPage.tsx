import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { getTakafulProductBySlug } from '../services/wpApi';
import { FALLBACK_PRODUCTS } from '../data/fallbackData';
import type { TakafulProduct } from '../types/takaful';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { ArabesqueCorners, ProductGlyph } from '../components/islamic/IslamicOrnaments';
import { QuoteSanctuary } from '../components/sections/QuoteSanctuary';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<TakafulProduct | null>(
    FALLBACK_PRODUCTS.find((p) => p.slug === slug) || FALLBACK_PRODUCTS[0]
  );
  const [exclusionsOpen, setExclusionsOpen] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let active = true;
    if (!slug) return;
    getTakafulProductBySlug(slug).then((data) => {
      if (active && data) setProduct(data);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-[#042A24]">Plan Not Found</h1>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-[#B88A36] underline">
          Return to Home
        </Link>
      </div>
    );
  }

  const defaultQuoteTab =
    product.icon === 'motor' ||
    product.icon === 'health' ||
    product.icon === 'travel' ||
    product.icon === 'property'
      ? product.icon
      : 'property';

  return (
    <div className="bg-alabaster-grain pb-20">
      {/* Architectural Zamarrud Hero Banner */}
      <section className="relative overflow-hidden bg-zamarrud py-16 text-[#FFFDF9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E6C775] uppercase hover:text-[#FFFDF9]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Mihrab Gallery</span>
          </Link>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E6C775]/55 bg-[#031F1B] text-[#E6C775]">
                  <ProductGlyph icon={product.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-arabic text-xl text-[#E6C775]">{product.arabicTitle}</div>
                  <div className="text-xs font-semibold tracking-widest text-[#F7F3EB]/75 uppercase">
                    {product.category} • {product.subtitle}
                  </div>
                </div>
              </div>

              <h1 className="mt-5 font-display text-3xl font-semibold tracking-wide sm:text-5xl">
                {product.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#F7F3EB]/85">
                {product.heroSummary}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#E6C775]/45 bg-[#031F1B]/80 p-5 text-center md:min-w-[230px]">
              <div className="text-[11px] tracking-widest text-[#E6C775] uppercase">
                Indicative Contribution
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#FFFDF9]">
                {product.startingContribution}
              </div>
              <div className="mt-2 text-xs text-[#F7F3EB]/70">
                SECP Licensed • Waqf PTF
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#C59B43]/35 bg-[#031F1B]/65 p-4 text-sm text-[#F7F3EB]/85">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C775]" />
            <span>{product.waqfPoolNote}</span>
          </div>
        </div>
      </section>

      <TazhibDivider theme="light" className="my-4" />

      {/* Main Content + Sticky Quote Sanctuary */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 Cols: Highlights, Coverage Matrix, Exclusions, Claims, FAQs */}
          <div className="space-y-10 lg:col-span-7">
            {/* Key Protection Highlights */}
            <div className="relative rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-7 shadow-sm">
              <ArabesqueCorners color="#B88A36" size={22} />
              <h2 className="font-display text-2xl font-semibold text-[#042A24]">
                Key Protection Highlights
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0A1F21]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#042A24]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coverage Matrix */}
            <div className="overflow-hidden rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] shadow-sm">
              <div className="border-b border-[#C59B43]/25 bg-[#042A24] px-7 py-5 text-[#FFFDF9]">
                <h2 className="font-display text-xl font-semibold">
                  Coverage Matrix — Standard vs. Premier
                </h2>
                <p className="mt-1 text-xs text-[#E6C775]/85">
                  All benefits governed by the Shariah-approved Participant Membership Document (PMD)
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr className="border-b border-[#C59B43]/25 bg-[#F7F3EB] text-xs font-bold tracking-wider text-[#042A24] uppercase">
                      <th className="px-6 py-3.5 text-start">Benefit</th>
                      <th className="px-6 py-3.5 text-start">Standard Tier</th>
                      <th className="px-6 py-3.5 text-start">Premier Tier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C59B43]/20">
                    {product.coverageMatrix.map((row) => (
                      <tr key={row.benefit} className="hover:bg-[#F7F3EB]/45">
                        <td className="px-6 py-4 font-medium text-[#042A24]">{row.benefit}</td>
                        <td className="px-6 py-4 text-[#0A1F21]/75">{row.standard}</td>
                        <td className="px-6 py-4 font-semibold text-[#042A24]">{row.premier}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* General Exclusions Accordion */}
            <div className="rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-6 shadow-sm">
              <button
                type="button"
                onClick={() => setExclusionsOpen((v) => !v)}
                className="flex w-full items-center justify-between text-start"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="h-5 w-5 text-[#B88A36]" />
                  <h2 className="font-display text-xl font-semibold text-[#042A24]">
                    Key General Exclusions
                  </h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-[#042A24] transition-transform ${
                    exclusionsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {exclusionsOpen && (
                <ul className="mt-4 space-y-2.5 border-t border-[#C59B43]/20 pt-4 text-sm text-[#0A1F21]/75">
                  {product.exclusions.map((ex) => (
                    <li key={ex} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88A36]" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 3-Step Claims Process */}
            <div className="rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-7 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-[#042A24]">
                Swift Claim Settlement Journey
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {product.claimSteps.map((step, i) => (
                  <div
                    key={step}
                    className="rounded-2xl border border-[#C59B43]/25 bg-[#F7F3EB]/75 p-4"
                  >
                    <div className="font-display text-lg font-bold text-[#B88A36]">
                      0{i + 1}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0A1F21]/80">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Product FAQs */}
            {product.faqs.length > 0 && (
              <div className="rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-7 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-[#042A24]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4 divide-y divide-[#C59B43]/20">
                  {product.faqs.map((faq, idx) => (
                    <div key={faq.question} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-start text-sm font-semibold text-[#042A24]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#B88A36] transition-transform ${
                            openFaq === idx ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openFaq === idx && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#0A1F21]/75">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Sticky Quote Sanctuary */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <QuoteSanctuary defaultTab={defaultQuoteTab} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
