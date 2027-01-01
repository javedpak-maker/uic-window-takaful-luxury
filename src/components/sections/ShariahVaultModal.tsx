import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, X } from 'lucide-react';
import type { ShariahCertificate } from '../../types/takaful';
import { ArabesqueCorners, ShariahGoldSeal } from '../islamic/IslamicOrnaments';

interface ShariahVaultModalProps {
  open: boolean;
  onClose: () => void;
  certificate: ShariahCertificate;
}

export const ShariahVaultModal: React.FC<ShariahVaultModalProps> = ({
  open,
  onClose,
  certificate,
}) => {
  const handleDownloadCertificate = () => {
    const content = [
      '====================================================================',
      '   THE UNITED INSURANCE COMPANY OF PAKISTAN LTD.',
      '   WINDOW TAKAFUL OPERATIONS — OFFICIAL SHARIAH COMPLIANCE CERTIFICATE',
      '====================================================================',
      '',
      `Certificate Title : ${certificate.title}`,
      `Reference No.     : ${certificate.referenceNo}`,
      `Issued / Validity : ${certificate.issuedDate}`,
      `Certifying Body   : ${certificate.authority}`,
      '',
      'DECLARATION:',
      certificate.summary,
      '',
      'SCOPE OF CERTIFICATION:',
      ...certificate.scope.map((s, i) => `  ${i + 1}. ${s}`),
      '',
      `Signatory         : ${certificate.signatory}`,
      'Head Office       : UIG House 1, Upper Mall, Lahore, Pakistan | UAN: 111 000 014',
      '====================================================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certificate.id}-Shariah-Certificate.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#021C18]/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#C59B43] bg-[#FFFDF9] p-6 text-[#0A1F21] shadow-2xl sm:p-10"
          >
            <ArabesqueCorners color="#B88A36" size={32} />

            <button
              type="button"
              onClick={onClose}
              className="absolute end-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#C59B43]/40 bg-[#F7F3EB] text-[#042A24] transition-colors hover:bg-[#042A24] hover:text-[#E6C775]"
              aria-label="Close Shariah Certificate Modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <ShariahGoldSeal className="h-28 w-28" />
              <div className="mt-3 font-arabic text-xl text-[#B88A36]">
                شهادة المطابقة الشرعية
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#042A24]">
                {certificate.title}
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-widest text-[#B88A36] uppercase">
                Ref: {certificate.referenceNo} • {certificate.issuedDate}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#C59B43]/30 bg-[#F7F3EB]/75 p-5 text-sm leading-relaxed text-[#0A1F21]/85">
              {certificate.summary}
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="text-xs font-bold tracking-widest text-[#042A24] uppercase">
                Certified Scope & Governance Pillars
              </div>
              {certificate.scope.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#0A1F21]/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#042A24]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-[#C59B43]/25 pt-5 sm:flex-row">
              <div className="text-center sm:text-start">
                <div className="text-xs font-semibold text-[#042A24]">
                  {certificate.signatory}
                </div>
                <div className="text-[11px] text-[#0A1F21]/60">{certificate.authority}</div>
              </div>
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="btn-gold-shimmer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
              >
                <Download className="h-4 w-4" />
                <span>Download Certificate</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
