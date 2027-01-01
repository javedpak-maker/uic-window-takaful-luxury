import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Clock, FileCheck2, MapPin, Phone } from 'lucide-react';
import { getClaimsAndNetworkData } from '../services/wpApi';
import { CLAIM_GUIDES, NETWORK_FACILITIES, UIC_BRAND } from '../data/fallbackData';
import type { ClaimGuide, NetworkFacility } from '../types/takaful';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { ArabesqueCorners, ProductGlyph } from '../components/islamic/IslamicOrnaments';

export const ClaimsPage: React.FC = () => {
  const [guides, setGuides] = useState<ClaimGuide[]>(CLAIM_GUIDES);
  const [facilities, setFacilities] = useState<NetworkFacility[]>(NETWORK_FACILITIES);
  const [filter, setFilter] = useState<'All' | NetworkFacility['type']>('All');
  const [claimRef, setClaimRef] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    policyNo: '',
    name: '',
    phone: '',
    type: 'Motor Takaful',
    details: '',
  });

  useEffect(() => {
    getClaimsAndNetworkData().then((res) => {
      setGuides(res.guides);
      setFacilities(res.facilities);
    });
  }, []);

  const filteredFacilities =
    filter === 'All' ? facilities : facilities.filter((f) => f.type === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `UIC-CLM-${Math.floor(100000 + Math.random() * 900000)}`;
    setClaimRef(randomId);
  };

  return (
    <div className="bg-alabaster-grain pb-20">
      <section className="bg-zamarrud py-16 text-[#FFFDF9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-arabic text-2xl text-[#E6C775]">المطالبات وشبكة المستشفيات</div>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
            Claims Sanctuary & Panel Network
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F3EB]/85">
            Honorably fulfilling the sacred promise of Ta’awun. Intimate a claim digitally in
            minutes, review required documentation, or locate our nationwide cashless hospitals and
            authorized workshops.
          </p>
        </div>
      </section>

      <TazhibDivider theme="light" className="my-4" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Digital Claim Intimation + Hotline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative rounded-3xl border border-[#C59B43]/45 bg-[#FFFDF9] p-7 shadow-md lg:col-span-7 sm:p-9">
            <ArabesqueCorners color="#B88A36" size={24} />
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#B88A36] uppercase">
              <FileCheck2 className="h-4 w-4" />
              <span>24/7 Digital Claim Intimation</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#042A24]">
              Intimate a Takaful Claim
            </h2>

            {claimRef ? (
              <div className="mt-6 rounded-2xl border border-emerald-700/30 bg-emerald-950/5 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#042A24]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#042A24]">
                  Claim Intimation Logged
                </h3>
                <p className="mt-1 text-sm text-[#0A1F21]/80">
                  Reference Number: <strong className="text-[#042A24]">{claimRef}</strong>
                </p>
                <p className="mt-2 text-xs text-[#0A1F21]/70">
                  A dedicated UIC Window Takaful Claims Officer will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setClaimRef(null)}
                  className="mt-4 rounded-xl border border-[#C59B43] px-4 py-2 text-xs font-bold text-[#042A24]"
                >
                  Submit Another Intimation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#042A24]">
                      PMD / Certificate Number *
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.policyNo}
                      onChange={(e) => setFormState({ ...formState, policyNo: e.target.value })}
                      placeholder="e.g. UIC-WT-2026-8842"
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#042A24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#042A24]">
                      Takaful Class *
                    </label>
                    <select
                      value={formState.type}
                      onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#042A24] focus:outline-none"
                    >
                      <option>Motor Takaful</option>
                      <option>Health & Family Takaful</option>
                      <option>Hajj, Umrah & Travel Takaful</option>
                      <option>Fire & Property Takaful</option>
                      <option>Marine & Cargo Takaful</option>
                      <option>Engineering & Corporate Takaful</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#042A24]">
                      Participant Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#042A24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#042A24]">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="03XX-XXXXXXX"
                      className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#042A24] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#042A24]">
                    Brief Incident Summary *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formState.details}
                    onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                    placeholder="Date, city, and brief description of incident..."
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#042A24] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold-shimmer w-full rounded-xl py-3 text-xs font-bold tracking-wider uppercase"
                >
                  Submit Digital Claim Intimation
                </button>
              </form>
            )}
          </div>

          {/* Right: 24/7 Emergency Claims Desk */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#C59B43]/45 bg-zamarrud p-7 text-[#FFFDF9] lg:col-span-5 sm:p-9">
            <div>
              <div className="font-arabic text-xl text-[#E6C775]">خدمة المطالبات السريعة</div>
              <h2 className="mt-2 font-display text-2xl font-semibold">
                24/7 Emergency Assistance Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EB]/80">
                For immediate roadside surveys, cashless hospital admissions, or overseas Hajj &
                Umrah medical emergencies, reach our dedicated Takaful Desk directly.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`tel:${UIC_BRAND.uan.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#E6C775]/40 bg-[#031F1B]/80 p-4 transition-colors hover:border-[#E6C775]"
                >
                  <Phone className="h-5 w-5 text-[#E6C775]" />
                  <div>
                    <div className="text-[11px] tracking-wider text-[#E6C775] uppercase">
                      Nationwide UAN Helpline
                    </div>
                    <div className="font-display text-xl font-bold">{UIC_BRAND.uan}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl border border-[#C59B43]/30 bg-[#031F1B]/60 p-4 text-xs text-[#F7F3EB]/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C775]" />
                  <span>
                    Motor survey authorization within 24–72 hours. Cashless hospitalization
                    pre-authorization available 24/7 at panel hospitals.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Claim Document Checklists */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-[#042A24] sm:text-3xl">
            Required Documents by Takaful Class
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {guides.map((guide) => (
              <div
                key={guide.category}
                className="rounded-2xl border border-[#C59B43]/40 bg-[#FFFDF9] p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#042A24] text-[#E6C775]">
                      <ProductGlyph icon={guide.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#042A24]">
                      {guide.category}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#F7F3EB] px-3 py-1 text-[11px] font-semibold text-[#B88A36]">
                    {guide.turnaround}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[#0A1F21]/80">
                  {guide.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C59B43]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Panel Hospitals, Workshops & Regional Branches */}
        <section id="network" className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#042A24] sm:text-3xl">
                Panel Hospitals, Workshops & Branches
              </h2>
              <p className="mt-1 text-sm text-[#0A1F21]/70">
                Filter our flagship nationwide service touchpoints.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Panel Hospital', 'Authorized Workshop', 'Regional Branch'] as const).map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilter(type)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      filter === type
                        ? 'border-[#C59B43] bg-[#042A24] text-[#E6C775]'
                        : 'border-[#C59B43]/30 bg-[#FFFDF9] text-[#0A1F21]/75 hover:border-[#C59B43]'
                    }`}
                  >
                    {type}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredFacilities.map((fac) => (
              <div
                key={fac.name}
                className="rounded-2xl border border-[#C59B43]/40 bg-[#FFFDF9] p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#042A24]">
                    <Building2 className="h-3 w-3 text-[#B88A36]" />
                    {fac.type}
                  </span>
                  <span className="text-xs font-bold text-[#B88A36]">{fac.city}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[#042A24]">
                  {fac.name}
                </h3>
                <div className="mt-2 flex items-start gap-2 text-xs text-[#0A1F21]/75">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88A36]" />
                  <span>{fac.address}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-xs font-semibold text-[#042A24]">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#B88A36]" />
                  <span>{fac.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
