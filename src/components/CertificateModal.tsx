import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Download, X } from 'lucide-react';
import { CertificateId, getCertificateById } from '../data/certificatesData';

interface CertificateModalProps {
  certificateId: CertificateId | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificateId,
  onClose,
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [imgError, setImgError] = useState(false);

  const certificate = getCertificateById(certificateId);
  const isOpen = Boolean(certificate);

  useEffect(() => {
    setImgError(false);
  }, [certificateId]);

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflowY;
    const prevHtmlOverflow = document.documentElement.style.overflowY;
    document.body.style.overflowY = 'hidden';
    document.documentElement.style.overflowY = 'hidden';

    // Use capture phase + stopImmediatePropagation so Esc closes only this modal even above DoorShowcaseDrawer
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflowY = prevBodyOverflow;
      document.documentElement.style.overflowY = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [isOpen, onClose]);

  const fileUrl = certificate?.fileUrl.trim() ?? '';
  const hasFile = Boolean(fileUrl) && !imgError;
  const isPdf = fileUrl.toLowerCase().endsWith('.pdf');

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/52 dark:bg-black/72 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] max-h-[92dvh] overflow-y-auto overscroll-none rounded-[26px] sm:rounded-[28px] bg-[#F4F0EB] dark:bg-[#1E1C1D] text-[#171515] dark:text-[#F2EEEA] border border-black/[0.08] dark:border-white/[0.11] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.52)] p-5 sm:p-7 antialiased"
          >
            {/* Header Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6B6661] dark:text-[#A49E98]">
                  {certificate.category}
                </p>
                <h2
                  id="certificate-modal-title"
                  className="mt-1.5 text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] leading-[1.15] text-[#151313] dark:text-[#F5F2EE]"
                >
                  {certificate.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#66615C] dark:text-[#A6A09A]">
                  {certificate.issuer} · {certificate.period}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#55514D] dark:text-[#C5C0BA] hover:bg-black/[0.12] dark:hover:bg-white/[0.15] hover:text-[#171515] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            {/* Certificate Display Frame */}
            <div className="mt-5 rounded-[18px] border border-black/[0.09] dark:border-white/[0.11] bg-[#EAE5DF] dark:bg-[#141314] overflow-hidden">
              {hasFile ? (
                isPdf ? (
                  <iframe
                    src={fileUrl}
                    title={`${certificate.title} certificate`}
                    className="w-full h-[54vh] min-h-[320px] max-h-[520px] border-0 bg-white"
                  />
                ) : (
                  <div className="w-full aspect-[16/11] max-h-[58vh] flex items-center justify-center p-3 sm:p-4 bg-[#E6E1DA] dark:bg-[#121112]">
                    <img
                      src={fileUrl}
                      alt={`${certificate.title} certificate`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-full max-w-full object-contain rounded-[10px] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                )
              ) : (
                /* Clean Empty Certificate Canvas ready for Sahil's file path */
                <div className="w-full aspect-[16/10] min-h-[240px] max-h-[52vh] p-6 sm:p-10 flex items-center justify-center">
                  <div className="h-full w-full rounded-[14px] border border-dashed border-black/[0.16] dark:border-white/[0.18] bg-[#F5F2ED]/75 dark:bg-[#1B191A]/75 flex flex-col items-center justify-center text-center px-6 py-8">
                    <div className="w-12 h-12 rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-[#5B5651] dark:text-[#B8B2AC]">
                      <Award className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <p className="mt-4 text-[15px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[#1D1B1A] dark:text-[#F0ECE8]">
                      Certificate area ready
                    </p>
                    <p className="mt-1.5 text-[12.5px] sm:text-[13px] text-[#6B6661] dark:text-[#9E9892] max-w-[38ch]">
                      {certificate.title} — {certificate.issuer}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Bar: Download & Close */}
            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              {hasFile ? (
                <a
                  href={fileUrl}
                  download={certificate.downloadFileName}
                  className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] hover:bg-black dark:hover:bg-white text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Download</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Add certificate file to enable download"
                  className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-black/[0.08] dark:bg-white/[0.08] text-[#7D7872] dark:text-[#847F7A] text-[13px] font-medium tracking-[-0.01em] cursor-not-allowed whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Download</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center h-[42px] px-5 rounded-full border border-black/[0.14] dark:border-white/[0.16] text-[#171515] dark:text-[#F0ECE8] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
