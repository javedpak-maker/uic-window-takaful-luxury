import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NETWORK_FACILITIES, UIC_BRAND } from '../data/fallbackData';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { ArabesqueCorners } from '../components/islamic/IslamicOrnaments';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-alabaster-grain pb-20">
      <section className="bg-zamarrud py-16 text-[#FFFDF9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-arabic text-2xl text-[#E6C775]">تواصل مع مستشارينا</div>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Contact & Nationwide Branches
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F3EB]/85">
            Reach our Head Office in Lahore, connect with a certified Takaful advisor over WhatsApp,
            or request a bespoke corporate or family Takaful consultation.
          </p>
        </div>
      </section>

      <TazhibDivider theme="light" className="my-4" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="relative rounded-3xl border border-[#C59B43]/45 bg-[#FFFDF9] p-7 shadow-sm">
              <ArabesqueCorners color="#B88A36" size={22} />
              <h2 className="font-display text-2xl font-semibold text-[#042A24]">
                Head Office — Lahore
              </h2>
              <div className="mt-5 space-y-4 text-sm text-[#0A1F21]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B88A36]" />
                  <span>{UIC_BRAND.headOffice}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#B88A36]" />
                  <a href={`tel:${UIC_BRAND.uan.replace(/\s+/g, '')}`} className="font-semibold hover:text-[#B88A36]">
                    UAN: {UIC_BRAND.uan}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#B88A36]" />
                  <a href={`mailto:${UIC_BRAND.email}`} className="hover:text-[#B88A36]">
                    {UIC_BRAND.email}
                  </a>
                </div>
              </div>

              <a
                href={`https://wa.me/${UIC_BRAND.whatsapp}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum, I would like to speak with a UIC Window Takaful Advisor.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp Advisor</span>
              </a>
            </div>

            <div className="rounded-3xl border border-[#C59B43]/35 bg-[#FFFDF9] p-6">
              <h3 className="font-display text-lg font-semibold text-[#042A24]">
                Regional Hubs
              </h3>
              <div className="mt-4 space-y-3 text-xs text-[#0A1F21]/80">
                {NETWORK_FACILITIES.filter((f) => f.type === 'Regional Branch').map((b) => (
                  <div key={b.name} className="rounded-xl bg-[#F7F3EB] p-3.5">
                    <div className="font-semibold text-[#042A24]">{b.name}</div>
                    <div className="mt-0.5">{b.address}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Consultation & Renewal Form */}
          <div className="relative rounded-3xl border border-[#C59B43]/45 bg-[#FFFDF9] p-7 shadow-md lg:col-span-7 sm:p-9">
            <ArabesqueCorners color="#B88A36" size={24} />
            <h2 className="font-display text-2xl font-semibold text-[#042A24]">
              Request a Takaful Consultation or Renewal
            </h2>
            <p className="mt-1 text-sm text-[#0A1F21]/70">
              Our Shariah-trained advisors respond promptly during business hours.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-emerald-700/30 bg-[#F7F3EB] p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#042A24]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#042A24]">
                  Message Received
                </h3>
                <p className="mt-1 text-sm text-[#0A1F21]/75">
                  Thank you for contacting UIC Window Takaful. An advisor will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-xl border border-[#C59B43] px-4 py-2 text-xs font-bold text-[#042A24]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-3 text-sm focus:border-[#042A24] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Mobile / WhatsApp *"
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-3 text-sm focus:border-[#042A24] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-3 text-sm focus:border-[#042A24] focus:outline-none"
                  />
                  <select className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-3 text-sm focus:border-[#042A24] focus:outline-none">
                    <option>New Takaful Quote</option>
                    <option>Policy Renewal</option>
                    <option>Corporate / Fleet Proposal</option>
                    <option>Shariah Governance Inquiry</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="How may UIC Window Takaful assist you?"
                  className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-4 py-3 text-sm focus:border-[#042A24] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-gold-shimmer w-full rounded-xl py-3.5 text-xs font-bold tracking-wider uppercase"
                >
                  Send Inquiry to UIC Window Takaful
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
