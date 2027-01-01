import React, { useEffect, useState } from 'react';
import { Award, Download, FileText, ShieldCheck } from 'lucide-react';
import { getShariahComplianceData } from '../services/wpApi';
import {
  OFFICIAL_SHARIAH_CERTIFICATE,
  SHARIAH_BOARD,
  SHARIAH_REPORTS,
} from '../data/fallbackData';
import type { ShariahCertificate, ShariahReport, ShariahScholar } from '../types/takaful';
import { TazhibDivider } from '../components/islamic/TazhibDivider';
import { ArabesqueCorners, ShariahGoldSeal } from '../components/islamic/IslamicOrnaments';
import { ShariahVaultModal } from '../components/sections/ShariahVaultModal';

export const ShariahCompliancePage: React.FC = () => {
  const [scholars, setScholars] = useState<ShariahScholar[]>(SHARIAH_BOARD);
  const [certificate, setCertificate] = useState<ShariahCertificate>(OFFICIAL_SHARIAH_CERTIFICATE);
  const [reports, setReports] = useState<ShariahReport[]>(SHARIAH_REPORTS);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    getShariahComplianceData().then((res) => {
      setScholars(res.scholars);
      setCertificate(res.certificate);
      setReports(res.reports);
    });
  }, []);

  const handleReportDownload = (report: ShariahReport) => {
    const body = `UIC Window Takaful Operations\n${report.title}\nType: ${report.type}\nPublished: ${report.publishedAt}\n\nThis summary document confirms the audited Shariah compliance and Waqf PTF segregation of The United Insurance Company of Pakistan Ltd. — Window Takaful Operations.`;
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.id}-${report.year}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-alabaster-grain pb-20">
      {/* Dark Emerald Vault Header */}
      <section className="bg-zamarrud-vault py-16 text-[#FFFDF9] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="font-arabic text-2xl text-[#E6C775]">الحوكمة والرقابة الشرعية</div>
              <h1 className="mt-2 font-display text-3xl font-semibold sm:text-5xl">
                Shariah Governance & Compliance Vault
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F3EB]/85">
                UIC Window Takaful operates under a strict SECP-licensed Waqf-Wakalah architecture,
                subject to continuous oversight by qualified Islamic jurists and annual external
                Shariah audits.
              </p>
            </div>
            <div className="flex justify-center lg:col-span-4">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="flex flex-col items-center rounded-3xl border border-[#E6C775]/50 bg-[#031F1B]/80 p-6 transition-transform hover:scale-[1.02]"
              >
                <ShariahGoldSeal className="h-32 w-32" />
                <span className="mt-3 text-xs font-bold tracking-wider text-[#E6C775] uppercase">
                  Inspect Official Certificate
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <TazhibDivider theme="light" className="my-4" />

      {/* Supervisory Board Biographies */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#042A24]">
            Shariah Supervisory Board & Advisor
          </h2>
          <p className="mt-2 text-sm text-[#0A1F21]/75">
            Distinguished scholars ensuring absolute fidelity to Islamic Fiqh al-Muamalat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {scholars.map((s) => (
            <div
              key={s.name}
              className="relative rounded-3xl border border-[#C59B43]/40 bg-[#FFFDF9] p-7 shadow-sm"
            >
              <ArabesqueCorners color="#B88A36" size={20} />
              <div className="font-arabic text-xl text-[#B88A36]">{s.arabicName}</div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#042A24]">{s.name}</h3>
              <div className="mt-1 text-xs font-bold tracking-wider text-[#B88A36] uppercase">
                {s.role}
              </div>
              <div className="mt-3 rounded-xl bg-[#F7F3EB] px-3 py-2 text-xs font-medium text-[#042A24]">
                {s.credentials}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#0A1F21]/80">{s.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Downloadable Financial & Shariah Reports */}
      <section id="reports" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C59B43]/45 bg-[#FFFDF9] p-7 shadow-md sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C59B43]/25 pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#B88A36] uppercase">
                <Award className="h-4 w-4" />
                Public Disclosures
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#042A24]">
                Annual Shariah Review & Audited Financial Reports
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-gold-shimmer inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider uppercase"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>View Compliance Certificate</span>
            </button>
          </div>

          <div className="mt-6 divide-y divide-[#C59B43]/20">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="flex flex-col items-start justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C59B43]/35 bg-[#F7F3EB] text-[#042A24]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#042A24]">{rep.title}</div>
                    <div className="mt-0.5 text-xs text-[#0A1F21]/65">
                      {rep.type} • Published {rep.publishedAt} • {rep.fileSize}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleReportDownload(rep)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B43]/45 bg-[#F7F3EB] px-4 py-2 text-xs font-bold text-[#042A24] transition-colors hover:bg-[#042A24] hover:text-[#E6C775]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ShariahVaultModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        certificate={certificate}
      />
    </div>
  );
};
