import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/heroContent';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopiedEmail(false);
      return;
    }

    const prevBodyOverflow = document.body.style.overflowY;
    const prevHtmlOverflow = document.documentElement.style.overflowY;
    document.body.style.overflowY = 'hidden';
    document.documentElement.style.overflowY = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflowY = prevBodyOverflow;
      document.documentElement.style.overflowY = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(HERO_CONTENT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-black/42 dark:bg-black/62 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[468px] max-h-[92dvh] overflow-y-auto overscroll-none rounded-[28px] bg-[#F4F0EB] dark:bg-[#1E1C1D] text-[#171515] dark:text-[#F2EEEA] border border-black/[0.08] dark:border-white/[0.1] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.44)] p-6 sm:p-8 antialiased"
          >
            {/* Top-Right Close Button matching reference modal */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close connect modal"
              className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#55514D] dark:text-[#C5C0BA] hover:bg-black/[0.11] dark:hover:bg-white/[0.14] hover:text-[#171515] dark:hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>

            {/* Header Block */}
            <div className="pr-10">
              <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#6B6661] dark:text-[#A49E98]">
                <span
                  aria-hidden="true"
                  className="w-[5px] h-[5px] rounded-full bg-[#4E4A46] dark:bg-[#A49E98]"
                />
                <span>Let&apos;s Connect</span>
              </div>

              <h2
                id="connect-modal-title"
                className="mt-2 text-[26px] sm:text-[30px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151313] dark:text-[#F5F2EE]"
              >
                Get in touch.
              </h2>

              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#66615C] dark:text-[#A6A09A]">
                Open to opportunities · Remote-first. Pick any channel below to connect directly.
              </p>
            </div>

            {/* Hairline Divider */}
            <div className="my-5 h-px w-full bg-black/[0.08] dark:bg-white/[0.09]" />

            {/* 4 Stacked Connect Option Rows (matching reference modal row geometry) */}
            <div className="space-y-2.5">
              {/* LinkedIn */}
              <a
                href={HERO_CONTENT.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.1] dark:border-white/[0.12] bg-[#ECE7E2]/65 dark:bg-white/[0.04] hover:bg-[#E7E1DB] dark:hover:bg-white/[0.08] hover:border-black/[0.18] dark:hover:border-white/[0.22] px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#24211F] dark:text-[#EAE6E1] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#171515] dark:text-[#F4F0EC]">
                      LinkedIn
                    </p>
                    <p className="text-[12px] text-[#6B6661] dark:text-[#A39D97] truncate">
                      linkedin.com/in/sahil-sawant-19970a337
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#6B6661] dark:text-[#A39D97] group-hover:text-[#171515] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              {/* GitHub */}
              <a
                href={HERO_CONTENT.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.1] dark:border-white/[0.12] bg-[#ECE7E2]/65 dark:bg-white/[0.04] hover:bg-[#E7E1DB] dark:hover:bg-white/[0.08] hover:border-black/[0.18] dark:hover:border-white/[0.22] px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#24211F] dark:text-[#EAE6E1] flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#171515] dark:text-[#F4F0EC]">
                      GitHub
                    </p>
                    <p className="text-[12px] text-[#6B6661] dark:text-[#A39D97] truncate">
                      github.com/sahilsawant1619
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#6B6661] dark:text-[#A39D97] group-hover:text-[#171515] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              {/* Email + Quick Copy */}
              <a
                href={`mailto:${HERO_CONTENT.email}`}
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.1] dark:border-white/[0.12] bg-[#ECE7E2]/65 dark:bg-white/[0.04] hover:bg-[#E7E1DB] dark:hover:bg-white/[0.08] hover:border-black/[0.18] dark:hover:border-white/[0.22] px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#24211F] dark:text-[#EAE6E1] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#171515] dark:text-[#F4F0EC]">
                      Email
                    </p>
                    <p className="text-[12px] text-[#6B6661] dark:text-[#A39D97] truncate">
                      {HERO_CONTENT.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black/[0.1] dark:border-white/[0.14] bg-white/70 dark:bg-white/[0.06] hover:bg-white dark:hover:bg-white/[0.12] text-[11px] font-medium text-[#3E3A37] dark:text-[#DBD6D0] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-[#2E7D4F] dark:text-[#6EE7B7]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <ArrowUpRight className="w-4 h-4 text-[#6B6661] dark:text-[#A39D97] group-hover:text-[#171515] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              {/* Resume */}
              <a
                href={HERO_CONTENT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-black/[0.1] dark:border-white/[0.12] bg-[#ECE7E2]/65 dark:bg-white/[0.04] hover:bg-[#E7E1DB] dark:hover:bg-white/[0.08] hover:border-black/[0.18] dark:hover:border-white/[0.22] px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#24211F] dark:text-[#EAE6E1] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#171515] dark:text-[#F4F0EC]">
                      Resume
                    </p>
                    <p className="text-[12px] text-[#6B6661] dark:text-[#A39D97] truncate">
                      View &amp; download printable CV
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#6B6661] dark:text-[#A39D97] group-hover:text-[#171515] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            </div>

            {/* Bottom Row matching reference modal footer bar */}
            <div className="mt-6 pt-1 flex items-center justify-between gap-3">
              <span className="text-[11.5px] text-[#7D7872] dark:text-[#96918B]">
                Kolhapur, India · Remote-first
              </span>

              <a
                href={`mailto:${HERO_CONTENT.email}`}
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 h-[42px] rounded-full bg-[#171515] text-[#F5F2EE] dark:bg-[#ECE7E3] dark:text-[#151314] hover:bg-black dark:hover:bg-white text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171515] dark:focus-visible:ring-[#ECE7E3]"
              >
                <span>Email me</span>
                <span className="w-[30px] h-[30px] rounded-full bg-[#F5F2EE] text-[#171515] dark:bg-[#171515] dark:text-[#ECE7E3] flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
